// GameView：把 sim 的狀態畫成 Three.js 畫面。只讀 sim，不改遊戲邏輯；特效靠訂閱 sim.bus 事件。
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GPUParticles, GP } from './gpuparticles.js';
// 美術部：調色（對比、飽和、暗角、法術色調脈衝）
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uTint: { value: new THREE.Color(1, 1, 1) }, uTintAmt: { value: 0 }, uContrast: { value: 1.06 }, uSat: { value: 1.1 }, uVig: { value: 0.28 }, uFlash: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 uTint; uniform float uTintAmt, uContrast, uSat, uVig, uFlash; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 col = c.rgb;
    float l = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(l), col, uSat); col = (col - 0.5) * uContrast + 0.5;
    col = mix(col, col * uTint * 1.3 + uTint * 0.05, uTintAmt);
    col += uTint * uFlash;
    float v = smoothstep(0.85, 0.25, length(vUv - 0.5) * 1.2); col *= mix(1.0 - uVig, 1.0, v);
    gl_FragColor = vec4(max(col, 0.0), c.a); }`,
};
import { buildWorld } from './world.js';
import { buildEnemyAtlas } from './atlas.js';
import { BillboardBatch, GlowBatch, SpriteFXBatch, FX_CELL } from './billboards.js';
import { buildCamp } from './camp.js';
import { Effects } from './fx.js';
import { ProcFX, Debris, ImpactFrame, PCELL } from './juice.js';

const ULTS = new Set(['dimension_sever', 'booger_barrage', 'sun_arrow', 'angel_descent']);
const SKILL_COLOR = { fire: 0xff8a3a, lightning: 0xcfe3ff, wind: 0x9fffd0, ice: 0x9fe6ff, meteor: 0xcfe8ff, rift: 0xd8b4ff, rift_wave: 0xd8b4ff, parry: 0xfff0c0, booger: 0x9be15d, poison: 0xb07aff, arrow: 0xffe27a, arrow_rain: 0x7ff0ff, orbit_orbs: 0xc89bff, wisp: 0x9fffe8, holy_aura: 0xfff0a0, holy: 0xfff3b0, holy_smite: 0xfff7d0, lance: 0xfff3b0, thundercloud: 0xcfe3ff, enemy_shot: 0xff4a6a, boss_shot: 0xff3aa0 };
export const EYE_HEIGHT = 1.65;
const hashStr = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 100000; };
const GEM_COLOR = { xp: new THREE.Color(0x5ae0ff), big: new THREE.Color(0xc58bff), gold: new THREE.Color(0xffd34a), heal: new THREE.Color(0x6aff8a), level: new THREE.Color(0xfff2a0) };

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
    this.impact = new ImpactFrame(canvas); this.kick = 0; this.hitStop = 0; this.fxk = 1;   // 美術部：衝擊畫格、FOV 衝擊、頓幀（main.js 讀 hitStop）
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
    this.ready = false; this.sim = sim; this.data = data; this.townWorld = null; this.camp = null;
    const scene = this.scene;
    scene.clear();
    this.world = buildWorld(scene, { arena: sim.arena, theme: sim.stage.theme, seed: hashStr(sim.stageId || 'x'), variant: sim.stage.id });
    sim.setObstacles?.(this.world.obstacles);
    this.atlas = this.atlas || await buildEnemyAtlas(data.enemies);
    if (this.sim !== sim) return;   // 等圖集時已換局
    this.enemyBatch = new BillboardBatch(scene, this.atlas, sim.maxEnemies + 120, scene.fog);
    this.nearBatch = new BillboardBatch(scene, this.atlas, 96, scene.fog, { smooth: true });   // 貼近鏡頭的怪：平滑淡化
    // 腳下圓形假陰影
    const shGeo = new THREE.CircleGeometry(1, 12); shGeo.rotateX(-Math.PI / 2);
    this.shadows = new THREE.InstancedMesh(shGeo, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }), sim.maxEnemies + 120);
    this.shadows.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.shadows.frustumCulled = false; scene.add(this.shadows);
    this.glow = new GlowBatch(scene, 600);
    this.sfx = new SpriteFXBatch(scene, 256);   // 美術部技能貼圖（讀不到圖就不畫）
    this.proc = new ProcFX(scene, 320); this.debris = new Debris(scene, 160);
    this.procN = new ProcFX(scene, 48, { normal: true }); this.spawners = []; this.ultSeen = {};   // 不透明的程式貼圖（巨大鼻屎彈）、大招持續效果
    this.gp = new GPUParticles(scene); this.burns = []; this.grade = { amt: 0, flash: 0, color: new THREE.Color(1, 1, 1) };   // GPU 粒子、地面持續燃燒、調色脈衝   // 美術部：程式畫的魔法陣／命中星／衝擊波、爆炸碎石
    // 經驗寶石
    this.gemMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.22, 0), new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x3a5a90, emissiveIntensity: 0.8, flatShading: true }), 400);
    this.gemMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.gemMesh.frustumCulled = false; scene.add(this.gemMesh);
    // 寶箱：木箱身＋半圓弧箱蓋＋金邊與鎖扣（顏色依品質：銅／銀／金／魔王）
    const makeChest = () => {
      const bodyMat = new THREE.MeshLambertMaterial({ color: 0xd8a040, emissive: 0x4a2a08, emissiveIntensity: 0.5, flatShading: true });
      const trim = new THREE.MeshLambertMaterial({ color: 0xffd36b, emissive: 0x8a6a10, emissiveIntensity: 0.8, flatShading: true });
      const gch = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.6, 0.75), bodyMat); body.position.y = -0.1; gch.add(body);
      // 箱蓋掛在後緣的轉軸上，打開時整片（含金邊）往後掀
      const lidPivot = new THREE.Group(); lidPivot.position.set(0, 0.2, -0.375); gch.add(lidPivot);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.375, 0.375, 1.1, 10, 1, false, 0, Math.PI), bodyMat); lid.rotation.z = Math.PI / 2; lid.rotation.y = Math.PI / 2; lid.position.z = 0.375; lidPivot.add(lid);
      for (const x of [-0.45, 0.45]) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.64, 0.79), trim); band.position.set(x, -0.1, 0); gch.add(band);
        const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.1, 10, 1, false, 0, Math.PI), trim); lb.rotation.z = Math.PI / 2; lb.rotation.y = Math.PI / 2; lb.position.set(x, 0, 0.375); lidPivot.add(lb);
      }
      const lock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.06), trim); lock.position.set(0, 0.12, 0.4); gch.add(lock);
      gch.material = bodyMat; gch.userData.lid = lidPivot;
      return gch;
    };
    this.chestMesh = makeChest();
    // 魔王大寶箱：倒下處出現一個 2.2 倍大、蓋子打開、往上冒金光的寶箱
    this.bigChest = makeChest(); this.bigChest.scale.setScalar(2.2); this.bigChest.material.color.set(0xff6ad5); this.bigChest.visible = false; scene.add(this.bigChest);
    this.bigChestT = 0;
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
      b.on('fx:explode', (e) => { this.fx.explode(e.x, e.y, e.z, e.r, SKILL_COLOR[e.skill] ?? 0xffa040, Math.hypot(e.x - sim.player.x, e.z - sim.player.z)); this.sfx.flash(e.x, (e.y || 0) + 0.8, e.z, Math.min(9, (e.r || 2) * 1.6), e.skill === 'meteor' ? FX_CELL.seal : FX_CELL.impact, e.skill === 'meteor' ? 0.6 : 0.35); if (e.skill === 'meteor') this.addShake(0.6); this.juiceExplode(e); }),
      b.on('fx:lightning', (e) => { this.fx.lightning(e.points, e.small); if (!e.small) this.addShake(0.15); for (const q of e.points) { this.proc.pop(q.x, 0.9, q.z, PCELL.flare, e.small ? 2.4 : 4.5, 0xcfe3ff, 0.22); this.proc.pop(q.x, 1.0, q.z, PCELL.star, e.small ? 1.6 : 3, 0xffffff, 0.16); this.proc.pop(q.x, 0.1, q.z, PCELL.shock, e.small ? 2.5 : 4.5, 0xbfdcff, 0.3, { flat: true, grow: 1.2 }); } if (!e.small) this.addKick(1.5); for (const q of e.points) { this.gp.emit(q.x, 0.4, q.z, { n: e.small ? 30 : 110, kind: GP.spark, color: 0xbfdcff, speed: e.small ? 9 : 16, up: 5, life: 0.7, size: 0.28, grav: 18, drag: 0.8 }); this.gp.emit(q.x, 1.5, q.z, { n: e.small ? 10 : 40, kind: GP.glow, color: 0x9fc4ff, speed: 3, life: 0.5, size: 0.9, spread: 1.5 }); } if (!e.small) this.gradePulse(0xb8d4ff, 0.25, 0.12); }),
      b.on('fx:ice', (e) => this.fx.iceWall(e.x, e.z, e.w, e.angle, sim.skillStats('ice')?.duration || 5)),
      b.on('fx:rift', (e) => { this.fx.rift(e.points); if (e.hits) this.addShake(0.12); }),
      b.on('fx:meteor_warn', (e) => { this.fx.meteorWarn(e.x, e.z, e.r, e.delay); this.magicCircles(e.x, e.z, e.r, e.delay, 0x9fd8ff, 3); }),
      b.on('fx:nova', (e) => this.fx.nova(e.x, e.z, e.r, e.color)),
      b.on('zone:spawn', (z) => { if (z.kind === 'hazard') this.fx.hazard(z.x, z.z, z.r, Math.max(0.2, z.delay || 0.8)); else if (z.kind === 'fire') { this.fx.fireZone(z.x, z.z, z.r, z.life); this.burns.push({ x: z.x, z: z.z, r: z.r, color: 0xff6a1a, until: sim.time + z.life, rate: 90 + z.r * 50, height: 1.1, size: 1 }); } else if (z.kind === 'defend') this.fx.defendZone(z); else if (z.kind === 'mine' || z.kind === 'pool' || z.kind === 'rain' || z.kind === 'rift_linger' || z.kind === 'sanctum') this.fx.classZone(z); }),
      b.on('fx:holy', (e) => { this.fx.holyRing(e.x, e.z, e.r, e.echo ? 0.3 : 0.4); if (!e.echo) this.fx.particles.burst(e.x, 0.6, e.z, 0xfff3b0, 14, e.r * 1.6, 0.45, 0.5); }),   // 每 0.9 秒一次：只畫細光圈和低處光點，不鋪滿地面閃爍
      b.on('fx:smite', (e) => { for (let i = 0; i < 8; i++) this.fx.particles.burst(e.x, 6 - i * 0.75, e.z, 0xfff7d0, 2, 0.6, 0.35, 0.4); this.fx.ring(e.x, e.z, Math.max(1.2, e.r), 0xfff7d0, 0.35); if (e.r) this.fx.explode(e.x, 0.4, e.z, e.r, 0xfff3b0, Math.hypot(e.x - sim.player.x, e.z - sim.player.z)); this.magicCircles(e.x, e.z, Math.max(1.2, e.r || 1.2), 0.45, 0xffe9a0, 2, true); this.proc.pop(e.x, 1.2, e.z, PCELL.star, 2.6, 0xfff7d0, 0.2); }),
      b.on('player:heal', (e) => { if (e.value >= 2) this.fx.particles.burst(sim.player.x, 1.0, sim.player.z, 0x8affa0, Math.min(12, 3 + e.value), 1.5, 0.7, 0.5, -3); }),
      b.on('player:holyshield', (e) => { if (e.broke) this.fx.ring(sim.player.x, sim.player.z, 3, 0xfff3b0, 0.4); }),
      b.on('player:parry', (e) => { if (e.blocked) { this.fx.nova(e.x, e.z, 4.5, 0xfff0c0); this.addShake(0.2); } }),
      b.on('chest:open', (e) => { if (e.source !== 'boss') return; const bp = this.lastBossPos || sim.player; this.bigChest.position.set(bp.x, 0.9, bp.z); this.bigChest.visible = true; this.bigChestT = 0; this.bigChest.userData.lid.rotation.x = 0; }),
      b.on('boss:defeated', (e) => { this.lastBossPos = { x: e.x, z: e.z }; }),
      b.on('player:dodge', (e) => { if (e.fromX == null) return; for (let i = 0; i <= 6; i++) { const k = i / 6; this.fx.particles.burst(e.fromX + (e.x - e.fromX) * k, 1.0, e.fromZ + (e.z - e.fromZ) * k, 0xbfe8ff, 2, 1.2, 0.5, 0.35, 0); } }),
      b.on('enemy:windup', (e) => { if (e.kind === 'fuse') { const en = sim.enemies.active.find((x) => x.id === e.id); if (en) this.fx.hazard(e.x, e.z, en.def.blast_radius ?? 2.5, Math.max(0.3, en.timer || 0.75)); } }),
      b.on('zone:end', (z) => { if (z.kind === 'hazard' && z.r > 3) this.addShake(0.15); }),
      b.on('boss:defeated', (e) => { this.addShake(0.9); this.fx.particles.burst(e.x, 2, e.z, 0xffd36b, 80, 12, 1.4, 1.2); this.fx.nova(e.x, e.z, 14, 0xffd36b); }),
      b.on('enemy:hit', (e) => {
        this.fx.particles.burst(e.x, (e.y || 0) + 0.9, e.z, e.crit ? 0xffe066 : 0xffffff, e.crit ? 6 : 3, 4, 0.35, 0.4);
        if (e.crit) this.proc.pop(e.x, (e.y || 0) + 1.0, e.z, PCELL.star, 2.0, 0xfff1b0, 0.2, { grow: 1.1 });   // 爆擊：大星形火花
        else if (Math.random() < 0.5) this.proc.pop(e.x, (e.y || 0) + 1.0, e.z, PCELL.star, 1.0, 0xffffff, 0.12);
        this.gp.emit(e.x, (e.y || 0) + 0.9, e.z, { n: e.crit ? 24 : 8, kind: GP.spark, color: e.crit ? 0xffe9a0 : 0xffffff, speed: 8, up: 3, life: 0.4, size: 0.22, grav: 16, drag: 1 });
        if (this.damageTexts.length < 60) this.damageTexts.push({ x: e.x, y: (e.y || 0) + 1.8, z: e.z, v: e.amount, crit: e.crit, t: 0 });
      }),
      b.on('enemy:die', (e) => {
        const def = data.enemies.get(e.type);
        this.fx.particles.burst(e.x, (e.y || 0) + 0.6, e.z, def?.color || '#ffffff', e.elite || e.boss ? 30 : 8, 5, 0.6, 0.7);
        if (this.corpses.length < 80 || e.boss) this.corpses.push({ ...e, def, t: 0 });
        if (e.boss) this.addShake(0.8);
        if (e.elite || e.boss) this.juiceKill(e, def);
        else this.gp.emit(e.x, (e.y || 0) + 0.7, e.z, { n: 40, kind: GP.glow, color: def?.color || 0xffffff, speed: 5, up: 1.5, life: 0.6, size: 0.45, spread: 0.6, drag: 2 });
      }),
      b.on('player:hurt', (e) => { this.addShake(0.25); }),
      b.on('chest:open', () => this.fx.particles.burst(sim.player.x, 1, sim.player.z, 0xffd36b, 30, 6, 0.9, 0.8)),
      b.on('event:altar', (e) => { this.fx.ring(e.x, e.z, 4, 0x9fffb0, 0.8); this.fx.particles.burst(e.x, 1, e.z, 0x9fffb0, 30, 5, 1, 0.8); }),
      b.on('fx:ult', (e) => { this.ultSeen[e.skill] = sim.time; this.ult(e); }),
      b.on('skill:cast', (e) => { if (ULTS.has(e.skill) && !(sim.time - (this.ultSeen[e.skill] ?? -9) < 0.25)) this.ult({ skill: e.skill, target: e.target, fallback: true }); }),   // 程式部還沒送 fx:ult 時用預設參數演出
      b.on('player:levelup', () => { this.fx.ring(sim.player.x, sim.player.z, 4, 0x7fe3ff, 0.7); this.proc.add(0.9, { x: sim.player.x, y: 0.1, z: sim.player.z, cell: PCELL.rune, flat: true, color: 0x7fe3ff, spin: 1.5, upd: (it, k) => { it.x = sim.player.x; it.z = sim.player.z; it.y = 0.1 + k * 2.2; it.w = it.h = 3.2 + k * 1.5; it.a = 0.8 * (1 - k); } }); }),
    ];
    this.ready = true;
  }
  detach() { (this.offs || []).forEach((f) => f()); this.offs = []; }
  addShake(v) { this.shake = Math.max(this.shake, v); }
  // ---- 美術部：打擊感 ----
  addKick(deg) { this.kick = Math.max(this.kick, deg); }          // 鏡頭 FOV 往內縮一下再彈回
  addHitStop(s) { this.hitStop = Math.max(this.hitStop, s); }     // main.js 讀：時間幾乎停住 s 秒
  impactAt(x, y, z, opts) { const s = this.worldToScreen(x, y, z); return this.impact.fire(s.front ? s.x : innerWidth / 2, s.front ? s.y : innerHeight / 2, { intensity: this.fxk, ...opts }); }
  // 疊起來的魔法陣：地面一大圈＋往上越來越小的幾層，交錯反轉，倒數到落下那一刻最亮
  magicCircles(x, z, r, life, color, layers = 3, quick = false) {
    // 第一人稱視角平放的圈只看得到一條線：地面那圈平放，上面幾層直立面向鏡頭（像空中的封印）
    for (let i = 0; i < layers; i++) {
      const y = i ? r * (0.9 + i * 0.85) : 0.12, size = i ? r * 1.7 * (1 - (i - 1) * 0.3) : r * 2.4, spin = (i % 2 ? -1 : 1) * (0.9 + i * 0.6);
      this.proc.add(life, { x, y, z, cell: i ? (i === 1 ? PCELL.rune : PCELL.runeInner) : PCELL.rune, flat: !i, color, spin, rot: Math.random() * 6.283, upd: (it, k) => {
        const intro = Math.min(1, k * life / (quick ? 0.08 : 0.25)), out = k > 0.92 ? (1 - k) / 0.08 : 1;
        it.w = it.h = size * (0.6 + 0.4 * intro); it.a = (quick ? 0.9 : 0.5 + 0.6 * k) * intro * out * (i ? 1 : 1.1);
        it.y = y * (quick ? 1 : 0.7 + 0.3 * intro);
      } });
    }
    this.proc.add(life, { x, y: 0.1, z, cell: PCELL.glyphs, flat: true, color, spin: -0.5, upd: (it, k) => { it.w = it.h = r * 2.9; it.a = 0.5 * Math.min(1, k * 6) * (k > 0.92 ? (1 - k) / 0.08 : 1); } });
  }
  juiceExplode(e) {
    const r = e.r || 2, y = (e.y || 0) + 0.7, col = SKILL_COLOR[e.skill] ?? 0xffa040, big = e.skill === 'meteor';
    this.gpExplode(e.x, e.z, r, big ? 0x4aa8ff : col, big);
    this.proc.pop(e.x, y, e.z, PCELL.burst, r * (big ? 2.2 : 1.5), col, big ? 0.3 : 0.2);
    this.proc.pop(e.x, y, e.z, PCELL.flare, r * (big ? 3.4 : 2), 0xffffff, big ? 0.35 : 0.22, { a: 0.8 });
    this.proc.pop(e.x, 0.12, e.z, PCELL.shock, r * 2.2, col, big ? 0.55 : 0.35, { flat: true, grow: 1.4 });
    this.debris.burst(e.x, 0.3, e.z, big ? 26 : Math.min(8, Math.round(r * 1.5)), big ? 13 : 6 + r, this.world?.debrisColor ?? 0x4a3d33, big ? 1.6 : 0.9);
    if (big) {
      this.proc.pop(e.x, 0.15, e.z, PCELL.shock, r * 3.2, 0xffffff, 0.7, { flat: true, grow: 1.6, a: 0.7 });
      this.impactAt(e.x, y, e.z, { tint: '#bfe2ff', strength: 1 });
      this.addKick(5); this.addHitStop(0.08);
    } else if (r >= 3) this.addKick(1.2);
  }
  // GPU 粒子爆炸：火球翻滾往上、火花四射、煙往上冒，大的會在地上留一圈燃燒
  gpExplode(x, z, r, color, big = false) {
    const gp = this.gp;
    if (big) {
      gp.emit(x, 0.5, z, { n: 420, kind: GP.fire, color, dir: { x: 0, y: 1, z: 0 }, cone: 1.2, speed: 16, life: 1.2, size: 3, spread: r * 0.8, drag: 1.6, grav: 2 });
      gp.emit(x, 0.4, z, { n: 260, kind: GP.fire, color: 0x6aa8ff, flat: true, speed: 24, life: 0.8, size: 2, spread: 1, drag: 2.8 });
      gp.emit(x, 1, z, { n: 320, kind: GP.spark, color, speed: 26, up: 8, life: 1.3, size: 0.35, grav: 16, drag: 0.6 });
      gp.emit(x, 2, z, { n: 90, kind: GP.smoke, color: 0x262830, speed: 4, up: 5, life: 3.2, size: 6, spread: r, drag: 0.8, grav: -0.6 });
      this.burns.push({ x, z, r: r * 1.1, color, until: this.sim.time + 3, rate: 220, height: 2.2, size: 2.2 });
      this.gradePulse(0x9ec8ff, 0.55, 0.35);
    } else {
      gp.emit(x, 0.6, z, { n: 30 + r * 18, kind: GP.fire, color, speed: 3 + r * 1.6, up: 3, life: 0.75, size: 1.3 + r * 0.35, spread: r * 0.4, drag: 2 });
      gp.emit(x, 0.8, z, { n: 20 + r * 10, kind: GP.spark, color, speed: 10 + r * 2, up: 4, life: 0.8, size: 0.25, grav: 14, drag: 0.8 });
      gp.emit(x, 1, z, { n: 6 + r * 3, kind: GP.smoke, color: 0x2e2e34, speed: 1.5, up: 2.5, life: 1.8, size: 2 + r * 0.6, spread: r * 0.5, drag: 0.8 });
      if (r >= 2.5) this.burns.push({ x, z, r: r * 0.6, color, until: this.sim.time + 1.4, rate: 60 + r * 20, height: 0.9, size: 0.8 });
    }
  }
  // ===== 四職業大招（美術部）=====
  // fx:ult 事件格式見 art-src/README.md「大招特效事件」
  ult(e) {
    const sim = this.sim, p = sim.player, yaw = e.yaw ?? p.yaw;
    if (e.skill === 'dimension_sever') {
      const x = e.x ?? p.x, z = e.z ?? p.z, r = e.r ?? 14;
      this.severSlash(x, z, yaw, r, e.slash ?? 0);
      if (e.fallback) this.spawners.push({ at: sim.time + 0.35, once: () => this.severSlash(x, z, yaw, r, 1) });
    } else if (e.skill === 'booger_barrage') {
      const r = e.r ?? 12, drops = e.drops || Array.from({ length: 20 }, (_, i) => { const a = Math.random() * 6.283, d = 2.5 + Math.sqrt(Math.random()) * (r - 2.5); return { x: p.x + Math.cos(a) * d, z: p.z + Math.sin(a) * d, delay: 0.5 + i * 0.09 + Math.random() * 0.15, r: 2.6 }; });
      for (const d of drops) this.boogerDrop(d.x, d.z, d.r ?? 2.6, d.delay ?? 0.8);
      this.gradePulse(0xb8ff7a, 0.25, 0.1);
    } else if (e.skill === 'sun_arrow') {
      this.sunArrow(e.x ?? p.x, e.z ?? p.z, yaw, e.w ?? 5, e.len ?? 60);
    } else if (e.skill === 'angel_descent') {
      this.angelDescent(e.life ?? 6, e.r ?? 8);
    }
  }
  // 次元斷界：一刀「＋」、第二刀「×」，每道都是一條直立的紫色空間裂縫
  severSlash(x, z, yaw, r, slash) {
    const col = 0xc48aff, base = yaw + (slash ? Math.PI / 4 : 0);
    for (let q = 0; q < 4; q++) {   // 十字的四條臂：從玩家身旁 1.5 公尺往外裂開
      const a = base + q * Math.PI / 2, dx = Math.cos(a), dz = Math.sin(a), A = { x: x + dx * 1.5, z: z + dz * 1.5 }, B = { x: x + dx * r, z: z + dz * r };
      this.fx.rift([A, B], 0.7, 0.9);
      // 直立光幕（mode 2）＋地面裂縫帶（mode 1），從身邊往外長
      this.proc.add(0.65, { x, y: 1.2, z, cell: PCELL.beam, ribbon: true, rot: a, color: col, upd: (it, k) => { const L = 1.5 + (r - 1.5) * Math.min(1, k * 8); it.x = x + dx * (1.5 + L) / 2; it.z = z + dz * (1.5 + L) / 2; it.w = L - 1.5 + 2; it.h = 3.2 * (1 - k * 0.6); it.a = (1 - k) * 1.3; } });
      this.proc.add(0.4, { x, y: 1.2, z, cell: PCELL.beam, ribbon: true, rot: a, color: 0xffffff, upd: (it, k) => { const L = 1.5 + (r - 1.5) * Math.min(1, k * 10); it.x = x + dx * (1.5 + L) / 2; it.z = z + dz * (1.5 + L) / 2; it.w = L - 1.5 + 2; it.h = 0.9 * (1 - k); it.a = 1 - k; } });
      this.proc.add(0.9, { x, y: 0.15, z, cell: PCELL.beam, flat: true, rot: Math.PI / 2 - a, color: 0xe8d4ff, upd: (it, k) => { const L = 1.5 + (r - 1.5) * Math.min(1, k * 6); it.x = x + dx * (1.5 + L) / 2; it.z = z + dz * (1.5 + L) / 2; it.w = 2.4 * (1 - k * 0.5); it.h = L - 1.5 + 2; it.a = 1 - k; } });
      for (let i = 0; i <= 5; i++) { const t = 0.1 + i / 5 * 0.9; this.gp.emit(x + dx * r * t, 1 + Math.random() * 3, z + dz * r * t, { n: 22, kind: GP.glow, color: col, speed: 3, up: 1.5, life: 0.8, size: 0.7, spread: 0.8, drag: 2 }); }
      this.gp.emit(x, 1.5, z, { n: 80, kind: GP.spark, color: 0xffffff, speed: 18, up: 3, life: 0.6, size: 0.25, grav: 10, drag: 1 });
    }
    this.proc.pop(x, 0.15, z, PCELL.shock, r * 2.2, col, 0.5, { flat: true, grow: 1.2 });
    this.magicCircles(x, z, 3, 0.5, col, 1, true);
    this.addShake(0.5); this.addKick(slash ? 3 : 4); this.addHitStop(0.06); this.gradePulse(0xb48aff, 0.45, 0.25);
    if (!slash) this.impactAt(x - Math.sin(yaw) * 6, 1.5, z - Math.cos(yaw) * 6, { tint: '#dcc0ff' });
  }
  // 鼻屎流星雨：一顆顆巨大鼻屎彈旋轉著掉下來，落地「噗！」壓扁彈一下、噴出綠色黏液
  boogerDrop(x, z, r, delay) {
    const H = 26, S = 2.2 + r * 0.6, spin = (Math.random() - 0.5) * 8, words = ['噗！', '啵！', '咕嘰！', '噗嘰！', '啪！'];
    this.fx.rings.take(delay, x, 0.09, z, 0x7fc040, (it, k) => { it.s = r * (1.2 - k * 0.2); it.a = 0.12 + 0.2 * k; });
    let landed = false;
    this.procN.add(delay + 0.45, { x, y: H, z, cell: PCELL.booger, color: 0xffffff, size: S, spin, upd: (it, k, dt) => {
      const tt = it.t;
      if (tt < delay) { const u = tt / delay; it.y = H * (1 - u * u) + S * 0.4; it.w = S * (1 - 0.15 * u); it.h = S * (1 + 0.25 * u); it.a = Math.min(1, tt * 6); return; }   // 下墜時拉長
      if (!landed) {
        landed = true; it.spin = 0; it.rot = 0;
        this.gp.emit(x, 0.5, z, { n: 70, kind: GP.glow, color: 0x8be04a, speed: 9, up: 6, life: 0.9, size: 0.6, grav: 16, drag: 0.8 });
        this.gp.emit(x, 0.3, z, { n: 30, kind: GP.smoke, color: 0x6a8a3a, speed: 3, up: 1, life: 1.2, size: 2.2, spread: r * 0.6, drag: 1.5 });
        this.proc.pop(x, 0.12, z, PCELL.shock, r * 2.4, 0x9be15d, 0.4, { flat: true, grow: 1.3 });
        this.proc.pop(x, 1.0, z, PCELL.burst, r * 1.6, 0x9be15d, 0.25);
        this.debris.burst(x, 0.3, z, 4, 6, 0x6aa83a, 0.9);
        if (this.damageTexts.length < 60) this.damageTexts.push({ x, y: 2.6, z, v: words[Math.floor(Math.random() * words.length)], crit: true, t: 0 });
        this.addShake(0.18);
      }
      const q = (tt - delay) / 0.45;   // 落地：壓扁→彈回→淡出
      it.y = S * 0.3 * (1 - Math.abs(Math.sin(q * Math.PI * 2)) * 0.4);
      it.w = S * (1 + 0.5 * Math.sin(q * Math.PI) * (1 - q)); it.h = S * (1 - 0.45 * Math.sin(q * Math.PI) * (1 - q));
      it.a = q > 0.6 ? (1 - q) / 0.4 : 1;
    } });
  }
  // 天弓貫日：手上先聚一顆金光，0.25 秒後射出寬 w、長 len 的光箭，整條直線同時亮起再收細淡出
  sunArrow(x, z, yaw, w, len) {
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw), col = 0xffd86a;
    this.proc.add(0.3, { x: x + fx * 1.6, y: 1.4, z: z + fz * 1.6, cell: PCELL.flare, color: 0xfff2c0, upd: (it, k) => { it.w = it.h = 0.5 + k * 3; it.a = 0.4 + k * 0.6; } });
    this.proc.add(0.3, { x: x + fx * 1.8, y: 1.4, z: z + fz * 1.8, cell: PCELL.runeInner, color: col, spin: 6, upd: (it, k) => { it.w = it.h = 1 + k * 2.5; it.a = k; } });
    this.gp.emit(x + fx * 1.6, 1.4, z + fz * 1.6, { n: 60, kind: GP.glow, color: col, speed: -3, life: 0.3, size: 0.4, spread: 3, drag: 0 });
    const fire = () => {
      const T = 1.0, grow = 0.12, y = 1.3, yb = 0.55;
      const place = (it, k) => { const L = 4 + (len - 4) * Math.min(1, (k * T) / grow); it.x = x + fx * (4 + L) / 2; it.z = z + fz * (4 + L) / 2; return L - 4; };   // 從前方 4 公尺開始，腳下不會一片白
      const thin = (k) => (k < 0.3 ? 1 : Math.max(0, 1 - (k - 0.3) * 1.3));
      // 光箭朝正前方飛，任何平面都會被看成一條線：用「地面光帶＋一串面向鏡頭的光球」組成有體積的光柱
      this.proc.add(T, { y: yb, cell: PCELL.beam, flat: true, rot: Math.PI - yaw, color: col, upd: (it, k) => { it.h = place(it, k); it.w = w * 1.2 * thin(k); it.a = (1 - k * k) * 1.2; } });
      this.proc.add(T * 0.7, { y: yb + 0.02, cell: PCELL.beam, flat: true, rot: Math.PI - yaw, color: 0xffffff, upd: (it, k) => { it.h = place(it, k); it.w = w * 0.3 * thin(k); it.a = 0.7 * (1 - k); } });
      for (let i = 0; i < 22; i++) {
        const d = 5 + (i / 21) ** 1.3 * (len - 5), born = d / len * grow, near = Math.min(1, d / 18);
        this.proc.add(T, { x: x + fx * d, y, z: z + fz * d, cell: PCELL.flare, color: i % 3 ? col : 0xfff6d8, upd: (it, k) => { const tt = it.t - born; it.w = it.h = tt < 0 ? 0 : w * (0.5 + 0.6 * near) * thin(k) * (0.85 + 0.15 * Math.sin(it.t * 30 + i)); it.a = tt < 0 ? 0 : (1 - k) * (0.35 + 0.5 * near); } });
      }
      this.proc.add(grow, { y, cell: PCELL.star, color: 0xffffff, size: w * 1.4, upd: (it, k) => { it.x = x + fx * len * k; it.z = z + fz * len * k; it.rot += 0.3; } });   // 箭頭衝出去
      for (let i = 0; i < 24; i++) { const d = (i + Math.random()) / 24 * len; this.gp.emit(x + fx * d, y, z + fz * d, { n: 16, kind: GP.spark, color: col, speed: 7, up: 3, life: 0.7, size: 0.3, spread: w * 0.6, grav: 6, drag: 1.2, stagger: d / len * grow }); }
      this.proc.pop(x + fx * 3, y, z + fz * 3, PCELL.flare, w * 1.1, 0xfff2c0, 0.3, { a: 0.7 });
      this.addShake(0.4); this.addKick(5); this.addHitStop(0.07); this.gradePulse(0xffe08a, 0.5, 0.3);
      this.impactAt(x + fx * 12, y, z + fz * 12, { tint: '#fff0b0' });
    };
    this.spawners.push({ at: this.sim.time + 0.25, once: fire });
  }
  // 天使降臨：天使虛影從天而降（第一人稱看不到身後，所以停在前上方、半透明），腳下聖光領域、落羽與光柱持續 life 秒
  angelDescent(life, r) {
    const sim = this.sim, p = sim.player, gold = 0xffe9a0, t0 = sim.time;
    const fwd = () => ({ x: -Math.sin(p.yaw), z: -Math.cos(p.yaw) });
    this.proc.add(life, { cell: PCELL.angel, color: gold, upd: (it, k) => {
      const tt = it.t, f = fwd(), d = Math.min(1, tt / 1.0), ease = 1 - (1 - d) * (1 - d);
      it.x = p.x + f.x * 14; it.z = p.z + f.z * 14; it.y = 22 - ease * 17.8 + Math.sin(tt * 1.6) * 0.25;
      it.w = it.h = 10.5; it.a = (tt < 1 ? 1 : 0.8) * Math.min(1, (life - tt) / 0.6);
    } });
    this.proc.add(life, { cell: PCELL.flare, color: gold, upd: (it) => { const f = fwd(), d = Math.min(1, it.t); it.x = p.x + f.x * 14.1; it.z = p.z + f.z * 14.1; it.y = 22 - (1 - (1 - d) * (1 - d)) * 17.8 + 3.6; it.w = it.h = 3.6; it.a = 0.5 * Math.min(1, (life - it.t) / 0.6); } });   // 光環後的光
    this.proc.add(life, { cell: PCELL.rune, flat: true, color: gold, spin: 0.6, upd: (it, k) => { it.x = p.x; it.z = p.z; it.y = 0.1; it.w = it.h = r * 2.2; it.a = 0.55 * Math.min(1, it.t * 3, (life - it.t) / 0.5); } });
    this.proc.add(life, { cell: PCELL.glyphs, flat: true, color: 0xfff6d0, spin: -0.4, upd: (it) => { it.x = p.x; it.z = p.z; it.y = 0.12; it.w = it.h = r * 2.6; it.a = 0.45 * Math.min(1, it.t * 3, (life - it.t) / 0.5); } });
    this.proc.add(0.9, { x: p.x, y: 0.1, z: p.z, cell: PCELL.shock, flat: true, color: gold, upd: (it, k) => { it.x = p.x; it.z = p.z; it.w = it.h = r * 2.6 * (0.3 + k); it.a = 1 - k; } });
    this.spawners.push({ until: t0 + life, every: 0.07, acc: 0, fn: () => {   // 落羽
      const a = Math.random() * 6.283, d = 1.5 + Math.random() * r, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, sx = (Math.random() - 0.5) * 2;
      this.proc.add(2.2, { x, y: 7, z, cell: PCELL.feather, color: 0xfff8e0, size: 0.7, rot: Math.random() * 6, upd: (it, k) => { it.y = 7 - k * 6.8; it.x = x + Math.sin(it.t * 2.5) * 0.6 + sx * k; it.rot = Math.sin(it.t * 3) * 0.8; it.a = Math.min(1, it.t * 4) * (1 - k * k) * 0.9; } });
    } });
    this.spawners.push({ until: t0 + life, every: 0.45, acc: 0, fn: () => {   // 光柱
      const a = Math.random() * 6.283, d = 2 + Math.random() * (r - 2), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d;
      this.proc.add(0.8, { x, y: 5, z, cell: PCELL.beam, rot: 0, color: gold, upd: (it, k) => { it.w = 1.2; it.h = 10; it.a = Math.sin(k * Math.PI) * 0.9; } });
      this.gp.emit(x, 0.3, z, { n: 20, kind: GP.glow, color: gold, speed: 0.6, up: 5, life: 1.2, size: 0.4, spread: 0.6, drag: 0.5 });
    } });
    this.gp.emit(p.x, 3, p.z, { n: 300, kind: GP.glow, color: gold, speed: 10, up: 2, life: 1.4, size: 0.6, drag: 1.2 });
    this.impactAt(p.x - Math.sin(p.yaw) * 7, 8, p.z - Math.cos(p.yaw) * 7, { tint: '#fff2c8', invert: false });
    this.gradePulse(0xfff0c0, 0.4, 0.35); this.addKick(3);
  }
  gradePulse(color, amt, flash = 0) { this.grade.color.set(color); this.grade.amt = Math.max(this.grade.amt, amt); this.grade.flash = Math.max(this.grade.flash, flash); }
  juiceKill(e, def) {
    const S = def?.size || (e.boss ? 4 : 2), y = (e.y || 0) + S * 0.5;
    this.proc.pop(e.x, y, e.z, PCELL.burst, S * 1.8, e.boss ? 0xffe9a0 : 0xffffff, 0.3);
    this.proc.pop(e.x, y, e.z, PCELL.star, S * 1.5, 0xffffff, 0.25, { grow: 1.3 });
    this.proc.pop(e.x, 0.12, e.z, PCELL.shock, S * 2.5, 0xffe9a0, 0.5, { flat: true, grow: 1.5 });
    this.debris.burst(e.x, S * 0.4, e.z, e.boss ? 30 : 8, e.boss ? 12 : 7, def?.color || 0x6a5a50, e.boss ? 1.8 : 1);
    this.gp.emit(e.x, y, e.z, { n: e.boss ? 900 : 160, kind: GP.glow, color: def?.color || 0xffffff, speed: e.boss ? 14 : 7, up: 2, life: e.boss ? 1.6 : 0.9, size: e.boss ? 1.1 : 0.6, spread: S * 0.6, drag: 1.4 });
    this.gp.emit(e.x, y, e.z, { n: e.boss ? 400 : 60, kind: GP.spark, color: 0xfff0c0, speed: e.boss ? 24 : 12, up: 5, life: 1.1, size: 0.3, grav: 14, drag: 0.7 });
    if (e.boss) { this.impactAt(e.x, y, e.z, { tint: '#fff0c0', strength: 1 }); this.addKick(7); this.addHitStop(0.15); this.gradePulse(0xffe0a0, 0.5, 0.4); }
    else { this.addKick(2); this.addHitStop(0.04); }
  }
  // 城鎮背景：白天的小村莊（序章之前的家），鏡頭緩慢環繞
  // 城鎮：村莊廢墟旁的營地（營火、看得見的艾德、每通關一關多一樣東西）
  showTownScene(progress = 0) {
    this.scene.clear();
    this.townWorld = buildWorld(this.scene, { arena: 12, theme: 'camp', seed: 11 });
    this.camp = buildCamp(this.scene, progress);
    this.townT = 0;
    return this.camp;
  }
  renderIdle(dt) {
    if (!this.townWorld) return;
    this.townT += dt;
    // 鏡頭：坐在營火對面看著艾德，輕輕左右擺動（畫面左半是營地，右半給 UI 面板）
    const a = Math.sin(this.townT * 0.12) * 0.12, cam = this.camera;
    // 營地主體在 x<0：鏡頭看向右邊一點，讓營火、艾德和新增物件都落在畫面左半（右半是 UI 面板）
    cam.position.set(-1.5 + Math.sin(a) * 2, 3.4, 12.5);
    cam.lookAt(2.2, 1.0, -0.5);
    if (cam.fov !== 60) { cam.fov = 60; cam.updateProjectionMatrix(); }
    this.townWorld.sky.position.copy(cam.position);
    this.townWorld.update?.(this.townT);
    this.camp?.update(this.townT, dt);
    this.renderer.render(this.scene, cam);
  }
  // 回城：把戰場整個清掉，城鎮畫面後面不會殘留怪物與特效
  clearScene() {
    this.detach(); this.sim = null; this.townWorld = null; this.camp = null;
    this.scene.clear(); this.scene.fog = null; this.scene.background = new THREE.Color(0x0d0f22);
    this.corpses.length = 0; this.damageTexts.length = 0; this.shake = 0; this.kick = 0; this.hitStop = 0; this.impact.clear();
    this.renderer.render(this.scene, this.camera);
  }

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

  render(dt, moving = 0, settings = {}) {
    const sim = this.sim; if (!sim || !this.ready) return;
    const p = sim.player, cam = this.camera; this.lastDt = dt;
    // 鏡頭：第一人稱，走路時輕微晃動；震動用平滑雜訊（幾個不同頻率的正弦相加），可在設定關閉
    this.bob += dt * 9 * moving;
    this.shake = Math.max(0, this.shake - dt * 1.8);
    this.shakeT = (this.shakeT || 0) + dt;
    const sh = settings.screenShake === false ? 0 : this.shake * this.shake * 0.35, T = this.shakeT;
    const nx = Math.sin(T * 31) * 0.6 + Math.sin(T * 17.3 + 1) * 0.4, ny = Math.sin(T * 27.1 + 2) * 0.6 + Math.sin(T * 13.7) * 0.4;
    const bobAmp = settings.viewBob === false ? 0 : 0.012;   // 走路晃動 ±1.2cm（可在設定關閉）
    cam.position.set(p.x + nx * sh * 0.5, EYE_HEIGHT + Math.sin(this.bob) * bobAmp * moving + ny * sh * 0.3, p.z);
    this.kick = Math.max(0, this.kick - dt * 28);   // FOV 衝擊：一瞬間往內縮，約 0.2 秒彈回
    const fov = (settings.fov || 70) - (settings.screenShake === false ? 0 : this.kick); if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    cam.rotation.set(-0.06 + ny * sh * 0.04, p.yaw + nx * sh * 0.04, 0, 'YXZ');
    this.world.sky.position.copy(cam.position);
    this.world.update?.(sim.time);
    // 特效強度：舒適度設定 ×（魔王倒下後到結算前壓到 35%，讓死亡演出不被技能特效蓋住）
    const fxk = (settings.fxIntensity ?? 1) * (sim.victoryAt ? 0.35 : 1);
    this.fx.setIntensity(fxk); this.fx.wallGain = sim.victoryAt ? 0.15 : 1; if (this.glow) this.glow.uGain.value = fxk; if (this.sfx) this.sfx.uGain.value = fxk; this.proc.uGain.value = fxk; this.fxk = fxk;
    // 環境粒子：起火房子冒出的火星、空中飄的餘燼
    if (this.world.emberColor != null) {
      this.emberT = (this.emberT || 0) + dt;
      while (this.emberT > 0.06) {
        this.emberT -= 0.06;
        const spots = this.world.emberSpots;
        if (spots.length && Math.random() < 0.6) { const sp = spots[Math.floor(Math.random() * spots.length)]; this.fx.particles.burst(sp.x + (Math.random() - 0.5) * 3, sp.y + 1, sp.z + (Math.random() - 0.5) * 3, this.world.emberColor, 1, 1.5, 2.6, 0.7, -1.4); }
        else { const a = Math.random() * 6.28, r = 4 + Math.random() * 18; this.fx.particles.burst(p.x + Math.cos(a) * r, 0.3 + Math.random() * 3, p.z + Math.sin(a) * r, this.world.emberColor, 1, 0.6, 2.2, 0.35, -0.5); }
      }
    }

    // 怪物看板 + 陰影
    const eb = this.enemyBatch, m4 = new THREE.Matrix4(), t = sim.time, cp = this.camera.position;
    eb.begin(); let si = 0;
    const near = [];
    for (const e of sim.enemies.active) {
      const def = e.def, base = this.atlas.index.get(e.type) ?? 0, size = def.size || 1.2;
      const walk = (Math.floor(e.anim * (3 + e.speed)) % 2), frame = base + (e.flash > 0 ? 2 : walk);
      const bounce = def.fly ? Math.sin(e.anim * 6) * 0.25 : Math.abs(Math.sin(e.anim * 5)) * 0.06 * size;
      // 蓄力／瞄準／引信：抖動＋閃紅，讓玩家看得出「牠要出招了」
      const warn = e.state === 'windup' || e.state === 'aim' || e.state === 'fuse';
      const windup = warn ? 1 + Math.sin(t * (e.state === 'fuse' ? 60 : 40)) * 0.08 : 1;
      const tint = e.frozen > 0 ? [0.6, 0.85, 1.3] : warn ? (Math.sin(t * 24) > 0 ? [1.7, 0.6, 0.5] : [1.2, 0.8, 0.7]) : null;
      // 離鏡頭的「表面距離」：大隻的魔王／精英身體大，提早開始淡化；2～3m 內淡到約 10%，只剩輪廓
      const dc = Math.hypot(e.x - cp.x, e.z - cp.z), ds = dc - (e.r || 0.6) * 0.8;
      const fade = Math.min(1, Math.max(e.boss || e.elite ? 0.08 : 0.14, (ds - 0.4) / (e.boss || e.elite ? 3.2 : 2.2)));
      const args = [e.x, (e.y || 0) + bounce, e.z, size * windup, size * (e.state === 'dash' ? 0.9 : 1), frame, e.flash > 0 ? (e.boss ? 0.3 : 0.6) : 0, fade, tint];
      if (fade < 0.999) near.push({ dc, args }); else eb.push(...args);
      m4.makeScale(size * 0.45, 1, size * 0.45); m4.setPosition(e.x, 0.04, e.z); this.shadows.setMatrixAt(si++, m4);
    }
    for (let i = this.corpses.length - 1; i >= 0; i--) {
      const c = this.corpses[i]; c.t += dt;
      const life = c.boss ? 2.4 : 0.35, k = c.t / life;
      if (k >= 1) { this.corpses.splice(i, 1); continue; }
      if (c.boss) {
        // 魔王倒下：先白閃抖動 0.5 秒，再慢慢攤平／倒下、往下沉，最後淡出
        const S = c.def?.size || 4, q = Math.max(0, (k - 0.2) / 0.8), shake = k < 0.2 ? Math.sin(c.t * 70) * 0.25 : 0;
        const flash = k < 0.2 ? 0.35 + 0.15 * Math.sin(c.t * 40) : Math.max(0, 0.3 - q);
        if (k < 0.2 && Math.random() < 0.5) this.fx.particles.burst(c.x + (Math.random() - 0.5) * S, 0.5 + Math.random() * S * 0.6, c.z + (Math.random() - 0.5) * S, 0xffe08a, 3, 3, 0.7, 0.5, 0.5);
        // 離鏡頭近也照樣淡化（跟活著時一樣），整隻倒下的過程看得到、不會一片白蓋住畫面
        const dc = Math.hypot(c.x - cp.x, c.z - cp.z), fade = Math.min(1, Math.max(0.25, (dc - S * 0.4) / 4));
        const end = k > 0.82 ? 1 - (k - 0.82) / 0.18 : 1;
        const args = [c.x + shake, -q * 0.4, c.z, S * (1 + q * 0.9), S * Math.max(0.1, 1 - q * 1.05), (this.atlas.index.get(c.type) ?? 0) + 3, flash, fade * end, [1 - q * 0.4, 1 - q * 0.45, 1 - q * 0.4]];
        near.push({ dc, args });
        continue;
      }
      const size = (c.def?.size || 1.2) * (1 - k * 0.6);
      const dc = Math.hypot(c.x - cp.x, c.z - cp.z), fade = Math.min(1, Math.max(0, (dc - size * 0.5) / 3));   // 第 13 輪：貼近鏡頭的屍體（白閃大方塊）淡掉，不擋視野
      if (fade <= 0.02) continue;
      eb.push(c.x, (c.y || 0) * (1 - k), c.z, size * (1 + k * 0.4), size, (this.atlas.index.get(c.type) ?? 0) + 3, (1 - k) * fade, fade);
    }
    const nb = this.nearBatch; nb.begin();
    // 只有最近的 8 隻走平滑淡化（被包圍時填充率不爆掉）；更外圈的照常不透明畫
    near.sort((a, b) => a.dc - b.dc);
    const NEAR_MAX = 8, extra = near.splice(NEAR_MAX);
    for (const n of extra) { n.args[7] = 1; eb.push(...n.args); }
    eb.end();
    near.reverse(); for (const n of near) nb.push(...n.args);
    nb.end();
    this.shadows.count = si; this.shadows.instanceMatrix.needsUpdate = true;

    // 投射物、環繞光球、追蹤彈：加亮光點
    const g = this.glow; g.begin();
    // GPU 粒子拖尾
    this.trailT = (this.trailT || 0) + dt;
    if (this.trailT > 1 / 40) {
      const k = this.trailT * 40; this.trailT = 0;
      for (const pr of sim.projectiles.active) {
        const col = pr.owner === 'enemy' ? 0xff4a6a : SKILL_COLOR[pr.skill] ?? 0xffffff;
        if (pr.skill === 'meteor') this.gp.emit(pr.x, pr.y, pr.z, { n: 30 * k, kind: GP.fire, color: 0x8fcaff, speed: 2, life: 0.7, size: 2.2, spread: 1.4, drag: 2 });
        else if (pr.skill === 'fire') { this.gp.emit(pr.x, pr.y, pr.z, { n: 5 * k, kind: GP.fire, color: col, speed: 0.8, up: 0.8, life: 0.4, size: 0.7, spread: pr.size * 0.6, drag: 2 }); }
        else if (pr.owner === 'enemy') this.gp.emit(pr.x, pr.y, pr.z, { n: 2 * k, kind: GP.glow, color: col, speed: 0.4, life: 0.3, size: 0.5, spread: 0.2 });
        else this.gp.emit(pr.x, pr.y, pr.z, { n: 2 * k, kind: GP.glow, color: col, speed: 0.6, life: 0.35, size: 0.45, spread: pr.size * 0.5 });
      }
    }
    for (let i = this.burns.length - 1; i >= 0; i--) { const B = this.burns[i]; if (sim.time > B.until) { this.burns.splice(i, 1); continue; } this.gp.burn(B.x, B.z, B.r, B.color, B.rate, dt, { height: B.height, size: B.size }); }
    const sf = this.sfx; sf.begin();
    for (const pr of sim.projectiles.active) {
      const col = SKILL_COLOR[pr.skill] ?? 0xffffff;
      if (sf.ready) {   // 貼圖本體疊在光點上
        if (pr.owner === 'enemy') sf.push(pr.x, pr.y, pr.z, pr.size * 2.6, pr.size * 2.6, FX_CELL.enemyshot, t * 3);
        else if (pr.skill === 'fire') sf.push(pr.x, pr.y, pr.z, pr.size * 3, pr.size * 3, FX_CELL.spiritfire, t * 2);
        else if (pr.skill === 'wind') sf.push(pr.x, pr.y, pr.z, pr.size * 3.4, pr.size * 3.4, FX_CELL.windblade);
        else if (pr.skill === 'rift_wave') sf.push(pr.x, pr.y, pr.z, pr.size * 3.4, pr.size * 3.4, FX_CELL.rift);
        else if (pr.skill === 'meteor') sf.push(pr.x, pr.y, pr.z, 7, 7, FX_CELL.meteor);
        else if (pr.skill === 'booger') sf.push(pr.x, pr.y, pr.z, pr.size * 2.6, pr.size * 2.6, FX_CELL.booger, t * 4);
        else if (pr.skill === 'lance') { sf.push(pr.x, pr.y, pr.z, 1.8, 3.0, FX_CELL.lance); sf.push(pr.x - pr.vx * 0.025, pr.y, pr.z - pr.vz * 0.025, 1.4, 2.4, FX_CELL.lance, 0, 0.5); }   // 聖光矛：矛尖朝上（往遠方飛）＋殘影
      }
      if (pr.skill === 'wind' || pr.skill === 'rift_wave') { const w = pr.size * 2, n = 5; const px = -pr.vz, pz = pr.vx, L = Math.hypot(px, pz) || 1; for (let i = 0; i < n; i++) { const o = (i / (n - 1) - 0.5) * w; g.push(pr.x + px / L * o, pr.y, pr.z + pz / L * o, 1.2, col); } }
      else if (pr.skill === 'lance') { for (let i = 0; i < 6; i++) g.push(pr.x - pr.vx * 0.008 * i, pr.y, pr.z - pr.vz * 0.008 * i, 1.4 - i * 0.15, col); }   // 聖光矛：一道金白光束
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
      const gd = Math.hypot(gem.x - p.x, gem.z - p.z);
      if (gem.kind === 'level') g.push(gem.x, 0.9, gem.z, 3, 0xffe27a);
      const s = (gem.kind === 'level' ? 2.2 : gem.big ? 2.0 : 0.8 + Math.min(1.5, gem.value * 0.15)) * Math.min(1, Math.max(0.25, (gd - 0.6) / 3));   // 快吸到身上時縮小，不擋視線
      m4.makeRotationY(t * 3 + gem.id); m4.scale(new THREE.Vector3(s, s * 1.3, s)); m4.setPosition(gem.x, 0.45 + Math.sin(t * 4 + gem.id) * 0.12, gem.z);
      gm.setMatrixAt(gi, m4); gm.setColorAt(gi++, GEM_COLOR[gem.kind] || (gem.value >= 10 ? GEM_COLOR.big : GEM_COLOR.xp));
    }
    gm.count = gi; gm.instanceMatrix.needsUpdate = true; if (gm.instanceColor) gm.instanceColor.needsUpdate = true;
    const chest = this.chests[0];
    this.chestMesh.visible = !!chest;
    if (this.bigChest?.visible) {
      this.bigChestT += dt; const k = Math.min(1, this.bigChestT / 0.6), lid = this.bigChest.userData.lid;
      lid.rotation.x = -k * 1.9;   // 蓋子往後掀開
      this.bigChest.rotation.y = Math.atan2(p.x - this.bigChest.position.x, p.z - this.bigChest.position.z);   // 箱口朝向玩家
      if (Math.random() < 0.7) this.fx.particles.burst(this.bigChest.position.x, 1.6, this.bigChest.position.z, Math.random() < 0.5 ? 0xffd36b : 0xff9ae0, 2, 2.5, 1.2, 0.7, -2);
      g.push(this.bigChest.position.x, 1.8, this.bigChest.position.z, 6, 0xffd36b);
    }
    if (chest) { this.chestMesh.material.color.set({ bronze: 0xb87333, silver: 0xd8e0ec, gold: 0xffc83a, boss: 0xff6ad5 }[chest.quality] || 0xd8a040); this.chestMesh.position.set(chest.x, 0.5 + Math.sin(t * 3) * 0.1, chest.z); this.chestMesh.rotation.y = t; g.push(chest.x, 1, chest.z, 4, 0xffd36b); }
    g.end(); sf.end(dt);

    // 光環與祭壇
    const aura = [...sim.weapons.values()].find((w) => w.card.weapon.behavior === 'aura');
    this.auraMesh.visible = !!aura;
    if (aura) { this.auraMesh.position.set(p.x, 0.06, p.z); this.auraMesh.scale.setScalar(aura.radius || 3); this.auraMesh.material.opacity = 0.35 + Math.sin(t * 5) * 0.1; }
    const altar = sim.zones.active.find((z) => z.kind === 'altar');
    this.altarMesh.visible = !!altar;
    if (altar) { this.altarMesh.position.set(altar.x, 0.6, altar.z); this.altarMesh.rotation.y = t * 0.6; }

    this.fx.update(dt, cam.position);
    this.proc.update(dt); this.procN.update(dt); this.debris.update(dt); this.impact.update(dt);
    for (let i = this.spawners.length - 1; i >= 0; i--) {
      const S = this.spawners[i];
      if (S.once) { if (sim.time >= S.at) { this.spawners.splice(i, 1); S.once(); } continue; }
      if (sim.time > S.until) { this.spawners.splice(i, 1); continue; }
      S.acc += dt; while (S.acc >= S.every) { S.acc -= S.every; S.fn(); }
    }
    this.gp.off = !!this.noBloom; this.gp.setGain(this.autoLow ? fxk * 0.6 : fxk); this.gp.setViewport(this.renderer.getSize(this.tmpV2 || (this.tmpV2 = new THREE.Vector2())).y, cam.fov); this.gp.update(dt);
    this.grade.amt = Math.max(0, this.grade.amt - dt * 0.9); this.grade.flash = Math.max(0, this.grade.flash - dt * 2.5);
    for (let i = this.damageTexts.length - 1; i >= 0; i--) { const d = this.damageTexts[i]; d.t += dt; d.y += dt * 1.6; if (d.t > 0.7) this.damageTexts.splice(i, 1); }
    this.present(cam, settings);
  }
  // 美術部：泛光後製（亮的特效往外暈開）。半解析度算，設定「泛光特效」可關；關掉時跟以前一樣直接畫。
  present(cam, settings = {}) {
    // 自動降畫質：連續 3 秒低於約 40fps 就先關泛光（舊電腦、內顯不會因為特效卡住）
    this.slowT = Math.max(0, (this.slowT || 0) + (this.lastDt > 1 / 40 ? this.lastDt : -this.lastDt * 0.5));
    if (this.slowT > 3) this.autoLow = true;
    if (settings.bloom === false || this.autoLow || this.noBloom) { this.renderer.render(this.scene, cam); return; }
    const size = this.renderer.getSize(new THREE.Vector2());
    if (!this.composer) {
      this.composer = new EffectComposer(this.renderer);
      this.renderPass = new RenderPass(this.scene, cam);
      this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.8, 0.4, 0.75);
      this.gradePass = new ShaderPass(GradeShader);
      this.composer.addPass(this.renderPass); this.composer.addPass(this.bloom); this.composer.addPass(new OutputPass()); this.composer.addPass(this.gradePass);   // 調色在 sRGB 之後做，對比才不會壓暗
    }
    if (!this.composerSize || this.composerSize.x !== size.x || this.composerSize.y !== size.y) {
      this.composerSize = size.clone(); this.composer.setSize(size.x, size.y); this.bloom.setSize(size.x / 2, size.y / 2);
    }
    this.renderPass.camera = cam;
    const gu = this.gradePass.uniforms, gr = this.grade || { amt: 0, flash: 0 };
    if (gr.color) gu.uTint.value.copy(gr.color); gu.uTintAmt.value = gr.amt * this.fxk; gu.uFlash.value = gr.flash * this.fxk;
    this.bloom.strength = 0.8 * Math.min(1, this.fxk + 0.2);
    this.composer.render();
  }
  info() { const r = this.renderer.info.render; return { calls: r.calls, triangles: r.triangles, particles: this.fx?.particles.alive ?? 0 }; }
}
