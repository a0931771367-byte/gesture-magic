// 美術部：GPU 粒子。位置全在頂點著色器裡算（起點＋速度×時間＋重力），CPU 只在「生出來」那一刻寫一次資料，
// 所以上萬顆也只要 1 個 draw call、幾乎不吃 CPU。兩組：加亮（火焰、電花、魔光、餘燼）＋一般混合（煙）。
import * as THREE from 'three';

// 形狀：0 火焰（白芯→色→暗紅→透明）、1 火花（小亮點、會拉長）、2 煙（柔軟、會變大變淡）、3 魔光（純色柔球）
export const GP = { fire: 0, spark: 1, smoke: 2, glow: 3 };

const VERT = /* glsl */`
attribute vec3 aVel; attribute vec4 aInfo; attribute vec3 aColor; attribute vec2 aPhys;
uniform float uTime; uniform float uScale;
varying vec3 vColor; varying float vK; varying float vKind; varying float vSeed;
void main(){
  float born = aInfo.x, life = aInfo.y, size = aInfo.z, kind = aInfo.w;
  float t = uTime - born, k = t / life;
  vKind = kind; vColor = aColor; vK = k; vSeed = fract(born * 13.7 + position.x * 3.1);
  if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  float drag = aPhys.y;                                      // 阻力：速度隨時間指數衰減
  float dt = drag > 0.0 ? (1.0 - exp(-drag * t)) / drag : t;
  vec3 p = position + aVel * dt + vec3(0.0, -0.5 * aPhys.x * t * t, 0.0);
  if (kind < 0.5) p.x += sin(t * 9.0 + vSeed * 20.0) * 0.12 * k;   // 火焰左右搖曳
  if (kind > 1.5 && kind < 2.5) p.y = max(p.y, 0.1);
  p.y = max(p.y, 0.03);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = size;
  if (kind < 0.5) s *= (1.0 - k * 0.55) * (0.6 + 0.4 * smoothstep(0.0, 0.12, k));
  else if (kind < 1.5) s *= 1.0 - k * 0.7;
  else if (kind < 2.5) s *= 0.5 + k * 1.6;
  else s *= 1.0 - k * 0.3;
  gl_PointSize = min(220.0, s * uScale / max(0.3, -mv.z));
}`;
const FRAG_ADD = /* glsl */`
uniform float uGain; varying vec3 vColor; varying float vK; varying float vKind; varying float vSeed;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = length(c) * 2.0;
  if (d > 1.0) discard;
  vec3 col; float a;
  if (vKind < 0.5) {                                         // 火焰：白芯→主色→暗→滅
    // 火舌：上窄下寬的水滴形（gl_PointCoord 的 y 往下），往上飄時像一條條火焰
    float wdt = 0.5 * sqrt(clamp(c.y + 0.55, 0.0, 1.0)) + 0.06;
    float fd = length(vec2(c.x / wdt * 0.5, c.y)) * 2.0;
    float core = smoothstep(1.0, 0.0, mix(d, fd, 0.85));
    vec3 hot = mix(vec3(1.0), vColor, smoothstep(0.0, 0.18, vK));
    col = mix(hot, vColor * 0.35, smoothstep(0.35, 1.0, vK));
    a = pow(core, 2.2) * (1.0 - smoothstep(0.5, 1.0, vK)) * 0.7;
  } else if (vKind < 1.5) {                                  // 火花
    a = smoothstep(1.0, 0.1, d) * (1.0 - vK); col = mix(vec3(1.0), vColor, vK);
  } else {                                                   // 魔光
    a = pow(smoothstep(1.0, 0.0, d), 2.0) * (1.0 - vK); col = vColor;
  }
  a *= uGain; if (a < 0.01) discard;
  gl_FragColor = vec4(col * a, a);
}`;
const FRAG_SMOKE = /* glsl */`
uniform float uGain; varying vec3 vColor; varying float vK; varying float vSeed;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = length(c) * 2.0;
  float n = 0.85 + 0.15 * sin(atan(c.y, c.x) * 5.0 + vSeed * 30.0);   // 邊緣不規則一點
  float a = smoothstep(n, 0.2, d) * 0.42 * smoothstep(0.0, 0.12, vK) * (1.0 - vK) * uGain;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
}`;

class Pool {
  constructor(scene, cap, frag, blending, renderOrder) {
    this.cap = cap; this.next = 0; this.dirtyFrom = cap; this.dirtyTo = -1;
    const g = this.geo = new THREE.BufferGeometry();
    const mk = (n) => new THREE.BufferAttribute(new Float32Array(cap * n), n).setUsage(THREE.DynamicDrawUsage);
    this.aPos = mk(3); this.aVel = mk(3); this.aInfo = mk(4); this.aColor = mk(3); this.aPhys = mk(2);
    this.aInfo.array.fill(-1000);
    g.setAttribute('position', this.aPos); g.setAttribute('aVel', this.aVel); g.setAttribute('aInfo', this.aInfo); g.setAttribute('aColor', this.aColor); g.setAttribute('aPhys', this.aPhys);
    this.uniforms = { uTime: { value: 0 }, uScale: { value: 300 }, uGain: { value: 1 } };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERT, fragmentShader: frag, transparent: true, depthWrite: false, blending }));
    this.points.frustumCulled = false; this.points.renderOrder = renderOrder;
    scene.add(this.points);
  }
  write(x, y, z, vx, vy, vz, born, life, size, kind, r, gg, b, grav, drag) {
    const i = this.next; this.next = (this.next + 1) % this.cap;
    this.aPos.array.set([x, y, z], i * 3); this.aVel.array.set([vx, vy, vz], i * 3);
    this.aInfo.array.set([born, life, size, kind], i * 4); this.aColor.array.set([r, gg, b], i * 3); this.aPhys.array.set([grav, drag], i * 2);
    if (i < this.dirtyFrom) this.dirtyFrom = i; if (i > this.dirtyTo) this.dirtyTo = i;
  }
  flush(time) {
    this.uniforms.uTime.value = time;
    if (this.dirtyTo < 0) return;
    for (const [a, n] of [[this.aPos, 3], [this.aVel, 3], [this.aInfo, 4], [this.aColor, 3], [this.aPhys, 2]]) {
      a.clearUpdateRanges(); a.addUpdateRange(this.dirtyFrom * n, (this.dirtyTo - this.dirtyFrom + 1) * n); a.needsUpdate = true;
    }
    this.dirtyFrom = this.cap; this.dirtyTo = -1;
  }
}

