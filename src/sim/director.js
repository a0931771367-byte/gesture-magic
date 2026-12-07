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
      if (e.type === 'boss' || e.type === 'squad' || e.type === 'clear_field' || e.reason === 'pre_boss' || e.t <= 35) continue;   // v3.23 squad：設計部指定時間點，不抖   // 開場 35 秒內的（第一個寶箱）不抖，保證準時
      e.t = Math.max(15, e.t + sim.rng.range(-J, J));
    }
    // 魔王時間也隨機：-10～+15 秒（魔王前寶箱、清場一起移動），玩家背不出「3:30 魔王」
    const BJ = sim.cfg.boss_jitter ?? [-10, 15];
    const bossEv = this.singles.find((e) => e.type === 'boss');
    if (bossEv && BJ) {
      const dB = sim.rng.range(BJ[0], BJ[1]), t0 = bossEv.t;
      for (const e of this.singles) if (e.type === 'boss' || e.type === 'clear_field' || e.reason === 'pre_boss' || e.t >= t0) e.t += dB;
    }
    // 湧怪（surge）串流 ±10 秒
    for (const st of this.streams) if (st.surge) { const d = sim.rng.range(-10, 10); st.t = [Math.max(5, st.t[0] + d), st.t[1] + d]; }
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
      if (s.surge && !s.fired) { s.fired = true; this.lastSpecial = t; sim.bus.emit('wave:surge', { enemy: s.enemy, duration: t1 - t0, pattern: s.pattern }); }
      // 保底補怪的來源＝這段時間生怪率最高的「主力雜兵」：不補自爆、遠程、有上限、湧怪的怪
      const beh = sim.data.enemies.get(s.enemy)?.behavior;
      if (!s.surge && s.max_alive == null && beh !== 'suicide' && beh !== 'ranged' && (!lastActive || (s.rate ?? 0) > (lastActive.rate ?? 0))) lastActive = s;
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
    const deficit = Math.max(0, (min || 0) - sim.enemies.count);
    this.topupAcc = Math.min((this.topupAcc || 0) + dt * (this.rules.topup_per_second ?? 8) * (bossOn ? 1 : deficit > 30 ? 1.6 : 1), 12);   // 第 6 輪：魔王戰不再加速補怪，讓玩家看清楚魔王的預警
    if (lastActive) this.lastTopup = lastActive;
    const src = lastActive || this.lastTopup;   // 串流剛好空檔（例如魔王戰）也照樣補，用最近一段的怪
    if (min && src && sim.enemies.count < min) {
      while (sim.enemies.count < min && this.topupAcc >= 1) { this.topupAcc -= 1; if (!sim.spawnEnemy(src.enemy, { hpMul: this.hp(src), xpMul: src.xpMul ?? 1, pattern: 'front_arc' })) break; }
    }

    // 防平淡：魔王前任何 28 秒內都沒有特殊事件（精英／事件／湧怪／寶箱），就來一小股怪群
    if (this.lastSpecial == null) this.lastSpecial = 0;
    if (t > 20 && t < this.bossTime - 12 && t - this.lastSpecial > (this.rules.max_seconds_without_event ?? 28) && src) {
      this.lastSpecial = t;
      const n = 14, ang = sim.player.yaw + sim.rng.range(-1.2, 1.2);
      for (let i = 0; i < n; i++) sim.spawnEnemy(src.enemy, { hpMul: this.hp(src), xpMul: src.xpMul ?? 1, angle: ang + sim.rng.range(-0.35, 0.35), dist: sim.rng.range(18, 24), force: true });
      sim.bus.emit('wave:surge', { enemy: src.enemy, mini: true });
    }
    // 第一個寶箱保底：42 秒還沒開過寶箱、地上也沒有寶箱 → 前方掉一個銅寶箱
    if (!this.firstChestGiven && t > 42) {
      this.firstChestGiven = true;
      if (!sim.stats.chestsOpened && !sim.gems.active.some((g) => g.kind === 'chest')) { const p = sim.player; sim.dropGem(p.x - Math.sin(p.yaw) * 5, p.z - Math.cos(p.yaw) * 5, 0, 'chest', { source: 'event', quality: 'bronze' }); sim.bus.emit('event:chest', { reason: 'first' }); }
    }
    for (const e of this.singles) {
      if (e.done || t < e.t) continue;
      e.done = true;
      if (e.type !== 'clear_field' && e.type !== 'squad') this.lastSpecial = t;
      if (e.type === 'elite' || e.type === 'boss') {
        let dist = e.type === 'boss' ? 15 : sim.data.enemies.get(e.enemy)?.behavior === 'wander' ? 12 : 20, angle = sim.player.yaw + sim.rng.range(-0.25, 0.25);
        if (e.type === 'boss') {
          // 魔王一定出現在玩家視野正前方 9～15m；前方是場地邊界就縮短距離，再不行才改到場地中央方向
          const p = sim.player, inside = (d) => Math.hypot(p.x - Math.sin(angle) * d, p.z - Math.cos(angle) * d) < sim.arena - 3;
          while (dist > 9 && !inside(dist)) dist -= 1;
          if (!inside(dist)) { angle = Math.atan2(p.x, p.z); dist = 12; }
          sim.introHold = sim.time + 2.2;   // 登場 2.2 秒內不跳升級選卡、不出其他提示
          for (const z of sim.zones.active) if (z.kind === 'defend' && !z.done) { z.done = true; z.life = z.t; }   // 沒守完的據點事件收掉
        }
        const m = sim.spawnEnemy(e.enemy, { hpMul: this.hp(e), force: true, angle, dist });
        // 設計部 v2.3 hp_scaling：魔王出場那一刻依玩家進化次數與等級縮放血量（新手的魔王戰不會磨太久）
        const hs = m?.def.hp_scaling;
        if (hs) {
          const lvo = hs.per_level_over || {}, mul = Math.min(hs.max_mul ?? 1, (hs.base_mul ?? 1) + (hs.per_evolution ?? 0) * sim.cards.evolved.size + (lvo.mul ?? 0) * Math.max(0, sim.player.level - (lvo.level ?? 0)));
          m.maxHp = Math.max(1, Math.round(m.maxHp * mul)); m.hp = m.maxHp; m.hpScale = mul;
        }
        if (m) { m.drops = e.drops || m.def.drops; sim.bus.emit(e.type === 'boss' ? 'boss:spawn' : 'elite:spawn', { id: m.id, enemy: e.enemy, name: m.def.name, x: m.x, z: m.z }); }
        if (m && e.type === 'boss' && sim.cfg.no_downtime_rules?.reward_pacing?.flush_on_boss_spawn) sim.later(2.5, () => { sim.flushPending = true; });   // 演出完：等到 10 秒硬下限就一次開完
        if (e.type === 'boss' && sim.cfg.pre_boss_heal) sim.healPlayer(sim.player.maxHp * sim.cfg.pre_boss_heal, { src: 'boss' });
      } else if (e.type === 'event') sim.spawnEvent(e.kind, e);
      else if (e.type === 'chest') { const p = sim.player; sim.dropGem(p.x - Math.sin(p.yaw) * 5, p.z - Math.cos(p.yaw) * 5, 0, 'chest', { source: e.reason || 'event', quality: e.quality || null }); sim.bus.emit('event:chest', { reason: e.reason, quality: e.quality }); }
      else if (e.type === 'clear_field') sim.clearField(e.keep ?? 20);
      else if (e.type === 'squad') this.squad(e);
    }
  }
  // v3.23 保證刷怪：一次刷 count 隻（不乘密度、不受 min_enemies／topup／場上上限影響，只看 max_alive）
  squad(e) {
    const sim = this.sim, p = sim.player;
    let n = e.count ?? 3;
    if (e.max_alive != null) n = Math.min(n, Math.max(0, e.max_alive - sim.enemies.active.filter((m) => m.type === e.enemy).length));
    if (n <= 0) return;
    const ring = e.pattern === 'ring', ang = p.yaw + (ring ? 0 : sim.rng.range(-0.6, 0.6)), D = 20, spread = e.spread ?? 6;
    let cx = p.x - Math.sin(ang) * D, cz = p.z - Math.cos(ang) * D;
    const r0 = Math.hypot(cx, cz), lim = Math.max(4, sim.arena - 3 - spread); if (r0 > lim) { cx *= lim / r0; cz *= lim / r0; }
    const ids = [];
    for (let i = 0; i < n; i++) {
      const o = ring ? { angle: p.yaw + i / n * Math.PI * 2, dist: D } : (() => { const a = i / n * Math.PI * 2 + sim.rng.range(-0.4, 0.4), r = spread * (0.5 + 0.5 * sim.rng.next()); return { x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r }; })();
      const m = sim.spawnEnemy(e.enemy, { hpMul: this.hp(e), xpMul: e.xpMul ?? 1, force: true, ...o });
      if (m) ids.push(m.id);
    }
    sim.bus.emit('wave:squad', { enemy: e.enemy, count: ids.length });
    if (ids.length) sim.trackSquad(ids);   // v3.32 squad_clear：整隊清光多送一次選卡
  }
}
