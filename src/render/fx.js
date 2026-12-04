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

// 一次性網格特效的循環池（同種特效共用幾個 mesh）
class MeshPool {
  constructor(scene, n, make) { this.items = Array.from({ length: n }, () => { const m = make(); m.visible = false; scene.add(m); return { m, t: 0, life: 0, upd: null }; }); this.i = 0; }
  take(life, upd) { const it = this.items[this.i]; this.i = (this.i + 1) % this.items.length; it.t = 0; it.life = life; it.upd = upd; it.m.visible = true; return it.m; }
  update(dt) { for (const it of this.items) { if (!it.m.visible) continue; it.t += dt; const k = Math.min(1, it.t / it.life); it.upd?.(it.m, k, dt); if (k >= 1) it.m.visible = false; } }
}

const addMat = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.particles = new Particles(scene, 500);
    this.rings = new MeshPool(scene, 16, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 32), addMat(0xffffff)); m.rotation.x = -Math.PI / 2; return m; });
    this.balls = new MeshPool(scene, 12, () => new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), addMat(0xffffff)));
    // 閃電：每道 12 節細圓柱
    this.bolts = new MeshPool(scene, 8, () => { const g = new THREE.Group(); for (let i = 0; i < 16; i++) g.add(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 4, 1, true), addMat(i % 2 ? 0x7fb0ff : 0xffffff, i % 2 ? 0.5 : 1))); return g; });
    // 冰牆：一排冰塊（實例化 12 塊）
    this.walls = new MeshPool(scene, 4, () => new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xbfefff, emissive: 0x2a7aa0, emissiveIntensity: 0.6, transparent: true, opacity: 0.85, flatShading: true }), 24));
    // 裂縫：地上發光的帶狀折線
    this.rifts = new MeshPool(scene, 4, () => { const m = new THREE.Mesh(new THREE.BufferGeometry(), addMat(0xd8b4ff, 1)); m.frustumCulled = false; return m; });
    this.meteorRock = new MeshPool(scene, 2, () => new THREE.Mesh(new THREE.DodecahedronGeometry(3, 0), new THREE.MeshLambertMaterial({ color: 0x3a2a22, emissive: 0xff4a10, emissiveIntensity: 0.8, flatShading: true })));
    this.tmp = new THREE.Object3D();
  }
  update(dt) {
    this.particles.update(dt);
    for (const p of [this.rings, this.balls, this.bolts, this.walls, this.rifts, this.meteorRock]) p.update(dt);
  }
  explode(x, y, z, r, color = 0xffa040, camDist = 99) {
    // 爆炸火球：離鏡頭太近時縮小變淡，避免整個畫面被白光蓋住（混戰中要看得清楚）
    const near = Math.max(0.25, Math.min(1, (camDist - 2) / 10));
    const ball = this.balls.take(0.35, (m, k) => { m.scale.setScalar(r * (0.25 + k * 0.45) * near); m.material.opacity = (1 - k) * 0.55 * near; });
    ball.position.set(x, Math.min(y, r * 0.4), z); ball.material.color.set(color);
    this.ring(x, z, r, color);
    this.particles.burst(x, y, z, color, Math.min(30, 8 + r * 3), 4 + r * 1.5, 0.7, 0.9);
  }
  ring(x, z, r, color = 0xffffff, life = 0.5) {
    const m = this.rings.take(life, (mm, k) => { mm.scale.setScalar(0.5 + k * r * 1.1); mm.material.opacity = 1 - k; });
    m.position.set(x, 0.08, z); m.material.color.set(color);
  }
  lightning(points, small = false) {
    for (const p of points) {
      const g = this.bolts.take(small ? 0.22 : 0.32, (m, k) => { m.children.forEach((c, j) => (c.material.opacity = (1 - k) * (j % 2 ? 0.3 : 0.9) * (small ? 0.7 : 1))); });
      const top = { x: p.x + (Math.random() - 0.5) * 4, y: small ? 12 : 30, z: p.z + (Math.random() - 0.5) * 4 };
      const n = 8, pts = [];
      for (let i = 0; i <= n; i++) { const t = i / n; pts.push(new THREE.Vector3(top.x + (p.x - top.x) * t + (i && i < n ? (Math.random() - 0.5) * 2.4 : 0), top.y * (1 - t), top.z + (p.z - top.z) * t + (i && i < n ? (Math.random() - 0.5) * 2.4 : 0))); }
      g.children.forEach((c, j) => {
        const seg = Math.floor(j / 2); if (seg >= n) { c.visible = false; return; }
        c.visible = true;
        const a = pts[seg], b = pts[seg + 1], w = (small ? 0.08 : 0.16) * (j % 2 ? 3.5 : 1);
        c.position.copy(a).lerp(b, 0.5); c.scale.set(w, a.distanceTo(b), w);
        c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      });
      this.particles.burst(p.x, 0.5, p.z, 0xcfe3ff, small ? 6 : 14, 7, 0.5, 0.6);
      this.ring(p.x, p.z, small ? 1.5 : 2.5, 0xcfe3ff, 0.35);
    }
  }
  iceWall(x, z, w, angle, life) {
    const m = this.walls.take(life, (mm, k, dt) => {
      const grow = Math.min(1, (k * life) / 0.25), fade = k > 0.9 ? (1 - k) / 0.1 : 1;
      mm.scale.set(1, grow * fade, 1); mm.material.opacity = 0.85 * fade;
    });
    const n = Math.min(24, Math.round(w)), cs = Math.cos(angle), sn = Math.sin(angle);
    for (let i = 0; i < n; i++) {
      const t = (i - (n - 1) / 2) * (w / n), h = 2.2 + Math.random() * 1.4;
      this.tmp.position.set(t * cs, h / 2, t * sn); this.tmp.scale.set(w / n * 1.05, h, 0.9); this.tmp.rotation.set(0, -angle, (Math.random() - 0.5) * 0.15); this.tmp.updateMatrix();
      m.setMatrixAt(i, this.tmp.matrix);
    }
    m.count = n; m.instanceMatrix.needsUpdate = true; m.position.set(x, 0, z);
    this.particles.burst(x, 0.5, z, 0xdff8ff, 24, 7, 0.9, 0.8);
  }
  rift(points) {
    const m = this.rifts.take(0.6, (mm, k) => { mm.material.opacity = 1 - k * k; });
    const pos = [], w = 0.5;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1, nx = -dz / L * w, nz = dx / L * w;
      pos.push(a.x + nx, 0.12, a.z + nz, a.x - nx, 0.12, a.z - nz, b.x + nx, 0.12, b.z + nz, b.x + nx, 0.12, b.z + nz, a.x - nx, 0.12, a.z - nz, b.x - nx, 0.12, b.z - nz);
      // 立起來的光幕
      pos.push(a.x, 0, a.z, b.x, 0, b.z, a.x, 2.6, a.z, a.x, 2.6, a.z, b.x, 0, b.z, b.x, 2.6, b.z);
    }
    m.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.geometry.computeBoundingSphere();
    for (const p of points) this.particles.burst(p.x, 1.2, p.z, 0xd8b4ff, 2, 4, 0.5, 0.6);
  }
  meteorWarn(x, z, r, delay) {
    const m = this.rings.take(delay, (mm, k) => { mm.scale.setScalar(r * (1.15 - k * 0.15)); mm.material.opacity = (0.3 + 0.5 * Math.abs(Math.sin(k * 14))) * k; });
    m.position.set(x, 0.1, z); m.material.color.set(0xff5a2a);
    const rock = this.meteorRock.take(delay, (mm, k) => { mm.position.set(x + 12 * (1 - k), 40 * (1 - k) + 1, z - 10 * (1 - k)); mm.rotation.x += 0.1; mm.rotation.z += 0.07; });
    rock.position.set(x + 12, 40, z - 10);
  }
}
