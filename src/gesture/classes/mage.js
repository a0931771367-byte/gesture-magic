// 法師：右手 ✌️ 預備 → 結印 → ✋ 施放。
//   火球 ✊、落雷 ☝️、風刃 👍、冰牆 👌 在空中畫三角形、隕石 ✊→☝️→👍（能量在遊戲層檢查）
// 印結成後可以握著等時機（ARMED_LIFE 秒內），右手跟丟超過 LOST_CLEAR 秒印就散掉。
// （第 2 輪審查拿掉了「放完招直接接印」的連段：放鬆時自然握拳會默默結成火球的印，造成誤放。）
import { triangleCenter, pushTrail } from "../shapes.js";

export const MAGE_SPELLS = [
  { id: "fire", seals: ["fist"] },
  { id: "lightning", seals: ["point"] },
  { id: "wind", seals: ["thumbup"] },
  { id: "ice", seals: ["tri"] },
  { id: "meteor", seals: ["fist", "point", "thumbup"] },
];
const SEAL_TOKENS = new Set(["fist", "point", "thumbup"]);
const READY = "two", CAST = "open";
// READY_HOLD／SEAL_HOLD 是去抖動之外再等的時間
export const READY_HOLD = 0, SEAL_HOLD = 0.1, CAST_HOLD = 0.05;
export const TIMEOUT = 4, ARMED_LIFE = 8, LOST_CLEAR = 0.7;
const TRAIL_SKIP = 0;   // 捏住的頭幾幀不記軌跡（目前不需要：Hand 換手勢時游標直接跳到指尖）
const NAME = { fire: "火球", lightning: "落雷", wind: "風刃", ice: "冰牆", meteor: "隕石" };
export const TOKEN_ICON = { fist: "✊", point: "☝️", thumbup: "👍", tri: "🔺" };

const startsWith = (arr, pre) => pre.length <= arr.length && pre.every((v, i) => arr[i] === v);
const containsRun = (arr, run) => { for (let i = 1; i + run.length <= arr.length; i++) if (run.every((v, j) => arr[i + j] === v)) return arr.slice(0, i); return null; };

