// 法師：右手 🤞 預備 → 結印 → ✋ 施放。
//   火球 ✊、落雷 ☝️、風刃 👍、冰牆 👌 在空中畫三角形、隕石 ✊→☝️→👍（能量在遊戲層檢查）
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
const READY_HOLD = 0.3, SEAL_HOLD = 0.3, CAST_HOLD = 0.05, TIMEOUT = 2.5, COOLDOWN = 0.4;

const startsWith = (arr, pre) => pre.length <= arr.length && pre.every((v, i) => arr[i] === v);

export function createMage(spells = MAGE_SPELLS) {
  const s = { stage: "idle", seq: [], t: 0, readyT: 0, holdTok: null, holdT: 0, openT: 0, cd: 0, trail: [], icePt: null, lastTrail: null };

  const armed = () => spells.find(sp => sp.seals.length === s.seq.length && startsWith(sp.seals, s.seq)) || null;
  const candidates = () => spells.filter(sp => startsWith(sp.seals, s.seq));

  function reset() {
    Object.assign(s, { stage: "idle", seq: [], t: 0, readyT: 0, holdTok: null, holdT: 0, openT: 0, trail: [], icePt: null });
  }
  function fail(ctx, msg) {
    reset(); s.cd = COOLDOWN;
    ctx.hint(msg, "fail");
  }
  function add(ctx, tok) {
    s.seq.push(tok);
    if (!candidates().length) { fail(ctx, "沒有這個印，重新 🤞 預備"); return; }
    s.t = 0;
    const a = armed();
    ctx.hint(a ? `解印完成：✋ 手掌張開施放` : "繼續結印…", "ok");
  }

  function update(ctx) {
    const R = ctx.R;
    s.cd -= ctx.dt;
    if (!R.present) {
      if (s.stage !== "idle") { s.t += ctx.dt; if (s.t > TIMEOUT) fail(ctx, "右手不見了，結印中斷"); }
      return;
    }
    const g = R.stable;
    if (s.stage === "idle") {
      if (g === READY && s.cd <= 0) {
        s.readyT += ctx.dt;
        if (s.readyT >= READY_HOLD) { s.stage = "ready"; s.seq = []; s.t = 0; s.readyT = 0; ctx.hint("預備！比出招式的印", "ok"); }
      } else s.readyT = 0;
      return;
    }
    s.t += ctx.dt;
    // 👌 捏住＝畫三角形
    if (g === "pinch") {
      if (R.cursor) pushTrail(s.trail, R.cursor);
      s.t = 0; s.holdTok = null; s.holdT = 0; s.openT = 0;
      return;
    }
    if (s.trail.length) {
      const pts = s.trail; s.trail = []; s.lastTrail = pts;
      const c = triangleCenter(pts);
      if (c) { s.icePt = { x: c.x, y: c.y }; add(ctx, "tri"); }
      else if (pts.length > 6) fail(ctx, "看不出是三角形，重新預備再畫一次");
      return;
    }
    if (g === CAST) {
      s.openT += ctx.dt;
      if (s.openT >= CAST_HOLD) {
        const a = armed();
        if (!a) { fail(ctx, s.seq.length ? "印還沒結完" : "還沒解印"); return; }
        const aim = a.id === "ice" && s.icePt ? s.icePt : R.palm;
        ctx.cast(a.id, { aim, latencyMs: ctx.now - R.rawT });
        reset(); s.cd = 0.5;
      }
      return;
    }
    s.openT = 0;
    if (SEAL_TOKENS.has(g)) {
      if (g === s.holdTok) s.holdT += ctx.dt; else { s.holdTok = g; s.holdT = 0; }
      const last = s.seq[s.seq.length - 1];
      if (s.holdT >= SEAL_HOLD && g !== last) add(ctx, g);
    } else { s.holdTok = null; s.holdT = 0; }
    if (s.stage !== "idle" && s.t > TIMEOUT) fail(ctx, "太慢了，結印中斷");
  }

  return {
    id: "mage",
    update, reset,
    // 已解印時 ✋ 只要 2 幀就確認，壓低施放延遲
    fast: () => (s.stage === "ready" && armed() ? { open: 2 } : null),
    state: () => ({
      stage: s.stage, seq: [...s.seq], armed: armed()?.id || null,
      candidates: s.stage === "ready" ? candidates().map(c => c.id) : [],
      readyProgress: Math.min(1, s.readyT / READY_HOLD),
      sealProgress: Math.min(1, s.holdT / SEAL_HOLD), holdTok: s.holdTok,
      timeLeft: s.stage === "ready" ? Math.max(0, TIMEOUT - s.t) : 0,
      trail: s.trail,
    }),
  };
}
