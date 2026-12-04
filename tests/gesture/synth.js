// 合成手部關鍵點：不用攝影機也能產生各種手勢，給自動測試和示範錄影檔用。
// 座標是 MediaPipe 原始座標（未鏡像）。手指朝上。
import { AR } from "../../src/gesture/classify.js";

const UP = [0, -1];
// 四指的根部（手腕為原點、手大小為 1）
const MCP = { 5: [-0.35, -0.95], 9: [0, -1], 13: [0.3, -0.95], 17: [0.55, -0.85] };

function finger(base, ext, out) {
  const [bx, by] = MCP[base];
  if (ext) {
    out[base] = [bx, by];
    out[base + 1] = [bx + UP[0] * 0.45, by + UP[1] * 0.45];
    out[base + 2] = [bx, by - 0.75];
    out[base + 3] = [bx, by - 1.0];
  } else {
    out[base] = [bx, by];
    out[base + 1] = [bx, by - 0.35];
    out[base + 2] = [bx + 0.02, by - 0.1];
    out[base + 3] = [bx + 0.02, by + 0.35];
  }
}

const THUMB = {
  out: [[-0.3, -0.3], [-0.55, -0.5], [-0.75, -0.7], [-0.9, -0.85]],
  tuck: [[-0.25, -0.3], [-0.4, -0.6], [-0.25, -0.95], [-0.05, -1.1]],
  // 最難的握拳：拇指尖壓在縮起來的食指尖上
  tuckLow: [[-0.25, -0.3], [-0.4, -0.5], [-0.35, -0.6], [-0.3, -0.62]],
  up: [[-0.3, -0.3], [-0.45, -0.5], [-0.7, -1.0], [-0.88, -1.5]],
  down: [[-0.3, -0.3], [-0.55, -0.5], [-0.7, -0.05], [-0.8, 0.4]],
  // 彈指時拇指當「砧板」幾乎不動，只有食指彈出去
  anvil: [[-0.25, -0.3], [-0.4, -0.5], [-0.38, -0.6], [-0.37, -0.62]],
  wide: [[-0.3, -0.3], [-0.6, -0.45], [-0.85, -0.6], [-1.1, -0.7]],
};

// 每個手勢：四指伸直與否（食、中、無名、小）+ 拇指
const POSES = {
  open: { f: [1, 1, 1, 1], th: "out" },
  fist: { f: [0, 0, 0, 0], th: "tuck" },
  fistLow: { f: [0, 0, 0, 0], th: "tuckLow" },
  point: { f: [1, 0, 0, 0], th: "tuck" },
  two: { f: [1, 1, 0, 0], th: "tuck" },
  three: { f: [1, 1, 1, 0], th: "tuck" },
  thumbup: { f: [0, 0, 0, 0], th: "up" },
  thumbdown: { f: [0, 0, 0, 0], th: "down" },
  pinch: { f: [1, 1, 1, 1], th: "out", pinch: true },
  // 流氓蓄力：拇指扣住食指指尖（四指彎）
  flickLoad: { f: [0, 0, 0, 0], th: "tuck", load: true },
  // 流氓彈出：食指彈直、拇指張開、其他彎著
  flickRelease: { f: [1, 0, 0, 0], th: "anvil" },
  // 選卡的其他比法
  threeThumb: { f: [1, 1, 0, 0], th: "wide" },   // 拇指＋食指＋中指
  eight: { f: [1, 0, 0, 0], th: "wide" },        // 拇指＋食指（台灣的 8）
};

/**
 * 產生一隻手。
 * @param {string} name 手勢名稱
 * @param {{cx:number, cy:number, s:number, jitter:number, rand:()=>number}} o
 *   cx, cy 掌心位置（原始座標）；s 手大小（畫面高度比例，約 0.18）
 */
