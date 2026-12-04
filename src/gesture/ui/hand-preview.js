// 小骨架預覽：鏡像畫出雙手骨架，顏色表示狀態，掌心圓環表示「手勢維持進度」。
// 用法：const pv = createHandPreview(canvas); 每 frame pv.draw(gesture.state)
import { HAND_COLOR, STATE_COLOR } from "./colors.js";
import { HOLD } from "../movement.js";

const BONES = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];

export function handStateColor(state, side) {
  const h = state[side];
  if (!h.present) return STATE_COLOR.lost;
  const c = state.cls || {};
  if (side === "L") {
    if (state.menu) return state.choose ? (state.choose.progress >= 1 ? STATE_COLOR.ready : STATE_COLOR.hold) : STATE_COLOR.idle;
    const active = ["point", "two", "fist", "thumbup", "thumbdown"].includes(h.gesture);
    if (!active) return STATE_COLOR.idle;
    return h.since >= HOLD || state.moveMode === "joystick" ? STATE_COLOR.ready : STATE_COLOR.hold;
  }
  if (state.hint && state.hint.level === "fail" && state.t - state.hint.t < 600) return STATE_COLOR.fail;
  switch (state.classId) {
    case "mage": return c.armed ? STATE_COLOR.ready : c.stage === "ready" || c.readyProgress > 0 ? STATE_COLOR.hold : STATE_COLOR.idle;
    case "archer": return c.power >= 1 ? STATE_COLOR.ready : c.drawing ? STATE_COLOR.hold : STATE_COLOR.idle;
    case "sword": return c.rift ? STATE_COLOR.ready : c.trail?.length ? STATE_COLOR.hold : STATE_COLOR.idle;
    case "rogue": return c.loaded ? STATE_COLOR.ready : STATE_COLOR.idle;
  }
  return STATE_COLOR.idle;
}

export function createHandPreview(canvas, { mirror = true, video = null, videoAlpha = 0.35 } = {}) {
  const ctx = canvas.getContext("2d");
  function holdProgress(state, side) {
    const h = state[side], c = state.cls || {};
    if (side === "L") return state.menu ? state.choose?.progress || 0 : Math.min(1, h.since / HOLD);
    switch (state.classId) {
      case "mage": return c.stage === "idle" ? c.readyProgress : c.armed ? 1 : c.sealProgress;
      case "archer": return c.power || 0;
      case "rogue": return c.loadProgress || 0;
      case "sword": return c.rift ? 1 : 0;
    }
    return 0;
  }
  function draw(state) {
    const w = canvas.width, hgt = canvas.height;
    ctx.clearRect(0, 0, w, hgt);
    if (video && video.readyState >= 2) {
      ctx.save(); ctx.globalAlpha = videoAlpha;
      if (mirror) { ctx.translate(w, 0); ctx.scale(-1, 1); }
      ctx.drawImage(video, 0, 0, w, hgt); ctx.restore();
    }
    for (const side of ["L", "R"]) {
      const h = state[side];
      if (!h.pts) continue;
      const P = i => ({ x: (mirror ? 1 - h.pts[i].x : h.pts[i].x) * w, y: h.pts[i].y * hgt });
      const col = handStateColor(state, side);
      ctx.lineCap = "round"; ctx.lineWidth = 3; ctx.strokeStyle = HAND_COLOR[side];
      ctx.beginPath();
      for (const [a, b] of BONES) { const A = P(a), B = P(b); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); }
      ctx.stroke();
      ctx.fillStyle = col;
      for (const i of [4, 8, 12, 16, 20]) { const p = P(i); ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill(); }
      // 掌心圓環：維持進度
      const a = P(0), b = P(9), c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const r = Math.max(10, Math.hypot(a.x - b.x, a.y - b.y) * 0.45);
      ctx.lineWidth = 4; ctx.strokeStyle = "rgba(0,0,0,.35)";
      ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 7); ctx.stroke();
      ctx.strokeStyle = col;
      ctx.beginPath(); ctx.arc(c.x, c.y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * holdProgress(state, side)); ctx.stroke();
    }
    // 軌跡（冰牆三角形、空間斬裂縫）：游標座標是 0..1 畫面座標
    const c = state.cls || {};
    const line = (pts, color, width) => {
      if (!pts || pts.length < 2) return;
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(p.x * w, p.y * hgt) : ctx.moveTo(p.x * w, p.y * hgt)));
      ctx.stroke();
    };
    line(c.trail, "#bfe9ff", 3);
    line(c.rift, "#d8b4ff", 4);
    if (state.stickAnchor && state.L.palm) {
      const A = state.stickAnchor, B = state.L.palm;
      ctx.strokeStyle = HAND_COLOR.L; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(A.x * w, A.y * hgt, 0.11 * hgt, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(A.x * w, A.y * hgt); ctx.lineTo(B.x * w, B.y * hgt); ctx.stroke();
    }
  }
  return { draw };
}
