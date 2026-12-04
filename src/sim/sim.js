// 遊戲邏輯核心（不依賴 Three.js / DOM）：可以在瀏覽器跑，也可以在 node 直接模擬整局做測試。
// 座標：x 向右、z 向後（Three.js 慣例），yaw=0 時面向 -z。距離單位公尺、時間單位秒。
import { EventBus } from '../core/events.js';
import { Pool } from '../core/pool.js';
import { createRng } from '../core/rng.js';
import { computeStat, computeStats } from '../core/modifiers.js';
import { SpatialGrid } from './spatial.js';
import { Director } from './director.js';
import { CardSystem, xpForLevel } from './cards.js';
import { ACTIVE_SKILLS } from './skills/active.js';
import { AUTO_WEAPONS } from './skills/auto.js';
import { updateEnemyAI } from './enemyAI.js';

export const PLAYER_RADIUS = 0.5;
const TAU = Math.PI * 2;

export class Sim {
  /**
   * @param {object} o
   * @param {object} o.data      loadData() 的結果
   * @param {string} o.classId   mage | sword | rogue | archer
   * @param {string} o.stageId   waves.json 的 stage id
   * @param {Array}  o.metaMods  局外成長（天賦、裝備）給的修正器
   * @param {number} o.seed
   * @param {EventBus} o.bus
   */
  constructor({ data, classId = 'mage', stageId = 'prologue', metaMods = [], seed, bus } = {}) {
    this.data = data; this.cfg = data.config;
    this.bus = bus || new EventBus();
    this.rng = createRng(seed);
    this.classDef = data.classes.get(classId);
    if (!this.classDef) throw new Error(`職業 ${classId} 不存在`);
    this.stage = data.stages.get(stageId);
    if (!this.stage) throw new Error(`關卡 ${stageId} 不存在`);
    this.classId = classId; this.stageId = stageId;
    this.metaMods = metaMods;
    this.duration = this.stage.duration ?? this.cfg.run_duration ?? 240;
    this.arena = this.cfg.arena_radius ?? 46;
    this.maxEnemies = this.cfg.max_enemies ?? 150;
    this.time = 0; this.state = 'playing'; this.pauseReason = null;
    this.nextId = 1;

    this.enemies = new Pool(this.maxEnemies + 40, () => ({}));
    this.projectiles = new Pool(400, () => ({ hit: new Set() }));
    this.gems = new Pool(400, () => ({}));
    this.zones = new Pool(64, () => ({ hitT: new Map() }));
    this.grid = new SpatialGrid(this.arena + 14, 4, 256);

    const extra = computeStat(0, metaMods, 'extra_choices');
    this.cards = new CardSystem(data, classId, this.rng, Math.round(extra));
    this.director = new Director(this, this.stage);

    this.skills = new Map();
    for (const s of this.classDef.skills) this.skills.set(s.id, { def: s, cd: 0, stats: {} });
    this.weapons = new Map();     // auto 武器狀態

    const pc = this.cfg.player || {};
    this.player = {
      x: 0, z: 0, yaw: 0, hp: 1, maxHp: 1, invuln: 0, level: 1, xp: 0, xpNext: xpForLevel(data.progression.xp_curve, 1),
      energy: 0, kills: 0, gold: 0, chestGold: 0, revivesUsed: 0, dmgTaken: 0, stats: {}, base: { ...pc, ...this.classDef.base },
    };
    this.pendingLevels = 0; this.choice = null;
    this.loot = []; this.result = null;
    this.stats = { casts: 0, damage: 0, lastActionT: 0, maxGap: 0, levelTimes: [], peakEnemies: 0 };
    this.recomputeStats();
    this.player.hp = this.player.maxHp;
  }

