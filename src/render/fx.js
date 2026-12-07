// 特效：粒子（上限 500 顆、加亮混合）、地面衝擊環、閃電、冰牆、裂縫、隕石。全部預先配置、循環使用。
import * as THREE from 'three';

const PVERT = /* glsl */`
attribute vec3 aColor; attribute float aSize; attribute float aLife;
varying vec3 vColor; varying float vLife;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * (300.0 / -mv.z) * step(0.0, aLife);
  vColor = aColor; vLife = aLife;
}`;
const PFRAG = /* glsl */`
varying vec3 vColor; varying float vLife;
void main(){
  if (vLife <= 0.0) discard;
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d) * clamp(vLife * 2.5, 0.0, 1.0);
  gl_FragColor = vec4(vColor * a, a);
}`;

export class Particles {
  constructor(scene, cap = 500) {
    this.cap = cap; this.next = 0;
    this.pos = new Float32Array(cap * 3); this.vel = new Float32Array(cap * 3); this.col = new Float32Array(cap * 3);
    this.size = new Float32Array(cap); this.life = new Float32Array(cap).fill(-1); this.grav = new Float32Array(cap);
    const g = new THREE.BufferGeometry();
    this.aPos = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.aCol = new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage);
    this.aLife = new THREE.BufferAttribute(this.life, 1).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aPos); g.setAttribute('aColor', this.aCol); g.setAttribute('aSize', this.aSize); g.setAttribute('aLife', this.aLife);
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: PVERT, fragmentShader: PFRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.points.frustumCulled = false; this.points.renderOrder = 6;
    scene.add(this.points);
    this.c = new THREE.Color();
  }
  burst(x, y, z, color, n = 12, speed = 6, life = 0.6, size = 0.5, grav = 6) {
    this.c.set(color);
    for (let k = 0; k < n; k++) {
      const i = this.next; this.next = (this.next + 1) % this.cap;
      const a = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, s = speed * (0.4 + Math.random() * 0.6), h = Math.sqrt(1 - u * u);
      this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
      this.vel[i * 3] = Math.cos(a) * h * s; this.vel[i * 3 + 1] = Math.abs(u) * s + 1; this.vel[i * 3 + 2] = Math.sin(a) * h * s;
      this.col[i * 3] = this.c.r; this.col[i * 3 + 1] = this.c.g; this.col[i * 3 + 2] = this.c.b;
      this.size[i] = size * (0.6 + Math.random() * 0.8); this.life[i] = life * (0.6 + Math.random() * 0.6); this.grav[i] = grav;
    }
  }
  update(dt) {
    for (let i = 0; i < this.cap; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      this.vel[i * 3 + 1] -= this.grav[i] * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt; this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt; this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      if (this.pos[i * 3 + 1] < 0.05) { this.pos[i * 3 + 1] = 0.05; this.vel[i * 3 + 1] *= -0.3; }
    }
    this.aPos.needsUpdate = this.aCol.needsUpdate = this.aSize.needsUpdate = this.aLife.needsUpdate = true;
  }
  get alive() { let n = 0; for (let i = 0; i < this.cap; i++) if (this.life[i] > 0) n++; return n; }
}

// 一次性網格特效的循環池（同種特效共用幾個 mesh）— 只剩冰牆、裂縫、隕石這種低頻特效使用
class MeshPool {
  constructor(scene, n, make) { this.items = Array.from({ length: n }, () => { const m = make(); m.visible = false; scene.add(m); return { m, t: 0, life: 0, upd: null }; }); this.i = 0; }
  take(life, upd) { const it = this.items[this.i]; this.i = (this.i + 1) % this.items.length; it.t = 0; it.life = life; it.upd = upd; it.m.visible = true; return it.m; }
  update(dt) { for (const it of this.items) { if (!it.m.visible) continue; it.t += dt; const k = Math.min(1, it.t / it.life); it.upd?.(it.m, k, dt, it); if (k >= 1) it.m.visible = false; } }
}

