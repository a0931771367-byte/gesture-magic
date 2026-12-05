// 牧師：🙏 雙手合十。兩掌相貼、指尖朝上，雙手手腕距離小於一個手掌寬，維持 holdTime 秒（預設 0.4）→ 聖光環。
// 只看原始關鍵點（不等去抖動）。維持合十不會連發：放開（雙手分開）後才能再放下一次。
// 跟忍者的 🔺（捏住畫三角形，單手軌跡）不會混：合十要兩隻手、四指伸直、手腕貼近。
import { dist, handSize, fingerRatios } from "../classify.js";

export const PRAY_HOLD = 0.4;
// v3.14 聖光矛（pray_push）：合十成立後 PUSH_WINDOW 秒內雙手往鏡頭推（手變大 ≥ PUSH_GROW）＝聖光矛；
// 聖光環至少等 MIN_HOLY 秒；已經開始推（手變大 ≥ PUSH_START）就先不放聖光環，等推完。
const PUSH_WINDOW = 0.7, PUSH_GROW = 1.25, PUSH_START = 1.08, MIN_HOLY = 0.25;
// 第 10 輪：推之前要先真的合十 PUSH_MIN_JOIN 秒；推的時候每隻手至少三指伸直；聖光矛冷卻中最多等 LANCE_WAIT 秒，收手或手形不對就取消（不放任何招）
const PUSH_MIN_JOIN = 0.15, LANCE_WAIT = 0.6;
// 第 11 輪：推掌窗口改從「開始推」起算（PUSH_WINDOW）；合十後 START_WINDOW 秒內開始推都算；手變大持續 PUSH_CONFIRM 秒才算開始推（濾掉抖動）。
// 開始推之後就不會改放聖光環：推不夠遠或縮回 → 取消並提示。推的途中改看手形（雙手靠近、張開），不看合十姿勢。
const START_WINDOW = 0.8, PUSH_CONFIRM = 0.06;
// EXT：四指伸直程度（指尖離手腕 ÷ 第二關節離手腕）；UP：中指方向和正上方的夾角 cos 下限（約 45°）
// WRIST：手腕距離 < 幾個手掌寬；TIPS：兩手中指指尖距離 < 幾個手長；KEEP：雙手短暫追丟幾秒內不中斷
const EXT = 1.12, UP = 0.7, WRIST = 1.0, TIPS = 0.6, KEEP = 0.15, RELEASE = 0.12;

