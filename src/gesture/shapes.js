// 空中畫圖的形狀判斷。輸入是正規化畫面座標（0..1），內部換成 1280×720 虛擬像素，
// 這樣門檻和實際螢幕大小無關。

export const VW = 1280, VH = 720;
const toPx = p => ({ x: p.x * VW, y: p.y * VH });

function rdp(P, eps) {
  if (P.length < 3) return P;
  const A = P[0], B = P[P.length - 1], L = Math.hypot(B.x - A.x, B.y - A.y) || 1;
  let idx = 0, md = 0;
  for (let i = 1; i < P.length - 1; i++) {
    const d = Math.abs((B.x - A.x) * (A.y - P[i].y) - (A.x - P[i].x) * (B.y - A.y)) / L;
    if (d > md) { md = d; idx = i; }
  }
  if (md <= eps) return [A, B];
  return [...rdp(P.slice(0, idx + 1), eps).slice(0, -1), ...rdp(P.slice(idx), eps)];
}

/**
 * 是不是一條直線（忍者：橫線＝風刃、直線＝落雷）。夠長、夠直、方向明確（偏離水平／垂直 ≤ 約 25°）。
 * @returns {{dir:'h'|'v', x, y}|null}
 */
export function lineShape(norm) {
  if (!norm || norm.length < 3) return null;
  const pts = norm.map(toPx), a = pts[0], z = pts[pts.length - 1];
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), span = Math.max(w, h);
  if (span < 140) return null;                                  // 太短：多半是換手勢時的小動作
  if (Math.min(w, h) > span * 0.47) return null;                // 斜線或畫成一團
  if (pathLength(norm) > span * 1.6) return null;               // 來回塗、不夠直（三角形畫一半也會被擋）
  if (Math.hypot(z.x - a.x, z.y - a.y) < span * 0.7) return null; // 起點終點要拉開（不是折返）
  return { dir: w >= h ? "h" : "v", x: (a.x + z.x) / 2 / VW, y: (a.y + z.y) / 2 / VH };
}

export function pathLength(pts) {
  let per = 0;
  for (let i = 1; i < pts.length; i++) per += Math.hypot((pts[i].x - pts[i - 1].x) * VW, (pts[i].y - pts[i - 1].y) * VH);
  return per;
}

/**
 * 是不是三角形：封閉、夠大、簡化後剩 3 個角。
 * @returns {{x,y,corners}|null} 中心點（正規化）與三個角；不是三角形回傳 null
 */
export function triangleCenter(norm) {
  if (!norm || norm.length < 7) return null;   // 15Hz 畫 0.8 秒的三角形只有 9～10 點
  let pts = norm.map(toPx);
  const per = pathLength(norm);
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  if (Math.max(w, h) < 80 || Math.min(w, h) < 35) return null;
  const a = pts[0], z = pts[pts.length - 1];
  if (Math.hypot(z.x - a.x, z.y - a.y) > Math.max(90, per * 0.25)) {
    // 畫得快時，第一條邊的開頭常在 👌 確認前就畫掉了：終點會落在「第一條邊往回延長」的線上。
    // 終點離這條延長線夠近、而且在起點後方不太遠，就當作有封口，把終點補到最前面。
    // 延長方向用起點和下一個離它 ≥ 30px 的點（最多看 2 點，免得跨過第一個角）
    const b = Math.hypot(pts[1].x - a.x, pts[1].y - a.y) >= 30 ? pts[1] : pts[2];
    const ux = a.x - b.x, uy = a.y - b.y, ul = Math.hypot(ux, uy) || 1;
    const back = ((z.x - a.x) * ux + (z.y - a.y) * uy) / ul;          // 沿著延長方向，終點在起點後方多遠
    const off = Math.abs((z.x - a.x) * uy - (z.y - a.y) * ux) / ul;     // 終點離延長線多遠
    if (!(back > 0 && back <= per * 0.45 && off <= Math.max(45, per * 0.07))) return null;
    pts = [z, ...pts];
  }

  // 從離中心最遠的點開始（一定是角），再從離它最遠的點切成兩段簡化
  const cx = xs.reduce((q, x) => q + x, 0) / pts.length, cy = ys.reduce((q, y) => q + y, 0) / pts.length;
  let s0 = 0, sd = 0;
  pts.forEach((p, i) => { const d = Math.hypot(p.x - cx, p.y - cy); if (d > sd) { sd = d; s0 = i; } });
  pts = [...pts.slice(s0), ...pts.slice(0, s0)];
  const a0 = pts[0];
  let far = 0, fd = 0;
  pts.forEach((p, i) => { const d = Math.hypot(p.x - a0.x, p.y - a0.y); if (d > fd) { fd = d; far = i; } });
  let v = [...rdp(pts.slice(0, far + 1), per * 0.05).slice(0, -1), ...rdp([...pts.slice(far), a0], per * 0.05).slice(0, -1)];

  // 合併太近的點（< 周長 13%：三角形的邊至少佔周長 25%，封口沒畫滿造成的小切角會被併掉）、拿掉幾乎是直線的點
  let changed = true;
  while (changed && v.length > 3) {
    changed = false;
    for (let i = 0; i < v.length; i++) {
      const p0 = v[(i - 1 + v.length) % v.length], p1 = v[i], p2 = v[(i + 1) % v.length];
      const a1 = Math.atan2(p0.y - p1.y, p0.x - p1.x), a2 = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      let ang = Math.abs(a1 - a2); if (ang > Math.PI) ang = 2 * Math.PI - ang;
      if (Math.hypot(p1.x - p0.x, p1.y - p0.y) < per * 0.13 || ang > Math.PI * 0.8) { v.splice(i, 1); changed = true; break; }
    }
  }
  if (v.length !== 3) return null;
  const c = { x: (v[0].x + v[1].x + v[2].x) / 3 / VW, y: (v[0].y + v[1].y + v[2].y) / 3 / VH };
  return { ...c, corners: v.map(p => ({ x: p.x / VW, y: p.y / VH })) };
}

// 線段夠不夠長（空間斬的裂縫）
export function longEnough(norm, minPx = 60) {
  if (!norm || norm.length < 2) return false;
  const a = norm[0], b = norm[norm.length - 1];
  return Math.hypot((b.x - a.x) * VW, (b.y - a.y) * VH) >= minPx;
}

// 加點到軌跡：和上一點距離夠才加，避免手抖產生一堆點
export function pushTrail(trail, p, minPx = 4) {
  const l = trail[trail.length - 1];
  if (!l || Math.hypot((p.x - l.x) * VW, (p.y - l.y) * VH) > minPx) trail.push({ x: p.x, y: p.y });
}
