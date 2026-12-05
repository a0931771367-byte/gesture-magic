// 牧師：🙏 雙手合十。兩掌相貼、指尖朝上，雙手手腕距離小於一個手掌寬，維持 holdTime 秒（預設 0.4）→ 聖光環。
// 只看原始關鍵點（不等去抖動）。維持合十不會連發：放開（雙手分開）後才能再放下一次。
// 跟忍者的 🔺（捏住畫三角形，單手軌跡）不會混：合十要兩隻手、四指伸直、手腕貼近。
import { dist, handSize, fingerRatios } from "../classify.js";

export const PRAY_HOLD = 0.4;
// EXT：四指伸直程度（指尖離手腕 ÷ 第二關節離手腕）；UP：中指方向和正上方的夾角 cos 下限（約 45°）
// WRIST：手腕距離 < 幾個手掌寬；TIPS：兩手中指指尖距離 < 幾個手長；KEEP：雙手短暫追丟幾秒內不中斷
const EXT = 1.12, UP = 0.7, WRIST = 1.0, TIPS = 0.6, KEEP = 0.15, RELEASE = 0.12;

// 合十時手掌是側面朝鏡頭，食指根到小指根會被壓扁：用「手長 × 0.8」當手掌寬的下限
const palmWidth = P => Math.max(dist(P[5], P[17]), handSize(P) * 0.8);
function upright(P) {
  const r = fingerRatios(P);
  if (r.filter(v => v > EXT).length < 3) return false;          // 至少三根手指伸直（側面合十時小指常被擋住）
  const dx = (P[12].x - P[0].x) * (640 / 480), dy = P[0].y - P[12].y; // 影像 y 往下：指尖在手腕上方 dy>0
  const L = Math.hypot(dx, dy) || 1e-3;
  return dy / L > UP;
}

/** 這一幀兩隻手是否合十。回傳 null 或 { x, y }（兩手中間，正規化座標）。 */
export function prayPose(L, R) {
  if (!L || !R) return null;
  if (!upright(L) || !upright(R)) return null;
  const pw = (palmWidth(L) + palmWidth(R)) / 2, hs = (handSize(L) + handSize(R)) / 2;
  if (dist(L[0], R[0]) > pw * WRIST) return null;
  if (dist(L[12], R[12]) > hs * TIPS) return null;
  return { x: (L[9].x + R[9].x) / 2, y: (L[9].y + R[9].y) / 2 };
}

export function createPriest() {
  const s = { t: 0, lost: 0, fired: false, apart: 0, hold: PRAY_HOLD, progress: 0, cdLeft: 0, waiting: false };
  const reset = () => { s.t = 0; s.lost = 0; s.fired = false; s.apart = 0; s.progress = 0; };

  function update(ctx) {
    const pose = ctx.L.present && ctx.R.present ? prayPose(ctx.L.pts, ctx.R.pts) : null;
    if (!pose) {
      s.lost += ctx.dt;
      if (s.fired) { s.apart += ctx.dt; if (s.apart >= RELEASE) { s.fired = false; s.t = 0; } }
      else if (s.lost > KEEP && s.t > 0) { s.t = 0; s.progress = 0; ctx.emit({ type: "charge", skill: "holy", power: 0 }); }
      return;
    }
    s.lost = 0; s.apart = 0;
    if (s.fired) return;
    s.t += ctx.dt;
    s.progress = Math.min(1, s.t / s.hold);
    ctx.emit({ type: "charge", skill: "holy", power: s.progress });
    // 第 8 輪：合十完成但聖光環還在冷卻 → 合著的手保持住，冷卻快好（≤0.15 秒，遊戲會預輸入）就自動放，不吃掉這次合十
    s.waiting = s.t >= s.hold && s.cdLeft > 0.15;
    if (s.waiting) { s.cdLeft = Math.max(0, s.cdLeft - ctx.dt); return; }
    if (s.t >= s.hold) {
      ctx.cast("holy", { aim: ctx.R.palm, latencyMs: s.hold * 1000 });
      ctx.emit({ type: "charge", skill: "holy", power: 0 });
      s.fired = true; s.t = 0; s.progress = 0;
    }
  }

  return {
    id: "priest", update, reset,
    fast: () => null,
    tune(p) { if (p?.holdTime > 0) s.hold = Math.max(0.12, p.holdTime); if (p?.cdLeft != null) s.cdLeft = p.cdLeft; },
    state: () => ({ joined: s.lost < KEEP + RELEASE, waiting: s.waiting, cdLeft: s.cdLeft, praying: s.t > 0, prayProgress: s.progress, holdTime: s.hold }),
  };
}
