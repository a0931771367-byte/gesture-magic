// 怪物看板圖集：每種怪 4 格（0 走路A、1 走路B、2 受傷、3 死亡），格子 128px，8 欄。
// 美術部交圖：在 enemies.json 加 "sprite": { "src": "assets/enemies/slime.png", "frames": 4 }（或簡寫 "enemies/slime.png"；魔王放 bosses/）
//   PNG 為橫向 4 格（同上順序，每格正方形、去背），載入時會自動縮放進圖集；沒有 sprite 就用程式畫的暫定圖。
import * as THREE from 'three';

export const CELL = 128, COLS = 8, FRAMES = 4;

export async function buildEnemyAtlas(enemies, baseUrl = './') {
  const list = [...enemies.values()];
  const rows = Math.max(1, Math.ceil((list.length * FRAMES) / COLS));
  const c = document.createElement('canvas');
  c.width = CELL * COLS; c.height = CELL * rows;
  const g = c.getContext('2d');
  const index = new Map();
  await Promise.all(list.map(async (def, i) => {
    index.set(def.id, i * FRAMES);
    const cell = (f) => { const k = i * FRAMES + f; return [(k % COLS) * CELL, Math.floor(k / COLS) * CELL]; };
    let img = null;
    if (def.sprite?.src) img = await loadImage(baseUrl + def.sprite.src).catch(() => (console.warn('[atlas] 讀不到', def.sprite.src), null));
    for (let f = 0; f < FRAMES; f++) {
      const [x, y] = cell(f);
      if (img) {
        const n = def.sprite.frames || FRAMES, fw = img.width / n, src = Math.min(f, n - 1);
        // 精英／守關者共用一般怪的圖：外圈加金色（精英）或紅色（守關者）光暈，一眼分得出來
        const glow = def.boss && !def.sprite.src.includes('bosses/') ? '#ff4a3a' : def.elite && def.id.startsWith('elite_') ? '#ffd34a' : null;
        if (glow) { g.save(); g.beginPath(); g.rect(x, y, CELL, CELL); g.clip(); g.shadowColor = glow; g.shadowBlur = 14; }
        g.drawImage(img, src * fw, 0, fw, img.height, x, y, CELL, CELL);
        if (glow) { g.drawImage(img, src * fw, 0, fw, img.height, x, y, CELL, CELL); g.restore(); }
      } else drawPlaceholder(g, x, y, def, f);
    }
  }));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter;
  return { texture: tex, index, cols: COLS, rows, canvas: c };
}

function loadImage(src) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
}

