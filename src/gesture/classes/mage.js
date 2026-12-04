// 法師：右手 ✌️ 預備 → 結印 → ✋ 施放。
//   火球 ✊、落雷 ☝️、風刃 👍、冰牆 👌 在空中畫三角形、隕石 ✊→☝️→👍（能量在遊戲層檢查）
// 印結成後可以握著等時機（ARMED_LIFE 秒內），右手跟丟超過 LOST_CLEAR 秒印就散掉。
// （第 2 輪審查拿掉了「放完招直接接印」的連段：放鬆時自然握拳會默默結成火球的印，造成誤放。）
import { triangleCenter, pushTrail } from "../shapes.js";
import { fingerRatios, strictTwo } from "../classify.js";

export const MAGE_SPELLS = [
  { id: "fire", seals: ["fist"] },
  { id: "lightning", seals: ["point"] },
  { id: "wind", seals: ["thumbup"] },
  { id: "ice", seals: ["tri"] },
  { id: "meteor", seals: ["fist", "point", "thumbup"] },
];
const SEAL_TOKENS = new Set(["fist", "point", "thumbup"]);
const READY = "two", CAST = "open";
// READY_HOLD：嚴格 ✌️ 要「穩穩停住」多久才進入預備（慢慢握拳時經過的 ✌️ 手指還在動，不算）
// SEAL_HOLD：印在去抖動之外再等的時間（第 3 輪從 0.1 降到 0.03，換手勢快也接得上）
export const READY_HOLD = 0.04, READY_STEADY = 0.2, SEAL_HOLD = 0.03, CAST_HOLD = 0.05;
export const TIMEOUT = 4, ARMED_LIFE = 8, LOST_CLEAR = 0.7, TOO_SHORT_WIN = 400;
const NAME = { fire: "火球", lightning: "落雷", wind: "風刃", ice: "冰牆", meteor: "隕石" };
export const TOKEN_ICON = { fist: "✊", point: "☝️", thumbup: "👍", tri: "🔺" };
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
  if (c.armed) return `${NAME[c.armed]}的印結成了！✋ 張手放出去${next ? `，或再比 ${next} 變隕石` : ""}`;
  if (c.seq?.length) return `${icons(c.seq)} 結好了！再比 ${next}，隕石就來了！`;
  return "預備！比出招式的印：✊ 火球　☝️ 落雷　👍 風刃　👌 畫三角形＝冰牆";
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
    });
  }
  clear("idle");
  const state = () => ({ seq: s.seq, armed: armed()?.id || null, next: nextTokens() });

  // 失敗：結錯印只退回「預備」並清掉已結的印，不用重新比 ✌️
  function fail(ctx, reason, msg, backToReady = false) {
    const held = ctx.R.stable;
    ctx.emit({ type: "fail", skill: "mage", reason });
    ctx.hint(msg, "fail");
    clear(backToReady ? "ready" : "idle");
    if (backToReady && SEAL_TOKENS.has(held)) s.block = held;
  }
  function add(ctx, tok) {
    const was = [...s.seq];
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
    s.t = 0; s.armedT = 0; s.rawSeal = null;
    const a = armed();
    ctx.emit({ type: "seal", token: tok, seq: [...s.seq], armed: a ? a.id : null });
    ctx.hint(mageStepText(state()), "ok");
  }

  // 預備：嚴格 ✌️ 而且手指穩住 READY_HOLD 秒。手指伸直程度跟這段開始時差太多就重算。
  function trackReady(ctx, R) {
    const r = R.info ? fingerRatios(R.pts) : null;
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
      if (armed()) { if (R.lostT > LOST_CLEAR) fail(ctx, "hand_lost", "右手跟丟了，印散掉了！"); }
      else if ((s.t += ctx.dt) > TIMEOUT) {
        // 還沒結任何印：跟手在畫面中一樣，安靜回到待機
        if (s.seq.length) fail(ctx, "hand_lost", "右手跟丟了，印散掉了！"); else clear("idle");
      }
      return;
    }
    const g = R.stable;
    if (s.stage === "idle") {
      if (trackReady(ctx, R)) { clear("ready"); ctx.emit({ type: "ready" }); ctx.hint("預備！比出招式的印", "ok"); }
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
      if (R.firmPinch) pushTrail(s.trail, R.pinchPt);
      s.holdTok = null; s.holdT = 0; s.openT = 0;
      return;
    }
    // 還沒確認成 👌 的捏合幀先記下來，確認後補進軌跡
    if (canDraw && R.firmPinch) s.pend.push(R.pinchPt); else s.pend = [];
    if (s.trail.length) {
      const pts = s.trail; s.trail = [];
      const c = triangleCenter(pts);
      if (c) { s.icePt = { x: c.x, y: c.y }; add(ctx, "tri"); }
      else if (pts.length > 6) fail(ctx, "bad_shape", "看不出是三角形，捏住再畫一次（三個角要明顯）", true);
      return;
    }
    if (SEAL_TOKENS.has(R.raw) && !s.seq.length) {
      if (s.rawSeal?.tok === R.raw) { s.rawSeal.n++; s.rawSeal.t = ctx.now; } else s.rawSeal = { tok: R.raw, n: 1, t: ctx.now };
    }
    if (g === CAST) {
      s.openT += ctx.dt;
      if (s.openT >= CAST_HOLD) {
        const a = armed();
        if (!a) {
          if (s.seq.length) fail(ctx, "incomplete", `印還沒結完，再比 ${nextTokens().map(t => TOKEN_ICON[t]).join("／")}`, true);
          // 印比了但太短就張手：給回饋，不要讓玩家覺得「比了沒反應」
          else if (s.rawSeal && s.rawSeal.n >= 2 && ctx.now - s.rawSeal.t < TOO_SHORT_WIN) fail(ctx, "seal_too_short", `${TOKEN_ICON[s.rawSeal.tok]} 再停一下下，看到印結成再張手`, true);
          // 預備後還沒結印就張手：當作還在想，不算失敗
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
      if (s.holdT >= SEAL_HOLD && g !== last) add(ctx, g);
    } else if (g !== "none") { s.holdTok = null; s.holdT = 0; }
    if (s.stage !== "idle" && !armed() && s.t > TIMEOUT) {
      if (s.seq.length) fail(ctx, "timeout", "印散掉了！再比 ✌️ 重新預備");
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
      if (armed()) return { open: 2, point: 2, thumbup: 2, pinch };
      if (s.seq.length) return { fist: 2, point: 2, thumbup: 2, pinch };
      return { pinch };
    },
    state: () => ({
      stage: s.stage, seq: [...s.seq], armed: armed()?.id || null,
      candidates: s.stage === "ready" ? candidates().map(c => c.id) : [],
      next: s.stage === "ready" ? nextTokens() : [],
      readyProgress: s.run ? Math.min(1, s.run.t / READY_HOLD) : 0,
      sealProgress: Math.min(1, s.holdT / SEAL_HOLD), holdTok: s.holdTok,
      timeLeft: s.stage === "ready" && !armed() ? Math.max(0, TIMEOUT - s.t) : null,
      armedLeft: armed() ? Math.max(0, ARMED_LIFE - s.armedT) : null,
      drawing: s.trail.length > 0,
      trail: s.trail,
    }),
  };
}