export function createMage(spells = MAGE_SPELLS) {
  const s = { stage: "idle", seq: [], t: 0, readyT: 0, holdTok: null, holdT: 0, openT: 0, trail: [], pinchN: 0, icePt: null, armedT: 0 };

  const armed = () => spells.find(sp => sp.seals.length === s.seq.length && startsWith(sp.seals, s.seq)) || null;
  const candidates = () => spells.filter(sp => startsWith(sp.seals, s.seq));
  const nextTokens = () => [...new Set(candidates().filter(c => c.seals.length > s.seq.length).map(c => c.seals[s.seq.length]))];

  function clear(stage) {
    Object.assign(s, { stage, seq: [], t: 0, readyT: 0, holdTok: null, holdT: 0, openT: 0, trail: [], pinchN: 0, icePt: null, armedT: 0 });
  }
  // 失敗：結錯印只退回「預備」並清掉已結的印，不用重新比 ✌️
  function fail(ctx, reason, msg, backToReady = false) {
    ctx.emit({ type: "fail", skill: "mage", reason });
    ctx.hint(msg, "fail");
    clear(backToReady ? "ready" : "idle");
  }
  function add(ctx, tok) {
    const was = [...s.seq];
    s.seq.push(tok);
    if (!candidates().length) {
      // 比太快漏掉前面的印（例如隕石的 ✊ 沒被看到）：說清楚是哪個印沒看到，不怪玩家接錯
      for (const sp of spells) {
        const missing = containsRun(sp.seals, [...was, tok]);
        if (missing) { fail(ctx, "missed_seal", `${missing.map(t => TOKEN_ICON[t]).join("")} 沒看清楚，從頭再比一次${NAME[sp.id]}的印`, true); return; }
      }
      const what = was.length ? `${was.map(t => TOKEN_ICON[t]).join("")} 後面不能接 ${TOKEN_ICON[tok]}` : `沒有 ${TOKEN_ICON[tok]} 這個印`;
      fail(ctx, "bad_seal", `${what}！重新比印`, true);
      return;
    }
    s.t = 0; s.armedT = 0;
    const a = armed();
    ctx.emit({ type: "seal", token: tok, seq: [...s.seq], armed: a ? a.id : null });
    const next = nextTokens().map(t => TOKEN_ICON[t]).join("／");
    if (a) ctx.hint(`${NAME[a.id]}的印結成了！✋ 張開手掌放出去${next ? `（再比 ${next} 可以變隕石）` : ""}`, "ok");
    else ctx.hint(`再比 ${next}，隕石就成形了！`, "ok");
  }

  function update(ctx) {
    const R = ctx.R;
    if (s.stage === "ready" && armed()) {
      s.armedT += ctx.dt;
      if (s.armedT > ARMED_LIFE) { fail(ctx, "timeout", "印撐太久散掉了！再比 ✌️ 重新預備"); return; }
    }
    if (!R.present) {
      if (s.stage === "idle") return;
      // 印已結成：跟丟超過 LOST_CLEAR 秒就散掉；還沒結成：照一般逾時
      if (armed() ? R.lostT > LOST_CLEAR : (s.t += ctx.dt) > TIMEOUT) fail(ctx, "hand_lost", "右手跟丟了，印散掉了！");
      return;
    }
    const g = R.stable;
    if (s.stage === "idle") {
      if (g === READY) {
        s.readyT += ctx.dt;
        if (s.readyT >= READY_HOLD) { clear("ready"); ctx.emit({ type: "ready" }); ctx.hint("預備！比出招式的印", "ok"); }
      } else s.readyT = 0;
      return;
    }
    // 還在結印：TIMEOUT 秒沒進展就靜靜回到待機（手還比著 ✌️ 表示在等時機，不算）
    if (!armed() && g !== READY && g !== "pinch") s.t += ctx.dt; else if (!armed()) s.t = 0;
    // 👌 捏住＝畫三角形
    if (g === "pinch") {
      s.pinchN++;
      if (R.cursor && s.pinchN > TRAIL_SKIP) pushTrail(s.trail, R.cursor);
      s.holdTok = null; s.holdT = 0; s.openT = 0;
      return;
    }
    s.pinchN = 0;
    if (s.trail.length) {
      const pts = s.trail; s.trail = [];
      const c = triangleCenter(pts);
      if (c) { s.icePt = { x: c.x, y: c.y }; add(ctx, "tri"); }
      else if (pts.length > 6) fail(ctx, "bad_shape", "看不出是三角形，捏住再畫一次（三個角要明顯）", true);
      return;
    }
    if (g === CAST) {
      s.openT += ctx.dt;
      if (s.openT >= CAST_HOLD) {
        const a = armed();
        if (!a) {
          // 預備後還沒結印就張手：當作還在想，不算失敗
          if (s.seq.length) fail(ctx, "incomplete", `印還沒結完，再比 ${nextTokens().map(t => TOKEN_ICON[t]).join("／")}`, true);
          return;
        }
        const aim = a.id === "ice" && s.icePt ? s.icePt : R.palm;
        ctx.cast(a.id, { aim, latencyMs: ctx.now - R.rawT });
        clear("idle");
      }
      return;
    }
    s.openT = 0;
    if (SEAL_TOKENS.has(g)) {
      if (g === s.holdTok) s.holdT += ctx.dt; else { s.holdTok = g; s.holdT = 0; }
      const last = s.seq[s.seq.length - 1];
      if (s.holdT >= SEAL_HOLD && g !== last) add(ctx, g);
    } else { s.holdTok = null; s.holdT = 0; }
    if (s.stage !== "idle" && !armed() && s.t > TIMEOUT) {
      if (s.seq.length) fail(ctx, "timeout", "印散掉了！再比 ✌️ 重新預備");
      else clear("idle");   // 還沒結任何印：安靜回到待機，不送失敗
    }
  }

  return {
    id: "mage",
    update,
    reset() { clear("idle"); },
    // 印結成時 ✋ 只要 2 幀就確認；結隕石途中的下一個印也只要 2 幀，比快一點也接得上
    fast: () => (s.stage !== "ready" ? null : armed() ? { open: 2, point: 2, thumbup: 2 } : s.seq.length ? { fist: 2, point: 2, thumbup: 2 } : null),
    state: () => ({
      stage: s.stage, seq: [...s.seq], armed: armed()?.id || null,
      candidates: s.stage === "ready" ? candidates().map(c => c.id) : [],
      next: s.stage === "ready" ? nextTokens() : [],
      readyProgress: READY_HOLD ? Math.min(1, s.readyT / READY_HOLD) : 0,
      sealProgress: Math.min(1, s.holdT / SEAL_HOLD), holdTok: s.holdTok,
      timeLeft: s.stage === "ready" && !armed() ? Math.max(0, TIMEOUT - s.t) : null,
      armedLeft: armed() ? Math.max(0, ARMED_LIFE - s.armedT) : null,
      drawing: s.pinchN > 0,
      trail: s.trail,
    }),
  };
}
