// 城鎮＝村莊廢墟旁的冒險者營地：營火、老巫師艾德（看得見的角色）、帳篷。
// 每通關一關，營地就多一樣東西（progress = 已通關數），讓「解鎖」看得見。
import * as THREE from 'three';
import { Particles } from './fx.js';

const flat = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, flatShading: true, ...o });

// 依序解鎖的營地物件：[通關數門檻, 名稱]（名稱給 UI 顯示「營地多了什麼」）
export const CAMP_ITEMS = [
  [0, '營火與艾德的帳篷'], [1, '倖存村民的帳篷'], [2, '商人的馬車'], [3, '練習用的稻草人'],
  [4, '瞭望台'], [5, '晾著的旗幟'], [7, '第二堆營火'], [9, '鐵匠的鐵砧'], [12, '整排燈籠'],
];

function tent(color, s = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ConeGeometry(1.8 * s, 2.4 * s, 4), flat(color)); body.position.y = 1.2 * s; body.rotation.y = Math.PI / 4; g.add(body);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.8 * s, 1.2 * s), flat(0x1a120c, { side: THREE.DoubleSide })); door.position.set(0, 0.6 * s, 1.29 * s); g.add(door);
  return g;
}

// 艾德：低多邊形的老巫師（長袍、鬍子、尖帽、法杖頂端發光）
function wizard() {
  const g = new THREE.Group();
  const robe = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.7, 7), flat(0x3a3aa0)); robe.position.y = 0.85; g.add(robe);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 8, 6), flat(0xf0c8a0)); head.position.y = 1.86; g.add(head);
  const beard = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.6, 6), flat(0xeeeeee)); beard.position.set(0, 1.55, 0.16); beard.rotation.x = Math.PI; g.add(beard);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.95, 7), flat(0x2a2a80)); hat.position.y = 2.38; hat.rotation.z = 0.15; g.add(hat);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.06, 10), flat(0x2a2a80)); brim.position.y = 2.0; g.add(brim);
  const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.3, 5), flat(0x6a4a2a)); staff.position.set(0.55, 1.15, 0.1); staff.rotation.z = -0.08; g.add(staff);
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.14, 0), new THREE.MeshBasicMaterial({ color: 0x9fe6ff })); orb.position.set(0.64, 2.35, 0.1); g.add(orb);
  const light = new THREE.PointLight(0x9fe6ff, 1.2, 6); light.position.copy(orb.position); g.add(light);
  g.userData.orb = orb; g.userData.head = head; g.userData.hat = hat;
  return g;
}

