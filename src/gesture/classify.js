// 手形分類：只看 21 個關鍵點，純函式，不碰 DOM／three。
// 座標是 MediaPipe 原始座標（0..1，未鏡像）。攝影機固定 640×480，x 要乘長寬比才是等比例距離。

export const AR = 640 / 480;

export const dist = (a, b) =>
  Math.hypot((a.x - b.x) * AR, a.y - b.y, ((a.z || 0) - (b.z || 0)) * AR);

// 手指伸直：指尖離手腕比第二關節離手腕遠 12% 以上
export const extended = (lm, tip, pip) => dist(lm[0], lm[tip]) > dist(lm[0], lm[pip]) * 1.12;

// 手的大小：手腕到中指根部。用來把所有距離正規化，手離鏡頭遠近都一樣判斷
export const handSize = lm => dist(lm[0], lm[9]) || 1e-3;

// 四指的伸直程度：指尖離手腕 ÷ 第二關節離手腕（伸直約 1.35，完全彎起約 0.5～0.8）
export const fingerRatios = lm => [[8, 6], [12, 10], [16, 14], [20, 18]].map(([t, p]) => dist(lm[0], lm[t]) / (dist(lm[0], lm[p]) || 1e-3));
// 法師「預備」用的嚴格 ✌️：食指、中指要真的伸直，無名指、小指要真的彎起來。
// 一般分類的 1.12 太寬：慢慢握拳時手指依序彎下，會經過半彎的 ✌️。
export const STRICT_EXT = 1.25, STRICT_CURL = 0.9;
export const strictTwo = r => r[0] > STRICT_EXT && r[1] > STRICT_EXT && r[2] < STRICT_CURL && r[3] < STRICT_CURL;

export const GESTURES = ["open", "fist", "point", "two", "three", "pinch", "thumbup", "thumbdown", "other", "none"];

export const LABEL = {
  pinch: "捏住", open: "張開", point: "比 1", two: "比 2", three: "比 3", fist: "握拳",
  thumbup: "比讚", thumbdown: "拇指朝下", other: "…", none: "—",
};

export const ICON = {
  pinch: "👌", open: "✋", point: "☝️", two: "✌️", three: "3️⃣", fist: "✊",
  thumbup: "👍", thumbdown: "👎", tri: "🔺", other: "…", none: "—",
};

// 捏合有遲滯：小於 0.30 進入、大於 0.48 才放開，避免邊界抖動
export const PINCH_IN = 0.3, PINCH_OUT = 0.48, PINCH_REACH = 1.0;

/**
 * 分類一隻手。
 * @param {Array<{x,y,z}>} lm 21 個關鍵點
 * @param {boolean} wasPinching 上一幀是否捏住（遲滯用）
 * @returns {{g:string, size:number, pinching:boolean, pinchRatio:number}}
 */
export function classify(lm, wasPinching = false) {
  const size = handSize(lm);
  const pinchRatio = dist(lm[4], lm[8]) / size;
  // 食指要伸出去一段（指尖離手腕 > 1 個手長）才算捏合：握拳時拇指常碰到縮在掌心的食指尖，
  // 原型會把這種握拳誤判成 👌。
  const indexReach = dist(lm[0], lm[8]) / size;
  let pinching = wasPinching;
  if (!pinching && pinchRatio < PINCH_IN && indexReach > PINCH_REACH) pinching = true;
  else if (pinching && (pinchRatio > PINCH_OUT || indexReach < PINCH_REACH * 0.9)) pinching = false;

  const idx = extended(lm, 8, 6), mid = extended(lm, 12, 10), ring = extended(lm, 16, 14), pky = extended(lm, 20, 18);
  const thumbOut = dist(lm[4], lm[9]) / size > 0.85;
  const thumbDy = (lm[4].y - lm[2].y) / size; // 負＝朝上

  let g = "other";
  if (pinching) g = "pinch";
  else if (idx && mid && ring && pky) g = "open";
  else if (idx && mid && ring && !pky) g = "three";
  else if (idx && mid && !ring && !pky) g = "two";
  else if (idx && !mid && !ring && !pky) g = "point";
  else if (!idx && !mid && !ring && !pky)
    g = thumbOut && thumbDy < -0.55 ? "thumbup" : thumbOut && thumbDy > 0.55 ? "thumbdown" : "fist";
  return { g, size, pinching, pinchRatio };
}

/**
 * 選卡用的數手指。接受幾種常見比法：
 *   1：☝️　2：✌️　3：食中無名（🤟 以外的三指）、拇指＋食指＋中指、👌 型的 3（拇指扣食指、其他三指伸直）
 * 拇指＋食指在台灣是「8」，不算 2。回傳 0 表示不是 1～3。
 */
export function countFingers(lm) {
  const size = handSize(lm);
  const idx = extended(lm, 8, 6), mid = extended(lm, 12, 10), ring = extended(lm, 16, 14), pky = extended(lm, 20, 18);
  const thumbOut = dist(lm[4], lm[9]) / size > 0.85;
  const okPinch = dist(lm[4], lm[8]) / size < PINCH_OUT;
  if (okPinch && mid && ring && pky) return 3;           // 👌 型的 3
  if (pky) return 0;
  if (idx && mid && ring) return 3;
  // 拇指＋食指＋中指：拇指要明顯張開（> 1 個手長），避免 ✌️ 拇指沒收好被當成 3
  if (idx && mid && dist(lm[4], lm[9]) / size > 1.0) return 3;
  if (idx && mid) return 2;
  if (idx && !thumbOut) return 1;
  return 0;
}
