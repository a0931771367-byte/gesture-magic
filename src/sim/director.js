// 波次導演：照 waves.json 的時間軸生怪（格式見 docs/DATA_SCHEMA.md）。
//   生怪 { t:[開始,結束], enemy, rate, rate_end?, count?, hpMul, pattern }　單次 { t, type: elite|boss|event|chest|clear_field }
//   副本 hpMul / densityMul 會乘上去；config.no_downtime_rules 防冷場（場上太少就補怪）。
export class Director {
  constructor(sim, stage) {
    this.sim = sim; this.stage = stage;
    this.density = stage.densityMul ?? 1; this.stageHp = stage.hpMul ?? 1;
    this.streams = []; this.singles = [];
    for (const ev of stage.events || []) {
      const type = ev.type || 'spawn';
      if (type === 'spawn' && Array.isArray(ev.t)) this.streams.push({ ...ev, acc: 0, fired: false });
      else this.singles.push({ ...ev, type, t: Array.isArray(ev.t) ? ev.t[0] : ev.t, done: false });
    }
    this.singles.sort((a, b) => a.t - b.t);
    this.hasBoss = this.singles.some((e) => e.type === 'boss');
    this.bossTime = this.singles.find((e) => e.type === 'boss')?.t ?? Infinity;
    this.rules = sim.cfg.no_downtime_rules || {};
  }
  hp(ev) { return (ev.hpMul ?? 1) * this.stageHp; }
  update(dt, t) {
    const sim = this.sim;
    let lastActive = null;
    for (const s of this.streams) {
      const [t0, t1] = s.t;
      const once = s.count != null || s.pattern === 'burst' && s.rate && t1 - t0 <= 1.5;
      if (once) {
        if (!s.fired && t >= t0) {
          s.fired = true;
          const n = Math.round((s.count ?? s.rate * Math.max(1, t1 - t0)) * this.density);
          const ang = sim.player.yaw + sim.rng.range(-0.9, 0.9);
          for (let i = 0; i < n; i++) {
            const opt = s.pattern === 'ring' ? { pattern: 'ring', force: true } : { angle: ang + sim.rng.range(-0.4, 0.4), dist: sim.rng.range(20, 27), force: true };
            sim.spawnEnemy(s.enemy, { hpMul: this.hp(s), ...opt });
          }
          sim.bus.emit('wave:burst', { enemy: s.enemy, count: n, pattern: s.pattern });
        }
        continue;
      }
      if (t < t0 || t >= t1) continue;
      lastActive = s;
      const k = (t - t0) / Math.max(0.001, t1 - t0), rate = (s.rate + ((s.rate_end ?? s.rate) - s.rate) * k) * this.density;
      s.acc += rate * dt;
      while (s.acc >= 1) {
        s.acc -= 1;
        if (sim.enemies.count >= sim.maxEnemies) { s.acc = 0; break; }
        sim.spawnEnemy(s.enemy, { hpMul: this.hp(s), pattern: s.pattern });
      }
    }
    // 防冷場：場上太少立刻補（魔王戰用 boss_min_enemies）
    const min = t >= this.bossTime ? this.rules.boss_min_enemies : this.rules.min_enemies_on_field;
    if (min && lastActive && sim.enemies.count < min) for (let i = sim.enemies.count; i < min; i++) sim.spawnEnemy(lastActive.enemy, { hpMul: this.hp(lastActive), pattern: 'front_arc' });

    for (const e of this.singles) {
      if (e.done || t < e.t) continue;
      e.done = true;
      if (e.type === 'elite' || e.type === 'boss') {
        const m = sim.spawnEnemy(e.enemy, { hpMul: this.hp(e), force: true, angle: sim.player.yaw + sim.rng.range(-0.25, 0.25), dist: e.type === 'boss' ? 17 : 20 });
        if (m) { m.drops = e.drops || m.def.drops; sim.bus.emit(e.type === 'boss' ? 'boss:spawn' : 'elite:spawn', { id: m.id, enemy: e.enemy, name: m.def.name, x: m.x, z: m.z }); }
        if (e.type === 'boss' && sim.cfg.pre_boss_heal) { const p = sim.player; p.hp = Math.min(p.maxHp, p.hp + p.maxHp * sim.cfg.pre_boss_heal); }
      } else if (e.type === 'event') sim.spawnEvent(e.kind, e);
      else if (e.type === 'chest') { const p = sim.player; sim.dropGem(p.x - Math.sin(p.yaw) * 5, p.z - Math.cos(p.yaw) * 5, 0, 'chest', { source: e.reason || 'event' }); sim.bus.emit('event:chest', { reason: e.reason }); }
      else if (e.type === 'clear_field') sim.clearField(e.keep ?? 20);
    }
  }
}
