// 法師：右手 ✌️ 預備 → 結印 → ✋ 施放。
//   火球 ✊、落雷 ☝️、風刃 👍、冰牆 👌 在空中畫三角形、隕石 ✊→☝️→👍（能量在遊戲層檢查）
// 連段：施放後 COMBO 秒內可以直接比下一個印，不用再比 ✌️。
// 印結成後不會逾時，可以握著等怪聚過來再放。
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
// READY_HOLD／SEAL_HOLD 是去抖動（3 幀）之外再等的時間
export const READY_HOLD = 0, SEAL_HOLD = 0.1, CAST_HOLD = 0.05;
export const TIMEOUT = 4, COMBO = 1.0;
const NAME = { fire: "火球", lightning: "落雷", wind: "風刃", ice: "冰牆", meteor: "隕石" };
const TOKEN_ICON = { fist: "✊", point: "☝️", thumbup: "👍", tri: "🔺" };

const startsWith = (arr, pre) => pre.length <= arr.length && pre.every((v, i) => arr[i] === v);

export function createMage(spells = MAGE_SPELLS) {
  const s = { stage: "idle", seq: [], t: 0, readyT: 0, holdTok: null, holdT: 0, openT: 0, trail: [], icePt: null, combo: 0, lastFail: null };

  const armed = () => spells.find(sp => sp.seals.length === s.seq.length && startsWith(sp.seals, s.seq)) || null;
  const candidates = () => spells.filter(sp => startsWith(sp.seals, s.seq));

  function toIdle() {
    Object.assign(s, { stage: "idle", seq: [], t: 0, readyT: 0, holdTok: null, holdT: 0, openT: 0, trail: [], icePt: null });
  }
  function toReady() {
    Object.assign(s, { stage: "ready", seq: [], t: 0, readyT: 0, holdTok: null, holdT: 0, openT: 0, trail: [], icePt: null });
  }
  // 失敗：結錯印只退回「預備」並清掉已結的印，不用重新比 ✌️；逾時或手不見才回到待機
  function fail(ctx, reason, msg, backToReady = false) {
    s.lastFail = reason;
    ctx.emit({ type: "fail", skill: "mage", reason });
    ctx.hint(msg, "fail");
    if (backToReady) toReady(); else toIdle();
  }
  function add(ctx, tok) {
    const was = [...s.seq];
    s.seq.push(tok);
    if (!candidates().length) {
      const what = was.length ? `${was.map(t => TOKEN_ICON[t]).join("")} 後面不能接 ${TOKEN_ICON[tok]}` : `沒有 ${TOKEN_ICON[tok]} 這個印`;
      fail(ctx, "bad_seal", `${what}！重新比印`, true);
      return;
    }
    s.t = 0;
    const a = armed();
    ctx.emit({ type: "seal", token: tok, seq: [...s.seq], armed: a ? a.id : null });
    if (a) {
      const more = candidates().length > 1 ? "（繼續結印可以變隕石）" : "";
      ctx.hint(`${NAME[a.id]}的印結成了！✋ 張開手掌放出去${more}`, "ok");
    } else ctx.hint("繼續結下一個印…", "ok");
  }

  function update(ctx) {
    const R = ctx.R;
    if (s.combo > 0) s.combo -= ctx.dt;
    if (!R.present) {
      if (s.stage !== "idle" && !armed()) { s.t += ctx.dt; if (s.t > TIMEOUT) fail(ctx, "hand_lost", "右手不見了，結印中斷"); }
      return;
    }
    const g = R.stable;
    if (s.stage === "idle") {
      // 連段：剛放完招，直接比印就行
      if (s.combo > 0 && (SEAL_TOKENS.has(g) || g === "pinch")) { toReady(); ctx.emit({ type: "ready", combo: true }); }
      else {
        if (g === READY) {
          s.readyT += ctx.dt;
          if (s.readyT >= READY_HOLD) { toReady(); ctx.emit({ type: "ready", combo: false }); ctx.hint("預備！比出招式的印", "ok"); }
        } else s.readyT = 0;
        return;
      }
    }
    // 已結成的印不會逾時；還在結的印 TIMEOUT 秒沒進展就中斷
    if (!armed()) s.t += ctx.dt; else s.t = 0;
    // 👌 捏住＝畫三角形
    if (g === "pinch") {
      if (R.cursor) pushTrail(s.trail, R.cursor);
      s.t = 0; s.holdTok = null; s.holdT = 0; s.openT = 0;
      return;
    }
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
          if (s.seq.length) fail(ctx, "incomplete", "印還沒結完，繼續比下一個印", true);
          return;
        }
        const aim = a.id === "ice" && s.icePt ? s.icePt : R.palm;
        ctx.cast(a.id, { aim, latencyMs: ctx.now - R.rawT });
        toIdle(); s.combo = COMBO;
      }
      return;
    }
    s.openT = 0;
    if (SEAL_TOKENS.has(g)) {
      if (g === s.holdTok) s.holdT += ctx.dt; else { s.holdTok = g; s.holdT = 0; }
      const last = s.seq[s.seq.length - 1];
      if (s.holdT >= SEAL_HOLD && g !== last) add(ctx, g);
    } else { s.holdTok = null; s.holdT = 0; }
    if (s.stage !== "idle" && !armed() && s.t > TIMEOUT) fail(ctx, "timeout", "太久沒結印，先休息一下，再 ✌️ 預備");
  }

  return {
    id: "mage",
    update,
    reset() { toIdle(); s.combo = 0; },
    // 已結成印時 ✋ 只要 2 幀就確認，壓低施放延遲
    fast: () => (s.stage === "ready" && armed() ? { open: 2 } : s.combo > 0 ? { fist: 2, point: 2, thumbup: 2 } : null),
    state: () => ({
      stage: s.stage, seq: [...s.seq], armed: armed()?.id || null,
      candidates: s.stage === "ready" ? candidates().map(c => c.id) : [],
      readyProgress: READY_HOLD ? Math.min(1, s.readyT / READY_HOLD) : 0,
      sealProgress: Math.min(1, s.holdT / SEAL_HOLD), holdTok: s.holdTok,
      timeLeft: s.stage === "ready" && !armed() ? Math.max(0, TIMEOUT - s.t) : null,
      combo: Math.max(0, s.combo),
      trail: s.trail,
    }),
  };
}