// 實例化特效：同一種形狀的所有短效特效合成 1 次繪製。
// 加亮混合下「顏色 × 透明度」就等於淡出，所以每個實例只需要矩陣＋顏色。
export class InstancedFX {
  constructor(scene, geometry, cap, { flat = false, renderOrder = 5 } = {}) {
    if (flat) geometry.rotateX(-Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(geometry, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), cap);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.setColorAt(0, new THREE.Color()); this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = renderOrder; this.mesh.count = 0;
    scene.add(this.mesh);
    this.cap = cap; this.items = []; this.next = 0; this.gain = 1;
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.sv = new THREE.Vector3(); this.c = new THREE.Color();
  }
  // upd(it, k) 每幀改 it.s（縮放）、it.a（透明度）、it.y …
  take(life, x, y, z, color, upd) {
    let it;
    if (this.items.length < this.cap) { it = {}; this.items.push(it); } else { it = this.items[this.next]; this.next = (this.next + 1) % this.cap; }
    Object.assign(it, { t: 0, life, x, y, z, s: 1, sy: null, a: 1, rot: 0, color: new THREE.Color(color), upd });
    return it;
  }
  update(dt) {
    let n = 0;
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i]; it.t += dt;
      const k = Math.min(1, it.t / it.life);
      if (k >= 1) { this.items[i] = this.items[this.items.length - 1]; this.items.pop(); if (this.next >= this.items.length) this.next = 0; continue; }
      it.upd?.(it, k);
      this.q.setFromAxisAngle(this.v.set(0, 1, 0), it.rot);
      this.m4.compose(this.v.set(it.x, it.y, it.z), this.q, this.sv.set(it.s, it.sy ?? it.s, it.s));
      this.mesh.setMatrixAt(n, this.m4);
      this.mesh.setColorAt(n, this.c.copy(it.color).multiplyScalar(Math.max(0, it.a) * this.gain));
      n++;
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true;
  }
}

// 閃電：所有閃電共用一個動態網格（每節兩片十字交叉的面），一次繪製
class LightningBatch {
  constructor(scene, maxSegs = 420) {
    this.max = maxSegs; this.bolts = [];
    this.pos = new Float32Array(maxSegs * 2 * 2 * 6 * 3); this.col = new Float32Array(this.pos.length);
    const g = new THREE.BufferGeometry();
    this.aPos = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.aCol = new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aPos); g.setAttribute('color', this.aCol);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; scene.add(this.mesh);
  }
  add(pts, life, small) { this.bolts.push({ pts, life, t: 0, small }); if (this.bolts.length > 40) this.bolts.shift(); }
  update(dt) {
    let v = 0;
    const quad = (a, b, ox, oz, r, g, bl) => {
      if (v + 18 > this.pos.length) return;
      const P = [a.x - ox, a.y, a.z - oz, a.x + ox, a.y, a.z + oz, b.x + ox, b.y, b.z + oz, a.x - ox, a.y, a.z - oz, b.x + ox, b.y, b.z + oz, b.x - ox, b.y, b.z - oz];
      for (let i = 0; i < 18; i++) this.pos[v + i] = P[i];
      for (let i = 0; i < 18; i += 3) { this.col[v + i] = r; this.col[v + i + 1] = g; this.col[v + i + 2] = bl; }
      v += 18;
    };
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const B = this.bolts[i]; B.t += dt;
      if (B.t >= B.life) { this.bolts.splice(i, 1); continue; }
      const f = (1 - B.t / B.life) * (B.small ? 0.7 : 1) * (this.gain ?? 1);
      for (let j = 0; j + 1 < B.pts.length; j++) {
        const a = B.pts[j], b = B.pts[j + 1];
        for (const [w, r, g, bl] of [[B.small ? 0.16 : 0.34, 0.12 * f, 0.2 * f, 0.5 * f], [B.small ? 0.035 : 0.07, 0.9 * f, 0.95 * f, f]]) {   // 美術部：細亮芯＋藍色外暈（參考影片的電絲比較細）
          quad(a, b, w, 0, r, g, bl); quad(a, b, 0, w, r, g, bl);
        }
      }
    }
    for (let i = v; i < this.pos.length && this.pos[i] !== 0; i++) this.pos[i] = 0;   // 清掉上一幀殘留
    this.mesh.geometry.setDrawRange(0, v / 3);
    this.aPos.needsUpdate = true; this.aCol.needsUpdate = true;
    this.mesh.visible = v > 0;
  }
}

