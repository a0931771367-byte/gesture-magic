// 單手狀態：分類結果去抖動、游標／掌心座標、往前推偵測。
import { classify, PINCH_IN } from "./classify.js";

// 游標可達範圍（原始座標）。校準後會被覆寫，存在 localStorage。
export const PUSH_RATIO = 1.12;
export const STABLE_MS = 60, FAST_MS = 30;
export const DEFAULT_RANGE = { x0: 0.15, x1: 0.85, y0: 0.1, y1: 0.8 };

const clamp01 = v => Math.min(1, Math.max(0, v));
const lerpPt = (prev, t, k) => (prev ? { x: prev.x + (t.x - prev.x) * k, y: prev.y + (t.y - prev.y) * k } : { ...t });

export class Hand {
  constructor(side) {
    this.side = side;
    this.range = { ...DEFAULT_RANGE };
    this.reset();
  }
  reset() {
    this.pts = null;          // 原始 21 點
    this.info = null;         // classify 結果
    this.pinching = false;
    this.raw = "none";        // 這一幀的分類
    this.rawT = 0;            // raw 從什麼時候開始是現在這個值（毫秒），算延遲用
    this.stable = "none";     // 去抖動後
    this.last = "none";       // 上一幀的 stable
    this.cand = "none"; this.candN = 0; this.candMs = 0;
    this.since = 0;           // stable 維持多久（秒）
    this.cursor = null;       // 正規化畫面座標 0..1（已鏡像）
    this.palm = null;
    this.pinchPt = null;
    this.hist = [];           // 最近 0.5 秒手的大小，偵測往前推
    this.pushCd = 0;
    this.pushRatio = 1; this.pushT = null;
    this.lostT = 99;          // 消失多久（一開始當作很久沒看到）
  }
  get present() { return !!this.pts; }
  // 確實捏緊（不在遲滯區間）：畫軌跡只記這種幀。正在放開／正在捏上的那一兩幀拇指食指已經分開，記了尾巴會甩出去
  get firmPinch() { return !!this.info && this.raw === "pinch" && this.info.pinchRatio < PINCH_IN && !!this.pinchPt; }
  // 畫軌跡要記的幀：確實捏緊，或正在捏上（拇指食指越靠越近）。正在放開（越拉越開）的不記
  get trailPinch() { return !!this.info && this.raw === "pinch" && !!this.pinchPt && (this.info.pinchRatio < PINCH_IN || this.info.pinchRatio <= this.prevPinchRatio + 0.01); }
  get changed() { return this.stable !== this.last; }

  // 把原始座標換成畫面座標：鏡像 x，再依校準範圍拉滿
  map(p) {
    const r = this.range;
    return { x: clamp01(((1 - p.x) - (1 - r.x1)) / (r.x1 - r.x0)), y: clamp01((p.y - r.y0) / (r.y1 - r.y0)) };
  }

  /**
   * 每一幀呼叫。
   * @param {Array|null} lm 關鍵點或 null（沒看到）
   * @param {number} dt 秒
   * @param {number} now 毫秒
   * @param {object} fast 哪些手勢只要 2 幀就確認（例如印結成時的 ✋）
   */
  update(lm, dt, now, fast = null) {
    this.last = this.stable;
    this.pushCd -= dt;
    if (!lm) {
      this.lostT += dt;
      this.pts = null; this.info = null; this.cursor = null; this.palm = null; this.pinchPt = null; this.hist = []; this.pinching = false;
      if (this.raw !== "none") this.rawT = now;
      this.raw = "none";
      // 短暫掉幀（< 0.15 秒）先保留手勢，避免一閃就中斷結印或拉弓
      if (this.lostT > 0.15) this._stabilize("none", dt, fast, true);
      return;
    }
    this.lostT = 0;
    this.pts = lm;
    this.prevPinchRatio = this.info ? this.info.pinchRatio : Infinity;
    this.info = classify(lm, this.pinching);
    this.pinching = this.info.pinching;
    if (this.info.g !== this.raw) this.rawT = now;
    this.raw = this.info.g;
    this._stabilize(this.raw, dt, fast);

    const P = lm, g = this.stable;
    const tip = g === "pinch" ? { x: (P[4].x + P[8].x) / 2, y: (P[4].y + P[8].y) / 2 }
      : g === "open" || g === "fist" ? P[9] : P[8];
    // 手勢一換，游標參考點就換（掌心↔指尖），直接跳過去不平滑，避免捏住那一刻畫出一條斜線
    this.cursor = this.stable !== this.last ? this.map(tip) : lerpPt(this.cursor, this.map(tip), 0.5);
    // 捏合點（拇指、食指中點）每一幀都算：還沒確認成 👌 的那幾幀，畫三角形時可以補回軌跡
    this.pinchPt = this.map({ x: (P[4].x + P[8].x) / 2, y: (P[4].y + P[8].y) / 2 });
    const pc = { x: (P[0].x + P[9].x) / 2, y: (P[0].y + P[9].y) / 2 };
    this.palm = lerpPt(this.palm, this.map(pc), 0.35);
    this.hist.push({ t: now, s: this.info.size });
    while (this.hist.length && now - this.hist[0].t > 500) this.hist.shift();
    this._trackPush(now);
  }

  // 去抖動用「時間」算，不用固定幀數：30Hz 和 15Hz 反應一樣快。
  //   一般手勢：同一個分類持續 STABLE_MS 以上（且至少 2 幀）才確認
  //   捏住／放開捏合、fast 指定的手勢：FAST_MS（2 幀）就確認
  //   fast[g] 可以是 true／2（＝FAST_MS），或 { ms, n }（自訂時間和最少幀數，例如結印途中的 👌 要 3 幀才算）
  //   第一幀算半幀的時間（平均來說手勢是在兩幀中間換的）：20Hz、15Hz 也是 2 幀確認
  _stabilize(g, dt, fast, force = false) {
    if (g === this.cand) { this.candN++; this.candMs += dt * 1000; } else { this.cand = g; this.candN = 1; this.candMs = dt * 500; }
    let needMs = (g === "pinch" || this.stable === "pinch") ? FAST_MS : STABLE_MS, minN = 2;
    const o = fast && fast[g];
    if (o && typeof o === "object") { if (o.ms != null) needMs = o.ms; if (o.n != null) minN = o.n; }
    else if (o) needMs = FAST_MS;
    const ok = force || (this.candN >= minN && this.candMs >= needMs - 1);
    if (ok && this.stable !== this.cand) { this.stable = this.cand; this.since = 0; }
    else this.since += dt;
  }

  // 手掌往前推：最近 0.4 秒內手變大 12% 以上（手靠近鏡頭）。
  // pushT＝第一次超過門檻的那一幀，算系統延遲用（推的動作本身花的時間不算延遲）
  _trackPush(now) {
    let min = Infinity;
    for (const e of this.hist) if (now - e.t <= 400 && e.s < min) min = e.s;
    this.pushRatio = this.info.size / min;
    if (this.pushRatio > PUSH_RATIO) { if (this.pushT == null) this.pushT = now; }
    else if (this.pushRatio < 1.05) this.pushT = null;
  }
  pushed() {
    return this.pushCd <= 0 && !!this.info && this.hist.length >= 3 && this.pushRatio > PUSH_RATIO;
  }
}