  // ---------- 數值 ----------
  get mods() { return this._mods; }
  recomputeStats() {
    this._mods = [...this.metaMods, ...this.cards.mods()];
    const p = this.player, before = p.maxHp;
    const keys = ['max_hp', 'move_speed', 'turn_speed', 'pickup_radius', 'crit_chance', 'crit_damage', 'regen', 'armor', 'xp_gain', 'revive', 'invuln'];
    const base = { ...p.base, pickup_radius: p.base.pickup_radius ?? this.cfg.pickup_radius ?? 2.5, xp_gain: 1 };
    for (const k of keys) p.stats[k] = computeStat(base[k] ?? (k === 'xp_gain' ? 1 : 0), this._mods, k);
    p.maxHp = Math.round(p.stats.max_hp || 100);
    if (before > 1 && p.maxHp > before) p.hp += p.maxHp - before;   // 加血上限時同時補上增加的量
    p.hp = Math.min(p.hp, p.maxHp);
    for (const [id, s] of this.skills) s.stats = computeStats(s.def.stats, this._mods, id);
    for (const c of this.cards.autoWeapons()) {
      let w = this.weapons.get(c.id);
      if (!w) { w = { id: c.id, card: c, cd: 0.5, t: 0, hitT: new Map() }; this.weapons.set(c.id, w); }
      w.stats = computeStats(c.weapon.stats, this._mods, c.id);
    }
    this.bus.emit('player:stats', { stats: p.stats });
  }
  skillStats(id) { return this.skills.get(id)?.stats; }

  // ---------- 主更新（固定步長呼叫） ----------
  update(dt, move = { forward: 0, strafe: 0, turn: 0 }) {
    if (this.state !== 'playing') return;
    this.time += dt;
    const p = this.player;
    // 移動與轉向
    p.yaw -= (move.turn || 0) * (p.stats.turn_speed || 2.4) * dt;
    const sp = p.stats.move_speed || 6;
    const f = move.forward || 0, s = move.strafe || 0, len = Math.hypot(f, s) || 1, k = Math.min(1, Math.hypot(f, s)) / len;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    p.x += (fx * f + rx * s) * k * sp * dt; p.z += (fz * f + rz * s) * k * sp * dt;
    const d = Math.hypot(p.x, p.z);
    if (d > this.arena - 1) { p.x *= (this.arena - 1) / d; p.z *= (this.arena - 1) / d; }
    p.invuln = Math.max(0, p.invuln - dt);
    if (p.stats.regen) p.hp = Math.min(p.maxHp, p.hp + p.stats.regen * dt);

    this.director.update(dt, this.time);
    for (const sk of this.skills.values()) sk.cd = Math.max(0, sk.cd - dt);
    this.grid.rebuild(this.enemies.active);
    updateEnemyAI(this, dt);
    this.grid.rebuild(this.enemies.active);
    this.updateProjectiles(dt);
    this.updateZones(dt);
    for (const w of this.weapons.values()) AUTO_WEAPONS[w.card.weapon.behavior]?.update(this, w, dt);
    this.updateGems(dt);
    this.stats.peakEnemies = Math.max(this.stats.peakEnemies, this.enemies.count);
    const gap = this.time - this.stats.lastActionT; if (gap > this.stats.maxGap) this.stats.maxGap = gap;

    if (!this.director.hasBoss && this.time >= this.duration) this.end(true);
    if (this.pendingLevels > 0 && !this.choice && this.state === 'playing') this.openChoice();
  }