function distToSeg(px, pz, s) {
  const dx = s.bx - s.ax, dz = s.bz - s.az, L2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((px - s.ax) * dx + (pz - s.az) * dz) / L2));
  return Math.hypot(px - (s.ax + dx * t), pz - (s.az + dz * t));
}
const addMat = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.particles = new Particles(scene, 500);
    this.rings = new InstancedFX(scene, new THREE.RingGeometry(0.8, 1.0, 40), 64, { flat: true });
    this.discs = new InstancedFX(scene, new THREE.CircleGeometry(1, 32), 48, { flat: true, renderOrder: 4 });
    this.balls = new InstancedFX(scene, new THREE.IcosahedronGeometry(1, 1), 24);
    this.bolts = new LightningBatch(scene);
    // 冰牆：一排冰塊（實例化 12 塊）
    this.walls = new MeshPool(scene, 4, () => { const w = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xbfefff, emissive: 0x2a7aa0, emissiveIntensity: 0.6, transparent: true, opacity: 0.55, depthWrite: false, flatShading: true }), 24); w.renderOrder = 5; return w; });   // 在近身淡化的怪之後畫，牆後的怪不會跑到牆前
    // 裂縫：地上發光的帶狀折線
    this.rifts = new MeshPool(scene, 10, () => { const m = new THREE.Mesh(new THREE.BufferGeometry(), addMat(0xd8b4ff, 1)); m.frustumCulled = false; return m; });
    this.meteorRock = new MeshPool(scene, 2, () => new THREE.Mesh(new THREE.DodecahedronGeometry(3, 0), new THREE.MeshLambertMaterial({ color: 0x3a2a22, emissive: 0xff4a10, emissiveIntensity: 0.8, flatShading: true })));
    this.tmp = new THREE.Object3D();
  }
  // 特效強度（舒適度設定＋魔王倒下時壓低，讓死亡演出看得到）；預警圈（rings/discs）不受影響
  setIntensity(v) { this.balls.gain = v; this.bolts.gain = v; }
  update(dt, camPos) {
    this.particles.update(dt);
    for (const p of [this.rings, this.discs, this.balls, this.bolts, this.walls, this.rifts, this.meteorRock]) p.update(dt);
    // 冰牆離鏡頭很近時變透明，避免擋住視線
    if (camPos) for (const it of this.walls.items) {
      if (!it.m.visible || !it.seg) continue;
      const d = distToSeg(camPos.x, camPos.z, it.seg);
      it.m.material.opacity *= Math.max(0.18, Math.min(1, (d - 0.8) / 3.5));
    }
  }
  explode(x, y, z, r, color = 0xffa040, camDist = 99) {
    // 爆炸火球：離鏡頭太近時縮小變淡，避免整個畫面被白光蓋住（混戰中要看得清楚）
    const near = Math.max(0.25, Math.min(1, (camDist - 2) / 10));
    this.balls.take(0.35, x, Math.min(y, r * 0.4), z, color, (it, k) => { it.s = r * (0.25 + k * 0.45) * near; it.a = (1 - k) * 0.55 * near; });
    this.ring(x, z, r, color);
    this.particles.burst(x, y, z, color, Math.min(30, 8 + r * 3), 4 + r * 1.5, 0.7, 0.9);
  }
  // 牧師聖光環：從 0.6 倍半徑往外擴（不在鏡頭腳下鋪開），亮度跟著「特效與閃光強度」設定
  holyRing(x, z, r, life = 0.4) { const g = this.balls.gain ?? 1; this.rings.take(life, x, 0.08, z, 0xffe9a0, (it, k) => { it.s = r * (0.6 + 0.45 * k); it.a = 0.3 * g * (1 - k) * (1 - k); }); }   // 第 8 輪：再淡一點、快速收掉
  ring(x, z, r, color = 0xffffff, life = 0.5) {
    this.rings.take(life, x, 0.08, z, color, (it, k) => { it.s = 0.5 + k * r * 1.1; it.a = 1 - k; });
  }
  lightning(points, small = false) {
    for (const p of points) {
      const top = { x: p.x + (Math.random() - 0.5) * 4, y: small ? 12 : 30, z: p.z + (Math.random() - 0.5) * 4 };
      const n = small ? 9 : 14, pts = [], J = small ? 2.0 : 2.8;
      for (let i = 0; i <= n; i++) { const t = i / n; pts.push({ x: top.x + (p.x - top.x) * t + (i && i < n ? (Math.random() - 0.5) * J : 0), y: top.y * (1 - t), z: top.z + (p.z - top.z) * t + (i && i < n ? (Math.random() - 0.5) * J : 0) }); }
      this.bolts.add(pts, small ? 0.22 : 0.32, small);
      // 美術部：分岔的細電弧（主幹往外岔出幾條，底部再炸開一圈短電絲）
      const branches = small ? 2 : 7;
      for (let b = 0; b < branches; b++) {
        const from = pts[2 + Math.floor(Math.random() * (n - 4))], a = Math.random() * 6.283, len = small ? 3 : 4 + Math.random() * 5, m = 4, bp = [from];
        for (let i = 1; i <= m; i++) { const t = i / m; bp.push({ x: from.x + Math.cos(a) * len * t + (Math.random() - 0.5) * 1.2, y: Math.max(0.2, from.y - len * 0.9 * t), z: from.z + Math.sin(a) * len * t + (Math.random() - 0.5) * 1.2 }); }
        this.bolts.add(bp, 0.18, true);
      }
      if (!small) for (let b = 0; b < 5; b++) { const a = Math.random() * 6.283, L = 1.5 + Math.random() * 2; this.bolts.add([{ x: p.x, y: 0.3, z: p.z }, { x: p.x + Math.cos(a) * L * 0.5 + (Math.random() - 0.5), y: 0.4 + Math.random() * 0.8, z: p.z + Math.sin(a) * L * 0.5 + (Math.random() - 0.5) }, { x: p.x + Math.cos(a) * L, y: 0.15, z: p.z + Math.sin(a) * L }], 0.14, true); }
      this.particles.burst(p.x, 0.5, p.z, 0xcfe3ff, small ? 6 : 14, 7, 0.5, 0.6);
      this.ring(p.x, p.z, small ? 1.5 : 2.5, 0xcfe3ff, 0.35);
    }
  }
  // 魔王技能預警：紅色外圈＋由內往外填滿的圓（填滿那一刻落下）
  hazard(x, z, r, delay) {
    this.rings.take(delay, x, 0.09, z, 0xff3030, (it, k) => { it.s = r; it.a = 0.55 + 0.35 * Math.abs(Math.sin(k * 10)); });
    this.rings.take(delay, x, 0.095, z, 0xffffff, (it) => { it.s = r * 1.04; it.a = 0.5; });   // 白色外框：焦土地面上也看得清楚
    this.discs.take(delay, x, 0.065, z, 0xff3a20, (it) => { it.s = r; it.a = 0.16; });             // 整個圈內先填色：站在裡面低頭就看得到
    this.discs.take(delay, x, 0.07, z, 0xff2020, (it, k) => { it.s = r * k; it.a = 0.18 + 0.2 * k; }); // 由內往外長＝倒數
  }
  // 起火區：橘紅地面圈＋持續往上冒的火星
  fireZone(x, z, r, life) {
    this.discs.take(life, x, 0.06, z, 0xff5a1a, (it, k) => { it.s = r; it.a = (0.35 + 0.1 * Math.sin(it.t * 9)) * Math.min(1, (1 - k) * 8); if (Math.random() < 0.5) this.particles.burst(x + (Math.random() - 0.5) * r * 1.6, 0.3, z + (Math.random() - 0.5) * r * 1.6, 0xff7a2a, 1, 1.2, 1.0, 0.8, -2); });
    this.rings.take(life, x, 0.08, z, 0xff3a10, (it, k) => { it.s = r; it.a = 0.7 * Math.min(1, (1 - k) * 8); });
  }
  // 守護據點：金色圈＋往上冒的金光（跟著 zone 的存活，完成後淡出）
  defendZone(zone) {
    const { x, z, r, id } = zone;
    const on = () => zone.alive && zone.id === id && !zone.done;   // zone 物件會被物件池重複使用：用 id 確認還是同一個
    this.rings.take(zone.life, x, 0.1, z, 0xffd36b, (it) => { it.s = r; it.a = on() ? (zone.inside ? 0.95 : 0.5 + 0.4 * Math.abs(Math.sin(it.t * 4))) : 0; if (on() && Math.random() < 0.5) this.particles.burst(x + (Math.random() - 0.5) * 1.2, 0.5, z + (Math.random() - 0.5) * 1.2, 0xffe08a, 1, 1.5, 1.6, 0.6, -4); });
    this.discs.take(zone.life, x, 0.06, z, 0xffd36b, (it) => { it.s = r * Math.min(1, (zone.prog || 0) / (zone.need || 1)); it.a = on() ? 0.22 : 0; });
  }
  // 職業留在地上的效果（地雷、毒沼、箭雨）：跟著 zone 的存活，被觸發或時間到就淡出
  classZone(zone) {
    const { x, z, r, id, kind } = zone, on = () => zone.alive !== false && zone.id === id && !zone.fired && zone.t < zone.life;
    if (kind === 'mine') {
      this.discs.take(zone.life, x, 0.07, z, 0x1f4a08, (it) => { it.s = 0.55 + 0.08 * Math.sin(it.t * 6); it.a = on() ? 0.85 : 0; });
      this.rings.take(zone.life, x, 0.08, z, 0xe8ff9a, (it) => { it.s = r; it.a = on() ? 0.45 + 0.3 * Math.abs(Math.sin(it.t * 3)) : 0; });
    } else if (kind === 'pool') {
      this.rings.take(zone.life, x, 0.075, z, 0x2a3d0a, (it) => { it.s = r; it.a = on() ? 0.7 : 0; });
      this.discs.take(zone.life, x, 0.06, z, 0x7a3fbf, (it, k) => { it.s = r; it.a = on() ? 0.3 * Math.min(1, (1 - k) * 6) : 0; if (on() && Math.random() < 0.3) this.particles.burst(x + (Math.random() - 0.5) * r * 1.5, 0.2, z + (Math.random() - 0.5) * r * 1.5, 0x9be15d, 1, 0.8, 0.9, 0.6, -1.5); });
    } else if (kind === 'rain') {
      this.rings.take(zone.life, x, 0.09, z, 0x7ff0ff, (it, k) => { it.s = r; it.a = on() ? 0.6 * Math.min(1, (1 - k) * 6) : 0; });
      this.discs.take(zone.life, x, 0.06, z, 0x7ff0ff, (it, k) => { it.s = r; it.a = on() ? 0.12 : 0; if (on()) for (let i = 0; i < 2; i++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * r; this.particles.burst(x + Math.cos(a) * d, 6, z + Math.sin(a) * d, 0x7ff0ff, 1, 0.5, 0.35, 0.35, 40); } });
    } else if (kind === 'sanctum') {   // 牧師聖域：金色地面光圈（zone_follow 時跟著玩家）
      const follow = (it) => { if (zone.follow && on()) { it.x = zone.x; it.z = zone.z; } };
      this.rings.take(zone.life, x, 0.09, z, 0xffe9a0, (it, k) => { follow(it); it.s = zone.r; it.a = on() ? 0.55 * Math.min(1, (1 - k) * 6) : 0; });
      this.discs.take(zone.life, x, 0.06, z, 0xfff3b0, (it, k) => { follow(it); it.s = zone.r; it.a = on() ? 0.16 : 0; if (on() && Math.random() < 0.25) this.particles.burst(it.x + (Math.random() - 0.5) * zone.r * 1.4, 0.2, it.z + (Math.random() - 0.5) * zone.r * 1.4, 0xfff3b0, 1, 0.6, 1.0, 0.5, -2); });
    } else if (kind === 'rift_linger') {
      this.rift(zone.points, zone.life, 0.45);
    }
  }
  nova(x, z, r, color = 0xbfe8ff) { this.ring(x, z, r, color, 0.45); this.discs.take(0.3, x, 0.06, z, color, (it, k) => { it.s = r * (0.4 + 0.6 * k); it.a = 0.35 * (1 - k); }); }
  iceWall(x, z, w, angle, life) {
    const cs0 = Math.cos(angle), sn0 = Math.sin(angle);
    const m = this.walls.take(life, (mm, k, dt) => {
      const grow = Math.min(1, (k * life) / 0.25), fade = k > 0.9 ? (1 - k) / 0.1 : 1;
      mm.scale.set(1, grow * fade, 1); mm.material.opacity = 0.42 * fade * (this.wallGain ?? 1);
    });
    const n = Math.min(24, Math.round(w)), cs = Math.cos(angle), sn = Math.sin(angle);
    for (let i = 0; i < n; i++) {
      const t = (i - (n - 1) / 2) * (w / n), h = 0.9 + Math.random() * 0.4;   // 第 6 輪：冰牆壓到腰高，不擋視線
      this.tmp.position.set(t * cs, h / 2, t * sn); this.tmp.scale.set(w / n * 1.05, h, 0.9); this.tmp.rotation.set(0, -angle, (Math.random() - 0.5) * 0.15); this.tmp.updateMatrix();
      m.setMatrixAt(i, this.tmp.matrix);
    }
    m.count = n; m.instanceMatrix.needsUpdate = true; m.position.set(x, 0, z);
    const it = this.walls.items.find((q) => q.m === m); if (it) it.seg = { ax: x - cs0 * w / 2, az: z - sn0 * w / 2, bx: x + cs0 * w / 2, bz: z + sn0 * w / 2 };
    this.particles.burst(x, 0.5, z, 0xdff8ff, 24, 7, 0.9, 0.8);
  }
  rift(points, life = 0.6, alpha = 0.7) {   // 第 14 輪：整體淡一點
    const m = this.rifts.take(life, (mm, k) => { mm.material.opacity = alpha * (life > 1 ? (0.7 + 0.3 * Math.sin(k * life * 8)) * Math.min(1, (1 - k) * 6) : 1 - k * k); });
    const pos = [], w = 0.5;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1, nx = -dz / L * w, nz = dx / L * w;
      pos.push(a.x + nx, 0.12, a.z + nz, a.x - nx, 0.12, a.z - nz, b.x + nx, 0.12, b.z + nz, b.x + nx, 0.12, b.z + nz, a.x - nx, 0.12, a.z - nz, b.x - nx, 0.12, b.z - nz);
      // 立起來的光幕：第 14 輪壓到腰高 1.2 公尺（原本 2.6 公尺，靠近時白牆蓋住 1/3 畫面）
      pos.push(a.x, 0, a.z, b.x, 0, b.z, a.x, 1.2, a.z, a.x, 1.2, a.z, b.x, 0, b.z, b.x, 1.2, b.z);
    }
    m.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.geometry.computeBoundingSphere();
    for (const p of points) this.particles.burst(p.x, 1.2, p.z, 0xd8b4ff, 2, 4, 0.5, 0.6);
  }
  meteorWarn(x, z, r, delay) {
    this.rings.take(delay, x, 0.1, z, 0xbfe6ff, (it, k) => { it.s = r * (1.15 - k * 0.15);   // 第 6 輪：自己的隕石用白藍，紅橘只留給會傷人的
 it.a = (0.3 + 0.5 * Math.abs(Math.sin(k * 14))) * k; });
    const rock = this.meteorRock.take(delay, (mm, k) => { mm.position.set(x + 12 * (1 - k), 40 * (1 - k) + 1, z - 10 * (1 - k)); mm.rotation.x += 0.1; mm.rotation.z += 0.07; });
    rock.position.set(x + 12, 40, z - 10);
  }
}
