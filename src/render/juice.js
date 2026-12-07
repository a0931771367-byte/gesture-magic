// 美術部：打擊感與大招演出（對標使用者給的參考影片）。只畫畫面，不改遊戲邏輯。
//   1. ProcFX：程式畫的特效圖集（魔法陣、星形命中、光暈、衝擊波、爆裂、斬擊弧），不用下載圖檔，1 個 draw call
//   2. Debris：爆炸噴出的碎石（有重力、會翻滾、落地彈一下）
//   3. ImpactFrame：動畫式「衝擊畫格」— 大招命中那一瞬間整個畫面變黑白＋放射集中線，再閃一下顏色
//   4. 鏡頭 FOV 衝擊（kick）與頓幀（hitStop，由 main.js 讀取，讓時間停 0.05～0.12 秒）
// 光敏安全：衝擊畫格有冷卻（1.4 秒內只出一次），黑白反相只有 2 幀；「特效與閃光強度」低於 50% 時只留淡淡的色彩閃光。
import * as THREE from 'three';

export const PCELL = { rune: 0, runeInner: 1, star: 2, flare: 3, shock: 4, slash: 5, burst: 6, glyphs: 7, angel: 8, booger: 9, feather: 10, beam: 11 };
const CELL = 128, GX = 4, GY = 3;