  // ---------- 怪物 ----------
  spawnEnemy(type, { hpMul = 1, pattern = 'front_arc', angle, dist, x, z, force = false } = {}) {
    const def = this.data.enemies.get(type);
    if (!def) return null;
    if (!force && this.enemies.count >= this.maxEnemies) return null;
    const e = this.enemies.acquire();
    if (!e) return null;
    const p = this.player, rng = this.rng;
    if (x == null) {
      if (angle == null) {
        const front = pattern === 'front_arc' && rng.chance(this.cfg.spawn_front_ratio ?? 0.7);
        angle = front ? p.yaw + rng.range(-1.05, 1.05) : rng.range(0, TAU);
      }
      const [d0, d1] = this.cfg.spawn_distance || [20, 30];
      dist = dist ?? rng.range(d0, d1);
      // yaw 方向的前方向量 = (-sin, -cos)
      x = p.x - Math.sin(angle) * dist; z = p.z - Math.cos(angle) * dist;
      const r = Math.hypot(x, z), lim = this.arena - 2;
      if (r > lim) { x *= lim / r; z *= lim / r; }
    }
    const hp = Math.round(def.hp * hpMul * (1 + this.time / 600));
    Object.assign(e, {
      id: this.nextId++, type, def, x, z, y: def.fly || 0, vx: 0, vz: 0, kx: 0, kz: 0,
      hp, maxHp: hp, r: def.radius ?? 0.6, speed: def.speed ?? 2.5, dmg: def.damage ?? 5,
      frozen: 0, slow: 0, slowT: 0, flash: 0, state: 'walk', timer: rng.range(0, 1), shotT: rng.range(0.5, def.shot_cooldown || 2),
      summonT: 6, dirX: 0, dirZ: 0, anim: rng.range(0, 10), dying: 0, elite: !!def.elite, boss: !!def.boss,
    });
    this.bus.emit('enemy:spawn', { id: e.id, type, x, z, elite: e.elite, boss: e.boss });
    return e;
  }

