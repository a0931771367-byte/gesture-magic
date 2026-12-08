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

// 章節專屬事件（設計部 waves.json type:"event"）。沒列在這裡的 kind 走 fallback。
const EVENT_KINDS = {
  // 守護據點（鐘樓）：站在圈內累積 defend_time 秒，期間怪物從四面湧來；守住掉寶箱。離開圈子進度會慢慢倒退，40 秒沒守住就失敗
  bell_tower(sim, ev, info) {
    const P = ev.params || {}, fb = ev.fallback || {};
    sim.spawnZone({ kind: 'defend', x: info.x, z: info.z, r: P.radius ?? 5.5, life: P.time_limit ?? 45, need: P.defend_time ?? 15, prog: 0, rate: P.spawn_rate ?? 5, enemy: fb.enemy || 'slime', hpMul: fb.hpMul ?? 1, drops: P.drops || fb.drops_last || { chest: 1, quality: 'gold' }, name: ev.name });
    info.defend = P.defend_time ?? 15;
  },
  // 點亮霧燈（設計部 v3.3）：附近出現 lanterns 盞燈，每盞站 2.5 秒點亮；time_limit 秒內全亮掉寶箱
  wisp_lanterns(sim, ev, info) {
    const P = ev.params || {}, n = Math.max(1, Math.min(5, P.lanterns ?? 3)), p = sim.player, grp = { left: n, drops: P.drops || { chest: 1, quality: 'gold' }, name: ev.name };
    const base = p.yaw + sim.rng.range(-0.5, 0.5);
    for (let i = 0; i < n; i++) {
      const a = base + (i - (n - 1) / 2) * 0.9, d = sim.rng.range(10, 15);
      let x = p.x - Math.sin(a) * d, z = p.z - Math.cos(a) * d; const r = Math.hypot(x, z), lim = sim.arena - 4; if (r > lim) { x *= lim / r; z *= lim / r; }
      sim.spawnZone({ kind: 'defend', x, z, r: 2.4, life: P.time_limit ?? 20, need: 2.5, prog: 0, rate: 0, enemy: 'slime', hpMul: 1, drops: null, name: ev.name, lanternGroup: grp });
    }
    info.defend = 2.5;
  },
  // 虛無日蝕：一段時間內怪物加倍、經驗加倍，撐過去掉寶箱
  void_eclipse(sim, ev, info) {
    const P = ev.params || {};
    sim.spawnZone({ kind: 'surge_timer', x: 0, z: 0, r: 0, life: P.duration ?? 15, mul: P.enemy_mul ?? 2, xp: P.xp_mul ?? 2, drops: P.drops, name: ev.name, enemy: ev.fallback?.enemy || 'void_mite' });
  },
  // 天降怪物：先出預警圈，落地時生怪並造成傷害（史萊姆雨、蝙蝠群…都可以共用）
  slime_rain(sim, ev) {
    const P = ev.params || {}, fb = ev.fallback || {}, p = sim.player, n = Math.min(P.count ?? 20, 40);
    for (let i = 0; i < n; i++) {
      const a = sim.rng.range(0, Math.PI * 2), r = sim.rng.range(4, 16), d = (P.telegraph ?? 1) + (i / n) * (P.duration ?? 8);
      sim.spawnZone({ kind: 'hazard', x: p.x + Math.cos(a) * r, z: p.z + Math.sin(a) * r, r: 1.6, delay: d, damage: 6, life: d + 0.05, spawn: fb.enemy || 'slime', spawnHp: fb.hpMul ?? 1 });
    }
  },
  // 起火區：一段時間內站在裡面每秒受傷，怪物也會被燒
  burning_houses(sim, ev) {
    const P = ev.params || {}, p = sim.player;
    for (let i = 0; i < (P.zones ?? 3); i++) {
      const a = sim.rng.range(0, Math.PI * 2), r = sim.rng.range(7, 15);
      sim.spawnZone({ kind: 'fire', x: p.x + Math.cos(a) * r, z: p.z + Math.sin(a) * r, r: P.radius ?? 4, life: P.duration ?? 15, tick: 1, dps: P.dps ?? 4, enemyDps: (P.dps ?? 4) * 6 });
    }
  },
};

