// 魔劍士：👌 捏住在空中劃出裂縫 → ✋ 手掌往前推（或張開停 0.7 秒）施展空間斬，線上全部受傷。
// 劃線時手短暫追丟（KEEP 秒內）不會中斷，手回來繼續劃。
import { longEnough, pushTrail } from "../shapes.js";

const OPEN_HOLD = 0.7, RIFT_LIFE = 8, KEEP = 0.5;

export function createSword() {
  const s = { trail: [], rift: null, riftT: 0, openT: 0, drawing: false };

  function finish(ctx) {
    const pts = s.trail; s.trail = []; s.drawing = false;
    if (!longEnough(pts)) {
      if (pts.length > 2) { ctx.emit({ type: "fail", skill: "rift", reason: "too_short" }); ctx.hint("裂縫太短了，捏住拉長一點", "fail"); }
      return;
    }
    s.rift = pts; s.riftT = 0;
    ctx.emit({ type: "charged", skill: "rift", path: pts.map(p => ({ x: p.x, y: p.y })) });
    ctx.hint("裂縫劃好了！✋ 手掌往前推，空間斬！", "ok");
  }

  function update(ctx) {
    const R = ctx.R, g = R.stable;
    if (s.rift) {
      s.riftT += ctx.dt;
      if (s.riftT > RIFT_LIFE) { s.rift = null; ctx.emit({ type: "fail", skill: "rift", reason: "timeout" }); ctx.hint("裂縫合起來了，再劃一次", "fail"); }
    }
    if (!R.present || g === "none") {
      if (s.drawing && R.lostT > KEEP) finish(ctx);
      s.openT = 0;
      return;
    }
    if (g === "pinch") {
      s.drawing = true;
      // 放開捏合的那一兩幀（原始幀已經不是 👌）不記，裂縫尾端不會甩出去
      if (R.trailPinch) pushTrail(s.trail, R.pinchPt);
      s.openT = 0;
      return;
    }
    if (s.drawing) { finish(ctx); s.openT = 0; return; }
    if (g === "open") s.openT += ctx.dt; else s.openT = 0;
    if (s.rift && g === "open") {
      // 往前推：延遲從「推到門檻且手已張開」那一幀算起；張開停 0.7 秒是備用觸發，延遲從滿 0.7 秒算起
      const push = R.pushed();
      if (!push && s.openT < OPEN_HOLD) return;
      const latencyMs = push ? ctx.now - Math.max(R.pushT ?? ctx.now, R.rawT) : Math.max(0, ctx.now - (R.rawT + OPEN_HOLD * 1000));
      ctx.cast("rift", { aim: null, path: s.rift, latencyMs });
      s.rift = null; R.pushCd = 0.6; s.openT = -10;
    }
  }

  return {
    id: "sword", update,
    reset() { s.trail = []; s.rift = null; s.openT = 0; s.drawing = false; },
    fast: () => (s.rift ? { open: 2 } : null),
    state: () => ({ trail: s.trail, rift: s.rift, riftLeft: s.rift ? Math.max(0, RIFT_LIFE - s.riftT) : 0, drawing: s.drawing }),
  };
}
