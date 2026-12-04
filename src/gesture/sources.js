// 手部資料來源。所有來源都實作 poll(now) → frame | null。
// frame = { t: 毫秒, hands: { L: 21點|null, R: 21點|null } }

const MP_VER = "0.10.14";
const MP_BASE = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}`;
const MODEL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

// 把 MediaPipe 的結果換成 L／R。MediaPipe 的 handedness 在未鏡像畫面上就是使用者自己的左右手。
// 單看標籤不夠：單手入鏡或雙手交叉時，標籤常常連續好幾幀翻轉，招式就會斷掉。
// HandAssigner 加上時間連續性：
//   - 單手：如果和上一幀同一隻手的位置很近，沿用上一幀的邊；標籤要連續 FLIP_FRAMES 幀都說另一邊才換。
//   - 雙手：通常照標籤；兩隻被標成同一邊、或照標籤分配會讓兩隻手「瞬間交換位置」時，改用最近鄰分配。
const palmOf = lm => ({ x: (lm[0].x + lm[9].x) / 2, y: (lm[0].y + lm[9].y) / 2 });
const d2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const copyLm = lm => lm.map(p => ({ x: p.x, y: p.y, z: p.z }));

export class HandAssigner {
  constructor({ swap = false, flipFrames = 6, near = 0.15, memoryMs = 400 } = {}) {
    this.swap = swap; this.flipFrames = flipFrames; this.near = near; this.memoryMs = memoryMs;
    this.last = { L: null, R: null };   // { palm, t }
    this.flip = 0;
  }
  reset() { this.last = { L: null, R: null }; this.flip = 0; }
  /** dets: [{ lm, label: "L"|"R" }]（label 已套用 swap 前的原始標籤） */
  assign(dets, now) {
    const hands = { L: null, R: null };
    const fresh = k => this.last[k] && now - this.last[k].t <= this.memoryMs ? this.last[k] : null;
    const lab = d => (this.swap ? (d.label === "L" ? "R" : "L") : d.label);
    if (dets.length === 1) {
      const d = dets[0], p = palmOf(d.lm), want = lab(d);
      const other = want === "L" ? "R" : "L";
      const prevOther = fresh(other), prevSame = fresh(want);
      let side = want;
      // 上一幀那隻手在另一邊、而且就在旁邊 → 多半是標籤翻轉，先沿用
      if (prevOther && !prevSame && d2(prevOther.palm, p) < this.near) {
        this.flip++;
        side = this.flip >= this.flipFrames ? want : other;
        if (side === want) this.flip = 0;
      } else this.flip = 0;
      hands[side] = copyLm(d.lm);
    } else if (dets.length >= 2) {
      const [a, b] = dets.slice(0, 2);
      const pa = palmOf(a.lm), pb = palmOf(b.lm);
      let aSide = lab(a), bSide = lab(b);
      const pl = fresh("L"), pr = fresh("R");
      if (pl && pr) {
        const costAL = d2(pa, pl.palm) + d2(pb, pr.palm), costAR = d2(pa, pr.palm) + d2(pb, pl.palm);
        const nnA = costAL <= costAR ? "L" : "R";
        const labelCost = aSide === "L" ? costAL : costAR;
        // 標籤相同，或照標籤分配的移動距離是最近鄰的 2 倍以上 → 用最近鄰
        if (aSide === bSide || labelCost > Math.min(costAL, costAR) * 2 + 0.02) { aSide = nnA; bSide = nnA === "L" ? "R" : "L"; }
      } else if (aSide === bSide) {
        // 沒有歷史可參考：畫面上（鏡像後）靠左的是左手
        const aLeft = 1 - pa.x < 1 - pb.x;
        aSide = aLeft ? "L" : "R"; bSide = aLeft ? "R" : "L";
      }
      hands[aSide] = copyLm(a.lm); hands[bSide] = copyLm(b.lm);
      this.flip = 0;
    }
    for (const k of ["L", "R"]) if (hands[k]) this.last[k] = { palm: palmOf(hands[k]), t: now };
    return hands;
  }
}

/** 舊介面：只看標籤（保留給簡單用途） */
export function splitHands(landmarks, handedness, swap = false) {
  return new HandAssigner({ swap, flipFrames: 1 }).assign(toDets(landmarks, handedness), 0);
}
export function toDets(landmarks, handedness) {
  return (landmarks || []).map((lm, i) => ({ lm, label: (handedness?.[i]?.[0]?.categoryName || "Right") === "Left" ? "L" : "R" }));
}

/** 攝影機 + MediaPipe。start() 失敗會 throw，呼叫端改用鍵盤。 */
export class CameraSource {
  constructor(video, { swap = false, width = 640, height = 480 } = {}) {
    this.video = video; this.swap = swap; this.width = width; this.height = height;
    this.landmarker = null; this.lastVideoTime = -1; this.stream = null;
    this.assigner = new HandAssigner({ swap });
    this.delegate = null;
  }
  async start(onStatus = () => {}) {
    onStatus("載入手部追蹤模型中…");
    const { FilesetResolver, HandLandmarker } = await import(/* @vite-ignore */ `${MP_BASE}/vision_bundle.mjs`);
    const files = await FilesetResolver.forVisionTasks(`${MP_BASE}/wasm`);
    const opts = delegate => ({
      baseOptions: { modelAssetPath: MODEL, delegate },
      runningMode: "VIDEO", numHands: 2, minHandDetectionConfidence: 0.6, minTrackingConfidence: 0.5,
    });
    try { this.landmarker = await HandLandmarker.createFromOptions(files, opts("GPU")); this.delegate = "GPU"; }
    catch { this.landmarker = await HandLandmarker.createFromOptions(files, opts("CPU")); this.delegate = "CPU"; }
    onStatus("開啟攝影機…");
    this.stream = await navigator.mediaDevices.getUserMedia({ video: { width: this.width, height: this.height, facingMode: "user" } });
    this.video.srcObject = this.stream;
    this.video.muted = true; this.video.playsInline = true;
    await this.video.play();
    onStatus("把雙手舉到攝影機前面");
  }
  poll(now) {
    const v = this.video;
    if (!this.landmarker || v.readyState < 2 || v.currentTime === this.lastVideoTime) return null;
    this.lastVideoTime = v.currentTime;
    const t0 = performance.now();
    const res = this.landmarker.detectForVideo(v, now);
    const detectMs = performance.now() - t0;
    this.assigner.swap = this.swap;
    return { t: now, detectMs, hands: this.assigner.assign(toDets(res.landmarks, res.handedness || res.handednesses), now) };
  }
  stop() {
    this.stream?.getTracks().forEach(t => t.stop());
    this.landmarker?.close?.();
    this.landmarker = null;
  }
}

/** 重播錄好的手勢檔。時間軸從第一次 poll 開始算，speed 可加速。 */
export class ReplaySource {
  constructor(recording, { loop = false, speed = 1 } = {}) {
    this.rec = recording; this.loop = loop; this.speed = speed;
    this.i = 0; this.t0 = null; this.done = false; this.loops = 0;
    this.span = recording.frames.length ? recording.frames.at(-1).t + 33 : 0;
  }
  // 回傳到 now 為止所有該播的幀（畫面卡頓或分頁在背景時也不會跳過手勢）
  pollMany(now) {
    const F = this.rec.frames, out = [];
    if (!F.length) return out;
    if (this.t0 === null) this.t0 = now - F[0].t / this.speed;
    const rt = (now - this.t0) * this.speed;
    while (this.i < F.length && F[this.i].t <= rt) {
      const f = F[this.i++];
      out.push({ t: this.t0 + f.t / this.speed + this.loops * this.span, src: f.t, hands: f.hands });
    }
    if (this.i >= F.length) {
      if (this.loop) { this.i = 0; this.loops++; this.t0 = now - this.loops * this.span; } else this.done = true;
    }
    return out;
  }
  poll(now) {
    const F = this.rec.frames;
    if (!F.length) return null;
    if (this.t0 === null) this.t0 = now - F[0].t / this.speed;
    const rt = (now - this.t0) * this.speed;
    let out = null;
    while (this.i < F.length && F[this.i].t <= rt) out = F[this.i++];
    if (this.i >= F.length) {
      if (this.loop) { this.i = 0; this.t0 = now; } else this.done = true;
    }
    return out ? { t: now, src: out.t, hands: out.hands } : null;
  }
  stop() {}
}

/** 把畫面 frame 依序錄下來，存成 JSON。 */
export class Recorder {
  constructor() { this.frames = []; this.on = false; this.t0 = 0; }
  start(now = performance.now()) { this.frames = []; this.on = true; this.t0 = now; }
  push(frame) {
    if (!this.on) return;
    const r4 = v => Math.round(v * 1e4) / 1e4;
    const pack = lm => lm ? lm.map(p => ({ x: r4(p.x), y: r4(p.y), z: r4(p.z || 0) })) : null;
    this.frames.push({ t: Math.round(frame.t - this.t0), hands: { L: pack(frame.hands.L), R: pack(frame.hands.R) } });
  }
  stop(meta = {}) {
    this.on = false;
    return { version: 1, kind: "gesture-recording", created: new Date().toISOString(), ...meta, frames: this.frames };
  }
}
