// GameView：把 sim 的狀態畫成 Three.js 畫面。只讀 sim，不改遊戲邏輯；特效靠訂閱 sim.bus 事件。
import * as THREE from 'three';
import { buildWorld } from './world.js';
import { buildEnemyAtlas } from './atlas.js';
import { BillboardBatch, GlowBatch } from './billboards.js';
import { Effects } from './fx.js';

const SKILL_COLOR = { fire: 0xff8a3a, lightning: 0xcfe3ff, wind: 0x9fffd0, ice: 0x9fe6ff, meteor: 0xff7a20, rift: 0xd8b4ff, booger: 0x9be15d, arrow: 0xffe27a, orbit_orbs: 0xc89bff, wisp: 0x9fffe8, holy_aura: 0xfff0a0, thundercloud: 0xcfe3ff, enemy_shot: 0xff4a6a, boss_shot: 0xff3aa0 };
export const EYE_HEIGHT = 1.65;

export class GameView {
  constructor(canvas, { maxWidth = 1280, maxHeight = 720 } = {}) {
    this.canvas = canvas; this.maxW = maxWidth; this.maxH = maxHeight;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(1);   // 企劃書：像素比固定 1
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(70, 16 / 9, 0.1, 400);
    this.raycaster = new THREE.Raycaster();
    this.ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.shake = 0; this.bob = 0; this.hurtDir = null;
    this.damageTexts = [];    // 給 HUD overlay 畫傷害數字
    this.corpses = [];
    this.resize();
    addEventListener('resize', () => this.resize());
  }
  resize() {
    const w = innerWidth, h = innerHeight, k = Math.min(1, this.maxW / w, this.maxH / h);
    this.renderer.setSize(Math.round(w * k), Math.round(h * k), false);   // 內部解析度上限 1280×720，CSS 撐滿全螢幕
    this.canvas.style.width = '100%'; this.canvas.style.height = '100%';
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  async attach(sim, data) {
    this.detach();
    this.sim = sim; this.data = data;
    const scene = this.scene;
    scene.clear();
    this.world = buildWorld(scene, { arena: sim.arena, theme: sim.stage.theme });
    this.atlas = this.atlas || await buildEnemyAtlas(data.enemies);
    this.enemyBatch = new BillboardBatch(scene, this.atlas, sim.maxEnemies + 120, scene.fog);
    // 腳下圓形假陰影
    const shGeo = new THREE.CircleGeometry(1, 12); shGeo.rotateX(-Math.PI / 2);
    this.shadows = new THREE.InstancedMesh(shGeo, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }), sim.maxEnemies + 120);
    this.shadows.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.shadows.frustumCulled = false; scene.add(this.shadows);
    this.glow = new GlowBatch(scene, 600);
    // 經驗寶石
    this.gemMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.22, 0), new THREE.MeshLambertMaterial({ color: 0x5ae0ff, emissive: 0x2a8aff, emissiveIntensity: 0.9, flatShading: true }), 400);
    this.gemMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.gemMesh.frustumCulled = false; scene.add(this.gemMesh);
    this.chestMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 0.8, 0.7), new THREE.MeshLambertMaterial({ color: 0xd8a040, emissive: 0x7a4a10, emissiveIntensity: 0.6, flatShading: true }));
    this.chestMesh.visible = false; scene.add(this.chestMesh);
    this.chests = [];
    // 光環、祭壇
    this.auraMesh = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48), new THREE.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.auraMesh.rotation.x = -Math.PI / 2; this.auraMesh.visible = false; scene.add(this.auraMesh);
    this.altarMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 1.2, 6), new THREE.MeshLambertMaterial({ color: 0xe8e0ff, emissive: 0x6a5aff, emissiveIntensity: 0.6, flatShading: true }));
    this.altarMesh.visible = false; scene.add(this.altarMesh);
    this.fx = new Effects(scene);
    this.corpses.length = 0; this.damageTexts.length = 0;
    const b = sim.bus;
    this.offs = [
      b.on('fx:explode', (e) => { this.fx.explode(e.x, e.y, e.z, e.r, SKILL_COLOR[e.skill] ?? 0xffa040, Math.hypot(e.x - sim.player.x, e.z - sim.player.z)); if (e.skill === 'meteor') this.shake = 0.6; }),
      b.on('fx:lightning', (e) => { this.fx.lightning(e.points, e.small); if (!e.small) this.shake = Math.max(this.shake, 0.15); }),
      b.on('fx:ice', (e) => this.fx.iceWall(e.x, e.z, e.w, e.angle, sim.skillStats('ice')?.duration || 5)),
      b.on('fx:rift', (e) => { this.fx.rift(e.points); if (e.hits) this.shake = Math.max(this.shake, 0.12); }),
      b.on('fx:meteor_warn', (e) => this.fx.meteorWarn(e.x, e.z, e.r, e.delay)),
      b.on('enemy:hit', (e) => {
        this.fx.particles.burst(e.x, (e.y || 0) + 0.9, e.z, e.crit ? 0xffe066 : 0xffffff, e.crit ? 6 : 3, 4, 0.35, 0.4);
        if (this.damageTexts.length < 60) this.damageTexts.push({ x: e.x, y: (e.y || 0) + 1.8, z: e.z, v: e.amount, crit: e.crit, t: 0 });
      }),
      b.on('enemy:die', (e) => {
        const def = data.enemies.get(e.type);
        this.fx.particles.burst(e.x, (e.y || 0) + 0.6, e.z, def?.color || '#ffffff', e.elite || e.boss ? 30 : 8, 5, 0.6, 0.7);
        if (this.corpses.length < 80) this.corpses.push({ ...e, def, t: 0 });
        if (e.boss) this.shake = 0.8;
      }),
      b.on('player:hurt', (e) => { this.shake = Math.max(this.shake, 0.25); }),
      b.on('chest:open', () => this.fx.particles.burst(sim.player.x, 1, sim.player.z, 0xffd36b, 30, 6, 0.9, 0.8)),
      b.on('event:altar', (e) => { this.fx.ring(e.x, e.z, 4, 0x9fffb0, 0.8); this.fx.particles.burst(e.x, 1, e.z, 0x9fffb0, 30, 5, 1, 0.8); }),
      b.on('player:levelup', () => this.fx.ring(sim.player.x, sim.player.z, 4, 0x7fe3ff, 0.7)),
    ];
  }
  detach() { (this.offs || []).forEach((f) => f()); this.offs = []; }

  // 畫面正規化座標（0..1）→ 地面世界座標；附近有怪就吸附（軟鎖定）
  screenToWorld(nx, ny, { snapPx = 70 } = {}) {
    const sim = this.sim;
    if (!sim) return null;
    const W = innerWidth, H = innerHeight, sx = nx * W, sy = ny * H;
    let best = null, bd = snapPx;
    const v = new THREE.Vector3();
    for (const e of sim.enemies.active) {
      v.set(e.x, (e.y || 0) + (e.def.size || 1.2) * 0.5, e.z).project(this.camera);
      if (v.z > 1) continue;
      const px = (v.x + 1) / 2 * W, py = (1 - v.y) / 2 * H, d = Math.hypot(px - sx, py - sy);
      if (d < bd) { bd = d; best = e; }
    }
    if (best) return { x: best.x, z: best.z, enemyId: best.id };
    this.raycaster.setFromCamera(new THREE.Vector2(nx * 2 - 1, -(ny * 2 - 1)), this.camera);
    const hit = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.ground, hit) && hit.distanceTo(this.camera.position) < 60) return { x: hit.x, z: hit.z };
    const d = this.raycaster.ray.direction;
    return { x: this.camera.position.x + d.x * 30, z: this.camera.position.z + d.z * 30 };
  }
  worldToScreen(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight, front: v.z < 1 };
  }

  render(dt, moving = 0) {
    const sim = this.sim; if (!sim) return;
    const p = sim.player, cam = this.camera;
    // 鏡頭：第一人稱，走路時輕微晃動，受擊／爆炸時震動
    this.bob += dt * 9 * moving;
    this.shake = Math.max(0, this.shake - dt * 1.8);
    const sh = this.shake * this.shake * 0.6;
    cam.position.set(p.x + (Math.random() - 0.5) * sh, EYE_HEIGHT + Math.sin(this.bob) * 0.05 * moving + (Math.random() - 0.5) * sh, p.z + (Math.random() - 0.5) * sh);
    cam.rotation.set(-0.06, p.yaw, 0, 'YXZ');
    this.world.sky.position.copy(cam.position);

    // 怪物看板 + 陰影
    const eb = this.enemyBatch, m4 = new THREE.Matrix4(), t = sim.time;
    eb.begin(); let si = 0;
    for (const e of sim.enemies.active) {
      const def = e.def, base = this.atlas.index.get(e.type) ?? 0, size = def.size || 1.2;
      const walk = (Math.floor(e.anim * (3 + e.speed)) % 2), frame = base + (e.flash > 0 ? 2 : walk);
      const bounce = def.fly ? Math.sin(e.anim * 6) * 0.25 : Math.abs(Math.sin(e.anim * 5)) * 0.06 * size;
      const windup = e.state === 'windup' ? 1 + Math.sin(t * 40) * 0.08 : 1;
      const tint = e.frozen > 0 ? [0.6, 0.85, 1.3] : e.state === 'windup' ? [1.4, 0.7, 0.7] : null;
      eb.push(e.x, (e.y || 0) + bounce, e.z, size * windup, size * (e.state === 'dash' ? 0.9 : 1), frame, e.flash > 0 ? 0.7 : 0, 1, tint);
      m4.makeScale(size * 0.45, 1, size * 0.45); m4.setPosition(e.x, 0.04, e.z); this.shadows.setMatrixAt(si++, m4);
    }
    for (let i = this.corpses.length - 1; i >= 0; i--) {
      const c = this.corpses[i]; c.t += dt;
      const life = c.boss ? 1.2 : 0.35, k = c.t / life;
      if (k >= 1) { this.corpses.splice(i, 1); continue; }
      const size = (c.def?.size || 1.2) * (1 - k * 0.6);
      eb.push(c.x, (c.y || 0) * (1 - k), c.z, size * (1 + k * 0.4), size, (this.atlas.index.get(c.type) ?? 0) + 3, 1 - k, 1);
    }
    eb.end();
    this.shadows.count = si; this.shadows.instanceMatrix.needsUpdate = true;

    // 投射物、環繞光球、追蹤彈：加亮光點
    const g = this.glow; g.begin();
    for (const pr of sim.projectiles.active) {
      const col = SKILL_COLOR[pr.skill] ?? 0xffffff;
      if (pr.skill === 'wind') { const w = pr.size * 2, n = 5; const px = -pr.vz, pz = pr.vx, L = Math.hypot(px, pz) || 1; for (let i = 0; i < n; i++) { const o = (i / (n - 1) - 0.5) * w; g.push(pr.x + px / L * o, pr.y, pr.z + pz / L * o, 1.2, col); } }
      else if (pr.skill === 'arrow') { for (let i = 0; i < 4; i++) g.push(pr.x - pr.vx * 0.006 * i, pr.y, pr.z - pr.vz * 0.006 * i, pr.full ? 1.2 : 0.6, col); }
      else if (pr.skill === 'meteor') g.push(pr.x, pr.y, pr.z, 10, col);
      else g.push(pr.x, pr.y, pr.z, pr.size * (pr.owner === 'enemy' ? 2.2 : 2.6), col);
    }
    for (const w of sim.weapons.values()) {
      if (w.card.weapon.behavior === 'orbit' && w.positions) for (const o of w.positions) { g.push(o.x, 1.2, o.z, (w.stats.size || 0.7) * 2.4, SKILL_COLOR.orbit_orbs); }
    }
    // 寶石光暈
    const gm = this.gemMesh; let gi = 0; this.chests.length = 0;
    for (const gem of sim.gems.active) {
      if (gem.kind === 'chest') { this.chests.push(gem); continue; }
      const s = 0.8 + Math.min(1.5, gem.value * 0.15);
      m4.makeRotationY(t * 3 + gem.id); m4.scale(new THREE.Vector3(s, s * 1.3, s)); m4.setPosition(gem.x, 0.45 + Math.sin(t * 4 + gem.id) * 0.12, gem.z);
      gm.setMatrixAt(gi++, m4);
    }
    gm.count = gi; gm.instanceMatrix.needsUpdate = true;
    const chest = this.chests[0];
    this.chestMesh.visible = !!chest;
    if (chest) { this.chestMesh.position.set(chest.x, 0.5 + Math.sin(t * 3) * 0.1, chest.z); this.chestMesh.rotation.y = t; g.push(chest.x, 1, chest.z, 4, 0xffd36b); }
    g.end();

    // 光環與祭壇
    const aura = [...sim.weapons.values()].find((w) => w.card.weapon.behavior === 'aura');
    this.auraMesh.visible = !!aura;
    if (aura) { this.auraMesh.position.set(p.x, 0.06, p.z); this.auraMesh.scale.setScalar(aura.radius || 3); this.auraMesh.material.opacity = 0.35 + Math.sin(t * 5) * 0.1; }
    const altar = sim.zones.active.find((z) => z.kind === 'altar');
    this.altarMesh.visible = !!altar;
    if (altar) { this.altarMesh.position.set(altar.x, 0.6, altar.z); this.altarMesh.rotation.y = t * 0.6; }

    this.fx.update(dt);
    for (let i = this.damageTexts.length - 1; i >= 0; i--) { const d = this.damageTexts[i]; d.t += dt; d.y += dt * 1.6; if (d.t > 0.7) this.damageTexts.splice(i, 1); }
    this.renderer.render(this.scene, cam);
  }
  info() { const r = this.renderer.info.render; return { calls: r.calls, triangles: r.triangles, particles: this.fx?.particles.alive ?? 0 }; }
}
