// 場景：低多邊形地形、樹、石頭、遠山、天空、場地邊界。三角形預算 2 萬內、只用方向光 + 半球光、不開即時陰影。
// 之後關卡內容部的地圖檔可以替換 buildWorld 的參數（theme、障礙物位置）。
import * as THREE from 'three';
import { createRng } from '../core/rng.js';

export const THEMES = {
  village: { sky: [0x3d8be0, 0x9fd3ff, 0xfff1d8], fog: 0xcfe9ff, ground: [0.27, 0.5, 0.45], tree: [0x2f7d4a, 0x3a8f52, 0x58b048], rock: 0x9a9a92 },
};

const flat = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, flatShading: true, ...o });

export function buildWorld(scene, { arena = 46, theme = 'village', seed = 7 } = {}) {
  const T = THEMES[theme] || THEMES.village, rng = createRng(seed);
  scene.background = new THREE.Color(T.fog);
  scene.fog = new THREE.Fog(T.fog, 22, 62);   // 企劃書：60 公尺外淡出
  // 天空漸層
  const skyU = { top: { value: new THREE.Color(T.sky[0]) }, mid: { value: new THREE.Color(T.sky[1]) }, bot: { value: new THREE.Color(T.sky[2]) } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 16, 8), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform vec3 top, mid, bot; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0. ? mix(mid, top, pow(min(1., h * 1.6), .8)) : mix(mid, bot, min(1., -h * 6.)); gl_FragColor = vec4(c, 1.); }',
  }));
  sky.renderOrder = -10; scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xe4f4ff, 0x5a8a3a, 1.1));
  const sun = new THREE.DirectionalLight(0xfff0d2, 1.5); sun.position.set(30, 60, 20); scene.add(sun);

  // 地面：平面著色，每片三角形略不同綠
  const R = arena + 40;
  const gg = new THREE.CircleGeometry(R, 48, 0, Math.PI * 2).toNonIndexed();
  // 細分：用多圈環，讓三角形有變化（約 4k 三角形）
  const ground = new THREE.Mesh(ringGround(R, 18, 48, T, rng), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }));
  ground.name = 'ground'; scene.add(ground);
  gg.dispose();

  // 場地邊界：一圈發光石柱 + 地面淡光環，讓玩家知道邊界
  const pillarGeo = new THREE.CylinderGeometry(0.5, 0.8, 3.2, 5); pillarGeo.translate(0, 1.6, 0);
  const pillars = new THREE.InstancedMesh(pillarGeo, flat(0x8d8ba0, { emissive: 0x3a2a6a, emissiveIntensity: 0.4 }), 40);
  const o = new THREE.Object3D();
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; o.position.set(Math.cos(a) * (arena + 0.6), 0, Math.sin(a) * (arena + 0.6)); o.rotation.y = a; o.scale.setScalar(rng.range(0.8, 1.2)); o.updateMatrix(); pillars.setMatrixAt(i, o.matrix); }
  scene.add(pillars);
  const ring = new THREE.Mesh(new THREE.RingGeometry(arena - 0.4, arena + 0.4, 96), new THREE.MeshBasicMaterial({ color: 0xb8a0ff, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; scene.add(ring);

  // 樹（場外一圈 + 場內零星），實例化
  const trunk = new THREE.CylinderGeometry(0.25, 0.4, 2.4, 5); trunk.translate(0, 1.2, 0);
  const cone = new THREE.ConeGeometry(2.0, 4.6, 6); cone.translate(0, 4.4, 0);
  const pos = [];
  for (let i = 0; i < 140; i++) { const a = rng.range(0, Math.PI * 2), r = rng.range(arena + 3, arena + 34); pos.push([Math.cos(a) * r, Math.sin(a) * r, rng.range(0.9, 1.7)]); }
  for (let i = 0; i < 14; i++) { const a = rng.range(0, Math.PI * 2), r = rng.range(14, arena - 6); pos.push([Math.cos(a) * r, Math.sin(a) * r, rng.range(0.8, 1.2)]); }
  const trunks = new THREE.InstancedMesh(trunk, flat(0x7a5230), pos.length);
  const crowns = T.tree.map((c) => new THREE.InstancedMesh(cone, flat(c), pos.length));
  const counts = crowns.map(() => 0);
  pos.forEach(([x, z, s], i) => {
    o.position.set(x, 0, z); o.rotation.set(0, rng.range(0, 6), 0); o.scale.setScalar(s); o.updateMatrix();
    trunks.setMatrixAt(i, o.matrix);
    const k = i % crowns.length; crowns[k].setMatrixAt(counts[k]++, o.matrix);
  });
  crowns.forEach((m, k) => { m.count = counts[k]; scene.add(m); });
  scene.add(trunks);
  const obstacles = pos.filter(([x, z]) => Math.hypot(x, z) < arena).map(([x, z, s]) => ({ x, z, r: 0.6 * s }));

  // 石頭、草叢
  const rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), flat(T.rock), 50);
  for (let i = 0; i < 50; i++) { const a = rng.range(0, 6.28), r = rng.range(6, arena + 20); o.position.set(Math.cos(a) * r, 0.15, Math.sin(a) * r); o.scale.set(rng.range(0.3, 1.2), rng.range(0.2, 0.7), rng.range(0.3, 1.1)); o.rotation.set(rng.next(), rng.range(0, 3), rng.next()); o.updateMatrix(); rocks.setMatrixAt(i, o.matrix); }
  scene.add(rocks);
  const tuft = new THREE.ConeGeometry(0.16, 0.6, 3); tuft.translate(0, 0.3, 0);
  const tufts = new THREE.InstancedMesh(tuft, flat(0x5fae3c), 700);
  for (let i = 0; i < 700; i++) { const a = rng.range(0, 6.28), r = Math.sqrt(rng.next()) * (arena + 10); o.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); o.rotation.set(rng.range(-0.3, 0.3), rng.range(0, 3), 0); o.scale.setScalar(rng.range(0.7, 1.5)); o.updateMatrix(); tufts.setMatrixAt(i, o.matrix); }
  scene.add(tufts);

  // 遠山（霧外剪影）
  const mtn = flat(0x7d8fa3, { fog: false, emissive: 0x4a5a70, emissiveIntensity: 0.5 });
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2 + rng.range(-0.1, 0.1), r = 190, h = rng.range(40, 80);
    const m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.9, h, 5), mtn); m.position.set(Math.cos(a) * r, h / 2 - 6, Math.sin(a) * r); scene.add(m);
  }
  return { ground, sky, obstacles };
}

function ringGround(R, rings, seg, T, rng) {
  const pos = [], col = [], c = new THREE.Color();
  const pt = (ri, si) => { const r = (ri / rings) ** 1.3 * R, a = si / seg * Math.PI * 2 + (ri % 2) * (Math.PI / seg); const h = r > R * 0.72 ? (r - R * 0.72) * 0.25 * (1 + Math.sin(a * 5)) : 0; return [Math.cos(a) * r, h, Math.sin(a) * r]; };
  for (let ri = 0; ri < rings; ri++) for (let si = 0; si < seg; si++) {
    const a = pt(ri, si), b = pt(ri, si + 1), d = pt(ri + 1, si), e = pt(ri + 1, si + 1);
    for (const tri of [[a, d, b], [b, d, e]]) {
      c.setHSL(T.ground[0] + rng.range(-0.025, 0.02), T.ground[1] + rng.range(-0.06, 0.06), T.ground[2] + rng.range(-0.04, 0.04));
      for (const v of tri) { pos.push(...v); col.push(c.r, c.g, c.b); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  return g;
}
