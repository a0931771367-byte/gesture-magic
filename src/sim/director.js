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
    // 事件時間 ±15 秒隨機抖動（每局不一樣，玩家背不出時間表）；魔王、魔王前寶箱、清場不抖
    const J = sim.cfg.event_jitter ?? 15;
    for (const e of this.singles) {
      if (e.type === 'boss' || e.type === 'clear_field' || e.reason === 'pre_boss' || e.t <= 35) continue;   // 開場 35 秒內的（第一個寶箱）不抖，保證準時
      e.t = Math.max(15, e.t + sim.rng.range(-J, J));
    }
    const bossT = this.singles.find((e) => e.type === 'boss')?.t ?? Infinity;
    for (const e of this.singles) if (e.type !== 'boss' && e.type !== 'clear_field' && e.reason !== 'pre_boss') e.t = Math.min(e.t, bossT - 4);
    this.singles.sort((a, b) => a.t - b.t);
    this.hasBoss = this.singles.some((e) => e.type === 'boss');
    this.bossTime = this.singles.find((e) => e.type === 'boss')?.t ?? Infinity;
    this.rules = sim.cfg.no_downtime_rules || {};
  }
  alive(type) { let n = 0; for (const e of this.sim.enemies.active) if (e.type === type) n++; return n; }
  hp(ev) { return (ev.hpMul ?? 1) * this.stageHp; }
  // 場上最少怪數：min_enemies_curve [[秒, 數量], …] 線性內插；沒有曲線就用固定值
  //   副本自己的 min_enemies_curve 優先（設計部 v2.0 每章波形）；魔王戰再取魔王當前階段的 phase_overrides.min_enemies
  minEnemies(t) {
    const c = this.stage.min_enemies_curve || this.rules.min_enemies_curve;
    let v;
    if (!c?.length) v = t >= this.bossTime ? this.rules.boss_min_enemies : this.rules.min_enemies_on_field;
    else if (t <= c[0][0]) v = c[0][1];
    else { v = c[c.length - 1][1]; for (let i = 1; i < c.length; i++) if (t <= c[i][0]) { const [a, va] = c[i - 1], [b, vb] = c[i]; v = Math.round(va + (vb - va) * (t - a) / (b - a || 1)); break; } }
    const boss = this.sim.enemies.active.find((e) => e.boss);
    const bm = boss?.def.phase_overrides?.[boss.phase]?.min_enemies;
    return bm ? Math.max(v || 0, bm) : v;
  }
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
            sim.spawnEnemy(s.enemy, { hpMul: this.hp(s), xpMul: s.xpMul ?? 1, ...opt });
          }
          sim.bus.emit('wave:burst', { enemy: s.enemy, count: n, pattern: s.pattern });
        }
        continue;
      }
      if (t < t0 || t >= t1) continue;
      if (s.max_alive != null && this.alive(s.enemy) >= s.max_alive) { s.acc = 0; continue; }   // 設計部 max_alive：這種怪在場到上限就暫停
      if (s.surge && !s.fired) { s.fired = true; sim.bus.emit('wave:surge', { enemy: s.enemy, duration: t1 - t0, pattern: s.pattern }); }
      if (!s.surge && s.max_alive == null) lastActive = s;   // 保底補怪不補有上限的怪（例如遠程怪）
      const k = (t - t0) / Math.max(0.001, t1 - t0), rate = (s.rate + ((s.rate_end ?? s.rate) - s.rate) * k) * this.density;
      s.acc += rate * dt;
      while (s.acc >= 1) {
        s.acc -= 1;
        if (sim.enemies.count >= sim.maxEnemies || (s.max_alive != null && this.alive(s.enemy) >= s.max_alive)) { s.acc = 0; break; }
        sim.spawnEnemy(s.enemy, { hpMul: this.hp(s), xpMul: s.xpMul ?? 1, pattern: s.pattern });
      }
    }
    // 防冷場：場上太少立刻補（魔王戰用 boss_min_enemies）
    const min = this.minEnemies(t);
    // 保底補怪有速度上限（config.no_downtime_rules.topup_per_second，預設每秒 8 隻）：
    // 否則強力流派秒清整片時，保底會每幀瞬間補滿 → 無限刷經驗（v1.3 實測有局刷到 1.7 萬殺、82 級）
    const bossOn = sim.enemies.active.some((e) => e.boss);
    this.topupAcc = Math.min((this.topupAcc || 0) + dt * (this.rules.topup_per_second ?? 8) * (bossOn ? 3 : 1), bossOn ? 16 : 10);   // 魔王戰補得快一點：魔王戰要是全場最滿的時候
    if (lastActive) this.lastTopup = lastActive;
    const src = lastActive || this.lastTopup;   // 串流剛好空檔（例如魔王戰）也照樣補，用最近一段的怪
    if (min && src && sim.enemies.count < min) {
      while (sim.enemies.count < min && this.topupAcc >= 1) { this.topupAcc -= 1; if (!sim.spawnEnemy(src.enemy, { hpMul: this.hp(src), xpMul: src.xpMul ?? 1, pattern: 'front_arc' })) break; }
    }

    for (const e of this.singles) {
      if (e.done || t < e.t) continue;
      e.done = true;
      if (e.type === 'elite' || e.type === 'boss') {
        let dist = e.type === 'boss' ? 15 : sim.data.enemies.get(e.enemy)?.behavior === 'wander' ? 12 : 20, angle = sim.player.yaw + sim.rng.range(-0.25, 0.25);
        if (e.type === 'boss') {
          // 魔王一定出現在玩家視野正前方 9～15m；前方是場地邊界就縮短距離，再不行才改到場地中央方向
          const p = sim.player, inside = (d) => Math.hypot(p.x - Math.sin(angle) * d, p.z - Math.cos(angle) * d) < sim.arena - 3;
          while (dist > 9 && !inside(dist)) dist -= 1;
          if (!inside(dist)) { angle = Math.atan2(p.x, p.z); dist = 12; }
          sim.introHold = sim.time + 2.2;   // 登場 2.2 秒內不跳升級選卡、不出其他提示
        }
        const m = sim.spawnEnemy(e.enemy, { hpMul: this.hp(e), force: true, angle, dist });
        if (m) { m.drops = e.drops || m.def.drops; sim.bus.emit(e.type === 'boss' ? 'boss:spawn' : 'elite:spawn', { id: m.id, enemy: e.enemy, name: m.def.name, x: m.x, z: m.z }); }
        if (e.type === 'boss' && sim.cfg.pre_boss_heal) { const p = sim.player; p.hp = Math.min(p.maxHp, p.hp + p.maxHp * sim.cfg.pre_boss_heal); }
      } else if (e.type === 'event') sim.spawnEvent(e.kind, e);
      else if (e.type === 'chest') { const p = sim.player; sim.dropGem(p.x - Math.sin(p.yaw) * 5, p.z - Math.cos(p.yaw) * 5, 0, 'chest', { source: e.reason || 'event', quality: e.quality || null }); sim.bus.emit('event:chest', { reason: e.reason, quality: e.quality }); }
      else if (e.type === 'clear_field') sim.clearField(e.keep ?? 20);
    }
  }
}