// 暫定圖：依 shape 畫可愛的低多邊形風怪物（美術部正式圖到之前用）
function drawPlaceholder(g, x, y, def, f) {
  const S = CELL, cx = x + S / 2, base = y + S - 6;
  const col = def.color || '#8f8';
  const squash = f === 1 ? 0.92 : 1, stretch = f === 1 ? 1.06 : 1;
  g.save();
  if (f === 3) g.globalAlpha = 0.6;
  g.translate(cx, base); g.scale(stretch, squash);
  g.lineWidth = 5; g.strokeStyle = 'rgba(20,10,30,.85)'; g.fillStyle = col;
  const shape = def.shape || 'blob';
  const body = () => {
    g.beginPath();
    if (shape === 'bat') {
      g.moveTo(-58, -70); g.lineTo(-20, -60); g.lineTo(-14, -82); g.lineTo(0, -64); g.lineTo(14, -82); g.lineTo(20, -60); g.lineTo(58, -70);
      g.lineTo(f === 1 ? 40 : 46, f === 1 ? -30 : -40); g.lineTo(20, -36); g.lineTo(0, -20); g.lineTo(-20, -36); g.lineTo(f === 1 ? -40 : -46, f === 1 ? -30 : -40); g.closePath();
    } else if (shape === 'goblin') {
      g.moveTo(-26, 0); g.lineTo(-30, -60); g.lineTo(-58, -86); g.lineTo(-24, -84); g.lineTo(0, -110); g.lineTo(24, -84); g.lineTo(58, -86); g.lineTo(30, -60); g.lineTo(26, 0); g.closePath();
    } else if (shape === 'boar') {
      g.moveTo(-56, 0); g.lineTo(-60, -50); g.lineTo(-30, -78); g.lineTo(30, -78); g.lineTo(58, -54); g.lineTo(60, -20); g.lineTo(48, 0); g.closePath();
    } else if (shape === 'golem') {
      g.moveTo(-50, 0); g.lineTo(-60, -60); g.lineTo(-40, -112); g.lineTo(40, -112); g.lineTo(60, -60); g.lineTo(50, 0); g.closePath();
    } else if (shape === 'imp') {
      // 小惡魔／會爆炸的怪：圓肚子＋兩支角＋尖尾巴，看起來「危險」
      g.moveTo(-34, -64); g.lineTo(-46, -100); g.lineTo(-20, -74);
      g.quadraticCurveTo(0, -82, 20, -74); g.lineTo(46, -100); g.lineTo(34, -64);
      g.quadraticCurveTo(52, -30, 30, 0); g.lineTo(-30, 0); g.quadraticCurveTo(-52, -30, -34, -64); g.closePath();
    } else if (shape === 'treant') {
      // 樹人：粗樹幹＋兩根枝手，樹冠另外畫（綠色）
      g.fillStyle = '#7a5a34';
      g.moveTo(-30, 0); g.lineTo(-26, -70); g.lineTo(-58, -92); g.lineTo(-48, -98); g.lineTo(-20, -82); g.lineTo(-16, -96); g.lineTo(16, -96); g.lineTo(20, -82); g.lineTo(48, -98); g.lineTo(58, -92); g.lineTo(26, -70); g.lineTo(30, 0); g.closePath();
    } else if (shape === 'mushroom') {
      // 毒菇：白色菇柄（菇傘另外畫）
      g.fillStyle = '#f2ead8'; g.moveTo(-20, 0); g.lineTo(-16, -52); g.lineTo(16, -52); g.lineTo(20, 0); g.closePath();
    } else if (shape === 'treasure') {
      // 寶藏小鬼：金色圓身＋背上大布袋（布袋另外畫）
      g.ellipse(0, -36, 38, 36, 0, 0, Math.PI * 2);
    } else if (shape === 'king') {
      g.ellipse(0, -48, 60, 48, 0, Math.PI, 0); g.lineTo(60, 0); g.lineTo(-60, 0); g.closePath();
    } else {
      g.ellipse(0, -40, 50, 40, 0, Math.PI, 0); g.lineTo(50, 0); g.lineTo(-50, 0); g.closePath();
    }
    g.fill(); g.stroke();
  };
  body();
  if (shape === 'mushroom') {   // 有斑點的菇傘
    g.fillStyle = col; g.beginPath(); g.ellipse(0, -56, 58, 38, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.85)'; for (const [sx, sy, r] of [[-26, -70, 8], [6, -82, 9], [30, -64, 7]]) { g.beginPath(); g.arc(sx, sy, r, 0, Math.PI * 2); g.fill(); }
  }
  if (shape === 'treasure') {   // 背上的錢袋＋金幣
    g.fillStyle = '#8a5a2a'; g.beginPath(); g.ellipse(34, -54, 24, 28, 0.3, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#ffe680'; g.beginPath(); g.arc(-34, -14, 10, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  if (shape === 'treant') {   // 樹冠：三團葉子
    g.fillStyle = col; g.strokeStyle = 'rgba(20,10,30,.85)';
    for (const [lx, ly, lr] of [[-30, -112, 30], [30, -112, 30], [0, -128, 36]]) { g.beginPath(); g.arc(lx, ly, lr, 0, Math.PI * 2); g.fill(); g.stroke(); }
  }
  // 高光
  g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.ellipse(-18, shape === 'golem' ? -86 : -58, 14, 8, -0.4, 0, Math.PI * 2); g.fill();
  if (shape === 'king' || (def.crown && shape !== 'treant')) { // 王冠（樹人頭上是樹冠，不戴）
    const cy = { king: 0, golem: -24, goblin: -20, bat: 10, imp: 6, boar: 8 }[shape] ?? 0;
    g.fillStyle = '#ffd34a'; g.beginPath(); g.moveTo(-30, -90 + cy); g.lineTo(-30, -112 + cy); g.lineTo(-15, -98 + cy); g.lineTo(0, -118 + cy); g.lineTo(15, -98 + cy); g.lineTo(30, -112 + cy); g.lineTo(30, -90 + cy); g.closePath(); g.fill(); g.stroke();
  }
  if (shape === 'boar') { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(44, -24); g.lineTo(62, -40); g.lineTo(50, -18); g.fill(); }
  // 眼睛
  const ey = { bat: -56, goblin: -70, boar: -56, golem: -84, king: -56, imp: -54, treant: -60, mushroom: -30, treasure: -40 }[shape] ?? -44, es = shape === 'golem' ? 18 : 15;
  if (f === 2 || f === 3) {
    g.strokeStyle = '#1a0a1a'; g.lineWidth = 5;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * es - 7, ey - 7); g.lineTo(s * es + 7, ey + 7); g.moveTo(s * es + 7, ey - 7); g.lineTo(s * es - 7, ey + 7); g.stroke(); }
  } else {
    for (const s of [-1, 1]) {
      g.fillStyle = shape === 'golem' ? '#ffb84a' : '#fff'; g.beginPath(); g.arc(s * es, ey, 9, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1a0a1a'; g.beginPath(); g.arc(s * es + 2, ey + 1, 5, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = '#1a0a1a'; g.lineWidth = 4; g.beginPath(); g.moveTo(-es - 8, ey - 14); g.lineTo(-es + 8, ey - 10); g.moveTo(es + 8, ey - 14); g.lineTo(es - 8, ey - 10); g.stroke();
  }
  g.restore();
}
