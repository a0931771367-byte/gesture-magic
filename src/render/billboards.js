// 看板（永遠面向鏡頭的圖片）的實例化繪製：同一張圖集的所有怪一次 draw call 畫完。
// 每個實例：位置（instanceMatrix 平移）、寬高（instanceMatrix 縮放）、aFrame（圖集格）、aFlash（受擊白光）、aAlpha。
import * as THREE from 'three';

const VERT = /* glsl */`
attribute float aFrame; attribute float aFlash; attribute float aAlpha; attribute vec3 aTint;
uniform vec2 uGrid;
varying vec2 vUv; varying float vFlash; varying float vAlpha; varying float vDepth; varying vec3 vTint;
void main(){
  vec3 c = instanceMatrix[3].xyz;
  float sx = length(instanceMatrix[0].xyz), sy = length(instanceMatrix[1].xyz);
  vec3 r = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));   // 只繞 Y 軸轉（圓柱看板），怪物不會往後倒
  vec3 wp = c + r * position.x * sx + vec3(0.0, position.y * sy, 0.0);
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  float col = mod(aFrame, uGrid.x), row = floor(aFrame / uGrid.x);
  vUv = vec2((col + uv.x) / uGrid.x, 1.0 - (row + 1.0 - uv.y) / uGrid.y);
  vFlash = aFlash; vAlpha = aAlpha; vDepth = -mv.z; vTint = aTint;
}`;
const FRAG = /* glsl */`
uniform sampler2D uMap; uniform vec2 uTexel; uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar;
varying vec2 vUv; varying float vFlash; varying float vAlpha; varying float vDepth; varying vec3 vTint;
void main(){
  vec4 t = texture2D(uMap, vUv);
  if (t.a < 0.4) discard;
  vec3 col = t.rgb * vTint;
  col = mix(col, vec3(1.0), vFlash);
  float fog = smoothstep(uFogNear, uFogFar, vDepth);
#ifdef SMOOTH
  // 貼近鏡頭的怪（另一批、由遠到近排序，最多 8 隻）：平滑半透明；輪廓用圖集本身的抗鋸齒邊（alpha 0.4～0.85 那圈）加強，不額外讀貼圖
  float edge = 1.0 - smoothstep(0.45, 0.9, t.a);
  float a = vAlpha + (1.0 - vAlpha) * edge * 0.75;
  gl_FragColor = vec4(mix(col, uFogColor, fog), clamp(a, 0.0, 1.0));
#else
  // 死亡淡出用網點遮罩（不需排序）
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (vAlpha < 0.999 && vAlpha < ign) discard;
  gl_FragColor = vec4(mix(col, uFogColor, fog), 1.0);
#endif
  #include <colorspace_fragment>
}`;

export class BillboardBatch {
  constructor(scene, atlas, capacity, fog, { smooth = false } = {}) {
    this.smooth = smooth;
    this.capacity = capacity;
    const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, 0.5, 0);
    this.aFrame = new THREE.InstancedBufferAttribute(new Float32Array(capacity), 1);
    this.aFlash = new THREE.InstancedBufferAttribute(new Float32Array(capacity), 1);
    this.aAlpha = new THREE.InstancedBufferAttribute(new Float32Array(capacity).fill(1), 1);
    this.aTint = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 3).fill(1), 3);
    for (const a of [this.aFrame, this.aFlash, this.aAlpha, this.aTint]) a.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aFrame', this.aFrame); geo.setAttribute('aFlash', this.aFlash); geo.setAttribute('aAlpha', this.aAlpha); geo.setAttribute('aTint', this.aTint);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, transparent: smooth, depthWrite: !smooth, defines: smooth ? { SMOOTH: 1 } : {},
      uniforms: { uTexel: { value: new THREE.Vector2(1 / (atlas.texture.image?.width || 1024), 1 / (atlas.texture.image?.height || 1024)) }, uMap: { value: atlas.texture }, uGrid: { value: new THREE.Vector2(atlas.cols, atlas.rows) }, uFogColor: { value: fog.color }, uFogNear: { value: fog.near }, uFogFar: { value: fog.far } },
    });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, capacity);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    if (smooth) this.mesh.renderOrder = 4;
    scene.add(this.mesh);
    this.m = new THREE.Matrix4();
    this.n = 0;
  }
  begin() { this.n = 0; }
  push(x, y, z, w, h, frame, flash = 0, alpha = 1, tint = null) {
    if (this.n >= this.capacity) return;
    const i = this.n++;
    this.m.makeScale(w, h, 1); this.m.setPosition(x, y, z);
    this.mesh.setMatrixAt(i, this.m);
    this.aFrame.array[i] = frame; this.aFlash.array[i] = flash; this.aAlpha.array[i] = alpha;
    const t = this.aTint.array; t[i * 3] = tint ? tint[0] : 1; t[i * 3 + 1] = tint ? tint[1] : 1; t[i * 3 + 2] = tint ? tint[2] : 1;
  }
  end() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    for (const a of [this.aFrame, this.aFlash, this.aAlpha, this.aTint]) a.needsUpdate = true;
  }
}