  damageEnemy(e, amount, src = {}) {
    if (!e.alive || e.dying) return 0;
    const p = this.player;
    let crit = false;
    if (!src.noCrit && this.rng.chance(p.stats.crit_chance || 0)) { crit = true; amount *= p.stats.crit_damage || 1.5; }
    amount = Math.max(1, Math.round(amount));
    e.hp -= amount; e.flash = 0.12;
    this.stats.damage += amount;
    if (src.kx || src.kz) { const res = 1 - (e.def.knockback_resist || 0); e.kx += src.kx * res; e.kz += src.kz * res; }
    this.bus.emit('enemy:hit', { id: e.id, x: e.x, y: e.y, z: e.z, amount, crit, skill: src.skill, elite: e.elite || e.boss });
    if (e.hp <= 0) this.killEnemy(e, src);
    return amount;
  }
  killEnemy(e, src = {}) {
    const p = this.player;
    p.kills++;
    p.energy = Math.min(this.cfg.meteor_energy ?? 10, p.energy + 1);
    this.stats.lastActionT = this.time;
    const xp = e.def.xp ?? 1;
    this.dropGem(e.x, e.z, xp);
    if (e.elite) this.dropGem(e.x + 0.8, e.z, 0, 'chest');
    this.bus.emit('enemy:die', { id: e.id, type: e.type, x: e.x, y: e.y, z: e.z, elite: e.elite, boss: e.boss, skill: src.skill });
    this.enemies.release(e);
    if (e.boss) this.end(true);
  }
  // 範圍傷害（圓形）
  damageArea(x, z, r, dmg, src = {}) {
    let n = 0;
    const list = [];
    this.grid.query(x, z, r + 3, (e) => { const d = Math.hypot(e.x - x, e.z - z); if (d < r + e.r) list.push([e, d]); });
    for (const [e, d] of list) {
      const k = src.knock ?? 6, inv = d > 0.01 ? 1 / d : 0;
      this.damageEnemy(e, dmg, { ...src, kx: (e.x - x) * inv * k, kz: (e.z - z) * inv * k }); n++;
    }
    return n;
  }
  nearestEnemy(x, z, maxD = 999, filter) {
    let best = null, bd = maxD;
    for (const e of this.enemies.active) { if (e.dying || (filter && !filter(e))) continue; const d = Math.hypot(e.x - x, e.z - z); if (d < bd) { bd = d; best = e; } }
    return best;
  }
  // 自動瞄準：先找前方 70° 扇形 28m 內最近，再找身邊 14m 內最近
  autoTarget(range = 28) {
    const p = this.player, fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    let best = null, bd = range;
    for (const e of this.enemies.active) {
      const dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz);
      if (d > bd || d < 0.01) continue;
      if ((dx * fx + dz * fz) / d < Math.cos(0.62)) continue;
      bd = d; best = e;
    }
    return best || this.nearestEnemy(p.x, p.z, 14);
  }

  hurtPlayer(dmg, src = {}) {
    const p = this.player;
    if (p.invuln > 0 || this.state !== 'playing') return;
    dmg = Math.max(1, dmg - (p.stats.armor || 0));
    p.hp -= dmg; p.dmgTaken += dmg; p.invuln = p.stats.invuln || this.cfg.player?.invuln || 0.45;
    this.bus.emit('player:hurt', { amount: dmg, hp: p.hp, fromX: src.x, fromZ: src.z });
    if (p.hp <= 0) {
      if ((p.stats.revive || 0) > p.revivesUsed) {
        p.revivesUsed++; p.hp = Math.round(p.maxHp * 0.5); p.invuln = 2;
        this.damageArea(p.x, p.z, 9, 60, { knock: 18, noCrit: true, skill: 'revive' });
        this.bus.emit('player:revive', {});
      } else { p.hp = 0; this.end(false); }
    }
  }

  // ---------- 主動招 ----------
  /**
   * @param {string} id   招式 id（fire / lightning / wind / ice / meteor / rift / booger / arrow）
   * @param {object} o    { target:{x,z}|null, enemyId?, power?:0..1, path?:[{x,z}] }
   * @returns {boolean} 是否成功施放
   */
  cast(id, o = {}) {
    if (this.state !== 'playing') return false;
    const sk = this.skills.get(id);
    if (!sk) { this.bus.emit('skill:invalid', { skill: id }); return false; }
    if (sk.cd > 0) { this.bus.emit('skill:notready', { skill: id, remaining: sk.cd }); return false; }
    const st = sk.stats;
    if (st.energy && this.player.energy < st.energy) { this.bus.emit('skill:notready', { skill: id, energy: this.player.energy, need: st.energy }); return false; }
    const impl = ACTIVE_SKILLS[id];
    if (!impl) { this.bus.emit('skill:invalid', { skill: id }); return false; }
    let target = o.target;
    if (o.enemyId) { const e = this.enemies.active.find((m) => m.id === o.enemyId); if (e) target = { x: e.x, z: e.z, enemy: e }; }
    if (!target) {
      const e = this.autoTarget();
      const p = this.player;
      target = e ? { x: e.x, z: e.z, enemy: e } : { x: p.x - Math.sin(p.yaw) * 16, z: p.z - Math.cos(p.yaw) * 16 };
    }
    impl.cast(this, st, { ...o, target });
    sk.cd = Math.max(0.05, st.cooldown ?? 0.5);
    if (st.energy) this.player.energy = 0;
    this.stats.casts++; this.stats.lastActionT = this.time;
    this.bus.emit('skill:cast', { skill: id, target, power: o.power, path: o.path });
    return true;
  }
  cooldowns() { const o = {}; for (const [id, s] of this.skills) o[id] = { cd: s.cd, max: s.stats.cooldown || 0 }; return o; }

  // 投射物
  spawnProjectile(o) {
    const pr = this.projectiles.acquire();
    if (!pr) return null;
    pr.hit.clear();
    Object.assign(pr, { id: this.nextId++, y: 1.2, vy: 0, gravity: 0, pierce: 0, radius: 0, size: 0.4, life: 3, homing: 0, target: null, maxDist: 999, traveled: 0, owner: 'player', explodeOnEnd: false }, o);
    this.bus.emit('proj:spawn', pr);
    return pr;
  }
  updateProjectiles(dt) {
    const p = this.player;
    this.projectiles.forEach((pr) => {
      pr.life -= dt;
      if (pr.homing && pr.target) {
        if (!pr.target.alive) pr.target = this.nearestEnemy(pr.x, pr.z, 20);
        if (pr.target) {
          const dx = pr.target.x - pr.x, dz = pr.target.z - pr.z, d = Math.hypot(dx, dz) || 1, sp = Math.hypot(pr.vx, pr.vz);
          pr.vx += (dx / d * sp - pr.vx) * Math.min(1, pr.homing * dt); pr.vz += (dz / d * sp - pr.vz) * Math.min(1, pr.homing * dt);
        }
      }
      pr.vy -= pr.gravity * dt;
      const sx = pr.vx * dt, sz = pr.vz * dt;
      pr.x += sx; pr.z += sz; pr.y += pr.vy * dt; pr.traveled += Math.hypot(sx, sz);
      let done = pr.life <= 0 || pr.traveled >= pr.maxDist || Math.hypot(pr.x, pr.z) > this.arena + 10 || pr.y < 0;
      if (pr.owner === 'enemy') {
        if (Math.hypot(pr.x - p.x, pr.z - p.z) < pr.size + PLAYER_RADIUS) { this.hurtPlayer(pr.damage, { x: pr.x, z: pr.z }); done = true; }
      } else if (!done) {
        this.grid.query(pr.x, pr.z, pr.size + 3, (e) => {
          if (pr.hit.has(e.id) || e.dying) return false;
          if (Math.abs((e.y || 0) + 0.8 - pr.y) > 2.6 + pr.size) return false;
          if (Math.hypot(e.x - pr.x, e.z - pr.z) > pr.size + e.r) return false;
          pr.hit.add(e.id);
          if (pr.radius > 0 && !pr.pierceExplode) { done = true; return true; }   // 爆炸型：碰到第一隻就爆
          const sp = Math.hypot(pr.vx, pr.vz) || 1;
          this.damageEnemy(e, pr.damage, { skill: pr.skill, kx: pr.vx / sp * (pr.knock ?? 4), kz: pr.vz / sp * (pr.knock ?? 4) });
          if (pr.pierce-- <= 0) { done = true; return true; }
          return false;
        });
      }
      if (done) {
        if (pr.owner === 'player' && pr.radius > 0 && (pr.hit.size || pr.explodeOnEnd || pr.y < 0.2)) this.explode(pr);
        this.bus.emit('proj:end', pr);
        this.projectiles.release(pr);
      }
    });
  }
  explode(pr) {
    this.damageArea(pr.x, pr.z, pr.radius, pr.damage, { skill: pr.skill, knock: pr.knock ?? 7 });
    this.bus.emit('fx:explode', { x: pr.x, y: Math.max(0.5, pr.y), z: pr.z, r: pr.radius, skill: pr.skill });
    if (pr.onExplode) pr.onExplode(this, pr);
  }

  // 區域（光環、冰牆、燃燒地面、祭壇…）
  spawnZone(o) {
    const z = this.zones.acquire();
    if (!z) return null;
    z.hitT.clear();
    Object.assign(z, { id: this.nextId++, t: 0, life: 5, tick: 0.5 }, o);
    this.bus.emit('zone:spawn', z);
    return z;
  }
  updateZones(dt) {
    this.zones.forEach((z) => {
      z.t += dt;
      ZONE_UPDATE[z.kind]?.(this, z, dt);
      if (z.t >= z.life) { this.bus.emit('zone:end', z); this.zones.release(z); }
    });
  }
  spawnEvent(kind, ev) {
    const p = this.player;
    const x = p.x - Math.sin(p.yaw) * 12, z = p.z - Math.cos(p.yaw) * 12;
    if (kind === 'altar') { this.spawnZone({ kind: 'altar', x, z, r: 2.2, life: 40 }); this.bus.emit('event:spawn', { kind, x, z }); }
    else this.bus.emit('event:spawn', { kind, x, z, ...ev });
  }

  // 經驗寶石與寶箱
  dropGem(x, z, value, kind = 'xp') {
    let g = this.gems.acquire();
    if (!g) {   // 滿了就併到最近的一顆（避免掉落物爆量）
      const near = this.gems.active.find((o) => o.kind === 'xp');
      if (near && kind === 'xp') { near.value += value; return near; }
      return null;
    }
    Object.assign(g, { id: this.nextId++, x, z, value, kind, magnet: false, t: 0 });
    this.bus.emit('gem:spawn', g);
    return g;
  }
  updateGems(dt) {
    const p = this.player, R = p.stats.pickup_radius || 2.5, sp = this.cfg.gem_magnet_speed ?? 16;
    this.gems.forEach((g) => {
      g.t += dt;
      const dx = p.x - g.x, dz = p.z - g.z, d = Math.hypot(dx, dz);
      if (d < R || g.magnet) { g.magnet = true; const v = (sp + g.t * 4) * dt / (d || 1); g.x += dx * Math.min(1, v); g.z += dz * Math.min(1, v); }
      if (d < 0.7) { this.pickup(g); this.gems.release(g); }
    });
  }
  pickup(g) {
    const p = this.player;
    this.stats.lastActionT = this.time;
    if (g.kind === 'chest') return this.openChest(g);
    p.xp += g.value * (p.stats.xp_gain || 1);
    this.bus.emit('gem:pickup', { id: g.id, value: g.value });
    while (p.xp >= p.xpNext) {
      p.xp -= p.xpNext; p.level++; this.pendingLevels++;
      p.xpNext = xpForLevel(this.data.progression.xp_curve, p.level);
      this.stats.levelTimes.push(this.time);
      this.bus.emit('player:levelup', { level: p.level });
    }
  }
  openChest() {
    const evo = this.cards.availableEvolution();
    const [g0, g1] = this.cfg.chest_gold || [15, 30];
    const gold = Math.round(this.rng.range(g0, g1));
    this.player.chestGold += gold;
    let item = null;
    if (evo) { this.cards.evolve(evo.id); this.recomputeStats(); }
    else item = this.rollItem();
    if (item) this.loot.push(item.id);
    this.bus.emit('chest:open', { evolution: evo ? { id: evo.id, name: evo.name, icon: evo.icon } : null, item, gold });
  }
  rollItem() {
    const items = [...this.data.equipment.items.values()].filter((i) => !i.class || i.class === this.classId);
    if (!items.length) return null;
    const w = new Map((this.data.equipment.rarities || []).map((r) => [r.id, r.weight ?? 1]));
    const total = items.reduce((s, i) => s + (w.get(i.rarity) ?? 1), 0);
    let r = this.rng.next() * total;
    for (const i of items) { r -= w.get(i.rarity) ?? 1; if (r <= 0) return i; }
    return items[items.length - 1];
  }

  // ---------- 升級選卡 ----------
  openChoice() {
    this.choice = { options: this.cards.roll(), level: this.player.level - this.pendingLevels + 1 };
    this.state = 'levelup';
    this.bus.emit('choice:open', this.choice);
  }
  /** @param {number} index 1-based（對應 choose 指令） */
  choose(index) {
    if (this.state !== 'levelup' || !this.choice) return false;
    const opt = this.choice.options[index - 1];
    if (!opt) return false;
    if (opt.id === '_heal') this.player.hp = Math.min(this.player.maxHp, this.player.hp + this.player.maxHp * 0.3);
    else if (opt.id === '_gold') this.player.chestGold += 25;
    else this.cards.add(opt.id);
    this.recomputeStats();
    this.pendingLevels--; this.choice = null; this.state = 'playing';
    this.stats.lastActionT = this.time;
    this.bus.emit('choice:made', { id: opt.id, level: this.cards.owned.get(opt.id) || 1 });
    if (this.pendingLevels > 0) this.openChoice();
    return true;
  }

  // 閃避：往目前移動方向（沒移動就往後）衝刺，短暫無敵
  dodge(move = {}) {
    const p = this.player;
    if (this.state !== 'playing' || (p.dodgeCd || 0) > this.time) return false;
    p.dodgeCd = this.time + (this.cfg.dodge_cooldown ?? 1.6);
    let f = move.forward || 0, s = move.strafe || 0; if (!f && !s) f = -1;
    const L = Math.hypot(f, s), dist = this.cfg.dodge_distance ?? 4.5;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    p.x += (fx * f + rx * s) / L * dist; p.z += (fz * f + rz * s) / L * dist;
    const d = Math.hypot(p.x, p.z); if (d > this.arena - 1) { p.x *= (this.arena - 1) / d; p.z *= (this.arena - 1) / d; }
    p.invuln = Math.max(p.invuln, 0.35);
    this.bus.emit('player:dodge', {});
    return true;
  }

  pause(reason = 'user') { if (this.state === 'playing') { this.state = 'paused'; this.pauseReason = reason; this.bus.emit('game:pause', { reason }); } }
  resume() { if (this.state === 'paused') { this.state = 'playing'; this.pauseReason = null; this.bus.emit('game:resume', {}); } }

  end(victory) {
    if (this.state === 'ended') return;
    this.state = 'ended';
    const p = this.player, R = this.data.progression.run_rewards || {};
    const minutes = this.time / 60;
    const gold = Math.round(p.kills * (R.gold_per_kill ?? 0.25) + minutes * (R.gold_per_minute ?? 15) + p.chestGold + (victory ? R.gold_victory ?? 100 : 0));
    const accountXp = Math.round(p.kills * (R.account_xp_per_kill ?? 0.5) + minutes * 10 + (victory ? R.account_xp_victory ?? 100 : 0));
    this.result = {
      victory, stage: this.stageId, classId: this.classId, time: this.time, kills: p.kills, level: p.level, gold, accountXp,
      loot: [...this.loot], cards: this.cards.summary().map((c) => ({ id: c.id, level: c.level })), evolved: [...this.cards.evolved],
      damage: this.stats.damage, casts: this.stats.casts, maxGap: this.stats.maxGap, levelTimes: this.stats.levelTimes, peakEnemies: this.stats.peakEnemies,
    };
    this.bus.emit('run:end', this.result);
  }

  // HUD 用的唯讀快照
  snapshot() {
    const p = this.player;
    return {
      time: this.time, duration: this.duration, state: this.state, hp: p.hp, maxHp: p.maxHp, level: p.level, xp: p.xp, xpNext: p.xpNext,
      energy: p.energy, energyMax: this.cfg.meteor_energy ?? 10, kills: p.kills, enemies: this.enemies.count, cooldowns: this.cooldowns(),
      boss: this.enemies.active.find((e) => e.boss) || null,
    };
  }
}

