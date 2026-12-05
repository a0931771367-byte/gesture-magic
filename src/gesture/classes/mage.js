// 忍者（原法師，職業 id 仍是 mage）：右手 ✌️ 預備 → 結印 → ✋ 施放。
//   火球 ✊、冰牆 👌 畫三角形、風刃 👌 畫橫線、落雷 👌 畫直線、隕石＝✊ 握住 METEOR_HOLD 秒自動施放（能量在遊戲層檢查）
//   （罐子 12/5：法師改忍者，☝️／👍 不再當印，避免和移動的 👍 閃避衝突）
// 印結成後可以握著等時機（ARMED_LIFE 秒內），右手跟丟超過 LOST_CLEAR 秒印就散掉。
// （第 2 輪審查拿掉了「放完招直接接印」的連段：放鬆時自然握拳會默默結成火球的印，造成誤放。）
import { triangleCenter, lineShape, pushTrail } from "../shapes.js";
import { fingerRatios, strictTwo } from "../classify.js";

export const MAGE_SPELLS = [
  { id: "fire", seals: ["fist"] },
  { id: "lightning", seals: ["vline"] },
  { id: "wind", seals: ["hline"] },
  { id: "ice", seals: ["tri"] },
];
const SEAL_TOKENS = new Set(["fist"]);
export const METEOR_HOLD = 2.5;   // ✊ 握住這麼久（從看到拳頭開始算）＝隕石
const READY = "two", CAST = "open";
// READY_HOLD：嚴格 ✌️ 要「穩穩停住」多久才進入預備（慢慢握拳時經過的 ✌️ 手指還在動，不算）
// SEAL_HOLD：印在去抖動之外再等的時間（第 3 輪從 0.1 降到 0.03，換手勢快也接得上）
export const READY_HOLD = 0.04, READY_STEADY = 0.2, SEAL_HOLD = 0.03, CAST_HOLD = 0.05;
export const TIMEOUT = 4, ARMED_LIFE = 8, LOST_CLEAR = 0.7, TOO_SHORT_WIN = 400;
// LAX_HOLD：沒比得很標準的 ✌️（一般分類是 ✌️，但手指沒完全伸直／收好）穩穩停這麼久也算預備
// ARMED_SWITCH：印結成後改比「接不下去」的印，要停這麼久才算（換手勢途中閃過的手形不會把印打掉）；算了就改結那個印
// UNDO_WIN：印結成後被過渡幀接成別的序列，之後這麼短時間內就 ✋，放出原本結成的招
// OPEN_CANCEL：預備後還沒結印、張手超過這麼久＝其實不是要出招（例如慢慢張手經過 ✌️），安靜取消預備
export const LAX_HOLD = 0.2, ARMED_SWITCH = 0.25, UNDO_WIN = 250, OPEN_CANCEL = 0.4;
const NAME = { fire: "火球", lightning: "落雷", wind: "風刃", ice: "冰牆", meteor: "隕石" };
export const TOKEN_ICON = { fist: "✊", point: "☝️", thumbup: "👍", tri: "🔺", hline: "➖", vline: "｜" };
const icons = arr => arr.map(t => TOKEN_ICON[t]).join("");

const startsWith = (arr, pre) => pre.length <= arr.length && pre.every((v, i) => arr[i] === v);
// seq 是不是 seals 的子序列（照順序、但中間少了幾個印）：回傳少掉的印，不是就回傳 null
function missingFrom(seals, seq) {
  const miss = []; let j = 0;
  for (const t of seals) { if (j < seq.length && seq[j] === t) j++; else if (j < seq.length) miss.push(t); }
  return j === seq.length && miss.length ? miss : null;
}

/** 法師下一步的提示句。mage.js（事件提示）和 gesture-hint（HUD）共用，同一個狀態只有一種說法。 */
export function mageStepText(c) {
  const next = (c.next || []).map(t => TOKEN_ICON[t]).join("／");
  if (c.armed === "fire") return c.meteorProgress > 0.15 ? `握緊！隕石 ${Math.round(c.meteorProgress * 100)}%……` : "火球的印結成了！✋ 張手放出去，繼續握拳 2.5 秒＝隕石";
  if (c.armed) return `${NAME[c.armed]}的印結成了！✋ 張手放出去`;
  return "預備！✊ 火球（握住＝隕石）　👌 畫橫線＝風刃　畫直線＝落雷　畫三角形＝冰牆";
}