// 加亮混合的光點（投射物、光球、寶石光暈）：實例化 Sprite 風格
const GLOW_VERT = /* glsl */`
attribute vec3 aColor; varying vec3 vColor; varying vec2 vUv; varying float vNear;
void main(){
  vec3 c = instanceMatrix[3].xyz; float s = length(instanceMatrix[0].xyz);
  vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 wp = c + (r * position.x + u * position.y) * s;
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  vNear = clamp((-(viewMatrix * vec4(c, 1.0)).z - 1.5) / 4.0, 0.12, 1.0);   // 離鏡頭 1.5～5.5m 逐漸變暗，避免近距離洗白
  vColor = aColor; vUv = uv;
}`;
const GLOW_FRAG = /* glsl */`
uniform float uGain;
varying vec3 vColor; varying vec2 vUv; varying float vNear;
void main(){
  float d = length(vUv - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d); float core = smoothstep(0.35, 0.0, d);
  gl_FragColor = vec4((vColor * a + mix(vColor, vec3(1.0), 0.6) * core * 0.8) * vNear * uGain, a);
}`;
export class GlowBatch {
  constructor(scene, capacity) {
    this.capacity = capacity;
    const geo = new THREE.PlaneGeometry(1, 1);
    this.aColor = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 3), 3); this.aColor.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aColor', this.aColor);
    this.uGain = { value: 1 };
    const mat = new THREE.ShaderMaterial({ uniforms: { uGain: this.uGain }, vertexShader: GLOW_VERT, fragmentShader: GLOW_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    this.mesh = new THREE.InstancedMesh(geo, mat, capacity);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.count = 0; this.mesh.renderOrder = 5;
    scene.add(this.mesh);
    this.m = new THREE.Matrix4(); this.n = 0; this.c = new THREE.Color();
  }
  begin() { this.n = 0; }
  push(x, y, z, size, color) {
    if (this.n >= this.capacity) return;
    const i = this.n++;
    this.m.makeScale(size, size, size); this.m.setPosition(x, y, z); this.mesh.setMatrixAt(i, this.m);
    this.c.set(color); this.aColor.array[i * 3] = this.c.r; this.aColor.array[i * 3 + 1] = this.c.g; this.aColor.array[i * 3 + 2] = this.c.b;
  }
  end() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = true; this.aColor.needsUpdate = true; }
}