// 合十時手掌是側面朝鏡頭，食指根到小指根會被壓扁：用「手長 × 0.8」當手掌寬的下限
const handsClose = (L, R) => dist(L[0], R[0]) < 2 * (palmWidth(L) + palmWidth(R)) / 2;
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
  const s = { t: 0, lost: 0, fired: false, apart: 0, hold: PRAY_HOLD, progress: 0, cdLeft: 0, lanceCd: 0, waiting: false, size0: 0, grow: 1, lance: false, age: 0, waitT: 0, lanceWait: false, pushT: -1, pushHold: 0, growRate: 0, maxGrow: 1, raw: [], sm: 0, base: [] };
  const clearPush = () => { s.committed = false; s.over = 0; s.bad = 0; s.holyAfter = 0; s.startUntil = 0; s.size0 = 0; s.grow = 1; s.growRate = 0; s.pushT = -1; s.pushHold = 0; s.maxGrow = 1; s.base = []; s.lanceWait = false; s.waitT = 0; };
  const reset = () => { s.t = 0; s.lost = 0; s.fired = false; s.apart = 0; s.progress = 0; s.age = 0; clearPush(); s.raw = []; s.sm = 0; };
  const openish = (P) => fingerRatios(P).filter((v) => v > EXT).length >= 3;
  function cancel(ctx, why) { s.fired = true; s.t = 0; s.progress = 0; clearPush(); ctx.emit({ type: "charge", skill: "holy", power: 0 }); ctx.emit({ type: "charge", skill: "lance", power: 0, cancelled: true }); if (why) ctx.hint(why, "fail"); }
  const bothSize = (ctx) => (handSize(ctx.L.pts) + handSize(ctx.R.pts)) / 2;
  // 第 11 輪複審：MediaPipe 的手部大小每幀有 2–4% 雜訊 → 三幀中位數＋EMA 平滑後才拿來判斷推掌
  function smooth(ctx) {
    s.raw.push(bothSize(ctx)); if (s.raw.length > 3) s.raw.shift();
    const med = [...s.raw].sort((a, b) => a - b)[s.raw.length >> 1];
    s.sm = s.sm ? s.sm + (med - s.sm) * 0.5 : med;
    return s.sm;
  }
  // 合十剛成立時手還在調整（指尖調正會讓手變長）：基準用頭 BASE_T 秒的中位數，之後還沒推之前只往下修
  const BASE_T = 0.12, NOT_PUSH_MAX = 1.17;
  function rebase() { s.committed = false; s.size0 = s.sm; s.grow = 1; s.growRate = 0; s.pushT = -1; s.pushHold = 0; s.maxGrow = 1; }
  function fireLance(ctx) {
    ctx.cast("lance", { aim: ctx.R.palm, latencyMs: s.t * 1000 });
    ctx.emit({ type: "charge", skill: "holy", power: 0 }); ctx.emit({ type: "charge", skill: "lance", power: 0, fired: true });
    s.fired = true; s.t = 0; s.progress = 0; s.lance = true; s.age = 0; clearPush();
  }

  function update(ctx) {
    const pose = ctx.L.present && ctx.R.present ? prayPose(ctx.L.pts, ctx.R.pts) : null;
    s.lanceCd = Math.max(0, s.lanceCd - ctx.dt);
    if (s.size0 && !s.fired) s.age += ctx.dt;
    const both = ctx.L.present && ctx.R.present, close = both && handsClose(ctx.L.pts, ctx.R.pts), shapeOk = close && openish(ctx.L.pts) && openish(ctx.R.pts);
    const wasGone = (s.goneT || 0) > 0.05; s.goneT = both ? 0 : (s.goneT || 0) + ctx.dt;
    const sm = both ? smooth(ctx) : s.sm;   // 追丟的幀不更新（不清掉歷史）
    if (s.lanceWait && !s.size0) s.lanceWait = false;   // 第 11 輪：選單／暫停 reset 後不准殘留
    if (s.lanceWait) {   // 聖光矛冷卻中、手推著：最多等 LANCE_WAIT 秒；收手或手形不對就取消
      s.waitT += ctx.dt;
      ctx.emit({ type: "charge", skill: "lance", power: 1, waiting: true, cd: s.lanceCd });
      const g = shapeOk ? sm / s.size0 : 0;
      if (!shapeOk || g < 1.04) { cancel(ctx); return; }
      if (s.lanceCd <= 0.15) { fireLance(ctx); return; }
      if (s.waitT > LANCE_WAIT) { cancel(ctx, "聖光矛還在冷卻，先放下手休息"); return; }
      return;
    }
    if (s.pushT >= 0) {   // 已經開始推：只看推得夠不夠遠
      s.pushT += ctx.dt;
      if (!shapeOk) s.bad = (s.bad || 0) + ctx.dt; else s.bad = 0;
      if (!shapeOk && s.bad <= 0.1) return;   // 第 11 輪複審：推掌途中追丟或手形誤判 2–3 幀（動態模糊）先寬限，grow 維持不動
      if (!shapeOk) {
        if (!both) { cancel(ctx); return; }   // 手不見了：不提示
        // 推到一半放下手／分開：多半是推不夠遠；雙手還靠在一起但沒張開才是手形問題
        if (close) cancel(ctx, "推的時候雙手要張開");
        else cancel(ctx, s.maxGrow >= 1.1 ? "再往鏡頭推多一點，才會射出聖光矛" : null);
        return;
      }
      const g0 = s.grow; s.grow = sm / s.size0; s.maxGrow = Math.max(s.maxGrow, s.grow);
      s.growRate = 0.6 * s.growRate + 0.4 * ((s.grow - g0) / Math.max(ctx.dt, 1e-3));
      const pp = Math.min(1, Math.max(0, (s.grow - 1) / (PUSH_GROW - 1)));
      const rn = s.raw.length, rawOk = rn >= 2 && s.raw[rn - 1] / s.size0 >= 1.3 && s.raw[rn - 2] / s.size0 >= 1.3;
      const willFire = (s.grow >= PUSH_GROW && (s.over || 0) >= 1) || rawOk;   // 這一幀就會射出：不另外發「開始推」（避免兩個音疊在一起）
      const commit = !s.committed && !willFire && s.maxGrow >= NOT_PUSH_MAX; if (commit) s.committed = true;   // 推掌確定（不會再回到合十）
      ctx.emit({ type: "charge", skill: "lance", power: pp, committed: commit });
      s.over = s.grow >= PUSH_GROW ? (s.over || 0) + 1 : 0; if (rawOk) s.over = 2;
      if (s.over >= 2) {   // 連續兩幀超過才算推到（單幀雜訊不算）
        if (s.lanceCd <= 0.15) { fireLance(ctx); return; }
        s.lanceWait = true; s.waitT = 0; return;
      }
      // 只長了一點就停住或縮回（手勢調整、身體微晃）：不是推，回到合十（保留合十時間，重新抓基準）
      if (s.maxGrow < NOT_PUSH_MAX && (s.grow < 1.04 || (s.pushT > 0.2 && s.growRate < 0.2))) { const hes = s.maxGrow >= 1.08; rebase(); if (hes) { s.holyAfter = s.age + 0.2; s.startUntil = Math.max(START_WINDOW, s.age + 0.4); } ctx.emit({ type: "charge", skill: "lance", power: 0 }); }   // 猶豫推：光矛條出現過 → 聖光環再等 0.2 秒，期間還能重新推
      else if (s.grow < 1.03 || s.pushT > PUSH_WINDOW) { cancel(ctx, "再往鏡頭推多一點，才會射出聖光矛"); return; }
      else return;
    }
    if (!s.fired && s.size0 && s.age > BASE_T && s.age <= (s.startUntil || START_WINDOW) && s.t >= PUSH_MIN_JOIN && shapeOk) {
      const g0 = s.grow; s.grow = sm / s.size0;
      s.growRate = 0.6 * s.growRate + 0.4 * ((s.grow - g0) / Math.max(ctx.dt, 1e-3));   // 手變大的速度（平滑），用來判斷「正要推」
      { const rn = s.raw.length; if (rn >= 2 && s.raw[rn - 1] / s.size0 >= 1.3 && s.raw[rn - 2] / s.size0 >= 1.3 && s.grow >= 1.12) { if (s.lanceCd <= 0.15) { fireLance(ctx); return; } s.pushT = 0.1; s.maxGrow = s.grow; s.lanceWait = true; s.waitT = 0; return; } }
      if (s.grow >= PUSH_START) { s.pushHold += ctx.dt; if (s.pushHold >= PUSH_CONFIRM) { s.pushT = s.pushHold; s.maxGrow = s.grow; return; } }
      else if (s.grow < 1.04) s.pushHold = 0;
      else s.pushHold = Math.max(0, s.pushHold - ctx.dt);   // 遲滯：1.04–1.08 之間慢慢扣，不一次歸零
      if (s.pushHold === 0 && s.grow < 1) { s.size0 = sm; s.grow = 1; }   // 還沒推之前：手變小 → 基準直接往下修
      else if (s.pushHold === 0 && s.grow < PUSH_START && Math.abs(s.growRate) < 0.15) s.size0 += (sm - s.size0) * Math.min(1, ctx.dt / 0.25);   // 手停在稍大一點的位置（調正、微傾）→ 基準慢慢跟上
    } else if (s.size0 && !shapeOk) { s.grow = 1; s.pushHold = 0; }
    if (!pose) {
      s.lost += ctx.dt;
      if (s.fired) { s.apart += ctx.dt; if (s.apart >= RELEASE) { s.fired = false; s.t = 0; } }
      else if (s.lost > KEEP && (s.t > 0 || s.size0)) { s.t = 0; s.progress = 0; s.age = 0; clearPush(); ctx.emit({ type: "charge", skill: "holy", power: 0 }); }   // 第 9 輪：合十中斷要連起始大小一起清
      return;
    }
    s.lost = 0; s.apart = 0;
    if (s.fired) return;
    if (!s.size0) { if (wasGone || !s.sm) { s.raw = [bothSize(ctx)]; s.sm = s.raw[0]; } s.size0 = s.sm; s.base = [s.sm]; s.grow = 1; s.growRate = 0; s.lance = false; s.age = 0; }
    else if (s.age <= BASE_T) { s.base.push(sm); s.size0 = [...s.base].sort((a, b) => a - b)[s.base.length >> 1]; }
    s.t += ctx.dt;
    s.progress = Math.min(1, s.t / s.hold);
    ctx.emit({ type: "charge", skill: "holy", power: s.progress });
    // 第 8 輪：合十完成但聖光環還在冷卻 → 合著的手保持住，冷卻快好（≤0.15 秒，遊戲會預輸入）就自動放
    const rawGrow = s.raw.length ? s.raw[s.raw.length - 1] / s.size0 : 1;   // 原始值只拿來「延後」聖光環一兩幀（平滑有延遲），不拿來判定推掌
    const pushing = s.pushHold > 0 || s.age < (s.holyAfter || 0) || (s.age <= (s.startUntil || START_WINDOW) && (rawGrow > 1.03 || (s.grow > 1.02 && s.growRate > 0.5)));   // 手正在變大：先別放聖光環
    if (pushing || s.t < MIN_HOLY) return;
    s.waiting = s.t >= s.hold && s.cdLeft > 0.15;
    if (s.waiting) { s.cdLeft = Math.max(0, s.cdLeft - ctx.dt); return; }
    if (s.t >= s.hold) {
      ctx.cast("holy", { aim: ctx.R.palm, latencyMs: s.hold * 1000 });
      ctx.emit({ type: "charge", skill: "holy", power: 0, cast: true });
      s.fired = true; s.t = 0; s.progress = 0; s.lance = false; s.age = 0; clearPush();
    }
  }

  return {
    id: "priest", update, reset,
    fast: () => null,
    tune(p) { if (p?.holdTime > 0) s.hold = Math.max(0.12, p.holdTime); if (p?.cdLeft != null) s.cdLeft = p.cdLeft; if (p?.lanceCd != null) s.lanceCd = p.lanceCd; },
    state: () => ({ joined: s.lost < KEEP + RELEASE, waiting: s.waiting, cdLeft: s.cdLeft, praying: s.t > 0, prayProgress: s.progress, holdTime: s.hold, pushing: s.pushT >= 0 || (s.grow >= PUSH_START && s.t > 0), pushProgress: Math.min(1, Math.max(0, (s.grow - 1) / (PUSH_GROW - 1))), lanceWait: s.lanceWait, lanceCd: s.lanceCd }),
  };
}