// [[秒, 倍率], …] 線性內插（設計部 early_game 等）
export function interpCurve(c, t, dflt = 1) {
  if (!c?.length) return dflt;
  if (t <= c[0][0]) return c[0][1];
  for (let i = 1; i < c.length; i++) if (t <= c[i][0]) { const [a, va] = c[i - 1], [b, vb] = c[i]; return va + (vb - va) * (t - a) / (b - a || 1); }
  return c[c.length - 1][1];
}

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
  constructor({ data, classId = 'mage', stageId = 'p_1', metaMods = [], seed, bus } = {}) {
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
    this.lastCastT = -99; this.queued = null; this.lastRewardT = 0; this.autoCastT = {};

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
      x: 0, z: 0, yaw: 0, shield: null, holyShield: 0, shieldBurst: 0, hp: 1, maxHp: 1, invuln: 0, level: 1, xp: 0, xpNext: xpForLevel(data.progression.xp_curve, 1),
      energy: 0, kills: 0, gold: 0, chestGold: 0, revivesUsed: 0, dmgTaken: 0, stats: {}, base: { ...pc, ...this.classDef.base },
    };
    this.pendingLevels = 0; this.choice = null; this.timers = [];
    this.rerolls = (this.cfg.rerolls_per_run ?? 1) + Math.round(computeStat(0, metaMods, 'reroll'));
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
    const keys = ['max_hp', 'move_speed', 'turn_speed', 'pickup_radius', 'crit_chance', 'crit_damage', 'regen', 'armor', 'xp_gain', 'gold_gain', 'revive', 'invuln', 'low_hp_damage', 'heal_on_kill', 'kill_heal', 'heal_power', 'boss_damage'];
    const base = { crit_damage: 1.5, ...p.base, pickup_radius: (p.base.pickup_radius ?? this.cfg.pickup_radius ?? 2.5) * (p.base.pickup_radius_mul ?? 1), xp_gain: p.base.xp_gain ?? 1, gold_gain: 1 };   // v3.35：職業經驗倍率（牧師 0.9）
    for (const k of keys) p.stats[k] = computeStat(base[k] ?? 0, this._mods, k);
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
    if (this.victoryAt != null && this.time >= this.victoryAt) { this.end(true); return; }
    const p = this.player;
    // 移動與轉向
    p.yaw -= (move.turn || 0) * (p.stats.turn_speed || 2.4) * dt;
    const sp = p.stats.move_speed || 6;
    const f = move.forward || 0, s = move.strafe || 0, len = Math.hypot(f, s) || 1, k = Math.min(1, Math.hypot(f, s)) / len;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    p.x += (fx * f + rx * s) * k * sp * dt; p.z += (fz * f + rz * s) * k * sp * dt;
    const d = Math.hypot(p.x, p.z);
    if (d > this.arena - 1) { p.x *= (this.arena - 1) / d; p.z *= (this.arena - 1) / d; }
    this.pushOutObstacles(p);
    p.invuln = Math.max(0, p.invuln - dt); if (p.parryT > 0) p.parryT -= dt;
    if (p.stats.regen) this.healPlayer(p.stats.regen * dt, { src: 'regen', quiet: true });

    if (this.victoryAt == null) this.director.update(dt, this.time);
    for (const sk of this.skills.values()) sk.cd = Math.max(0, sk.cd - dt);
    // 預輸入：冷卻快好時按下的招，冷卻一好就放
    if (this.queued) { const q = this.queued; if (this.time > q.until) this.queued = null; else if (this.canCast(q.id) === true) { this.queued = null; this.cast(q.id, q.o); } }
    // 進化效果：每隔幾秒自動施放（例：天罰雷暴）
    for (const [id, sk] of this.skills) {
      const iv = sk.stats.auto_cast_interval; if (!iv) continue;
      this.autoCastT[id] = (this.autoCastT[id] ?? iv) - dt;
      if (this.autoCastT[id] <= 0) { this.autoCastT[id] = iv; const e = this.autoTarget(30); if (e) ACTIVE_SKILLS[id]?.cast(this, sk.stats, { target: { x: e.x, z: e.z, enemy: e } }); }
    }
    // 防冷場保底：太久沒拿到獎勵就在前方掉一顆大寶石
    const nd = this.cfg.no_downtime_rules;
    // v3.12 boss_reward_max_gap：魔王戰中太久沒獎勵 → 掉一隻雞腿＋一顆中寶石
    if (nd?.boss_reward_max_gap && this.victoryAt == null && this.time - this.lastRewardT > nd.boss_reward_max_gap) {
      const b = this.enemies.active.find((e) => e.boss && !e.dying);
      if (b) {
        this.lastRewardT = this.time;
        const fx = p.x - Math.sin(p.yaw) * 4, fz = p.z - Math.cos(p.yaw) * 4;
        this.dropGem(fx + 0.6, fz, this.cfg.heal_drop_amount ?? 20, 'heal');
        this.dropGem(fx - 0.6, fz, this.data.progression.gem_values?.medium ?? 5, 'xp');
        this.bus.emit('reward:guarantee', { boss: true });
      }
    }
    if (nd?.max_seconds_without_reward && this.time - this.lastRewardT > nd.max_seconds_without_reward && this.state === 'playing') {
      this.lastRewardT = this.time;
      const L = this.data.progression.gem_values?.large ?? 25;
      this.dropGem(p.x - Math.sin(p.yaw) * 6, p.z - Math.cos(p.yaw) * 6, L, 'xp');
      this.bus.emit('reward:fallback', {});
    }
    // 魔王超時狂暴
    if (this.cfg.soft_time_limit && this.time > this.cfg.soft_time_limit) for (const e of this.enemies.active) if (e.boss && !e.enraged) { e.enraged = true; e.dmg *= 2; e.speed *= 1.5; this.bus.emit('boss:enrage', { id: e.id }); }
    this.grid.rebuild(this.enemies.active);
    updateEnemyAI(this, dt);
    this.grid.rebuild(this.enemies.active);
    this.updateProjectiles(dt);
    this.updateZones(dt);
    if (this.timers.length) { const due = this.timers.filter((t) => t.at <= this.time); if (due.length) { this.timers = this.timers.filter((t) => t.at > this.time); for (const t of due) t.fn(); } }
    for (const w of this.weapons.values()) AUTO_WEAPONS[w.card.weapon.behavior]?.update(this, w, dt);
    this.updateGems(dt);
    this.stats.peakEnemies = Math.max(this.stats.peakEnemies, this.enemies.count);
    const gap = this.time - this.stats.lastActionT; if (gap > this.stats.maxGap) this.stats.maxGap = gap;

    if (!this.director.hasBoss && this.time >= this.duration) this.end(true);
    // 第 11 輪：保底升級球不必等擊殺——超過門檻 1.5 秒還沒有擊殺掉球，就直接在玩家身邊生一顆（會自動飛過來）
    if (this.pityGap && this.state === 'playing' && !this.levelOrbOut && !this.levelQueued && !this.pendingLevels && !this.chestQueue?.length && this.time - Math.max(this.lastLevelUpAt ?? 0, this.lastPickT ?? 0) > this.pityGap + 1.5 && !this.bossAlive()) {
      this.levelOrbOut = true; this.pityGap = null; this.dropGem(this.player.x + 1.5, this.player.z + 1.5, 0, 'level', { magnet: true }); this.bus.emit('reward:guarantee', {}); this.stats.pityTimer = (this.stats.pityTimer || 0) + 1;
    }
    this.tryLevelUp();
    if (this.levelQueued && this.state === 'playing') this.tryLevelUp();
    if (this.flushPending && this.state === 'playing' && !this.pendingLevels && this.pickReady()) { this.flushPending = false; this.flushChests(); }   // v3.14：排隊中的升級到了間隔就放
    if (this.pendingLevels > 0 && !this.choice && this.state === 'playing' && !(this.introHold > this.time) && this.victoryAt == null && this.pickReady()) this.openChoice();
    if (this.burstAt != null && this.time >= this.burstAt && !this.choice && this.state === 'playing' && this.victoryAt == null && !(this.introHold > this.time)) { this.burstAt = null; this.pendingLevels++; this.bus.emit('reward:burst', {}); this.openChoice(); }   // v3.30：連續選卡的第 2 張
    // v3.8 pick_screen_shared_interval：排隊中的寶箱，等離上一個選卡／寶箱畫面滿間隔才開
    if (this.chestQueue?.length && this.state === 'playing' && this.victoryAt == null && !this.pendingLevels && this.pickReady(true)) {
      if (nd?.reward_pacing) { const grp = this.chestQueue.shift(); grp.length > 1 ? this.openChests(grp) : this.openChest(grp[0]); }   // v3.14：一次放一組（第 3 個以上已併進最後一組）
      else { const m = nd?.chest_queue_merge, all = this.chestQueue.splice(0).flat(); if (m && all.length >= m) this.openChests(all); else { this.openChest(all.shift()); this.chestQueue.push(...all.map((g) => [g])); } }
    }
  }

  // ---------- 怪物 ----------
  spawnEnemy(type, { hpMul = 1, xpMul = 1, pattern = 'front_arc', angle, dist, x, z, force = false } = {}) {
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
    const hp = Math.round(def.hp * hpMul * (1 + this.time * (this.cfg.hp_time_scale ?? 0)));
    Object.assign(e, {
      id: this.nextId++, type, def, x, z, y: def.fly ? (typeof def.fly === 'number' ? def.fly : 1.8) : 0, vx: 0, vz: 0, kx: 0, kz: 0,
      hp, maxHp: hp, r: def.r ?? def.radius ?? 0.6, speed: def.speed ?? 2.5, dmg: Math.round((def.damage ?? 5) * (this.stage.damageMul ?? 1)),
      phase: 0, skillT: {}, usedOnce: {}, enraged: false, drops: def.drops, fuseT: 0, xpMul, prDone: 0,
      frozen: 0, fatigued: false, halfDone: false, capSec: -1, capUsed: 0, poisonT: 0, poisonStacks: 0, poisonAcc: 0, markT: 0, markAmp: 0, poisonSpread: false, markSpread: false, slow: 0, slowT: 0, flash: 0, state: 'walk', timer: rng.range(0, 1), shotT: rng.range(0.5, def.shot_cooldown || 2),
      summonT: 6, dirX: 0, dirZ: 0, age: 0, frozenAmp: 0, dashSpeed: 0, anim: rng.range(0, 10), dying: 0, elite: !!def.elite, boss: !!def.boss, group: null, summonAcc: 0,
    });
    this.bus.emit('enemy:spawn', { id: e.id, type, x, z, elite: e.elite, boss: e.boss });
    return e;
  }

  damageEnemy(e, amount, src = {}) {
    if (!e.alive || e.dying) return 0;
    const p = this.player;
    let crit = false;
    if (src.alwaysCrit || (!src.noCrit && this.rng.chance(p.stats.crit_chance || 0))) { crit = true; amount *= p.stats.crit_damage || 1.5; }
    if (p.stats.low_hp_damage && p.hp < p.maxHp * 0.4) amount *= 1 + p.stats.low_hp_damage;
    if (e.frozen > 0 && e.frozenAmp) amount *= 1 + e.frozenAmp;
    if (e.boss && p.stats.boss_damage) amount *= 1 + p.stats.boss_damage;   // 設計部 v2.5：職業對魔王加成
    if (e.boss && src.skill) { const bm = this.skills.get(src.skill)?.stats.boss_damage_mul; if (bm != null) amount *= bm; }   // v2.7：招式對魔王倍率（隕石 0.5）
    if (this.overflowDmg && src.owner !== 'enemy') amount *= 1 + this.overflowDmg;   // v3.18 滿溢之力
    if (e.markT > 0) amount *= 1 + e.markAmp;   // 弓箭手獵人標記：易傷
    if (src.status) this.applyStatus(e, src.status);
    // 設計部 v2.4 fatigue：魔王戰超過 start 秒後受傷每秒 +damage_taken_per_sec，上限 max_bonus
    const fg = e.def.fatigue;
    const fBonus = fg && e.boss && e.age > (fg.start ?? 60) ? Math.min(fg.max_bonus ?? 2, (e.age - (fg.start ?? 60)) * (fg.damage_taken_per_sec ?? 0.04)) : 0;
    amount *= 1 + fBonus;
    amount = Math.max(1, Math.round(amount));
    // 設計部 v3.9 max_hp_loss_per_sec：魔王／守關者每秒最多掉這個比例的最大血量（所有倍率算完才套；超出的不算）
    const cap = e.def.max_hp_loss_per_sec;
    if (cap && !src.ignoreCap) {   // ignoreCap：測試／劇情強制擊殺用
      const sec = Math.floor(this.time);
      if (e.capSec !== sec) { e.capSec = sec; e.capUsed = 0; }
      const room = Math.max(0, e.maxHp * cap * (e.def.max_hp_loss_scales_with_fatigue ? 1 + (e.def.max_hp_loss_fatigue_mult ?? 1) * fBonus : 1) - e.capUsed);   // v3.10：上限隨疲憊加成提高
      if (room < 1) { e.flash = 0.12; return 0; }
      amount = Math.min(amount, Math.round(room)); e.capUsed += amount;
    }
    e.hp -= amount; e.flash = 0.12;
    this.stats.damage += amount;
    if (src.kx || src.kz) { const res = 1 - (e.def.knockback_resist || 0); e.kx += src.kx * res; e.kz += src.kz * res; }
    this.bus.emit('enemy:hit', { id: e.id, x: e.x, y: e.y, z: e.z, amount, crit, skill: src.skill, elite: e.elite || e.boss });
    // 魔王／守關者血量門檻獎勵（設計部 phase_rewards）：例如 66%、33% 各掉一顆升級球
    const pr = e.def.phase_rewards;
    if (pr && e.prDone < pr.length && e.hp > 0) {
      while (e.prDone < pr.length && e.hp / e.maxHp <= pr[e.prDone].at_hp) {
        const r = pr[e.prDone++], p2 = this.player, dx = p2.x - e.x, dz = p2.z - e.z, d = Math.hypot(dx, dz) || 1;
        if (r.reward === 'chest') { this.dropGem(e.x + dx / d * 3, e.z + dz / d * 3, 0, 'chest', { source: 'phase', quality: r.quality || 'silver' }); this.bus.emit('reward:phase', { reward: r.reward, at: r.at_hp }); }   // v3.3：魔王半血掉寶箱
        // v3.17 boss_chest_bonus：不掉實體寶箱（不佔選卡間隔、不會來不及開），當場加 upgrades 次升級並噴金幣
        if (r.reward === 'boss_chest_bonus') {
          const ups = this.cards.chestUpgrades(r.upgrades || 2); this.recomputeStats();
          for (let i = 0; i < (r.gold || 0); i++) this.dropGem(e.x + dx / d * 2 + this.rng.range(-1.5, 1.5), e.z + dz / d * 2 + this.rng.range(-1.5, 1.5), 1, 'gold', { magnet: true });
          this.lastRewardT = this.time;
          this.bus.emit('reward:phase', { reward: r.reward, at: r.at_hp, upgrades: ups, n: r.upgrades || 2 });
        }
        if (r.reward === 'heal') { const g = this.dropGem(e.x + dx / d * 2.5, e.z + dz / d * 2.5, r.amount || 50, 'heal'); if (g) g.big = true; this.lastRewardT = this.time; this.bus.emit('reward:phase', { reward: r.reward, at: r.at_hp }); }   // v3.12：魔王 85%／15% 掉大雞腿
        if (r.reward === 'level_orb') { this.dropGem(e.x + dx / d * 2.5, e.z + dz / d * 2.5, 0, 'level', { magnet: true }); this.bus.emit('reward:phase', { reward: r.reward, at: r.at_hp }); this.armBurst('boss_phase'); }
      }
    }
    if (e.boss && !e.halfDone && e.hp > 0 && e.hp <= e.maxHp * 0.5) { e.halfDone = true; this.bus.emit('boss:half', { id: e.id, enemy: e.type }); }
    if (e.hp <= 0) this.killEnemy(e, src);
    return amount;
  }
  // 職業狀態：中毒（可疊層，每層每秒 poison 傷害 3 秒）、獵人標記（4 秒易傷）
  applyStatus(e, st) {
    if (st.poison) { e.poisonStacks = Math.min(st.stacks || 3, (e.poisonStacks || 0) + 1); e.poisonT = 3; e.poisonDps = st.poison; e.poisonSpread = st.spread; }
    if (st.mark) { e.markT = 4; e.markAmp = st.mark; e.markSpread = st.markSpread; }
  }
  // 回血：所有回血都經過這裡（乘 heal_power；牧師的神聖護盾把滿血後多的量存成護盾）
  healPlayer(amount, o = {}) {
    const p = this.player;
    if (!(amount > 0) || this.state === 'ended') return 0;
    amount *= p.stats.heal_power || 1;
    const room = p.maxHp - p.hp, got = Math.min(room, amount);
    p.hp += got;
    const cap = this.skills.get('holy')?.stats.overheal_shield_cap;
    if (cap && amount > got) {
      const max = p.maxHp * cap, before = p.holyShield || 0;
      p.holyShield = Math.min(max, before + amount - got);
      p.shieldBurst = this.skills.get('holy').stats.shield_burst || 0;
      if (p.holyShield - before >= 1 || (before < 1 && p.holyShield >= 1)) this.bus.emit('player:holyshield', { value: p.holyShield });
    }
    this.stats.healed = (this.stats.healed || 0) + got;
    if (!o.quiet && got >= 1) this.bus.emit('player:heal', { value: Math.round(got), src: o.src });
    return got;
  }
  // 擊殺回血：每秒上限 kill_heal_cap_per_sec
  killHeal(v) {
    const cap = this.cfg.kill_heal_cap_per_sec ?? 5, sec = Math.floor(this.time);
    if (this._khSec !== sec) { this._khSec = sec; this._khUsed = 0; }
    const amt = Math.min(v, cap - this._khUsed);
    if (amt <= 0) return;
    this._khUsed += amt;
    this.healPlayer(amt, { src: 'kill', quiet: true });
  }
  // 雞腿掉落：基本機率、精英／寶藏小鬼必掉大雞腿、坦克型另有機率、低血保底
  rollHealDrop(e) {
    const cfg = this.cfg, hd = cfg.heal_drops || {}, p = this.player, amt = cfg.heal_drop_amount ?? 25;
    if (e.boss) return;
    const x = e.x + 0.4, z = e.z - 0.4;
    if (hd.elite_heal && (e.elite || e.def.archetype === 'treasure')) { const g = this.dropGem(x, z, hd.elite_heal, 'heal'); if (g) g.big = true; return; }
    const pity = hd.low_hp_pity;
    if (pity && !this.pityOut && p.hp < p.maxHp * pity.hp_below && this.time - (this.lastHealPickupT ?? 0) > pity.seconds) { const g = this.dropGem(x, z, amt, 'heal'); if (g) { g.pity = true; this.pityOut = true; } return; }
    if (hd.tank_heal_chance && e.def.archetype === 'tank' && this.rng.chance(hd.tank_heal_chance)) { this.dropGem(x, z, amt, 'heal'); return; }
    if (cfg.heal_drop_chance && this.rng.chance(cfg.heal_drop_chance)) this.dropGem(x, z, amt, 'heal');
  }
  killEnemy(e, src = {}) {
    const p = this.player;
    p.kills++;
    { const cap = this.cfg.ult_energy_per_sec_cap, sec = Math.floor(this.time);   // v3.27：擊殺能量每秒上限（整數秒重置）
      if (this._eSec !== sec) { this._eSec = sec; this._eGot = 0; }
      // v3.35：大招 boss_hit_energy_mul——魔王在場時（小怪少）擊殺能量 ×倍率（魔劍士 1.4）
      let em = 1; if (this._bossEMul == null) { this._bossEMul = 1; for (const s of this.skills.values()) if (s.def.stats?.boss_hit_energy_mul) this._bossEMul = s.def.stats.boss_hit_energy_mul; }
      if (this._bossEMul !== 1 && this.enemies.active.some((x) => x.boss && !x.def.guardian && x.hp > 0)) em = this._bossEMul;
      if (!cap || this._eGot < cap) { this._eGot++; p.energy = Math.min(this.energyMax(), p.energy + em); } }
    this.stats.lastActionT = this.time;
    const xp = (e.def.xp ?? 1) * (e.xpMul ?? 1), cfg = this.cfg;   // 設計部 xpMul：怪多的波次經驗打折
    this.stats.xpDropped = (this.stats.xpDropped || 0) + xp;
    this.dropGem(e.x, e.z, xp);
    // 升級保底：超過 max_seconds_without_levelup 秒沒升級，這隻掉升級球
    const nd0 = cfg.no_downtime_rules || {}, pj = nd0.levelup_pity_jitter;
    if (this.pityGap == null && nd0.max_seconds_without_levelup) this.pityGap = nd0.max_seconds_without_levelup + (pj ? this.rng.range(pj[0], pj[1]) : 0);
    const maxGap = this.pityGap;
    if (maxGap && !e.boss && this.time - Math.max(this.lastLevelUpAt ?? 0, this.lastPickT ?? 0) > maxGap && !this.levelOrbOut && !this.levelQueued && !this.pendingLevels && !this.chestQueue?.length && this.state === 'playing') { this.levelOrbOut = true; this.pityGap = null; this.dropGem(e.x, e.z + 0.6, 0, 'level', { magnet: true }); this.bus.emit('reward:guarantee', {}); }
    if ((e.drops?.chest || (e.elite && !e.drops)) && !e.boss) this.dropGem(e.x + 0.8, e.z, 0, 'chest', { source: e.def.guardian ? 'guardian' : 'elite', quality: e.drops?.quality || (e.def.guardian ? 'boss' : 'bronze') });
    // 事件群組的最後一隻掉寶箱（設計部 fallback.drops_last）
    if (e.group) { const gr = this.groups?.get(e.group); if (gr && --gr.left <= 0) { this.groups.delete(e.group); if (gr.drops?.chest) { this.dropGem(e.x, e.z, 0, 'chest', { source: 'event', quality: gr.drops.quality || 'gold' }); this.bus.emit('event:cleared', { name: gr.name, quality: gr.drops.quality }); } } }
    let dropGold = 0;
    if (e.drops?.gold) { dropGold = Math.round(this.rng.range(e.drops.gold[0], e.drops.gold[1])); this.player.chestGold += dropGold; }
    if (cfg.gold_drop_chance && this.rng.chance(cfg.gold_drop_chance)) this.dropGem(e.x - 0.5, e.z + 0.3, 1, 'gold');
    this.rollHealDrop(e);
    const kh = (p.stats.kill_heal || 0) + (p.stats.heal_on_kill || 0) + (src.killHeal || 0);
    if (kh > 0) this.killHeal(kh);
    this.squadKilled(e.id);
    if (!e.boss) { if (e.def.archetype === 'treasure') this.armBurst('treasure_imp'); else if (e.elite) this.armBurst('elite'); }   // v3.30 burst_rewards
    this.bus.emit('enemy:die', { id: e.id, type: e.type, x: e.x, y: e.y, z: e.z, elite: e.elite, boss: e.boss, skill: src.skill, name: e.def.name });
    this.enemies.release(e);
    // 中毒／標記擴散：死掉時傳給附近 3 公尺內的怪
    if ((e.poisonT > 0 && e.poisonSpread) || (e.markT > 0 && e.markSpread)) this.grid.query(e.x, e.z, 3.5, (o) => { if (o === e || !o.alive || Math.hypot(o.x - e.x, o.z - e.z) > 3) return; if (e.poisonT > 0 && e.poisonSpread) this.applyStatus(o, { poison: e.poisonDps, stacks: e.poisonStacks, spread: true }); if (e.markT > 0 && e.markSpread) this.applyStatus(o, { mark: e.markAmp, markSpread: true }); });
    const od = e.def.on_death;
    if (od?.spawn) for (let i = 0; i < (od.count || 2); i++) this.spawnEnemy(od.spawn, { x: e.x + this.rng.range(-1, 1), z: e.z + this.rng.range(-1, 1), force: true });
    if (e.boss) {
      // 魔王倒下：先清場、無敵、播 2.5 秒勝利演出再結算
      // 正在選卡就直接收掉（魔王倒下的演出不能被選卡畫面蓋住；剩下的升級不再選）
      if (this.state === 'levelup') { this.choice = null; this.pendingLevels = 0; this.state = 'playing'; this.bus.emit('choice:made', { id: null }); }
      this.pendingLevels = 0;
      if (this.chestQueue?.length) { const [g0, g1] = this.cfg.chest_gold || [10, 20]; this.stats.chestsToGold = this.chestQueue.flat().length; dropGold += this.chestQueue.flat().length * Math.round((g0 + g1) / 2) * 2; this.chestQueue.length = 0; }   // 第 7 輪：排隊沒開的寶箱折成金幣，併進魔王大寶箱
      this.bus.emit('boss:defeated', { name: e.def.name, x: e.x, z: e.z });
      // 魔王大寶箱：倒下當下直接開（結算前最後一個高潮）
      if (e.drops?.chest || this.cfg.boss_chest) this.openChest({ source: 'boss', quality: e.drops?.quality || this.cfg.boss_chest || 'boss', extraGold: dropGold });
      this.clearField(0); this.player.invuln = 99; this.victoryAt = this.time + 2.5;
      for (const z of [...this.zones.active]) if (z.kind === 'hazard' && !z.fired) { z.fired = true; z.life = z.t; }   // 還沒爆的魔王預警圈一起收掉
    }
  }
  // 魔王登場清場：只留最近 keep 隻，其餘直接消失（不給經驗）
  clearField(keep = 20) {
    const p = this.player;
    const list = this.enemies.active.filter((e) => !e.boss && !e.elite).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
    for (const e of list.slice(keep)) { this.squads?.forEach((sq) => sq.delete(e.id)); this.bus.emit('enemy:vanish', { id: e.id, type: e.type, x: e.x, y: e.y, z: e.z }); this.enemies.release(e); }
  }
  // 場內的樹幹、大石頭：玩家不能穿過去（鏡頭不會進到模型裡）。障礙物清單由畫面層建場景時交給 sim（setObstacles）
  setObstacles(list) { this.obstacles = (list || []).map((o) => ({ x: o.x, z: o.z, r: o.r })); }
  pushOutObstacles(p) {
    for (const o of this.obstacles || []) {
      const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), min = o.r + PLAYER_RADIUS + 0.35;
      if (d < min) { const k = d > 0.001 ? min / d : 0; p.x = o.x + (d > 0.001 ? dx * k : min); p.z = o.z + (d > 0.001 ? dz * k : 0); }
    }
  }
  // 位移型轉向（滑鼠拖曳、手腕角度）：直接加角度，不受轉向速度限制
  look(dyaw) { if (this.state === 'playing') this.player.yaw -= dyaw; }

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
    if (p.parryT > 0) {   // 魔劍士格擋：擋下這次傷害並反擊周圍
      p.parryT = 0; p.invuln = 0.5;
      this.damageArea(p.x, p.z, 4.5, p.parryDmg || 20, { skill: 'parry', knock: 14 });
      this.bus.emit('player:parry', { on: false, blocked: true, x: p.x, z: p.z });
      return;
    }
    if (p.shield) {   // 結界擋下這次傷害並震開周圍
      const sh = p.shield; p.shield = null; p.invuln = 0.4;
      this.damageArea(p.x, p.z, sh.radius, sh.damage, { skill: sh.skill, knock: sh.knock * 2, noCrit: true });
      this.bus.emit('player:shield', { on: false, x: p.x, z: p.z, r: sh.radius });
      return;
    }
    dmg *= interpCurve(this.cfg.early_game?.enemy_damage_mul, this.time, 1);   // 新手保護：前 60 秒怪物傷害較低
    dmg = Math.max(1, Math.round(dmg - (p.stats.armor || 0)));
    if (p.holyShield > 0) {   // 牧師神聖護盾：溢出回血存成的護盾先吸收
      const a = Math.min(p.holyShield, dmg); p.holyShield -= a; dmg -= a;
      if (p.holyShield <= 0) { p.holyShield = 0; if (p.shieldBurst) { this.damageArea(p.x, p.z, 4.5, p.shieldBurst, { skill: 'holy', knock: 12, noCrit: true }); this.bus.emit('fx:nova', { x: p.x, z: p.z, r: 4.5, color: 0xfff3b0 }); } this.bus.emit('player:holyshield', { value: 0, broke: true }); }
      else this.bus.emit('player:holyshield', { value: p.holyShield });
      if (dmg <= 0) { p.invuln = 0.2; return; }
    }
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
  // 回傳 true 或不能施放的原因
  canCast(id, source) {
    if (this.state !== 'playing') return 'state';
    const sk = this.skills.get(id);
    if (!sk || !ACTIVE_SKILLS[id]) return 'invalid';
    if (sk.cd > 0) return 'cooldown';
    const st = sk.stats;
    if (st.energy && this.player.energy < st.energy) return 'energy';
    const lock = Math.max(this.cfg.global_cast_lock ?? 0, source === 'keyboard' && this.classId === 'mage' ? this.cfg.keyboard_cast_lock ?? 0 : 0);
    if (!st.energy && this.time - this.lastCastT < lock) return 'lock';
    return true;
  }
  cast(id, o = {}) {
    const ok = this.canCast(id, o.source);
    if (ok !== true) {
      const sk = this.skills.get(id);
      if (ok === 'invalid') { this.bus.emit('skill:invalid', { skill: id }); return false; }
      if (ok === 'state') return false;
      const remaining = ok === 'cooldown' ? sk.cd : ok === 'lock' ? Math.max(this.cfg.global_cast_lock ?? 0, this.cfg.keyboard_cast_lock ?? 0) - (this.time - this.lastCastT) : 0;
      // 預輸入：0.2 秒內就能放的，先記下來，好了自動放
      if ((ok === 'cooldown' || ok === 'lock') && remaining <= 0.2) { this.queued = { id, o, until: this.time + 0.25 }; return false; }
      this.bus.emit('skill:notready', { skill: id, reason: ok, remaining, energy: this.player.energy, need: sk?.stats.energy });
      return false;
    }
    const sk = this.skills.get(id);
    let st = sk.stats;
    if (o.source === 'gesture' && this.cfg.gesture_damage_bonus) st = { ...st, damage: st.damage * (1 + this.cfg.gesture_damage_bonus), damage_full: st.damage_full && st.damage_full * (1 + this.cfg.gesture_damage_bonus) };
    let target = o.target;
    if (o.enemyId) { const e = this.enemies.active.find((m) => m.id === o.enemyId); if (e) target = { x: e.x, z: e.z, enemy: e }; }
    if (!target) {
      const e = this.autoTarget();
      const p = this.player;
      target = e ? { x: e.x, z: e.z, enemy: e } : { x: p.x - Math.sin(p.yaw) * 16, z: p.z - Math.cos(p.yaw) * 16 };
    }
    ACTIVE_SKILLS[id].cast(this, st, { ...o, target });
    const free = st.free_cast_chance && this.rng.chance(st.free_cast_chance);
    sk.cd = free ? 0.05 : Math.max(0.05, st.cooldown ?? 0.5);
    if (st.energy) this.player.energy = 0;
    else this.lastCastT = this.time;
    this.stats.casts++; this.stats.lastActionT = this.time;
    this.bus.emit('skill:cast', { skill: id, target, power: o.power, path: o.path, source: o.source, free });
    return true;
  }
  later(sec, fn) { this.timers.push({ at: this.time + sec, fn }); }
  energyMax() { for (const s of this.skills.values()) if (s.stats.energy) return s.stats.energy; return this.cfg.meteor_energy ?? 10; }
  cooldowns() { const o = {}; for (const [id, s] of this.skills) o[id] = { cd: s.cd, max: s.stats.cooldown || 0 }; return o; }

  // 投射物
  spawnProjectile(o) {
    const pr = this.projectiles.acquire();
    if (!pr) return null;
    pr.hit.clear();
    Object.assign(pr, { id: this.nextId++, y: 1.2, vy: 0, gravity: 0, pierce: 0, radius: 0, size: 0.4, life: 3, homing: 0, target: null, maxDist: 999, traveled: 0, owner: 'player', explodeOnEnd: false, pierceExplode: false, onExplode: null, full: false, knock: undefined, alwaysCrit: false, returning: false, back: 0, status: null, big: false, lastHits: 0 }, o);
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
      if (pr.boomerang && !pr.returning && pr.traveled >= pr.turnAt) { pr.returning = true; pr.hit.clear(); }
      if (pr.returning) { const dx = p.x - pr.x, dz = p.z - pr.z, d = Math.hypot(dx, dz) || 1, sp = Math.hypot(pr.vx, pr.vz); pr.vx = dx / d * sp; pr.vz = dz / d * sp; if (d < 1) pr.life = 0; }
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
          this.damageEnemy(e, pr.damage, { skill: pr.skill, alwaysCrit: pr.alwaysCrit, status: pr.status, kx: pr.vx / sp * (pr.knock ?? 4), kz: pr.vz / sp * (pr.knock ?? 4) });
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
    pr.lastHits = this.damageArea(pr.x, pr.z, pr.radius, pr.damage, { skill: pr.skill, knock: pr.knock ?? 7, alwaysCrit: pr.alwaysCrit, status: pr.status });
    this.bus.emit('fx:explode', { x: pr.x, y: Math.max(0.5, pr.y), z: pr.z, r: pr.radius, skill: pr.skill });
    if (pr.onExplode) pr.onExplode(this, pr);
  }

  // 區域（光環、冰牆、燃燒地面、祭壇…）
  spawnZone(o) {
    const z = this.zones.acquire();
    if (!z) return null;
    z.hitT.clear();
    Object.assign(z, { id: this.nextId++, t: 0, life: 5, tick: 0.5, fired: false, moveBoss: null, acc: 0, delay: 0, spawn: null, spawnHp: 1, dps: 0, enemyDps: 0, done: false, inside: false, prog: 0, lanternGroup: null }, o);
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
    const info = { kind, x, z, name: ev.name, desc: ev.desc };
    if (kind === 'altar') { this.spawnZone({ kind: 'altar', x, z, r: 2.2, life: ev.duration ?? 40 }); this.bus.emit('event:spawn', info); return; }
    const handler = EVENT_KINDS[kind];
    if (handler) { handler(this, ev, info); this.bus.emit('event:spawn', info); return; }
    // 還沒實作的事件：照設計部的 fallback 一次生怪，至少不冷場
    const fb = ev.fallback;
    const dl = fb?.drops_last || ev.params?.drops;   // 最後一隻怪掉寶箱（設計部 v2.0）
    let gid = null;
    if (dl?.chest) { gid = `g${this.nextId++}`; (this.groups ||= new Map()).set(gid, { left: 0, drops: dl, name: ev.name }); }
    if (fb?.enemy) for (let i = 0; i < (fb.count ?? 10); i++) {
      const m = this.spawnEnemy(fb.enemy, { hpMul: (fb.hpMul ?? 1) * (this.stage.hpMul ?? 1), pattern: fb.pattern || 'ring', force: true });
      if (m && gid) { m.group = gid; this.groups.get(gid).left++; }
    }
    if (gid && !this.groups.get(gid).left) this.groups.delete(gid);
    this.bus.emit('event:spawn', { ...info, fallback: true });
  }

  // 經驗寶石與寶箱
  dropGem(x, z, value, kind = 'xp', extra = {}) {
    // 經驗寶石太多就合併（設計部 gem_merge_over）：併進最近的一顆
    const over = this.cfg.gem_merge_over ?? 300;
    if (kind === 'xp' && this.gems.count >= over) {
      let near = null, nd = 1e9;
      for (const o of this.gems.active) if (o.kind === 'xp') { const d = Math.hypot(o.x - x, o.z - z); if (d < nd) { nd = d; near = o; } }
      if (near) { near.value += value; return near; }
    }
    // 每局寶箱上限（不含魔王前與魔王大寶箱）：超過改掉一袋金幣，避免後期章節寶箱多到不稀奇
    if (kind === 'chest' && extra.source !== 'pre_boss' && extra.source !== 'boss' && extra.source !== 'phase') {
      this.chestsDropped = (this.chestsDropped || 0) + 1;
      if (this.chestsDropped > (this.cfg.max_chests_per_run ?? 5)) { kind = 'gold'; value = 15; extra = {}; }
    }
    let g = this.gems.acquire();
    if (!g) return null;
    Object.assign(g, { id: this.nextId++, x, z, value, kind, magnet: false, t: 0, source: null, quality: null }, extra);
    if (kind === 'chest' && this.chestBoost > 0 && g.source !== 'boss') { this.chestBoost--; this.boostChest(g); }   // v3.19：連續滿溢之力 → 下一個寶箱升一級
    this.bus.emit('gem:spawn', g);
    return g;
  }
  updateGems(dt) {
    const p = this.player, R = (p.stats.pickup_radius || 2.5) * interpCurve(this.cfg.early_game?.pickup_radius_mul, this.time, 1), sp = this.cfg.gem_magnet_speed ?? 16;
    const despawn = this.cfg.heal_drops?.heal_pickup_despawn;
    this.gems.forEach((g) => {
      g.t += dt;
      if (despawn && g.kind === 'heal' && !g.magnet && g.t > despawn) { if (g.pity) this.pityOut = false; this.gems.release(g); return; }
      const dx = p.x - g.x, dz = p.z - g.z, d = Math.hypot(dx, dz);
      if (d < R || g.magnet) { g.magnet = true; const v = (sp + g.t * 4) * dt / (d || 1); g.x += dx * Math.min(1, v); g.z += dz * Math.min(1, v); }
      if (d < 0.7) { this.pickup(g); this.gems.release(g); }
    });
  }
  pickup(g) {
    const p = this.player;
    this.stats.lastActionT = this.time;
    if (g.kind === 'chest') {
      this.lastRewardT = this.time; this.stats.chestsOpened = (this.stats.chestsOpened || 0) + 1;
      if (this.sharedPick() && (!this.pickReady() || this.pendingLevels > 0 || this.state !== 'playing')) { this.queueChest({ quality: g.quality, source: g.source }); this.bus.emit('chest:queued', { quality: g.quality, wait: Math.max(0, this.pickGap() - (this.time - (this.lastPickT ?? -99))) }); return; }
      return this.openChest(g);
    }
    if (g.kind === 'gold') { const v = Math.round(g.value * (p.stats.gold_gain || 1)); p.chestGold += v; this.bus.emit('gold:pickup', { value: v }); return; }
    if (g.kind === 'level') { p.xp = Math.max(p.xp, p.xpNext); this.orbLevel = true; if (!this.sharedPick()) this.lastLevelT = -99; this.tryLevelUp(); return; }   // v3.8：共用間隔時升級球也要排隊   // 升級球：剛好升一級
    if (g.kind === 'heal') { this.lastHealPickupT = this.time; this.lastRewardT = this.time; this.pityOut = false; const v = this.healPlayer(g.value, { src: 'pickup', quiet: true }); this.bus.emit('heal:pickup', { value: Math.round(v), big: g.big }); return; }
    p.xp += g.value * (p.stats.xp_gain || 1);
    this.bus.emit('gem:pickup', { id: g.id, value: g.value });
    this.tryLevelUp();
  }
  // 升級：設計部 levelup_min_interval——連續升級時多的經驗先排隊，間隔到了才升下一級（避免一次跳兩級）
  tryLevelUp() {
    const p = this.player, gap = this.pickGap();
    while (p.xp >= p.xpNext) {
      const blocked = (gap && this.time - (this.lastLevelT ?? -99) < gap) || (this.sharedPick() && !this.pickReady(this.levelQueued));
      if (blocked) {
        // v3.18 levelup_queue_max 0：還在選卡下限內的這一級不排隊，改發滿溢獎勵（升級球除外，照舊排隊）
        const nd = this.cfg.no_downtime_rules || {};
        if (nd.levelup_queue_max === 0 && nd.overflow_reward && !this.orbLevel) { p.xp -= p.xpNext; this.overflowReward(nd.overflow_reward); continue; }
        if (gap && this.time - (this.lastLevelT ?? -99) < gap) return;
        this.levelQueued = true; return;
      }
      this.orbLevel = false;
      this.levelQueued = false;
      p.xp -= p.xpNext; p.level++; this.pendingLevels++; this.lastLevelT = this.time; this.lastLevelUpAt = this.time; this.levelOrbOut = false;
      p.xpNext = xpForLevel(this.data.progression.xp_curve, p.level);
      this.stats.levelTimes.push(this.time);
      this.lastRewardT = this.time;
      this.bus.emit('player:levelup', { level: p.level });
      if (this.cfg.levelup_heal_pct) this.healPlayer(p.maxHp * this.cfg.levelup_heal_pct, { src: 'levelup' });
      if (this.cfg.gem_magnet_level_up) for (const o of this.gems.active) if (o.kind === 'xp') o.magnet = true;
    }
  }
  overflowReward(r) {
    const p = this.player;
    this.overflowDmg = (this.overflowDmg || 0) + (r.damage_mul || 0);
    if (r.gold) p.chestGold += r.gold;
    if (r.heal) this.healPlayer(r.heal, { src: 'overflow', quiet: true });
    this.stats.overflows = (this.stats.overflows || 0) + 1;
    if (r.streak_upgrade_chest) {   // v3.19：每 N 次滿溢之力 → 佇列中最後一個寶箱升一級；沒有排隊的寶箱就留給下一個掉的寶箱
      this.ovStreak = (this.ovStreak || 0) + 1;
      if (this.ovStreak >= r.streak_upgrade_chest) {
        this.ovStreak = 0;
        const grp = this.chestQueue?.[this.chestQueue.length - 1];
        if (grp?.length) this.boostChest(grp[grp.length - 1]); else this.chestBoost = (this.chestBoost || 0) + 1;
      }
    }
    this.lastRewardT = this.time;
    this.bus.emit('reward:overflow', { toast: r.toast, total: this.overflowDmg, gold: r.gold || 0 });
  }
  boostChest(c) {
    const up = { bronze: 'silver', silver: 'gold' }[c.quality];
    if (up) c.quality = up; else c.extraUpgrades = (c.extraUpgrades || 0) + 1;
    this.bus.emit('chest:upgraded', { quality: c.quality, reason: 'overflow' });
  }
  // v3.12 chest_queue_merge：排隊的多個寶箱合成一次（升級次數相加、金幣相加、品質取最好的）
  openChests(list) {
    const parts = list.map((g) => this.openChest(g, false));
    const rank = { bronze: 1, silver: 2, gold: 3, boss: 4 };
    const best = parts.reduce((a, b) => ((rank[b.quality] || 0) > (rank[a.quality] || 0) ? b : a), parts[0]);
    const ev = { ...best, merged: parts.length, upgrades: parts.flatMap((x) => x.upgrades), gold: parts.reduce((a, x) => a + x.gold, 0), evolution: parts.find((x) => x.evolution)?.evolution || null, item: parts.find((x) => x.item)?.item || null };
    this.bus.emit('chest:open', ev);
    return ev;
  }
  openChest(g = {}, emit = true) {
    if (g?.source !== 'boss') this.markPick();
    const evo = this.cards.availableEvolution();
    const [g0, g1] = this.cfg.chest_gold || [10, 20];
    const gold = Math.round(this.rng.range(g0, g1));
    this.player.chestGold += gold;
    let upgrades = [];
    // 寶箱品質（設計部 v2.0 config.chest_qualities）：銅 1、銀 2、金 3 次升級；魔王大寶箱＝保證進化＋3 次升級＋金幣＋裝備
    const Q = g?.quality && this.cfg.chest_qualities?.[g.quality];
    this._lastQGold = 0;
    if (Q?.gold) { const extra = Math.round(this.rng.range(Q.gold[0], Q.gold[1])); this.player.chestGold += extra; this._lastQGold = extra; }
    if (evo) this.cards.evolve(evo.id);
    const isBossChest = g?.source === 'boss';   // 魔王倒下 2.5 秒就結算：局內升級沒有意義，只給金幣與裝備
    if (!isBossChest && (!evo || Q?.evolution_guaranteed)) {
      let n = Q?.upgrades != null ? Q.upgrades + (g?.extraUpgrades || 0) : null;
      if (n == null) {   // 舊格式：一次升級 1/3/5 張（機率見 config.chest_choices）
        const ch = this.cfg.chest_choices || { 1: 1 };
        let r = this.rng.next(); n = 1;
        for (const [k, w] of Object.entries(ch)) { r -= w; if (r <= 0) { n = Number(k); break; } }
      }
      upgrades = this.cards.chestUpgrades(n);
    }
    this.recomputeStats();
    const dropP = Q?.equipment_chance ?? this.data.progression.chest_equipment_drop?.[g?.source || 'elite'] ?? (g?.source === 'pre_boss' ? 0 : 0.35);
    const item = this.rng.chance(dropP) ? this.rollItem() : null;
    if (item) this.loot.push(item);
    const totalGold = gold + (this._lastQGold || 0) + (g?.extraGold || 0); this._lastQGold = 0;
    const ev = { evolution: evo ? { id: evo.id, name: evo.name, icon: evo.icon, desc: evo.desc } : null, upgrades, item, gold: totalGold, quality: g?.quality || null, qualityName: Q?.name || null, source: g?.source };
    if (emit) this.bus.emit('chest:open', ev);
    return ev;
  }
  // 裝備掉落：底材 × 稀有度倍率 ＋ 隨機詞綴（存進背包時保存實際數值）
  rollItem() {
    const E = this.data.equipment;
    const chapter = this.stage.chapter ?? 0;
    const bases = [...E.items.values()].filter((i) => (!i.class || i.class === this.classId) && (i.min_chapter ?? 0) <= Math.max(1, chapter));
    if (!bases.length) return null;
    const base = bases[Math.floor(this.rng.next() * bases.length)];
    const rar = E.rarities || [];
    const total = rar.reduce((s, r) => s + (r.weight ?? 1), 0);
    let r = this.rng.next() * total, rarity = rar[0] || { id: 'common', base_mult: 1, affixes: 0 };
    for (const x of rar) { r -= x.weight ?? 1; if (r <= 0) { rarity = x; break; } }
    const mods = base.mods.map((m) => ({ ...m, value: +(m.value * (rarity.base_mult ?? 1)).toFixed(3) }));
    const aff = [...(E.affixes || [])];
    const names = [];
    for (let i = 0; i < (rarity.affixes || 0) && aff.length; i++) {
      const a = aff.splice(Math.floor(this.rng.next() * aff.length), 1)[0];
      const [lo, hi] = a.range || [a.mod.value, a.mod.value];
      mods.push({ ...a.mod, value: +(lo + this.rng.next() * (hi - lo)).toFixed(3) }); names.push(a.name);
    }
    return { id: base.id, name: `${names.length ? names.join('') + '的' : ''}${base.name}`, slot: base.slot, class: base.class, rarity: rarity.id, mods };
  }

  // ---------- 升級選卡 ----------
  sharedPick() { return !!this.cfg.no_downtime_rules?.pick_screen_shared_interval || !!this.cfg.pick_screen_shared_interval; }
  // v3.16 levelup_min_interval_jitter：每次選卡後，下一次的下限 = 11 ± jitter（均勻）
  pickGap() { return this.curGap ?? this.cfg.no_downtime_rules?.levelup_min_interval ?? 0; }
  // v3.30 burst_rewards：菁英、寶藏小鬼死亡或魔王階段升級球之後的那次選卡，gap 秒後再額外送 picks-1 次（不受選卡下限）
  armBurst(src) {
    const br = this.cfg.no_downtime_rules?.burst_rewards;
    if (!br || !(br.sources || []).includes(src) || (br.picks || 1) < 2) return;
    this.burstArm = { left: (this.burstArm?.left || 0) + br.picks - 1, until: this.time + 45, gap: br.gap ?? 3 };
  }
  trackSquad(ids) { (this.squads ||= []).push(new Set(ids)); }
  squadKilled(id) {
    if (!this.squads?.length) return;
    for (let i = this.squads.length - 1; i >= 0; i--) {
      const sq = this.squads[i]; if (!sq.delete(id) || sq.size) continue;
      this.squads.splice(i, 1);
      const br = this.cfg.no_downtime_rules?.burst_rewards, cap = br?.squad_clear_per_stage ?? 1;
      if (!br || !(br.sources || []).includes('squad_clear') || (this.squadClears || 0) >= cap) continue;
      this.squadClears = (this.squadClears || 0) + 1;
      if (this.burstAt == null) this.burstAt = this.time + 0.8;   // 整隊清光：短暫停頓後多送一次選卡（不受下限）
      this.bus.emit('reward:squadclear', {});
    }
  }
  markPick() {
    const nd = this.cfg.no_downtime_rules || {}, j = nd.levelup_min_interval_jitter || 0;
    if (this.burstArm && this.burstAt == null) { if (this.time > this.burstArm.until) this.burstArm = null; else if (this.burstArm.left > 0) { this.burstArm.left--; this.burstAt = this.time + this.burstArm.gap; if (!this.burstArm.left) this.burstArm = null; } }
    this.lastGapUsed = this.pickGap(); this.lastPickT = this.time;
    this.curGap = (nd.levelup_min_interval ?? 0) + (j ? this.rng.range(-j, j) : 0);
  }
  bossAlive() { return this.enemies.active.some((e) => e.boss && !e.dying); }
  // queued＝這個獎勵之前被間隔擋過（排隊中）：v3.14 reward_pacing 要等 pace_interval（14 秒）才放，新來的只要硬下限（10 秒）
  pickReady(queued = false) {
    if (!this.sharedPick()) return true;
    const pace = this.cfg.no_downtime_rules?.reward_pacing?.pace_interval;
    const usePace = queued && pace && !(this.cfg.no_downtime_rules?.reward_pacing?.boss_fight_bypass_pace && this.bossAlive());   // v3.16：魔王戰中只看硬下限
    return this.time - (this.lastPickT ?? -99) >= (usePace ? Math.max(pace, this.pickGap()) : this.pickGap());
  }
  queueChest(g) {
    const q = (this.chestQueue ||= []), max = this.cfg.no_downtime_rules?.reward_pacing?.chest_queue_max;
    if (max && q.length >= max) {
      const grp = q[q.length - 1];
      if (this.cfg.no_downtime_rules?.reward_pacing?.chest_overflow === 'upgrade_quality') {   // v3.16：佇列滿了 → 最後一個寶箱升一級（銅→銀→金；金再 +1 次升級）
        const last = grp[grp.length - 1], up = { bronze: 'silver', silver: 'gold' }[last.quality];
        if (up) last.quality = up; else last.extraUpgrades = (last.extraUpgrades || 0) + 1;
        this.bus.emit('chest:upgraded', { quality: last.quality });
      } else grp.push(g);
    } else q.push([g]);
  }
  // v3.14 flush_on_boss_spawn：魔王出場演出完，把排隊的寶箱一次開完（合成一個畫面）
  flushChests() {
    if (!this.chestQueue?.length || this.victoryAt != null) return;
    const all = this.chestQueue.splice(0).flat();
    all.length > 1 ? this.openChests(all) : this.openChest(all[0]);
  }
  openChoice() {
    this.markPick();
    this.choice = { options: this.cards.roll(), level: this.player.level - this.pendingLevels + 1 };
    this.state = 'levelup';
    this.bus.emit('choice:open', this.choice);
  }
  // 重抽：每局 1 次（＋天賦／裝備的 reroll）
  reroll() {
    if (this.state !== 'levelup' || !this.choice || this.rerolls <= 0) return false;
    this.rerolls--;
    this.choice = { ...this.choice, options: this.cards.roll(this.choice.level), rerolled: true };
    this.bus.emit('choice:open', this.choice);
    return true;
  }
  /** @param {number} index 1-based（對應 choose 指令） */
  choose(index) {
    if (this.state !== 'levelup' || !this.choice) return false;
    const opt = this.choice.options[index - 1];
    if (!opt) return false;
    if (opt.id === '_heal') this.player.hp = Math.min(this.player.maxHp, this.player.hp + this.player.maxHp * 0.3);
    else if (opt.id === '_gold') this.player.chestGold += 25;
    else this.cards.add(opt.id, opt.steps || 1);
    this.recomputeStats();
    this.pendingLevels--; this.choice = null; this.state = 'playing';
    this.stats.lastActionT = this.time;
    this.bus.emit('choice:made', { id: opt.id, level: this.cards.owned.get(opt.id) || 1 });
    if (this.pendingLevels > 0 && !this.sharedPick()) this.openChoice();
    return true;
  }

  // 閃避：往目前移動方向（沒移動就往後）衝刺，短暫無敵
  dodge(move = {}) {
    const p = this.player;
    if (this.state !== 'playing' || (p.dodgeCd || 0) > this.time) return false;
    p.dodgeCd = this.time + (this.cfg.dodge_cooldown ?? 1.6);
    let f = move.forward || 0, s = move.strafe || 0; if (!f && !s) f = -1;
    const ox = p.x, oz = p.z;
    const L = Math.hypot(f, s), dist = this.cfg.dodge_distance ?? 4.5;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    p.x += (fx * f + rx * s) / L * dist; p.z += (fz * f + rz * s) / L * dist;
    const d = Math.hypot(p.x, p.z); if (d > this.arena - 1) { p.x *= (this.arena - 1) / d; p.z *= (this.arena - 1) / d; }
    this.pushOutObstacles(p);
    p.invuln = Math.max(p.invuln, 0.35);
    this.bus.emit('player:dodge', { fromX: ox, fromZ: oz, x: p.x, z: p.z });
    return true;
  }

  pause(reason = 'user') { if (this.state === 'playing') { this.state = 'paused'; this.pauseReason = reason; this.bus.emit('game:pause', { reason }); } }
  resume() { if (this.state === 'paused') { this.state = 'playing'; this.pauseReason = null; this.bus.emit('game:resume', {}); } }

  end(victory) {
    if (this.state === 'ended') return;
    this.state = 'ended';
    const p = this.player, R = this.data.progression.run_rewards || {};
    const minutes = this.time / 60;
    // 設計部公式：帳號經驗 = 擊殺×0.15 + 存活秒數×0.2 + 通關獎勵；金幣 = 撿到的 + 通關金幣（首通加成在 meta 處理）
    const rw = this.stage.rewards || {};
    const num = (v, d) => (typeof v === 'number' ? v : d);
    const gold = Math.round(p.chestGold + (victory ? rw.clear_gold ?? num(R.gold_victory, 0) : 0) + p.kills * num(R.gold_per_kill, 0) + minutes * num(R.gold_per_minute, 0));
    const accountXp = Math.round(p.kills * num(R.account_xp_per_kill, 0.15) + this.time * num(R.account_xp_per_second, 0.2) + (victory ? rw.account_xp_clear ?? num(R.account_xp_victory, 60) : 0));
    this.result = {
      victory, stage: this.stageId, classId: this.classId, firstClearGold: victory ? rw.first_clear_gold ?? 0 : 0, nextStage: this.stage.next, bossTime: Number.isFinite(this.director.bossTime) ? this.director.bossTime : null, time: this.time, kills: p.kills, level: p.level, gold, accountXp,
      loot: [...this.loot], cards: this.cards.summary().map((c) => ({ id: c.id, level: c.level })), evolved: [...this.cards.evolved],
      damage: this.stats.damage, casts: this.stats.casts, maxGap: this.stats.maxGap, levelTimes: this.stats.levelTimes, peakEnemies: this.stats.peakEnemies,
    };
    this.bus.emit('run:end', this.result);
  }

  // HUD 用的唯讀快照
  snapshot() {
    const p = this.player;
    return {
      time: this.time, duration: this.duration, state: this.state, hp: p.hp, maxHp: p.maxHp, shield: p.holyShield || 0, level: p.level, xp: p.xp, xpNext: p.xpNext,
      energy: p.energy, energyMax: this.energyMax(), kills: p.kills, enemies: this.enemies.count, cooldowns: this.cooldowns(),
      boss: this.enemies.active.find((e) => e.boss) || null,
    };
  }
}