// 美術部：技能特效貼圖（投射物本體、爆炸閃光）。一張 4×3 格的加亮圖集 assets/fx/fx.png，1 個 draw call。
// 圖集讀不到時整批不畫，原本的光點照常顯示，所以不影響遊戲。
export const FX_CELL = { spiritfire: 0, lightning: 1, windblade: 2, ice: 3, meteor: 4, rift: 5, impact: 6, booger: 7, enemyshot: 8, seal: 9, holy: 10, lance: 11 };
const SFX_VERT = /* glsl */`
attribute vec4 aData; attribute vec2 aSize; attribute float aAlpha;
uniform vec2 uGrid; varying vec2 vUv; varying float vA; varying float vNear;
void main(){
  vec3 c = instanceMatrix[3].xyz;
  vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float cs = cos(aData.y), sn = sin(aData.y);
  vec2 p = vec2(position.x * aSize.x, position.y * aSize.y);
  p = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
  vec4 mv = viewMatrix * vec4(c + r * p.x + u * p.y, 1.0);
  gl_Position = projectionMatrix * mv;
  vNear = clamp((-(viewMatrix * vec4(c, 1.0)).z - 1.2) / 3.5, 0.15, 1.0);
  float cell = aData.x; vec2 cr = vec2(mod(cell, uGrid.x), floor(cell / uGrid.x));
  vUv = (cr + vec2(uv.x, 1.0 - uv.y)) / uGrid; vUv.y = 1.0 - vUv.y; vA = aAlpha;
}`;
const SFX_FRAG = /* glsl */`
uniform sampler2D uMap; uniform float uGain; varying vec2 vUv; varying float vA; varying float vNear;
void main(){ vec4 t = texture2D(uMap, vUv); float a = t.a * vA * vNear * uGain; if (a < 0.01) discard; gl_FragColor = vec4(t.rgb * a, a); }`;
export class SpriteFXBatch {
  constructor(scene, capacity = 256, baseUrl = './') {
    this.capacity = capacity; this.ready = false; this.fading = [];
    const geo = new THREE.PlaneGeometry(1, 1);
    this.aData = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 2), 2).setUsage(THREE.DynamicDrawUsage);
    this.aAlpha = new THREE.InstancedBufferAttribute(new Float32Array(capacity), 1).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aData', this.aData); geo.setAttribute('aSize', this.aSize); geo.setAttribute('aAlpha', this.aAlpha);
    this.uGain = { value: 1 };
    this.mat = new THREE.ShaderMaterial({ uniforms: { uMap: { value: null }, uGrid: { value: new THREE.Vector2(4, 3) }, uGain: this.uGain }, vertexShader: SFX_VERT, fragmentShader: SFX_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, capacity);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.count = 0; this.mesh.renderOrder = 6; this.mesh.visible = false;
    scene.add(this.mesh);
    this.m = new THREE.Matrix4(); this.n = 0;
    new THREE.TextureLoader().load(baseUrl + 'assets/fx/fx.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace; this.mat.uniforms.uMap.value = tex; this.ready = true; this.mesh.visible = true;
    }, undefined, () => console.warn('[fx] 讀不到 assets/fx/fx.png，用程式光點'));
  }
  begin() { this.n = 0; }
  push(x, y, z, w, h, cell, rot = 0, alpha = 1) {
    if (!this.ready || this.n >= this.capacity) return;
    const i = this.n++;
    this.m.makeTranslation(x, y, z); this.mesh.setMatrixAt(i, this.m);
    this.aData.array[i * 4] = cell; this.aData.array[i * 4 + 1] = rot;
    this.aSize.array[i * 2] = w; this.aSize.array[i * 2 + 1] = h; this.aAlpha.array[i] = alpha;
  }
  // 一次性的閃光（爆炸、命中）：會自己放大淡出
  flash(x, y, z, size, cell = FX_CELL.impact, life = 0.35) { if (this.ready && this.fading.length < 64) this.fading.push({ x, y, z, size, cell, life, t: 0, rot: Math.random() * 6.28 }); }
  end(dt = 0) {
    for (let k = this.fading.length - 1; k >= 0; k--) {
      const f = this.fading[k]; f.t += dt; const u = f.t / f.life;
      if (u >= 1) { this.fading.splice(k, 1); continue; }
      const s = f.size * (0.6 + 0.6 * u); this.push(f.x, f.y, f.z, s, s, f.cell, f.rot, 1 - u * u);
    }
    this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = true;
    this.aData.needsUpdate = this.aSize.needsUpdate = this.aAlpha.needsUpdate = true;
  }
}