export class GPUParticles {
  constructor(scene, { cap = 14000, smokeCap = 3000 } = {}) {
    this.add = new Pool(scene, cap, FRAG_ADD, THREE.AdditiveBlending, 7);
    this.smoke = new Pool(scene, smokeCap, FRAG_SMOKE, THREE.NormalBlending, 4);
    this.time = 0; this.c = new THREE.Color(); this.budget = 1;
  }
  setGain(v) { this.add.uniforms.uGain.value = v; this.smoke.uniforms.uGain.value = Math.min(1, v + 0.2); this.budget = Math.max(0.35, v); }
  setViewport(h, fovDeg) { const s = h / (2 * Math.tan(fovDeg * Math.PI / 360)); this.add.uniforms.uScale.value = s; this.smoke.uniforms.uScale.value = s; }
  // 通用噴發：o = { n, color, kind, speed, up, spread(位置散布), life, size, grav, drag, dir:{x,y,z}, cone }
  emit(x, y, z, o) {
    if (this.off) return;   // ?lowfx=1 測試模式不發粒子
    const n = Math.round((o.n ?? 20) * this.budget), kind = o.kind ?? GP.fire, pool = kind === GP.smoke ? this.smoke : this.add;
    this.c.set(o.color ?? 0xffffff); const { r, g, b } = this.c;
    const sp = o.speed ?? 4, up = o.up ?? 0, spread = o.spread ?? 0, life = o.life ?? 0.8, size = o.size ?? 0.5, grav = o.grav ?? 0, drag = o.drag ?? 1.5;
    for (let i = 0; i < n; i++) {
      let vx, vy, vz;
      if (o.dir) { const cone = o.cone ?? 0.3; vx = o.dir.x + (Math.random() - 0.5) * cone; vy = o.dir.y + (Math.random() - 0.5) * cone; vz = o.dir.z + (Math.random() - 0.5) * cone; }
      else { const a = Math.random() * 6.283, u = o.flat ? (Math.random() * 0.3) : Math.random() * 2 - 1, h = Math.sqrt(1 - u * u); vx = Math.cos(a) * h; vy = Math.abs(u) * (o.hemi === false ? Math.sign(u) : 1); vz = Math.sin(a) * h; }
      const s = sp * (0.35 + Math.random() * 0.65);
      const px = x + (Math.random() - 0.5) * spread, py = y + (Math.random() - 0.5) * spread * (o.flat ? 0.1 : 0.5), pz = z + (Math.random() - 0.5) * spread;
      const jitter = 0.75 + Math.random() * 0.5;
      pool.write(px, py, pz, vx * s, vy * s + up * (0.6 + Math.random() * 0.6), vz * s, this.time - Math.random() * (o.stagger ?? 0), life * jitter, size * (0.6 + Math.random() * 0.8), kind, r * jitter, g * jitter, b * jitter, grav, drag);
    }
  }
  // 地面上一圈範圍內持續冒火（每幀呼叫，rate＝每秒顆數）
  burn(x, z, radius, color, rate, dt, { height = 1, size = 0.9, smoke = 0x2a2a30 } = {}) {
    const want = rate * dt * this.budget; let n = Math.floor(want); if (Math.random() < want - n) n++;
    this.c.set(color); const { r, g, b } = this.c;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * radius;
      this.add.write(x + Math.cos(a) * d, 0.1, z + Math.sin(a) * d, (Math.random() - 0.5) * 0.5, 1.6 * height + Math.random() * 1.8 * height, (Math.random() - 0.5) * 0.5, this.time, 0.5 + Math.random() * 0.5, size * (0.6 + Math.random() * 0.8), GP.fire, r, g, b, -0.5, 1.2);
      if (smoke && Math.random() < 0.12) { this.c.set(smoke); this.smoke.write(x + Math.cos(a) * d, 1.2 * height, z + Math.sin(a) * d, (Math.random() - 0.5) * 0.4, 1.5 + Math.random(), (Math.random() - 0.5) * 0.4, this.time, 1.6 + Math.random(), 2.2, GP.smoke, this.c.r, this.c.g, this.c.b, -0.2, 0.6); this.c.set(color); }
    }
  }
  update(dt) { this.time += dt; this.add.flush(this.time); this.smoke.flush(this.time); }
}
