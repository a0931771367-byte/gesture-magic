// 魔劍士：👌 捏住在空中劃出裂縫 → ✋ 手掌往前推（或張開停 0.7 秒）斬斷，線上全部受傷。
import { longEnough, pushTrail } from "../shapes.js";

const OPEN_HOLD = 0.7, RIFT_LIFE = 6;

export function createSword() {
  const s = { trail: [], rift: null, riftT: 0, openT: 0 };

  function update(ctx) {
    const R = ctx.R;
    if (s.rift) { s.riftT += ctx.dt; if (s.riftT > RIFT_LIFE) { s.rift = null; ctx.hint("裂縫消失了，再劃一次", "fail"); } }
    if (!R.present) {
      if (s.trail.length) finish(ctx);
      s.openT = 0;
      return;
    }
    const g = R.stable;
    if (g === "open") s.openT += ctx.dt; else s.openT = 0;
    if (g === "pinch" && R.cursor) pushTrail(s.trail, R.cursor);
    if (R.last === "pinch" && g !== "pinch") { finish(ctx); s.openT = 0; return; }
    if (s.rift && g === "open") {
      // 往前推：延遲從「推到門檻且手已張開」那一幀算起；張開停 0.7 秒是備用觸發，延遲從滿 0.7 秒算起
      const push = R.pushed();
      if (!push && s.openT < OPEN_HOLD) return;
      const latencyMs = push ? ctx.now - Math.max(R.pushT ?? ctx.now, R.rawT) : Math.max(0, ctx.now - (R.rawT + OPEN_HOLD * 1000));
      ctx.cast("rift", { aim: null, path: s.rift, latencyMs });
      s.rift = null; R.pushCd = 0.8; s.openT = -10;
    }
  }
  function finish(ctx) {
    const pts = s.trail; s.trail = [];
    if (!longEnough(pts)) return;
    s.rift = pts; s.riftT = 0;
    ctx.hint("裂縫劃好了：手掌往前推＝斬斷", "ok");
  }

  return {
    id: "sword", update,
    reset() { s.trail = []; s.rift = null; s.openT = 0; },
    fast: () => (s.rift ? { open: 2 } : null),
    state: () => ({ trail: s.trail, rift: s.rift, riftLeft: s.rift ? Math.max(0, RIFT_LIFE - s.riftT) : 0 }),
  };
}