export function buildCamp(scene, progress = 0) {
  const root = new THREE.Group(); scene.add(root);
  const parts = new Particles(scene, 260);
  const fires = [];
  const addFire = (x, z) => {
    const logs = new THREE.Group();
    for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.1, 5), flat(0x4a2e1a)); l.rotation.z = Math.PI / 2; l.rotation.y = i * Math.PI / 4; l.position.y = 0.1; logs.add(l); }
    for (let i = 0; i < 8; i++) { const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), flat(0x6a6a70)); const a = i / 8 * Math.PI * 2; st.position.set(Math.cos(a) * 0.75, 0.08, Math.sin(a) * 0.75); logs.add(st); }
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.1, 6), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    flame.position.y = 0.6; logs.add(flame);
    const light = new THREE.PointLight(0xff9a4a, 2.4, 14); light.position.y = 1.2; logs.add(light);
    logs.position.set(x, 0, z); root.add(logs);
    fires.push({ x, z, flame, light });
  };
  addFire(0, 0);
  const has = (n) => progress >= n;
  // 最新解鎖的物件：腳下一圈金光＋光柱，回城一眼看得到「營地哪裡變了」
  let newest = null;
  const mark = (pos) => { newest = { x: pos.x, z: pos.z }; };
  // 艾德與他的帳篷（一開始就有）
  const ed = wizard(); ed.position.set(-1.0, 0, 2.6); ed.rotation.y = 0.75; root.add(ed);
  const t0 = tent(0x8a6a4a); t0.position.set(-3.6, 0, -3.4); t0.rotation.y = 0.5; root.add(t0);
  // 隨通關增加
  if (has(1)) { const t = tent(0x6a7a5a, 0.9); t.position.set(-7.2, 0, -1.2); t.rotation.y = 0.9; mark(t.position); root.add(t); }
  if (has(2)) {   // 商人的馬車
    const cart = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 1.3), flat(0x8a5a2a)); box.position.y = 0.95; cart.add(box);
    const cover = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 2.2, 8, 1, false, 0, Math.PI), flat(0xe8d8b0, { side: THREE.DoubleSide })); cover.rotation.z = Math.PI / 2; cover.position.y = 1.4; cart.add(cover);
    for (const [x, z] of [[-0.8, 0.7], [0.8, 0.7], [-0.8, -0.7], [0.8, -0.7]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 10), flat(0x3a2a1a)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.42, z); cart.add(w); }
    cart.position.set(-9.0, 0, 0.6); cart.rotation.y = 0.7; mark(cart.position); root.add(cart);
  }
  if (has(3)) {   // 稻草人
    const d = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.8, 5), flat(0x6a4a2a)); post.position.y = 0.9; d.add(post);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.4, 5), flat(0x6a4a2a)); arm.rotation.z = Math.PI / 2; arm.position.y = 1.4; d.add(arm);
    const hay = new THREE.Mesh(new THREE.SphereGeometry(0.3, 6, 5), flat(0xd8b860)); hay.position.y = 1.85; d.add(hay);
    d.position.set(-5.6, 0, 3.0); root.add(d); mark(d.position);
  }
  if (has(4)) {   // 瞭望台
    const tw = new THREE.Group();
    for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.2, 5), flat(0x5a3a22)); l.position.set(x, 2.1, z); tw.add(l); }
    const pl = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.15, 1.8), flat(0x6a4a2a)); pl.position.y = 4.2; tw.add(pl);
    const rf = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1, 4), flat(0x7a3a2a)); rf.position.y = 5.2; rf.rotation.y = Math.PI / 4; tw.add(rf);
    tw.position.set(-9.5, 0, -6.5); root.add(tw); mark(tw.position);
  }
  let flag = null;
  if (has(5)) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.4, 5), flat(0x8a8a8a)); pole.position.set(-1.2, 1.7, -5.4); root.add(pole); flag = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.7, 6, 1), flat(0xc83a3a, { side: THREE.DoubleSide })); flag.position.set(-0.6, 3.0, -5.4); root.add(flag); mark(pole.position); }
  if (has(7)) { addFire(-6, -6.5); mark({ x: -6, z: -6.5 }); }
  if (has(9)) { const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.45), flat(0x3a3a44)); anvil.position.set(-3.4, 0.5, 1.2); root.add(anvil); mark(anvil.position); }
  if (has(12)) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const l = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color: 0xffd36b })); l.position.set(Math.cos(a) * 8, 2.2, Math.sin(a) * 8); root.add(l); }

  let glowRing = null, glowLight = null;
  if (newest) {
    glowRing = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.8, 32), new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    glowRing.rotation.x = -Math.PI / 2; glowRing.position.set(newest.x, 0.05, newest.z); root.add(glowRing);
    glowLight = new THREE.PointLight(0xffd36b, 2, 7); glowLight.position.set(newest.x, 2.5, newest.z); root.add(glowLight);
  }
  let emberT = 0;
  return {
    ed, fires,
    unlocked: CAMP_ITEMS.filter(([n]) => progress >= n).map(([, name]) => name),
    update(t, dt = 1 / 60) {
      for (const f of fires) {
        const k = 1 + Math.sin(t * 11 + f.x) * 0.12 + Math.sin(t * 23) * 0.06;
        f.flame.scale.set(k, 1 + Math.sin(t * 9 + f.z) * 0.2, k); f.light.intensity = 2.1 + Math.sin(t * 13 + f.x) * 0.4;
      }
      emberT += dt;
      while (emberT > 0.05) { emberT -= 0.05; const f = fires[Math.floor(Math.random() * fires.length)]; parts.burst(f.x + (Math.random() - 0.5) * 0.6, 0.6, f.z + (Math.random() - 0.5) * 0.6, Math.random() < 0.5 ? 0xffb050 : 0xff7020, 1, 0.8, 1.6, 0.45, -1.5); }
      if (glowRing) { const k = 0.6 + 0.4 * Math.sin(t * 3); glowRing.material.opacity = 0.5 + 0.4 * k; glowRing.scale.setScalar(1 + 0.08 * k); glowLight.intensity = 1.2 + k * 1.5; if (Math.random() < 0.4) parts.burst(newest.x + (Math.random() - 0.5) * 2, 0.3, newest.z + (Math.random() - 0.5) * 2, 0xffe08a, 1, 0.6, 1.8, 0.4, -2.2); }
      parts.update(dt);
      // 艾德：呼吸般的上下、法杖光球脈動、偶爾點頭
      ed.position.y = Math.sin(t * 1.6) * 0.02;
      ed.userData.orb.scale.setScalar(1 + Math.sin(t * 3) * 0.15);
      ed.userData.head.rotation.x = Math.max(0, Math.sin(t * 0.7)) * 0.15;
      if (flag) { const p = flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(t * 4 + x * 4) * 0.08 * (x + 0.6)); } p.needsUpdate = true; }
    },
  };
}
