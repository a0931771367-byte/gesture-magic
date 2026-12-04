// 校準：決定左右手有沒有對調、每隻手能舒服碰到的範圍、距離是否合適。
// 純邏輯；畫面在 ui/calibration-ui.js。結果存在 localStorage。
import { handSize } from "./classify.js";

const KEY = "ok3.gesture.calibration.v1";

export function loadCalibration(storage) {
  try { const s = storage?.getItem(KEY); return s ? JSON.parse(s) : null; } catch { return null; }
}
export function saveCalibration(storage, c) {
  try { storage?.setItem(KEY, JSON.stringify(c)); } catch { /* 無痕模式等情況存不了就算了 */ }
}
export function clearCalibration(storage) { try { storage?.removeItem(KEY); } catch {} }

// 手的大小（手腕到中指根部，換算成畫面高度比例）合適區間
export const SIZE_NEAR = 0.32, SIZE_FAR = 0.11;

export const CAL_STEPS = [
  { id: "right", text: "只舉起「右手」，手掌張開對著鏡頭，讓魔法認得你！", secs: 1.5 },
  { id: "sweepR", text: "右手慢慢畫一個大圈，盡量碰到畫面四個角（手臂舒服就好，不用伸到底）", secs: 4 },
  { id: "sweepL", text: "換左手，同樣畫一個大圈", secs: 4 },
  { id: "both", text: "雙手一起舉起來，停 2 秒，馬上就好！", secs: 2 },
];

/**
 * 校準流程。每一幀把原始 frame（splitHands 之後，未對調）丟給 feed()。
 * done 時 result 是可以傳給 gesture.calibrate() 的設定。
 */
export function createCalibration() {
  const st = { i: 0, t: 0, seen: { L: 0, R: 0 }, frames: 0, hit: 0, sizes: [], pts: { R: [], L: [] }, result: null, msg: "" };

  function sideOf(frame, want, swap) {
    // want 是使用者的手；swap 時偵測結果左右顛倒
    const key = swap ? (want === "R" ? "L" : "R") : want;
    return frame.hands[key];
  }

  function feed(frame, dt) {
    if (st.result) return st;
    const step = CAL_STEPS[st.i];
    const L = frame.hands.L, R = frame.hands.R;
    st.frames++;
    let ok = false;
    if (step.id === "right") {
      if (L && !R) st.seen.L += dt; else if (R && !L) st.seen.R += dt;
      ok = !!(L || R) && !(L && R);
      st.msg = L && R ? "只要舉右手就好" : !L && !R ? "看不到手！靠近一點，或把燈開亮一點" : "很好，保持住";
    } else if (step.id === "sweepR" || step.id === "sweepL") {
      const want = step.id === "sweepR" ? "R" : "L";
      const h = sideOf(frame, want, st.seen.L > st.seen.R);
      if (h) { st.pts[want].push({ x: h[9].x, y: h[9].y }); ok = true; st.msg = "繼續畫圈…"; }
      else st.msg = want === "R" ? "看不到右手，把右手舉進畫面裡" : "看不到左手，把左手舉進畫面裡";
    } else if (step.id === "both") {
      ok = !!(L && R);
      if (L) st.sizes.push(handSize(L)); if (R) st.sizes.push(handSize(R));
      st.msg = ok ? "保持…" : "兩隻手都要進畫面喔，再舉高一點";
    }
    if (ok) { st.t += dt; st.hit++; }
    if (st.t >= step.secs) { st.i++; st.t = 0; if (st.i >= CAL_STEPS.length) finish(); }
    return st;
  }

  function range(pts) {
    if (pts.length < 10) return null;
    const xs = pts.map(p => p.x).sort((a, b) => a - b), ys = pts.map(p => p.y).sort((a, b) => a - b);
    const q = (arr, f) => arr[Math.floor((arr.length - 1) * f)];
    // 取 5%～95% 分位數再往內縮 8%，讓角落不用伸到極限才碰得到
    let x0 = q(xs, 0.05), x1 = q(xs, 0.95), y0 = q(ys, 0.05), y1 = q(ys, 0.95);
    const sx = (x1 - x0) * 0.08, sy = (y1 - y0) * 0.08;
    x0 += sx; x1 -= sx; y0 += sy; y1 -= sy;
    // 範圍太小（手幾乎沒動）就退回預設，避免游標超敏感
    if (x1 - x0 < 0.25 || y1 - y0 < 0.2) return null;
    return { x0, x1, y0, y1 };
  }

  function finish() {
    const swap = st.seen.L > st.seen.R;
    const size = st.sizes.length ? st.sizes.reduce((a, b) => a + b, 0) / st.sizes.length : null;
    const tips = [];
    if (size != null && size > SIZE_NEAR) tips.push("手離鏡頭太近了，往後退半步，手勢會更穩");
    if (size != null && size < SIZE_FAR) tips.push("手離鏡頭太遠了，往前站一點");
    const rate = st.frames ? st.hit / st.frames : 0;
    if (rate < 0.7) tips.push("手常常跟丟了：把面前的燈打開，別背對窗戶");
    st.result = {
      swap, rangeR: range(st.pts.R), rangeL: range(st.pts.L),
      handSize: size, trackRate: Math.round(rate * 100) / 100, tips, at: new Date().toISOString(),
    };
    if (!st.result.rangeR) delete st.result.rangeR;
    if (!st.result.rangeL) delete st.result.rangeL;
  }

  return {
    feed,
    get step() { return CAL_STEPS[Math.min(st.i, CAL_STEPS.length - 1)]; },
    get stepIndex() { return st.i; },
    get progress() { const s = CAL_STEPS[Math.min(st.i, CAL_STEPS.length - 1)]; return st.result ? 1 : st.t / s.secs; },
    get msg() { return st.msg; },
    get done() { return !!st.result; },
    get result() { return st.result; },
    get trail() { const s = CAL_STEPS[st.i]; return s?.id === "sweepL" ? st.pts.L : st.pts.R; },
  };
}
