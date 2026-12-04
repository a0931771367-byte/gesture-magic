// 流氓：彈指。拇指扣住食指或中指指尖（蓄力）→ 手指快速伸直彈開＝發射鼻屎炸彈。
// 直接看每一幀的原始關鍵點，不等去抖動，所以延遲只有一兩幀。
import { dist, extended, handSize } from "../classify.js";

// WINDOW_MS：放開扣住後多久內要彈直。真的彈指 1～2 幀就彈直；慢慢把拳頭打開會超過這個時間，不算
const LOAD_RATIO = 0.35, RELEASE_RATIO = 0.7, MIN_LOAD = 0.12, WINDOW_MS = 120, COOLDOWN = 0.3;

export function createRogue() {
  const f = { finger: 0, loadT: 0, lastLoad: -1e9, cd: 0 };

  function update(ctx) {
    f.cd -= ctx.dt;
    const R = ctx.R;
    if (!R.present) { if (R.stable === "none") { f.finger = 0; f.loadT = 0; } return; }
    const P = R.pts, size = handSize(P);
    const dI = dist(P[4], P[8]) / size, dM = dist(P[4], P[12]) / size;
    // 蓄力姿勢：拇指扣住食指或中指，而且無名指、小指彎著（排除 👌 捏合手勢）
    const curled = !extended(P, 16, 14) && !extended(P, 20, 18);
    const load = !curled ? 0 : dI < LOAD_RATIO ? 8 : dM < LOAD_RATIO ? 12 : 0;
    if (load) {
      if (load !== f.finger) f.loadT = 0;
      f.finger = load; f.loadT += ctx.dt; f.lastLoad = ctx.now;
      return;
    }
    if (f.finger && f.loadT >= MIN_LOAD && ctx.now - f.lastLoad < WINDOW_MS && f.cd <= 0) {
      const tip = f.finger;
      // 小指保持彎著：避免「握拳直接張開」被誤判成彈指
      if (extended(P, tip, tip - 2) && dist(P[4], P[tip]) / size > RELEASE_RATIO && !extended(P, 20, 18)) {
        ctx.cast("booger", { aim: R.palm, latencyMs: ctx.now - f.lastLoad });
        f.cd = COOLDOWN; f.finger = 0; f.loadT = 0;
        return;
      }
    }
    if (ctx.now - f.lastLoad >= WINDOW_MS) { f.finger = 0; f.loadT = 0; }
  }

  return {
    id: "rogue", update,
    reset() { f.finger = 0; f.loadT = 0; },
    fast: () => null,
    state: () => ({ loaded: !!f.finger, loadProgress: Math.min(1, f.loadT / MIN_LOAD) }),
  };
}