// 區域效果
const ZONE_UPDATE = {
  // 魔劍士殘留裂縫：每 tick 傷害線上的怪並減速；進化：吸往線上、消失時爆炸
  rift_linger(sim, z, dt) {
    const pts = z.points;
    if (z.pull) for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, sl = Math.hypot(b.x - a.x, b.z - a.z);
      sim.grid.query(mx, mz, sl / 2 + 5, (e) => { if (e.boss) return; const vx = b.x - a.x, vz = b.z - a.z, L = vx * vx + vz * vz || 1, t = Math.max(0, Math.min(1, ((e.x - a.x) * vx + (e.z - a.z) * vz) / L)), px = a.x + vx * t - e.x, pz = a.z + vz * t - e.z, d = Math.hypot(px, pz); if (d > 0.3 && d < 5) { e.x += px / d * z.pull * dt; e.z += pz / d * z.pull * dt; } });
    }
    z.acc = (z.acc || 0) + dt;
    const ends = z.t + dt >= z.life;
    if (z.acc < z.tick && !ends) return;
    z.acc = 0;
    const seen = new Set();
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, sl = Math.hypot(b.x - a.x, b.z - a.z);
      sim.grid.query(mx, mz, sl / 2 + z.hw + 2, (e) => {
        if (seen.has(e.id) || e.dying) return;
        const vx = b.x - a.x, vz = b.z - a.z, L = vx * vx + vz * vz || 1, t = Math.max(0, Math.min(1, ((e.x - a.x) * vx + (e.z - a.z) * vz) / L));
        if (Math.hypot(e.x - (a.x + vx * t), e.z - (a.z + vz * t)) > z.hw + e.r + 0.3) return;
        seen.add(e.id);
        if (z.slow) { e.slow = Math.max(e.slow, z.slow); e.slowT = 0.6; }
        sim.damageEnemy(e, ends && z.collapse ? z.collapse : z.damage, { skill: z.skill, noCrit: !ends });
      });
    }
    if (ends && z.collapse) sim.bus.emit('fx:rift', { points: pts, hits: seen.size, collapse: true });
  },
  // 牧師聖域：裡面的怪持續受傷（可減速），玩家站在裡面持續回血；zone_follow 跟著玩家
  sanctum(sim, z, dt) {
    const p = sim.player;
    if (z.follow) { z.x = p.x; z.z = p.z; }
    z.acc = (z.acc || 0) + dt;
    if (z.acc < z.tick) return; z.acc -= z.tick;
    sim.grid.query(z.x, z.z, z.r + 2, (e) => { if (e.dying || Math.hypot(e.x - z.x, e.z - z.z) > z.r + e.r) return; if (z.slow) { e.slow = Math.max(e.slow, z.slow); e.slowT = z.tick + 0.1; } if (z.damage) sim.damageEnemy(e, z.damage, { skill: z.skill || 'holy', noCrit: true }); });
    if (z.heal && Math.hypot(p.x - z.x, p.z - z.z) < z.r + PLAYER_RADIUS) sim.healPlayer(z.heal, { src: 'zone', quiet: true });
  },
  // 流氓地雷：怪踩到就爆（mine_chain：爆炸引爆附近地雷）
  mine(sim, z, dt) {
    if (z.fired) return;
    let trig = z.chainHit;
    if (!trig) sim.grid.query(z.x, z.z, z.r + 2, (e) => { if (!trig && !e.dying && Math.hypot(e.x - z.x, e.z - z.z) < z.r + e.r) trig = true; });
    if (!trig) return;
    z.fired = true; z.life = z.t;
    sim.damageArea(z.x, z.z, z.blast, z.damage, { skill: z.skill, knock: 8, status: z.status });
    sim.bus.emit('fx:explode', { x: z.x, y: 0.4, z: z.z, r: z.blast, skill: 'booger' });
    if (z.chain) for (const o of sim.zones.active) if (o !== z && o.kind === 'mine' && !o.fired && Math.hypot(o.x - z.x, o.z - z.z) < z.blast + 2.5) o.chainHit = true;
  },
  // 弓箭手箭雨：範圍內持續傷害
  rain(sim, z, dt) {
    z.acc = (z.acc || 0) + dt;
    if (z.acc >= z.tick) { z.acc -= z.tick; sim.damageArea(z.x, z.z, z.r, z.damage, { skill: z.skill, knock: 0, noCrit: true }); }
  },
  // 瘴氣毒沼：站在裡面的怪持續疊毒
  pool(sim, z, dt) {
    z.acc = (z.acc || 0) + dt;
    if (z.acc < z.tick) return; z.acc -= z.tick;
    sim.grid.query(z.x, z.z, z.r + 2, (e) => { if (!e.dying && Math.hypot(e.x - z.x, e.z - z.z) < z.r + e.r && z.status) sim.applyStatus(e, z.status); });
  },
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
  defend(sim, z, dt) {
    const p = sim.player, inside = Math.hypot(p.x - z.x, p.z - z.z) < z.r + PLAYER_RADIUS;
    if (z.done) return;
    z.prog = Math.max(0, z.prog + (inside ? dt : 0));   // 第 6 輪：離開圈子只暫停，不倒退
    z.inside = inside;
    z.acc += z.rate * dt;
    while (z.acc >= 1) { z.acc -= 1; const a = sim.rng.range(0, Math.PI * 2), r = z.r + sim.rng.range(10, 14); sim.spawnEnemy(z.enemy, { x: z.x + Math.cos(a) * r, z: z.z + Math.sin(a) * r, hpMul: z.hpMul * (sim.stage.hpMul ?? 1), xpMul: 0.6 }); }
    if (z.prog >= z.need) {
      z.done = true; z.life = z.t + 0.8;
      const g = z.lanternGroup;
      if (g) { if (--g.left > 0) { sim.bus.emit('event:progress', { name: z.name, left: g.left }); return; } if (g.drops?.chest) sim.dropGem(z.x, z.z, 0, 'chest', { source: 'event', quality: g.drops.quality || 'gold' }); sim.bus.emit('event:cleared', { name: z.name, quality: g.drops?.quality }); return; }
      if (z.drops?.chest) sim.dropGem(z.x, z.z, 0, 'chest', { source: 'event', quality: z.drops.quality || 'gold' });
      sim.bus.emit('event:cleared', { name: z.name, quality: z.drops?.quality });
    }
  },
  surge_timer(sim, z, dt) {
    z.acc += dt * 3 * (z.mul - 1);
    while (z.acc >= 1) { z.acc -= 1; sim.spawnEnemy(z.enemy, { hpMul: sim.stage.hpMul ?? 1, xpMul: z.xp, pattern: 'ring' }); }
    if (!z.done && z.t >= z.life - 0.05) { z.done = true; const p = sim.player; if (z.drops?.chest) sim.dropGem(p.x - Math.sin(p.yaw) * 4, p.z - Math.cos(p.yaw) * 4, 0, 'chest', { source: 'event', quality: z.drops.quality || 'gold' }); sim.bus.emit('event:cleared', { name: z.name, quality: z.drops?.quality }); }
  },
  // 魔王的預警範圍攻擊：時間到才造成傷害（畫面會先畫紅圈）
  hazard(sim, z, dt) {
    if (z.fired || z.t < z.delay) return;
    z.fired = true;
    if (z.moveBoss?.alive) { z.moveBoss.x = z.x; z.moveBoss.z = z.z; }
    const p = sim.player;
    if (Math.hypot(p.x - z.x, p.z - z.z) < z.r + PLAYER_RADIUS) sim.hurtPlayer(z.damage, { x: z.x, z: z.z });
    sim.bus.emit('fx:explode', { x: z.x, y: 0.3, z: z.z, r: z.r, skill: 'boss_slam' });
    if (z.spawn) sim.spawnEnemy(z.spawn, { x: z.x, z: z.z, hpMul: (z.spawnHp ?? 1) * (sim.stage.hpMul ?? 1), force: true });
  },
  fire(sim, z, dt) {   // 起火區：玩家與怪物站在裡面都會持續受傷
    z.acc += dt; if (z.acc < z.tick) return; z.acc -= z.tick;
    const p = sim.player;
    if (Math.hypot(p.x - z.x, p.z - z.z) < z.r + PLAYER_RADIUS) sim.hurtPlayer(z.dps * z.tick, { x: z.x, z: z.z });
    for (const e of sim.enemies.active) if (!e.boss && Math.hypot(e.x - z.x, e.z - z.z) < z.r) sim.damageEnemy(e, z.enemyDps * z.tick, { skill: 'fire_zone' });
  },
  altar(sim, z, dt) {
    const p = sim.player;
    if (Math.hypot(p.x - z.x, p.z - z.z) < z.r + PLAYER_RADIUS) {
      const h = sim.healPlayer(p.maxHp * 0.35, { src: 'altar', quiet: true });
      sim.bus.emit('event:altar', { x: z.x, z: z.z, heal: Math.round(h) });
      z.life = 0;
    }
  },
};
