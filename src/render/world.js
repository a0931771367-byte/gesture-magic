// 場景：低多邊形地形、樹、石頭、遠山、天空、場地邊界。三角形預算 2 萬內、只用方向光 + 半球光、不開即時陰影。
// 之後關卡內容部的地圖檔可以替換 buildWorld 的參數（theme、障礙物位置）。
import * as THREE from 'three';
import { createRng } from '../core/rng.js';

// 每個章節一套色調。village＝序章「燃燒的村莊」：黃昏、房子起火、餘燼往上飄。
export const THEMES = {
  village: { sky: [0x24163e, 0xd4583a, 0xffb36a], fog: 0x7a3e34, fogNear: 18, fogFar: 58, ground: [0.13, 0.32, 0.26], tree: [0x3a4a2a, 0x4a4a28, 0x5a3a20], rock: 0x6a5a52, tuft: 0x6a6a30,
    hemi: [0xffb08a, 0x2a1a18, 0.85], sun: [0xff8a40, 1.5, [-40, 18, -30]], houses: 14, fires: true, embers: 0xff8a3a, pillar: 0x6a5a5a, mtn: [0x3a1e2a, 0x2a1020] },
  hamlet: { sky: [0x4a7ad0, 0xf0c890, 0xffe0b0], fog: 0xe0c8a8, fogNear: 20, fogFar: 70, ground: [0.24, 0.42, 0.42], tree: [0x3a7a4a, 0x4a8a50, 0x5a9a48], rock: 0x9a9088, tuft: 0x6aa040,
    hemi: [0xfff0d8, 0x5a6a3a, 1.05], sun: [0xffd8a0, 1.4, [-40, 30, -20]], houses: 10, trees: 90, embers: 0xffe8a0, pillar: 0x9a8a7a },
  // 城鎮營地：村莊廢墟旁的黃昏，廢屋只剩焦黑屋殼和餘煙
  camp: { sky: [0x2a3a6a, 0xd08a6a, 0xffc890], fog: 0x9a7a70, fogNear: 18, fogFar: 64, ground: [0.12, 0.3, 0.3], tree: [0x2f5a3a, 0x3a6a40, 0x4a7a40], rock: 0x7a7068, tuft: 0x5a7a3a,
    hemi: [0xffd0b0, 0x2a2a3a, 0.75], sun: [0xff9a5a, 1.0, [-40, 14, -30]], houses: 8, fires: true, smolder: true, trees: 70, innerTrees: 0, pillar: 0x6a5a5a, mtn: [0x3a2a3a, 0x2a1a2a] },
  forest: { sky: [0x2a4a40, 0x7a9a8a, 0xb8d0c0], fog: 0x8aa89a, fogNear: 4, fogFar: 30, ground: [0.3, 0.32, 0.18], tree: [0x1f5a34, 0x2a6a3a, 0x3a7a3a], rock: 0x7a8a7a, tuft: 0x4a8a3a,
    hemi: [0xcfffe0, 0x2a4a2a, 1.0], sun: [0xe8ffd8, 1.1, [20, 60, 30]], trees: 260, embers: 0xc8ffb0, mtn: [0x2a3a34, 0x1a2a24] },
  desert: { sky: [0x3a8ad0, 0xf0d0a0, 0xffe8c0], fog: 0xe8c898, fogNear: 24, fogFar: 66, ground: [0.1, 0.5, 0.62], tree: [0x6a8a3a, 0x7a9a40, 0x5a7a30], rock: 0xc09a6a, tuft: 0xb09a50,
    hemi: [0xfff0d0, 0x8a6a3a, 1.1], sun: [0xfff0c0, 1.7, [30, 70, 10]], trees: 30 },
  frost: { sky: [0x4a6aa0, 0xc0d8f0, 0xf0f8ff], fog: 0xd0e0f0, fogNear: 16, fogFar: 56, ground: [0.58, 0.25, 0.82], tree: [0xd8e8f0, 0x9ab8c8, 0x7a98a8], rock: 0xa0b0c0, tuft: 0xc0d8e8,
    hemi: [0xe0f0ff, 0x6a7a9a, 1.1], sun: [0xe0f0ff, 1.2, [20, 50, -30]], embers: 0xffffff },
  void: { sky: [0x0a0418, 0x3a1a5a, 0x6a2a8a], fog: 0x2a1040, fogNear: 14, fogFar: 52, ground: [0.76, 0.3, 0.16], tree: [0x3a2a5a, 0x4a2a6a, 0x2a1a4a], rock: 0x4a3a6a, tuft: 0x5a3a8a,
    hemi: [0xb08aff, 0x1a0a2a, 0.9], sun: [0xd0a0ff, 1.0, [0, 60, 0]], trees: 40, embers: 0xc08aff },
};