// ---------- 程式畫的特效圖集（白色，顏色由實例決定） ----------
function drawAtlas() {
  const cv = document.createElement('canvas'); cv.width = CELL * GX; cv.height = CELL * GY;
  const g = cv.getContext('2d');
  const cell = (i, fn) => { g.save(); g.translate((i % GX) * CELL + CELL / 2, Math.floor(i / GX) * CELL + CELL / 2); g.strokeStyle = g.fillStyle = '#fff'; g.shadowColor = '#fff'; fn(g, CELL / 2); g.restore(); };
  const ring = (r, w) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); };
  const poly = (n, r, step = 1, rot = -Math.PI / 2) => { g.beginPath(); for (let i = 0; i <= n; i++) { const a = rot + (i * step % n) / n * Math.PI * 2; i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); };
  // 符文：用短筆畫拼出像文字的小記號（固定種子，每次一樣）
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const glyph = (s) => { g.beginPath(); const n = 2 + Math.floor(rnd() * 3); for (let k = 0; k < n; k++) { const x0 = (rnd() - 0.5) * s, y0 = (rnd() - 0.5) * s, x1 = (rnd() - 0.5) * s, y1 = (rnd() - 0.5) * s; g.moveTo(x0, y0); g.lineTo(x1, y1); } g.stroke(); };
  const runeBand = (r, n, s, w) => { g.lineWidth = w; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; g.save(); g.rotate(a); g.translate(0, -r); glyph(s); g.restore(); } };
  // 0 外圈魔法陣：雙環＋符文帶＋六芒星
  cell(0, (g, R) => { g.shadowBlur = 4; ring(R - 3, 3); ring(R - 17, 1.6); runeBand(R - 10, 22, 7, 1.6); ring(R - 24, 1.2); poly(6, R - 24, 2); poly(6, R - 24, 2, Math.PI / 2); ring(R * 0.22, 1.6); });
  // 1 內圈魔法陣：環＋八芒星＋小圓
  cell(1, (g, R) => { g.shadowBlur = 4; ring(R - 4, 2.4); poly(8, R - 4, 3); ring(R * 0.45, 1.6); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.beginPath(); g.arc(Math.cos(a) * (R - 4), Math.sin(a) * (R - 4), 4, 0, Math.PI * 2); g.fill(); } });
  // 2 星形命中火花：四道尖刺＋四道細刺＋亮核心
  cell(2, (g, R) => {
    const spike = (len, w) => { g.beginPath(); g.moveTo(0, -len); g.lineTo(w, 0); g.lineTo(0, len); g.lineTo(-w, 0); g.closePath(); g.fill(); };
    g.shadowBlur = 10; spike(R - 2, 9); g.rotate(Math.PI / 2); spike(R - 2, 9); g.rotate(Math.PI / 4); spike(R * 0.55, 4); g.rotate(Math.PI / 2); spike(R * 0.55, 4);
    const rg = g.createRadialGradient(0, 0, 0, 0, 0, R * 0.4); rg.addColorStop(0, '#fff'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, R * 0.4, 0, Math.PI * 2); g.fill();
  });
  // 3 柔光暈＋十字光芒
  cell(3, (g, R) => { const rg = g.createRadialGradient(0, 0, 0, 0, 0, R); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.25, 'rgba(255,255,255,.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(-R, -R, R * 2, R * 2); g.globalAlpha = 0.7; g.fillStyle = '#fff'; g.fillRect(-R, -1.5, R * 2, 3); g.fillRect(-1.5, -R, 3, R * 2); });
  // 4 衝擊波：外緣銳利、內側漸淡的圓環
  cell(4, (g, R) => { const rg = g.createRadialGradient(0, 0, R * 0.55, 0, 0, R - 2); rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(0.85, 'rgba(255,255,255,.7)'); rg.addColorStop(0.95, 'rgba(255,255,255,1)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(-R, -R, R * 2, R * 2); });
  // 5 斬擊弧：新月形
  cell(5, (g, R) => { g.shadowBlur = 8; g.beginPath(); g.arc(0, 8, R - 6, Math.PI * 1.1, Math.PI * 1.9); g.arc(0, 26, R - 10, Math.PI * 1.85, Math.PI * 1.15, true); g.closePath(); g.fill(); });
  // 6 爆裂：漫畫式的尖刺放射
  cell(6, (g, R) => { g.shadowBlur = 6; g.beginPath(); const n = 18; for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, r = i % 2 ? R * (0.35 + rnd() * 0.12) : R * (0.7 + rnd() * 0.28); i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); });
  // 7 符文環：只有一圈符文（疊在魔法陣外面慢慢反轉）
  cell(7, (g, R) => { g.shadowBlur = 3; runeBand(R - 12, 16, 12, 2.2); ring(R - 2, 1.2); });
  // 8 天使虛影：光環＋展開的雙翼＋長袍輪廓（白色，實例染金）
  cell(8, (g, R) => {
    g.shadowBlur = 10;
    g.lineWidth = 3; g.beginPath(); g.ellipse(0, -R * 0.78, R * 0.2, R * 0.06, 0, 0, Math.PI * 2); g.stroke();   // 光環
    g.beginPath(); g.arc(0, -R * 0.56, R * 0.1, 0, Math.PI * 2); g.fill();                                         // 頭
    g.beginPath(); g.moveTo(-R * 0.1, -R * 0.44); g.lineTo(R * 0.1, -R * 0.44); g.lineTo(R * 0.26, R * 0.9); g.lineTo(-R * 0.26, R * 0.9); g.closePath(); g.globalAlpha = 0.85; g.fill();   // 長袍
    for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) {                                                       // 羽翼：一片片羽毛往外上方展開
      const a = -0.6 - i * 0.16, L = R * (1.0 - i * 0.08);
      g.globalAlpha = 0.9 - i * 0.08; g.beginPath(); g.save(); g.translate(sd * R * 0.08, -R * 0.36); g.rotate(sd * (Math.PI / 2 + a));
      g.ellipse(0, -L / 2, R * 0.07, L / 2, 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
    g.globalAlpha = 1;
  });
  // 9 巨大鼻屎彈：歪歪的綠色團塊＋亮點＋賊笑表情（這格自帶顏色，實例用白色）
  cell(9, (g, R) => {
    g.shadowBlur = 0; g.fillStyle = '#7fd43a'; g.beginPath();
    for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, r = R * (0.72 + 0.12 * Math.sin(i * 2.7) + 0.06 * Math.cos(i * 5.1)); i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.9) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r * 0.9); }
    g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = '#3e7a16'; g.stroke();
    g.fillStyle = '#b8f070'; g.beginPath(); g.ellipse(-R * 0.25, -R * 0.3, R * 0.18, R * 0.1, -0.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1d2a10'; g.beginPath(); g.arc(-R * 0.18, R * 0.02, R * 0.07, 0, Math.PI * 2); g.arc(R * 0.22, R * 0.02, R * 0.07, 0, Math.PI * 2); g.fill();
    g.lineWidth = 4; g.strokeStyle = '#1d2a10'; g.beginPath(); g.arc(0, R * 0.15, R * 0.22, 0.2, Math.PI - 0.2); g.stroke();
  });
  // 10 羽毛
  cell(10, (g, R) => { g.shadowBlur = 6; g.rotate(0.5); g.beginPath(); g.ellipse(0, 0, R * 0.16, R * 0.62, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 0.5; g.lineWidth = 2; g.strokeStyle = '#000'; g.beginPath(); g.moveTo(0, -R * 0.6); g.lineTo(0, R * 0.7); g.stroke(); });
  // 11 光束：中間一條亮芯、往兩側柔和衰減、頭尾淡出（直的，長度方向＝上下）
  cell(11, (g, R) => {
    const im = g.createImageData(CELL, CELL);
    for (let y = 0; y < CELL; y++) for (let x = 0; x < CELL; x++) {
      const u = Math.abs(x - CELL / 2 + 0.5) / (CELL / 2), v = Math.abs(y - CELL / 2 + 0.5) / (CELL / 2);
      const a = (Math.exp(-u * u * 18) * 0.9 + Math.exp(-u * u * 3) * 0.45) * Math.min(1, (1 - v) * 6);
      const o = (y * CELL + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = Math.min(255, a * 255);
    }
    g.putImageData(im, (11 % GX) * CELL, Math.floor(11 / GX) * CELL);
  });
  return cv;
}

const VERT = /* glsl */`
attribute vec4 aData; attribute vec2 aSize; attribute vec3 aColor;
varying vec2 vUv; varying vec3 vCol; varying float vNear; varying float vA;
void main(){
  vec3 c = instanceMatrix[3].xyz;
  float cs = cos(aData.y), sn = sin(aData.y);
  vec2 p = vec2(position.x * aSize.x, position.y * aSize.y);
  p = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
  vec3 wp;
  vec2 tuv = uv;
  if (aData.z > 2.5) {                                         // 繞軸看板（光箭、斬擊線）：長度沿水平軸 (cos rot, sin rot)，寬度永遠朝鏡頭攤開
    vec2 q = vec2(position.x * aSize.x, position.y * aSize.y);
    vec3 ax = vec3(cs, 0.0, sn), side = normalize(cross(ax, normalize(cameraPosition - c)) + vec3(0.0, 1e-4, 0.0));
    wp = c + ax * q.x + side * q.y; tuv = vec2(uv.y, uv.x);
  } else if (aData.z > 1.5) {                                         // 直立的長條（光束側面）：長度沿 (cos rot, sin rot) 水平方向
    vec2 q = vec2(position.x * aSize.x, position.y * aSize.y);
    wp = c + vec3(cs * q.x, q.y, sn * q.x); tuv = vec2(uv.y, uv.x);
  } else if (aData.z > 0.5) wp = c + vec3(p.x, 0.0, p.y);     // 平放（魔法陣、衝擊波）
  else {
    vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    wp = c + r * p.x + u * p.y;                                  // 面向鏡頭
  }
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  vNear = aData.z > 0.5 ? clamp((length(mv.xyz) - 0.6) / 2.0, 0.0, 1.0)       // 平放／直立的大面：逐點淡化（腳下那一塊淡、遠處照亮）
                       : clamp((-(viewMatrix * vec4(c, 1.0)).z - 1.0) / 3.0, 0.2, 1.0);   // 貼臉時變淡，不糊住視線
  float cell = aData.x; vec2 cr = vec2(mod(cell, ${GX}.0), floor(cell / ${GX}.0));
  vUv = vec2((cr.x + tuv.x) / ${GX}.0, 1.0 - (cr.y + 1.0 - tuv.y) / ${GY}.0);
  vCol = aColor; vA = aData.w;
}`;
const FRAG = /* glsl */`
uniform sampler2D uMap; uniform float uGain; varying vec2 vUv; varying vec3 vCol; varying float vNear; varying float vA;
void main(){
#ifdef NORMAL_BLEND
  vec4 t = texture2D(uMap, vUv); float a = t.a * vA; if (a < 0.02) discard; gl_FragColor = vec4(t.rgb * vCol, a);
#else
  float a = texture2D(uMap, vUv).a * vNear * uGain * vA; if (a < 0.004) discard; gl_FragColor = vec4(vCol * a, a);
#endif
}`;

let sharedTex = null;
export class ProcFX {
  constructor(scene, cap = 320, { normal = false } = {}) {
    this.cap = cap; this.items = []; this.uGain = { value: 1 };
    const geo = new THREE.PlaneGeometry(1, 1);
    this.aData = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.InstancedBufferAttribute(new Float32Array(cap * 2), 2).setUsage(THREE.DynamicDrawUsage);
    this.aColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aData', this.aData); geo.setAttribute('aSize', this.aSize); geo.setAttribute('aColor', this.aColor);
    let tex = sharedTex;
    if (!tex) try { tex = sharedTex = new THREE.CanvasTexture(drawAtlas()); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; } catch { /* 測試環境沒有 canvas */ }
    this.mat = new THREE.ShaderMaterial({ uniforms: { uMap: { value: tex }, uGain: this.uGain }, defines: normal ? { NORMAL_BLEND: 1 } : {}, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: normal ? THREE.NormalBlending : THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, cap);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.count = 0; this.mesh.renderOrder = 6; this.mesh.visible = !!tex;
    scene.add(this.mesh);
    this.m = new THREE.Matrix4(); this.c = new THREE.Color();
  }
  // o: { x,y,z, cell, size(或 w/h), color, flat, rot, spin, a, upd(it,k) }
  add(life, o) {
    if (this.items.length >= this.cap) this.items.shift();
    const it = { t: 0, life, x: 0, y: 0, z: 0, w: 1, h: 1, rot: 0, spin: 0, a: 1, flat: false, cell: 0, ...o };
    if (o.size != null) { it.w = it.h = o.size; }
    it.col = new THREE.Color(o.color ?? 0xffffff);
    this.items.push(it); return it;
  }
  // 一次性的放大淡出（命中星、光暈、爆裂）
  pop(x, y, z, cell, size, color, life = 0.3, { grow = 0.8, flat = false, rot = Math.random() * 6.283, spin = 0, a = 1 } = {}) {
    return this.add(life, { x, y, z, cell, size, color, flat, rot, spin, upd: (it, k) => { const s = size * (0.55 + grow * Math.sqrt(k)); it.w = it.h = s; it.a = a * (1 - k) * (1 - k * 0.5); } });
  }
  update(dt) {
    let n = 0;
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i]; it.t += dt; const k = it.t / it.life;
      if (k >= 1 || (it.alive && !it.alive())) { this.items.splice(i, 1); continue; }
      it.rot += it.spin * dt;
      it.upd?.(it, k, dt);
      if (it.a <= 0.003) continue;
      this.m.makeTranslation(it.x, it.y, it.z); this.mesh.setMatrixAt(n, this.m);
      const d = this.aData.array; d[n * 4] = it.cell; d[n * 4 + 1] = it.rot; d[n * 4 + 2] = it.ribbon ? 3 : it.vertical ? 2 : it.flat ? 1 : 0; d[n * 4 + 3] = it.a;
      this.aSize.array[n * 2] = it.w; this.aSize.array[n * 2 + 1] = it.h;
      this.aColor.array[n * 3] = it.col.r; this.aColor.array[n * 3 + 1] = it.col.g; this.aColor.array[n * 3 + 2] = it.col.b;
      n++;
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true;
    this.aData.needsUpdate = this.aSize.needsUpdate = this.aColor.needsUpdate = true;
  }
}

// ---------- 碎石 ----------
export class Debris {
  constructor(scene, cap = 160) {
    this.cap = cap; this.n = 0; this.items = [];
    this.mesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.16, 0), new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), cap);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.count = 0;
    this.mesh.setColorAt(0, new THREE.Color()); this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    scene.add(this.mesh);
    this.o = new THREE.Object3D(); this.c = new THREE.Color();
  }
  burst(x, y, z, n = 10, speed = 8, color = 0x4a3a30, size = 1) {
    this.c.set(color);
    for (let k = 0; k < n; k++) {
      if (this.items.length >= this.cap) this.items.shift();
      const a = Math.random() * 6.283, up = 0.45 + Math.random() * 0.55, s = speed * (0.45 + Math.random() * 0.55);
      const shade = 0.6 + Math.random() * 0.5;
      this.items.push({ x, y: Math.max(0.2, y), z, vx: Math.cos(a) * s * (1 - up * 0.5), vy: up * s * 1.2, vz: Math.sin(a) * s * (1 - up * 0.5), rx: Math.random() * 6, ry: Math.random() * 6, wx: (Math.random() - 0.5) * 18, wy: (Math.random() - 0.5) * 18, t: 0, life: 1.1 + Math.random() * 0.7, s: size * (0.6 + Math.random() * 1.1), r: this.c.r * shade, g: this.c.g * shade, b: this.c.b * shade });
    }
  }
  update(dt) {
    let n = 0;
    for (let i = this.items.length - 1; i >= 0; i--) {
      const d = this.items[i]; d.t += dt;
      if (d.t >= d.life) { this.items.splice(i, 1); continue; }
      d.vy -= 20 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; d.rx += d.wx * dt; d.ry += d.wy * dt;
      if (d.y < 0.08) { d.y = 0.08; d.vy *= -0.32; d.vx *= 0.6; d.vz *= 0.6; d.wx *= 0.6; d.wy *= 0.6; }
      const k = d.t / d.life, s = d.s * (k > 0.7 ? (1 - k) / 0.3 : 1);
      this.o.position.set(d.x, d.y, d.z); this.o.rotation.set(d.rx, d.ry, 0); this.o.scale.setScalar(s); this.o.updateMatrix();
      this.mesh.setMatrixAt(n, this.o.matrix); this.mesh.setColorAt(n, this.c.setRGB(d.r, d.g, d.b)); n++;
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

// ---------- 衝擊畫格（2D 疊層） ----------
export class ImpactFrame {
  constructor(threeCanvas) {
    this.t = 9; this.cool = 0; this.lines = [];
    if (typeof document === 'undefined' || !threeCanvas?.parentNode) return;
    const cv = this.cv = document.createElement('canvas');
    cv.className = 'impact-fx';
    Object.assign(cv.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', display: 'none' });
    threeCanvas.parentNode.insertBefore(cv, threeCanvas.nextSibling);   // 疊在 3D 畫面上、HUD 底下
    this.g = cv.getContext('2d');
  }
  // sx, sy：畫面座標（px）；tint：衝擊後的色彩閃光；strength 0..1
  fire(sx, sy, { tint = '#cfe8ff', strength = 1, invert = true, intensity = 1 } = {}) {
    if (!this.g || this.cool > 0 || intensity <= 0.05) return false;
    this.cool = 1.4; this.t = 0; this.sx = sx; this.sy = sy; this.tint = tint; this.k = Math.min(1, strength) * intensity;
    this.invert = invert && intensity >= 0.5;
    // 放射集中線：每次隨機一組細長三角形
    this.lines.length = 0;
    const n = 64;
    for (let i = 0; i < n; i++) { const a = (i + Math.random() * 0.8) / n * Math.PI * 2; this.lines.push({ a, w: 0.006 + Math.random() * 0.022, r0: 0.12 + Math.random() * 0.25 }); }
    return true;
  }
  update(dt) {
    this.cool = Math.max(0, this.cool - dt);
    if (!this.g) return;
    const LIFE = 0.32;
    if (this.t >= LIFE) { if (this.cv.style.display !== 'none') this.cv.style.display = 'none'; return; }
    this.t += dt;
    const W = Math.round(innerWidth / 2), H = Math.round(innerHeight / 2);   // 半解析度就夠
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    this.cv.style.display = 'block';
    const g = this.g, t = this.t, k = this.k, cx = this.sx / 2, cy = this.sy / 2, R = Math.hypot(W, H);
    g.clearRect(0, 0, W, H);
    const rays = (color, alpha, grow) => {
      g.globalAlpha = alpha; g.fillStyle = color; g.beginPath();
      for (const L of this.lines) {
        const r0 = R * L.r0 * (1 - grow * 0.6);
        g.moveTo(cx + Math.cos(L.a - L.w) * R, cy + Math.sin(L.a - L.w) * R);
        g.lineTo(cx + Math.cos(L.a) * r0, cy + Math.sin(L.a) * r0);
        g.lineTo(cx + Math.cos(L.a + L.w) * R, cy + Math.sin(L.a + L.w) * R);
      }
      g.fill();
    };
    if (this.invert && t < 0.07) {
      // 第 1 段：黑底白線（反相畫格）
      g.globalAlpha = 0.82 * k; g.fillStyle = '#05060c'; g.fillRect(0, 0, W, H);
      rays('#ffffff', 0.95 * k, 0);
    } else if (this.invert && t < 0.13) {
      // 第 2 段：亮色底＋深色線
      g.globalAlpha = 0.55 * k; g.fillStyle = this.tint; g.fillRect(0, 0, W, H);
      rays('#0b0d1a', 0.7 * k, 0.5);
    } else {
      // 第 3 段：色彩閃光＋集中線往外收掉
      const u = Math.min(1, (t - (this.invert ? 0.13 : 0)) / (LIFE - (this.invert ? 0.13 : 0)));
      const rg = g.createRadialGradient(cx, cy, 0, cx, cy, R * 0.7);
      rg.addColorStop(0, this.tint); rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalAlpha = 0.45 * k * (1 - u); g.fillStyle = rg; g.fillRect(0, 0, W, H);
      rays('#ffffff', 0.5 * k * (1 - u), 0.3 + u);
    }
    g.globalAlpha = 1;
  }
  clear() { this.t = 9; this.cool = 0; if (this.cv) this.cv.style.display = 'none'; }
}
