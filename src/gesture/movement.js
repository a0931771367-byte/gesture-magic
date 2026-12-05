// 左手移動。兩種模式：
//   proto    原型手勢：☝️ 前進、✌️ 後退、✊ 握拳左右移＝轉向、✋ 停（預設）
//   joystick 虛擬搖桿：✊ 握拳＝抓住搖桿，手往上／下＝前進／後退，往左／右＝轉向，✋ 放開
// 兩種模式共用：👍 閃避、👎 互動（手勢一確認就觸發一次，要換手勢才會再觸發）。
// 定速前進（cruise，可在設定開啟，減輕手痠）：☝️ 停 0.3 秒＝開始自動前進，之後手可以放下或改成握拳轉向；
//   ✌️ 或 ✋ 停 0.3 秒＝停下來。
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
  const st = { mode: "proto", cruise: false, cruising: false, anchor: null, fired: null, out: { forward: 0, strafe: 0, turn: 0 } };

  function oneShot(ctx, L) {
    const g = L.stable;
    // 👍／👎 的形狀很特別，誤判風險低：去抖動 3 幀（約 100ms）確認後立刻觸發
    if (g === "thumbup" || g === "thumbdown") {
      if (st.fired !== g) {
        st.fired = g;
        ctx.emit({ type: g === "thumbup" ? "dodge" : "interact" });
      }
    } else if (g !== "thumbup" && g !== "thumbdown") st.fired = null;
  }

  function update(ctx) {
    const L = ctx.L, o = st.out;
    o.forward = o.strafe = o.turn = 0;
    if (ctx.menu) { st.anchor = null; return o; }
    if (!L.present) { st.anchor = null; if (st.cruising) o.forward = 1; return o; }
    oneShot(ctx, L);
    const g = L.stable;
    if (L.changed) st.anchor = null;

    if (st.mode === "joystick") {
      if (g !== "fist" || !L.palm) { st.anchor = null; return o; }
      if (!st.anchor) { st.anchor = { ...L.palm }; return o; }
      const dx = L.palm.x - st.anchor.x, dy = L.palm.y - st.anchor.y;
      // 手在死區附近時，搖桿中心慢慢跟過來：長時間舉著手會往下沉，不用一直修正
      if (Math.hypot(dx, dy) < STICK_DEAD * 1.5) { st.anchor.x += dx * 0.05; st.anchor.y += dy * 0.05; }
      o.forward = -ramp(dy, STICK_DEAD, STICK_FULL);
      o.turn = ramp(dx, STICK_DEAD, STICK_FULL);
      return o;
    }

    // proto
    if (st.cruising) o.forward = 1;
    if (L.since < HOLD) return o;
    if (st.cruise && g === "point" && !st.cruising) { st.cruising = true; ctx.emit({ type: "cruise", on: true }); }
    // 牧師合十時左手是張開的：不當成關掉定速
    if (st.cruising && !ctx.twoHand && (g === "two" || g === "open")) { st.cruising = false; o.forward = 0; ctx.emit({ type: "cruise", on: false }); return o; }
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
    get cruise() { return st.cruise; },
    set cruise(on) { st.cruise = !!on; if (!on) st.cruising = false; },
    get cruising() { return st.cruising; },
    reset() { st.anchor = null; st.fired = null; st.cruising = false; },
  };
}
