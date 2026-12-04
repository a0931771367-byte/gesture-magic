// 左手移動。兩種模式：
//   proto    原型手勢：☝️ 前進、✌️ 後退、✊ 握拳左右移＝轉向、✋ 停（預設）
//   joystick 虛擬搖桿：✊ 握拳＝抓住搖桿，手往上／下＝前進／後退，往左／右＝轉向，✋ 放開
// 兩種模式共用：👍 閃避、👎 互動（各觸發一次，要換手勢才會再觸發）。
//
// 方向約定：forward > 0 前進；turn > 0 往右轉；strafe > 0 往右平移。數值 -1..1，遊戲層乘上速度。

export const HOLD = 0.3;          // 手勢維持多久才生效（秒）
const TURN_DEAD = 0.04, TURN_FULL = 0.12;
const STICK_DEAD = 0.03, STICK_FULL = 0.11;

const ramp = (d, dead, full) => {
  const a = Math.abs(d);
  if (a <= dead) return 0;
  return Math.sign(d) * Math.min(1, (a - dead) / (full - dead));
};

export function createMovement() {
  const st = { mode: "proto", anchor: null, fired: null, out: { forward: 0, strafe: 0, turn: 0 } };

  function oneShot(ctx, L) {
    const g = L.stable;
    if ((g === "thumbup" || g === "thumbdown") && L.since >= HOLD * 0.7) {
      if (st.fired !== g) {
        st.fired = g;
        ctx.emit({ type: g === "thumbup" ? "dodge" : "interact" });
      }
    } else if (g !== "thumbup" && g !== "thumbdown") st.fired = null;
  }

  function update(ctx) {
    const L = ctx.L, o = st.out;
    o.forward = o.strafe = o.turn = 0;
    if (!L.present || ctx.menu) { st.anchor = null; return o; }
    oneShot(ctx, L);
    const g = L.stable;
    if (L.changed) st.anchor = null;

    if (st.mode === "joystick") {
      if (g !== "fist" || !L.palm) { st.anchor = null; return o; }
      if (!st.anchor) { st.anchor = { ...L.palm }; return o; }
      o.forward = -ramp(L.palm.y - st.anchor.y, STICK_DEAD, STICK_FULL);
      o.turn = ramp(L.palm.x - st.anchor.x, STICK_DEAD, STICK_FULL);
      return o;
    }

    // proto
    if (L.since < HOLD) return o;
    if (g === "point") o.forward = 1;
    else if (g === "two") o.forward = -0.7;
    else if (g === "fist" && L.palm) {
      // 握拳那一刻的位置是中心，左右偏越多轉越快
      if (!st.anchor) st.anchor = { ...L.palm };
      o.turn = ramp(L.palm.x - st.anchor.x, TURN_DEAD, TURN_FULL);
    }
    return o;
  }

  return {
    update,
    get mode() { return st.mode; },
    set mode(m) { st.mode = m === "joystick" ? "joystick" : "proto"; st.anchor = null; },
    get anchor() { return st.anchor; },
    reset() { st.anchor = null; st.fired = null; },
  };
}