// 區域效果
const ZONE_UPDATE = {
  aura(sim, z, dt) {   // 跟著玩家的光環（auto 武器會持續延長 life）
    z.x = sim.player.x; z.z = sim.player.z;
  },
  burn(sim, z, dt) {
    z.acc = (z.acc || 0) + dt;
    if (z.acc >= z.tick) { z.acc -= z.tick; sim.damageArea(z.x, z.z, z.r, z.damage, { skill: z.skill, knock: 0, noCrit: true }); }
  },
  icewall(sim, z, dt) {
    // 冰牆是長方形障礙：碰到的怪被推回並減速
    const cs = Math.cos(z.angle), sn = Math.sin(z.angle);
    sim.grid.query(z.x, z.z, z.w / 2 + 2, (e) => {
      const dx = e.x - z.x, dz = e.z - z.z;
      const along = dx * cs + dz * sn, across = -dx * sn + dz * cs;
      if (Math.abs(along) < z.w / 2 + e.r && Math.abs(across) < 0.6 + e.r) {
        const push = (0.6 + e.r - Math.abs(across)) * Math.sign(across || 1);
        e.x += -sn * push; e.z += cs * push; e.slow = Math.max(e.slow, 0.6); e.slowT = 0.3;
      }
    });
  },
  altar(sim, z, dt) {
    const p = sim.player;
    if (Math.hypot(p.x - z.x, p.z - z.z) < z.r + PLAYER_RADIUS) {
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.35);
      sim.bus.emit('event:altar', { x: z.x, z: z.z, heal: Math.round(p.maxHp * 0.35) });
      z.life = 0;
    }
  },
};