const flat = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, flatShading: true, ...o });

export function buildWorld(scene, { arena = 46, theme = 'village', seed = 7, variant = '' } = {}) {
  const base = THEMES[theme] || THEMES.village, rng = createRng(seed);
  // 同章節的後段關卡更深、更暗：深處 / 魔王關霧更濃、光更弱、樹更多
  const depth = /_s3|boss/.test(variant) ? 2 : /_s2/.test(variant) ? 1 : 0;
  const dark = (c, k) => new THREE.Color(c).multiplyScalar(1 - k).getHex();
  const T = depth ? { ...base, fog: dark(base.fog, depth * 0.18), sky: base.sky.map((c) => dark(c, depth * 0.2)), fogNear: (base.fogNear ?? 22) * (1 - depth * 0.2), fogFar: (base.fogFar ?? 62) * (1 - depth * 0.12),
    hemi: base.hemi && [base.hemi[0], base.hemi[1], base.hemi[2] * (1 - depth * 0.15)], trees: Math.round((base.trees ?? 140) * (1 + depth * 0.35)) } : base;
  scene.background = new THREE.Color(T.fog);
  scene.fog = new THREE.Fog(T.fog, T.fogNear ?? 22, T.fogFar ?? 62);   // 企劃書：60 公尺外淡出
  // 天空漸層
  const skyU = { top: { value: new THREE.Color(T.sky[0]) }, mid: { value: new THREE.Color(T.sky[1]) }, bot: { value: new THREE.Color(T.sky[2]) } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 16, 8), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform vec3 top, mid, bot; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0. ? mix(mid, top, pow(min(1., h * 1.6), .8)) : mix(mid, bot, min(1., -h * 6.)); gl_FragColor = vec4(c, 1.); }',
  }));
  sky.renderOrder = -10; scene.add(sky);

  const [hs, hg, hi] = T.hemi || [0xe4f4ff, 0x5a8a3a, 1.1];
  scene.add(new THREE.HemisphereLight(hs, hg, hi));
  const [sc, si, sp] = T.sun || [0xfff0d2, 1.5, [30, 60, 20]];
  const sun = new THREE.DirectionalLight(sc, si); sun.position.set(...sp); scene.add(sun);

  // 地面：平面著色，每片三角形略不同綠
  const R = arena + 40;
  const gg = new THREE.CircleGeometry(R, 48, 0, Math.PI * 2).toNonIndexed();
  // 細分：用多圈環，讓三角形有變化（約 4k 三角形）
  const ground = new THREE.Mesh(ringGround(R, 18, 48, T, rng), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }));
  ground.name = 'ground'; scene.add(ground);
  gg.dispose();

  // 場地邊界：一圈發光石柱 + 地面淡光環，讓玩家知道邊界
  const pillarGeo = new THREE.CylinderGeometry(0.5, 0.8, 3.2, 5); pillarGeo.translate(0, 1.6, 0);
  const pillars = new THREE.InstancedMesh(pillarGeo, flat(T.pillar || 0x8d8ba0, { emissive: 0x3a2a6a, emissiveIntensity: 0.4 }), 40);
  const o = new THREE.Object3D();
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; o.position.set(Math.cos(a) * (arena + 0.6), 0, Math.sin(a) * (arena + 0.6)); o.rotation.y = a; o.scale.setScalar(rng.range(0.8, 1.2)); o.updateMatrix(); pillars.setMatrixAt(i, o.matrix); }
  scene.add(pillars);
  const ring = new THREE.Mesh(new THREE.RingGeometry(arena - 0.4, arena + 0.4, 96), new THREE.MeshBasicMaterial({ color: 0xb8a0ff, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; scene.add(ring);

  // 樹（場外一圈 + 場內零星），實例化
  const trunk = new THREE.CylinderGeometry(0.25, 0.4, 2.4, 5); trunk.translate(0, 1.2, 0);
  const cone = new THREE.ConeGeometry(2.0, 4.6, 6); cone.translate(0, 4.4, 0);
  const pos = [];
  for (let i = 0; i < (T.trees ?? 140); i++) { const a = rng.range(0, Math.PI * 2), r = rng.range(arena + 3, arena + 34); pos.push([Math.cos(a) * r, Math.sin(a) * r, rng.range(0.9, 1.7)]); }
  for (let i = 0; i < (T.innerTrees ?? 14); i++) { const a = rng.range(0, Math.PI * 2), r = rng.range(14, arena - 6); pos.push([Math.cos(a) * r, Math.sin(a) * r, rng.range(0.8, 1.2)]); }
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
  for (let i = 0; i < 50; i++) { const a = rng.range(0, 6.28), r = rng.range(6, arena + 20); o.position.set(Math.cos(a) * r, 0.15, Math.sin(a) * r); o.scale.set(rng.range(0.3, 1.2), rng.range(0.2, 0.7), rng.range(0.3, 1.1)); o.rotation.set(rng.next(), rng.range(0, 3), rng.next()); o.updateMatrix(); rocks.setMatrixAt(i, o.matrix); if (r < arena - 1 && o.scale.y > 0.35) obstacles.push({ x: o.position.x, z: o.position.z, r: Math.max(o.scale.x, o.scale.z) * 0.85 }); }
  scene.add(rocks);
  const tuft = new THREE.ConeGeometry(0.16, 0.6, 3); tuft.translate(0, 0.3, 0);
  const tufts = new THREE.InstancedMesh(tuft, flat(T.tuft || 0x5fae3c), 700);
  for (let i = 0; i < 700; i++) { const a = rng.range(0, 6.28), r = Math.sqrt(rng.next()) * (arena + 10); o.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); o.rotation.set(rng.range(-0.3, 0.3), rng.range(0, 3), 0); o.scale.setScalar(rng.range(0.5, 1.0)); o.updateMatrix(); tufts.setMatrixAt(i, o.matrix); }
  scene.add(tufts);

  // 遠山（霧外剪影）
  const [mc, me] = T.mtn || [0x7d8fa3, 0x4a5a70];
  const mtn = flat(mc, { fog: false, emissive: me, emissiveIntensity: 0.5 });
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2 + rng.range(-0.1, 0.1), r = 190, h = rng.range(40, 80);
    const m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.9, h, 5), mtn); m.position.set(Math.cos(a) * r, h / 2 - 6, Math.sin(a) * r); scene.add(m);
  }
  // 村莊：房子（實例化方塊＋屋頂），一部分起火（火焰錐會閃爍）
  const flames = [], emberSpots = [];
  if (T.houses) {
    const body = new THREE.BoxGeometry(1, 1, 1); body.translate(0, 0.5, 0);
    const roof = new THREE.ConeGeometry(0.85, 0.8, 4); roof.rotateY(Math.PI / 4); roof.translate(0, 1.4, 0);
    const n = T.houses * 2;   // 一圈房子圍住廣場
    const walls = new THREE.InstancedMesh(body, flat(0xb08a60, { emissive: 0x3a2010, emissiveIntensity: 0.4 }), n), roofs = new THREE.InstancedMesh(roof, flat(0x8a3a2a), n), burnt = new THREE.InstancedMesh(body, flat(0x3a2418, { emissive: 0x6a1a00, emissiveIntensity: 0.6 }), n);
    // 焦黑屋殼的倒塌屋樑（每棟燒毀的房子 3 根斜插的黑梁）
    const beamGeo = new THREE.BoxGeometry(0.22, 1, 0.22); beamGeo.translate(0, 0.5, 0);
    const beams = new THREE.InstancedMesh(beamGeo, flat(0x1a1210), n * 3); let bmi = 0;
    let wi = 0, bi = 0;
    for (let i = 0; i < n; i++) {
      const inside = false;   // 模擬層沒有建築碰撞，房子只放在場地外圍
      const a = rng.range(0, Math.PI * 2), r = inside ? rng.range(16, arena - 8) : rng.range(arena + 2, arena + 14);
      const x = Math.cos(a) * r, z = Math.sin(a) * r, w = rng.range(3.5, 5.5), h = rng.range(2.6, 3.6), d = rng.range(3.5, 5);
      o.position.set(x, 0, z); o.rotation.set(0, rng.range(0, 3.14), 0); o.scale.set(w, h, d); o.updateMatrix();
      const burning = !!T.fires && rng.chance(0.55);
      (burning ? burnt : walls).setMatrixAt(burning ? bi++ : wi++, o.matrix);
      if (!burning) roofs.setMatrixAt(wi - 1, o.matrix);
      if (inside) obstacles.push({ x, z, r: Math.max(w, d) * 0.5 });
      if (burning) {
        flames.push({ x, z, y: h, s: Math.max(w, d) * 0.45, ph: rng.range(0, 6) }); emberSpots.push({ x, y: h, z });
        for (let k = 0; k < 3; k++) {
          const bo = new THREE.Object3D(); bo.position.set(x + rng.range(-w, w) * 0.4, h * rng.range(0.6, 1), z + rng.range(-d, d) * 0.4);
          bo.rotation.set(rng.range(-0.9, 0.9), rng.range(0, 3), rng.range(0.6, 1.3)); bo.scale.set(1, rng.range(2.5, 4.5), 1); bo.updateMatrix(); beams.setMatrixAt(bmi++, bo.matrix);
        }
      }
    }
    walls.count = wi; roofs.count = wi; burnt.count = bi; beams.count = bmi;
    scene.add(walls, roofs, burnt, beams);
  }
  // 煙柱：燒毀房子上方往上飄的灰黑煙（每棟 4 團，持續上升、變大、變淡後回到底部）
  let smoke = null; const smokes = [];
  if (T.fires && flames.length) {
    const sg = new THREE.IcosahedronGeometry(1, 0);
    smoke = new THREE.InstancedMesh(sg, new THREE.MeshLambertMaterial({ color: 0x2a2626, transparent: true, opacity: 0.38, depthWrite: false, flatShading: true }), flames.length * 4);
    smoke.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(smoke);
    flames.forEach((f) => { for (let k = 0; k < 4; k++) smokes.push({ x: f.x, z: f.z, y0: f.y, ph: k / 4 + rng.range(0, 0.2), s: f.s }); });
  }
  let flameMesh = null;
  if (T.fires && !T.smolder && flames.length) {
    const fg = new THREE.ConeGeometry(1, 2.4, 6); fg.translate(0, 1.2, 0);
    flameMesh = new THREE.InstancedMesh(fg, new THREE.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), flames.length * 2);
    flameMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(flameMesh);
    // 火光：兩盞橘色點光源跟著最近的火（只用 2 盞，維持效能）
  }
  const update = (t) => {
    if (smoke) {
      smokes.forEach((m, i) => {
        const k = (t * 0.09 + m.ph) % 1, sc = m.s * (0.7 + k * 2.2);
        o.position.set(m.x + Math.sin(t * 0.3 + i) * k * 3 + k * 4, m.y0 + 1 + k * 22, m.z + k * 2); o.rotation.set(t * 0.1 + i, i, 0); o.scale.set(sc, sc * 0.8, sc); o.updateMatrix();
        smoke.setMatrixAt(i, o.matrix);
      });
      smoke.instanceMatrix.needsUpdate = true;
    }
    if (!flameMesh) return;
    flames.forEach((f, i) => {
      for (let j = 0; j < 2; j++) {
        const k = 0.75 + 0.25 * Math.sin(t * (7 + j * 3) + f.ph + j);
        o.position.set(f.x + (j ? 0.6 : -0.4), f.y * 0.75, f.z + (j ? -0.3 : 0.4)); o.rotation.set(0, t + f.ph, 0); o.scale.set(f.s * (j ? 0.6 : 0.9), f.s * k * (j ? 1.2 : 1.6), f.s * (j ? 0.6 : 0.9)); o.updateMatrix();
        flameMesh.setMatrixAt(i * 2 + j, o.matrix);
      }
    });
    flameMesh.instanceMatrix.needsUpdate = true;
  };
  return { ground, sky, obstacles, update, emberSpots, emberColor: T.embers ?? null, debrisColor: T.rock ?? null };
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
