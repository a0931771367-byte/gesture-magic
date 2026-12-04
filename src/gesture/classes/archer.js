// 弓箭手：👌 捏住拉弓蓄力 → 放開射箭。拉滿（1.2 秒）是貫穿金箭（power = 1）。
export const BOW_FULL = 1.2;
const MIN_DRAW = 0.15, COOLDOWN = 0.25;

export function createArcher() {
  const b = { drawT: 0, cd: 0, aim: null, full: false };

  function update(ctx) {
    b.cd -= ctx.dt;
    const R = ctx.R;
    // 短暫掉幀時 stable 還是 pinch：保留蓄力，不累加
    if (!R.present) { if (R.stable === "none") { b.drawT = 0; b.full = false; } return; }
    if (R.stable === "pinch") {
      if (b.cd <= 0) {
        b.drawT += ctx.dt;
        b.aim = R.palm;
        const power = Math.min(1, b.drawT / BOW_FULL);
        ctx.emit({ type: "charge", skill: "arrow", power });
        if (power >= 1 && !b.full) { b.full = true; ctx.hint("拉滿了！放開射出金箭", "ok"); }
      }
      return;
    }
    if (R.last === "pinch" && b.drawT >= MIN_DRAW && b.cd <= 0) {
      const power = Math.min(1, b.drawT / BOW_FULL);
      ctx.cast("arrow", { aim: b.aim || R.palm, power, latencyMs: ctx.now - R.rawT });
      ctx.emit({ type: "charge", skill: "arrow", power: 0 });
      b.cd = COOLDOWN;
    } else if (R.last === "pinch") ctx.emit({ type: "charge", skill: "arrow", power: 0 });
    b.drawT = 0; b.full = false;
  }

  return {
    id: "archer", update,
    reset() { b.drawT = 0; b.full = false; },
    fast: () => null,
    state: () => ({ drawing: b.drawT > 0, power: Math.min(1, b.drawT / BOW_FULL) }),
  };
}