export function hand(name, { cx = 0.5, cy = 0.5, s = 0.18, jitter = 0, rand = Math.random, rot = 0 } = {}) {
  const P = POSES[name];
  if (!P) throw new Error("沒有這個手勢：" + name);
  const pts = [];
  pts[0] = [0, 0];
  THUMB[P.th].forEach((p, i) => (pts[1 + i] = p));
  finger(5, P.f[0], pts); finger(9, P.f[1], pts); finger(13, P.f[2], pts); finger(17, P.f[3], pts);
  if (P.pinch) { pts[8] = [-0.55, -1.5]; pts[7] = [-0.5, -1.35]; pts[4] = [-0.6, -1.45]; pts[3] = [-0.65, -1.1]; }
  if (P.load) { pts[4] = [-0.37, -0.62]; }
  // 手腕為軸在畫面平面上旋轉 rot 弧度（手歪一邊），再把掌心（手腕和中指根部中點）放到 cx, cy
  const c = Math.cos(rot), si = Math.sin(rot);
  return pts.map(([x0, y0]) => [x0 * c - y0 * si, x0 * si + y0 * c]).map(([x, y]) => ({
    x: cx + (x * s) / AR + (jitter ? (rand() - 0.5) * jitter : 0),
    y: cy + (y + 0.5 * c) * s + (jitter ? (rand() - 0.5) * jitter : 0),
    z: 0,
  }));
}

// 可重現的亂數
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/**
 * 時間軸 → 30Hz 的 frame 陣列。
 * steps: [{ R: 手勢|null, L: 手勢|null, secs, Rpos:(u)=>({cx,cy,s}), Lpos }]
 * u 是這一段的進度 0..1，可用來做移動、往前推（改 s）。
 */
export function timeline(steps, { hz = 30, t0 = 1000, jitter = 0, seed = 7, blend = 0, rot = 0, s: size, timeJitter = 0 } = {}) {
  // blend：換手勢時用幾秒慢慢變過去（真人換手勢約 0.1～0.2 秒，中間是半彎的手指）。0 = 瞬間切換
  const rand = rng(seed);
  const frames = [];
  let t = t0;
  const dt = 1000 / hz;
  const lerp = (a, b, k) => a.map((p, i) => ({ x: p.x + (b[i].x - p.x) * k, y: p.y + (b[i].y - p.y) * k, z: 0 }));
  let prev = { R: null, L: null };
  for (const st of steps) {
    const n = Math.max(1, Math.round(st.secs * hz));
    const nb = Math.round(blend * hz);
    const from = { ...prev };
    for (let i = 0; i < n; i++) {
      const u = n === 1 ? 1 : i / (n - 1);
      const mk = (side, g, pos, def) => {
        if (!g) return null;
        const p = pos ? pos(u) : {};
        if (size && p.s) p.s = p.s * size / 0.18;
        let lm = hand(g, { ...def, ...(size ? { s: size } : {}), ...p, jitter, rand, rot });
        if (nb && i < nb && from[side]) lm = lerp(from[side], lm, (i + 1) / (nb + 1));
        return lm;
      };
      const f = { t, hands: { R: mk("R", st.R, st.Rpos, { cx: 0.35, cy: 0.5 }), L: mk("L", st.L, st.Lpos, { cx: 0.7, cy: 0.55 }) } };
      frames.push(f);
      prev = { R: f.hands.R, L: f.hands.L };
      t += dt * (timeJitter ? 1 + (rand() - 0.5) * timeJitter : 1);
    }
  }
  return frames;
}

// 沿著多邊形走一圈（正規化畫面座標換回原始座標）
export function alongPolygon(corners) {
  const segs = [];
  let total = 0;
  for (let i = 0; i < corners.length; i++) {
    const a = corners[i], b = corners[(i + 1) % corners.length];
    const L = Math.hypot(a[0] - b[0], a[1] - b[1]); segs.push({ a, b, L }); total += L;
  }
  return u => {
    let d = u * total;
    for (const s of segs) {
      if (d <= s.L) { const k = d / s.L; return { cx: s.a[0] + (s.b[0] - s.a[0]) * k, cy: s.a[1] + (s.b[1] - s.a[1]) * k }; }
      d -= s.L;
    }
    const last = segs[segs.length - 1].b; return { cx: last[0], cy: last[1] };
  };
}
