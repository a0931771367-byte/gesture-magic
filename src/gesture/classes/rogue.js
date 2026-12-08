// 流氓：彈指。拇指扣住食指或中指指尖（鼻屎上膛）→ 那根手指快速彈直＝射出鼻屎炸彈。
// 直接看每一幀的原始關鍵點，不等去抖動，所以延遲只有一兩幀。
import { dist, extended, handSize } from "../classify.js";

// LOAD_RATIO：拇指和指尖距離小於幾個手長算扣住；RELEASE_RATIO：彈開後要離多遠
// MIN_LOAD／MIN_LOAD_FRAMES：扣住至少多久、幾幀（擋掉換手勢時一閃而過的扣住）
// 放開扣住後要在 WINDOW 內彈直：真的彈指 1～2 幀就彈直；慢慢把拳頭打開會超過，不算。
// WINDOW 依實際幀間隔放寬，低幀率（15Hz）也彈得出來。
const LOAD_RATIO = 0.35, RELEASE_RATIO = 0.7, MIN_LOAD = 0.1, MIN_LOAD_FRAMES = 2, WINDOW_MS = 150, COOLDOWN = 0.25;
const FINGERS = { 8: 6, 12: 10, 16: 14, 20: 18 };
// 彈指時拇指是砧板，幾乎不動；換手勢（握拳→張開、比讚→比 1）時拇指會大幅移動。超過幾個手長就不算彈指
const THUMB_STILL = 0.4;
// 彈出要快：那根手指離拇指的距離，平均每幀至少拉開 SNAP 個手長（慢慢伸直不算）
const SNAP = 0.3;

export function createRogue() {
  const f = { finger: 0, loadT: 0, loadN: 0, lastLoad: -1e9, cd: 0, thumb: null, loadRatio: 0, sinceLoad: 0, failUntil: 0 };
  const unload = () => { f.finger = 0; f.loadT = 0; f.loadN = 0; };

  function update(ctx) {
    f.cd -= ctx.dt;
    const R = ctx.R;
    if (!R.present) { if (R.stable === "none") unload(); return; }
    const P = R.pts, size = handSize(P);
    const ext = {};
    for (const [tip, pip] of Object.entries(FINGERS)) ext[tip] = extended(P, +tip, pip);
    const dI = dist(P[4], P[8]) / size, dM = dist(P[4], P[12]) / size;
    // 上膛姿勢：拇指扣住食指或中指，而且無名指、小指彎著（排除 👌）
    const curled = !ext[16] && !ext[20];
    const load = !curled ? 0 : dI < LOAD_RATIO ? 8 : dM < LOAD_RATIO ? 12 : 0;
    if (load) {
      f.failUntil = 0;   // 又回到上膛＝還在等時機，不提示
      if (load !== f.finger && f.loadT < 0.3) { f.loadT = 0; f.loadN = 0; }   // 第 15 輪：上膛 0.3 秒後換指（彈的時候拇指滑到中指）不重算
      f.finger = load; f.loadT += ctx.dt; f.loadN++; f.lastLoad = ctx.now;
      f.thumb = { x: P[4].x - P[0].x, y: P[4].y - P[0].y, size };
      f.loadRatio = load === 8 ? dI : dM; f.sinceLoad = 0;
      if (f.loadN === MIN_LOAD_FRAMES) ctx.emit({ type: "charge", skill: "booger", power: 1 });
      return;
    }
    f.sinceLoad++;
    // 第 17 輪：上膛後慢慢放開，手指常常在窗口過後 0.1–0.4 秒才伸直；0.5 秒內看到伸直再提示
    if (f.failUntil && ctx.now <= f.failUntil && (ext[8] || ext[12])) { f.failUntil = 0; ctx.hint("彈快一點！食指要一口氣彈直", "fail"); }
    else if (f.failUntil && ctx.now > f.failUntil) f.failUntil = 0;
    const window = Math.max(WINDOW_MS, ctx.dt * 1000 * 2.5);
    if (f.finger && f.loadN >= MIN_LOAD_FRAMES && f.loadT >= MIN_LOAD && ctx.now - f.lastLoad <= window && f.cd <= 0) {
      const tip = f.finger;
      // 只有上膛那根手指彈直，其他三指還彎著（擋掉「握拳 → ✌️／🤟」之類的換手勢）
      const onlyTip = Object.keys(FINGERS).every(k => (+k === tip ? ext[k] : !ext[k]));
      // 拇指相對手腕的位移（手整隻移動不算）
      const th = f.thumb, moved = th ? dist({ x: P[4].x - P[0].x, y: P[4].y - P[0].y }, { x: th.x, y: th.y }) / size : 9;
      const ratio = dist(P[4], P[tip]) / size;
      const snap = (ratio - f.loadRatio) / f.sinceLoad;
      if (onlyTip && moved < THUMB_STILL && ratio > RELEASE_RATIO && snap >= SNAP) {
        ctx.cast("booger", { aim: R.palm, latencyMs: ctx.now - f.lastLoad });
        ctx.emit({ type: "charge", skill: "booger", power: 0 });
        f.cd = COOLDOWN; unload();
        return;
      }
    }
    if (ctx.now - f.lastLoad > window) { if (f.finger) { ctx.emit({ type: "charge", skill: "booger", power: 0 }); if (f.loadT > 0.3) { if (ext[8] || ext[12]) ctx.hint("彈快一點！食指要一口氣彈直", "fail"); else f.failUntil = ctx.now + 500; } } unload(); }   // 第 14 輪：上膛後沒彈出去，告訴玩家怎麼彈
  }

  return {
    id: "rogue", update,
    reset: () => { unload(); f.failUntil = 0; },
    fast: () => null,
    state: () => ({ loaded: f.loadN >= MIN_LOAD_FRAMES, loadProgress: Math.min(1, f.loadT / MIN_LOAD) }),
  };
}
