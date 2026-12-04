// 弓箭手：👌 捏住拉弓蓄力 → 放開射出光之箭。拉滿（1.2 秒）是貫穿的金色光之箭（power = 1）。
// 手短暫追丟（KEEP 秒內）蓄力會保留：手回來還捏著就繼續拉，回來已經張開就當作放手射出。
export const BOW_FULL = 1.2, KEEP = 0.5;
const MIN_DRAW = 0.15, COOLDOWN = 0.2;

export function createArcher() {
  const b = { drawT: 0, cd: 0, aim: null, full: false, drawing: false };

  function release(ctx, R) {
    const power = Math.min(1, b.drawT / BOW_FULL);
    if (b.drawT >= MIN_DRAW && b.cd <= 0) {
      ctx.cast("arrow", { aim: b.aim || R.palm, power, latencyMs: ctx.now - R.rawT });
      b.cd = COOLDOWN;
    } else if (b.drawT < MIN_DRAW) {
      ctx.emit({ type: "fail", skill: "arrow", reason: "too_short" });
      ctx.hint("捏久一點，把弓拉開再放！", "fail");
    }
    ctx.emit({ type: "charge", skill: "arrow", power: 0 });
    b.drawT = 0; b.full = false; b.drawing = false;
  }

  function update(ctx) {
    b.cd -= ctx.dt;
    const R = ctx.R, g = R.stable;
    if (g === "pinch" && R.present) {
      if (b.cd <= 0) {
        b.drawing = true;
        b.drawT += ctx.dt;
        b.aim = R.palm;
        const power = Math.min(1, b.drawT / BOW_FULL);
        ctx.emit({ type: "charge", skill: "arrow", power });
        if (power >= 1 && !b.full) { b.full = true; ctx.emit({ type: "charged", skill: "arrow" }); ctx.hint("光之箭拉滿了！放手射穿一切", "ok"); }
      }
      return;
    }
    if (!b.drawing) return;
    // 追丟中（或剛回來還沒確認手勢）：保留蓄力，不累加
    if (!R.present || g === "none") {
      if (R.lostT > KEEP) {
        ctx.emit({ type: "fail", skill: "arrow", reason: "hand_lost" });
        ctx.hint("手跟丟太久，弓鬆掉了，再捏一次！", "fail");
        ctx.emit({ type: "charge", skill: "arrow", power: 0 });
        b.drawT = 0; b.full = false; b.drawing = false;
      }
      return;
    }
    release(ctx, R);
  }

  return {
    id: "archer", update,
    reset() { b.drawT = 0; b.full = false; b.drawing = false; },
    fast: () => null,
    state: () => ({ drawing: b.drawing, power: Math.min(1, b.drawT / BOW_FULL) }),
  };
}