export function createMage(spells = MAGE_SPELLS) {
  const s = {};
  const armed = () => spells.find(sp => sp.seals.length === s.seq.length && startsWith(sp.seals, s.seq)) || null;
  const candidates = () => spells.filter(sp => startsWith(sp.seals, s.seq));
  const nextTokens = () => [...new Set(candidates().filter(c => c.seals.length > s.seq.length).map(c => c.seals[s.seq.length]))];

  function clear(stage) {
    Object.assign(s, {
      stage, seq: [], t: 0, holdTok: null, holdT: 0, openT: 0, trail: [], pend: [], icePt: null, armedT: 0,
      run: null,        // 預備判定：{ t, r }（這段嚴格 ✌️ 開始時的手指伸直程度）
      block: null,      // 失敗退回預備後，手上還比著的那個印要先換掉才算（不然隕石失敗會接著變風刃）
      rawSeal: null,    // 最近看到的印（原始幀）：太短就張手時，告訴玩家「再停一下下」
      rawHist: [],      // 預備後、還沒結任何印時，原始幀依序看過的印：15Hz 比太快時抓出被吃掉的隕石前兩印
      lax: null,        // 寬鬆預備判定
      undo: null,       // { seq, t }：上一個已結成的序列（被過渡幀接走時可以還原）
    });
  }
  clear("idle");
  const state = () => ({ seq: s.seq, armed: armed()?.id || null, next: nextTokens() });

  // 失敗：結錯印只退回「預備」並清掉已結的印，不用重新比 ✌️
  let lastFailT = -1e9;
  function fail(ctx, reason, msg, backToReady = false) {
    const held = ctx.R.stable;
    // 同一次失誤只送一筆 fail（0.3 秒內接連的失敗只更新提示）
    if (ctx.now - lastFailT > 300) ctx.emit({ type: "fail", skill: "mage", reason });
    lastFailT = ctx.now;
    ctx.hint(msg, "fail");
    clear(backToReady ? "ready" : "idle");
    if (backToReady && SEAL_TOKENS.has(held)) s.block = held;
  }
  function add(ctx, tok) {
    const was = [...s.seq];
    // 第一個結成的印就是 👍，但原始幀依序看過 ✊、☝️：多半是隕石的前兩印被吃掉（15Hz 比太快），不要默默變成風刃
    if (!was.length && tok === "thumbup") {
      const h = s.rawHist, i = h.indexOf("fist");
      if (i >= 0 && h.indexOf("point", i) > i) { fail(ctx, "missed_seal", "✊☝️ 沒看清楚，從頭再比一次隕石的印（每個印停久一點點）", true); return; }
    }
    const wasArmed = armed();
    s.seq.push(tok);
    if (!candidates().length) {
      // 比太快漏掉某個印（例如隕石的 ✊ 或中間的 ☝️ 沒被看到）：說清楚是哪個印沒看到，不怪玩家接錯
      for (const sp of spells) {
        const miss = missingFrom(sp.seals, s.seq);
        if (miss) { fail(ctx, "missed_seal", `${icons(miss)} 沒看清楚，從頭再比一次${NAME[sp.id]}的印`, true); return; }
      }
      const what = was.length ? `${icons(was)} 後面不能接 ${TOKEN_ICON[tok]}` : `沒有 ${TOKEN_ICON[tok]} 這個印`;
      fail(ctx, "bad_seal", `${what}！重新比印`, true);
      return;
    }
    s.t = 0; s.armedT = 0; s.rawSeal = null; s.rawHist = [];
    s.undo = wasArmed ? { seq: was, t: ctx.now } : null;
    const a = armed();
    ctx.emit({ type: "seal", token: tok, seq: [...s.seq], armed: a ? a.id : null });
    ctx.hint(mageStepText(state()), "ok");
  }

  // 預備：嚴格 ✌️ 而且手指穩住 READY_HOLD 秒。手指伸直程度跟這段開始時差太多就重算。
  function trackReady(ctx, R) {
    const r = R.info ? fingerRatios(R.pts) : null;
    const tolL = READY_STEADY;   // 寬鬆路徑不隨幀間隔放寬：15Hz 放寬會把還在彎的手指當成穩住
    // 寬鬆路徑：一般分類的 ✌️ 穩穩停 LAX_HOLD 秒也算（慢慢握拳只會經過 1～2 幀）
    if (r && R.raw === READY) {
      if (!s.lax || r.some((v, i) => Math.abs(v - s.lax.r[i]) > tolL)) s.lax = { t: ctx.dt / 2, r }; else s.lax.t += ctx.dt;
      if (s.lax.t >= LAX_HOLD) return true;
    } else s.lax = null;
    if (!r || !strictTwo(r)) { s.run = null; return false; }
    // 容許的變化量照幀間隔放大（15Hz 兩幀之間手本來就動得比較多）
    const tol = READY_STEADY * Math.max(1, ctx.dt * 30);
    if (!s.run || r.some((v, i) => Math.abs(v - s.run.r[i]) > tol)) { s.run = { t: ctx.dt / 2, r, n: 1 }; return false; }
    s.run.t += ctx.dt; s.run.n++;
    return s.run.n >= 2 && s.run.t >= READY_HOLD;
  }

  function update(ctx) {
    const R = ctx.R;
    if (s.stage === "ready" && armed()) {
      s.armedT += ctx.dt;
      if (s.armedT > ARMED_LIFE) { fail(ctx, "timeout", "印撐太久散掉了！再比 ✌️ 重新預備"); return; }
    }
    if (!R.present) {
      if (s.stage === "idle") { s.run = null; return; }
      s.pend = [];
      if (armed()) { if (R.lostT > LOST_CLEAR) fail(ctx, "hand_lost", "右手跟丟了，印散掉了！手舉回來，再比 ✌️ 重新預備"); }
      else if ((s.t += ctx.dt) > TIMEOUT) {
        // 還沒結任何印：跟手在畫面中一樣，安靜回到待機
        if (s.seq.length) fail(ctx, "hand_lost", "右手跟丟了，印散掉了！手舉回來，再比 ✌️ 重新預備"); else clear("idle");
      }
      return;
    }
    const g = R.stable;
    if (s.stage === "idle") {
      if (trackReady(ctx, R)) { clear("ready"); ctx.emit({ type: "ready" }); ctx.hint(mageStepText(state()), "ok"); }
      return;
    }
    const canDraw = !s.seq.length && !s.trail.length ? !armed() : s.trail.length > 0;
    // 還在結印：TIMEOUT 秒沒進展就靜靜回到待機（手還比著 ✌️ 表示在等時機，不算）
    if (!armed() && g !== READY && g !== "pinch") s.t += ctx.dt; else if (!armed()) s.t = 0;
    // 👌 捏住＝畫三角形（只有還沒結任何印時才算；結印途中的 👌 是換手勢的過渡，不理它）
    if (g === "pinch") {
      if (!canDraw) return;
      if (s.pend.length) { for (const p of s.pend) pushTrail(s.trail, p); s.pend = []; }
      // 放開捏合的那一兩幀（原始幀已經不是 👌、拇指食指分開）不記：免得最後一點跳開，封不了口
      if (R.trailPinch) pushTrail(s.trail, R.pinchPt);
      s.holdTok = null; s.holdT = 0; s.openT = 0;
      return;
    }
    // 還沒確認成 👌 的捏合幀先記下來，確認後補進軌跡
    if (canDraw && R.trailPinch) s.pend.push(R.pinchPt); else s.pend = [];
    if (s.trail.length) {
      const pts = s.trail; s.trail = [];
      const c = triangleCenter(pts);
      if (!c) {
        const ln = lineShape(pts);
        if (ln) { add(ctx, ln.dir === "h" ? "hline" : "vline"); if (g !== CAST) return; }
        else { if (pts.length > 4) fail(ctx, "bad_shape", "看不出形狀：橫線＝風刃、直線＝落雷、三角形＝冰牆，捏住再畫一次", true); return; }
      } else { s.icePt = { x: c.x, y: c.y }; add(ctx, "tri"); }
      // 放開捏合的這一幀已經是 ✋：直接往下做出招判定，冰牆不會比別的招慢一幀
      if (g !== CAST) return;
    }
    if (s.stage === "ready" && !s.seq.length && SEAL_TOKENS.has(R.raw) && s.rawHist.at(-1) !== R.raw) s.rawHist.push(R.raw);
    if (SEAL_TOKENS.has(R.raw) && !s.seq.length && R.raw !== s.block) {
      if (s.rawSeal?.tok === R.raw) { s.rawSeal.n++; s.rawSeal.t = ctx.now; } else s.rawSeal = { tok: R.raw, n: 1, t: ctx.now };
    }
    if (g === CAST) {
      s.openT += ctx.dt;
      // 浮點容差：20Hz 時 0.05 秒剛好是一幀，幀間隔短 1ms 不該多等一幀
      if (s.openT >= CAST_HOLD - 0.005) {
        let a = armed();
        // 印結成後被換手勢的過渡幀接成別的序列，緊接著就 ✋：放出原本結成的招
        if (!a && s.undo && ctx.now - s.undo.t < UNDO_WIN) { s.seq = s.undo.seq; s.undo = null; a = armed(); }
        if (!a) {
          if (s.seq.length) fail(ctx, "incomplete", `印還沒結完，再比 ${nextTokens().map(t => TOKEN_ICON[t]).join("／")}`, true);
          // 印比了但太短就張手：給回饋，不要讓玩家覺得「比了沒反應」
          else if (s.rawSeal && s.rawSeal.n >= 2 && ctx.now - s.rawSeal.t < TOO_SHORT_WIN) fail(ctx, "seal_too_short", `${TOKEN_ICON[s.rawSeal.tok]} 再停一下下，看到印結成再張手`, true);
          else if (s.block) { if (s.openT - ctx.dt < CAST_HOLD) ctx.hint(`${TOKEN_ICON[s.block]} 換個手勢再比一次`, "fail"); }
          // 預備後還沒結印就張手：短暫張手當作還在想；張著超過 OPEN_CANCEL＝不是要出招，安靜取消預備
          if (!s.seq.length && s.openT > OPEN_CANCEL) clear("idle");
          return;
        }
        const aim = a.id === "ice" && s.icePt ? s.icePt : R.palm;
        ctx.cast(a.id, { aim, latencyMs: ctx.now - R.rawT });
        clear("idle");
      }
      return;
    }
    s.openT = 0;
    if (s.block && g !== s.block && g !== "none") s.block = null;
    if (SEAL_TOKENS.has(g) && g !== s.block) {
      if (g === s.holdTok) s.holdT += ctx.dt; else { s.holdTok = g; s.holdT = 0; }
      const last = s.seq[s.seq.length - 1];
      if (g !== last) {
        const a = armed();
        if (a && !nextTokens().includes(g)) {
          // 印結成後改比接不下去的印：漏印（例如 ✊ 後直接 👍）馬上提示；其他要停 ARMED_SWITCH 秒，算了就改結那個印
          // 漏印只在「剛結成就接」時才算（印結成停超過 0.3 秒＝玩家是刻意結的，接下來比別的印是改變主意）
          const missed = s.armedT < 0.3 && spells.some(sp => missingFrom(sp.seals, [...s.seq, g]));
          const keepMeteor = s.seq[0] === "fist" && g === "thumbup";   // ✊ 後直接 👍：一定是隕石漏了 ☝️
          if (missed || keepMeteor) { if (s.holdT >= SEAL_HOLD) add(ctx, g); }
          else if (s.holdT >= ARMED_SWITCH) {
            if (spells.some(sp => sp.seals[0] === g)) { s.seq = []; add(ctx, g); } else add(ctx, g);
          }
        } else if (s.holdT >= SEAL_HOLD) add(ctx, g);
      }
    } else if (g !== "none") { s.holdTok = null; s.holdT = 0; }
    // 隕石：火球的印結成後繼續握拳，從看到拳頭起滿 METEOR_HOLD 秒自動施放
    if (armed()?.id === "fire" && g === "fist" && s.holdTok === "fist" && s.holdT >= METEOR_HOLD) {
      ctx.cast("meteor", { aim: R.palm, latencyMs: ctx.now - R.rawT });
      clear("idle");
      return;
    }
    if (s.stage !== "idle" && !armed() && s.t > TIMEOUT) {
      if (s.seq.length) fail(ctx, "timeout", "太久沒比下一個印，印散掉了！再比 ✌️ 重新預備");
      else clear("idle");   // 還沒結任何印：安靜回到待機，不送失敗
    }
  }

  return {
    id: "mage",
    update,
    reset() { clear("idle"); },
    // 印結成時 ✋ 只要 2 幀就確認；結隕石途中的下一個印也只要 2 幀，比快一點也接得上。
    // 預備階段的 👌 要 3 幀、90ms 才算：✌️→✊、✊→✋ 換手勢時常常閃過 1～2 幀像 👌 的手形
    fast: () => {
      if (s.stage !== "ready") return null;
      const pinch = { ms: 90, n: 3 };
      if (armed()) return { open: 2, pinch };
      if (s.seq.length) return { fist: 2, pinch };
      return { pinch };
    },
    state: () => ({
      stage: s.stage, seq: [...s.seq], armed: armed()?.id || null,
      candidates: s.stage === "ready" ? candidates().map(c => c.id) : [],
      next: s.stage === "ready" ? nextTokens() : [],
      readyProgress: s.run ? Math.min(1, s.run.t / READY_HOLD) : 0,
      sealProgress: Math.min(1, s.holdT / SEAL_HOLD), holdTok: s.holdTok,
      meteorProgress: armed()?.id === "fire" && s.holdTok === "fist" ? Math.min(1, s.holdT / METEOR_HOLD) : 0,
      timeLeft: s.stage === "ready" && !armed() ? Math.max(0, TIMEOUT - s.t) : null,
      armedLeft: armed() ? Math.max(0, ARMED_LIFE - s.armedT) : null,
      drawing: s.trail.length > 0,
      trail: s.trail,
    }),
  };
}
