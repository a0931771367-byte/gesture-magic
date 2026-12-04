// 波次導演：照 waves.json 的時間軸生怪。
//   串流事件 { t:[開始,結束], enemy, rate(每秒), hpMul, pattern: front_arc|ring|burst }
//   單次事件 { t: 秒, type: elite|boss|event, enemy?, kind?, hpMul? }
export class Director {
  constructor(sim, stage) {
    this.sim = sim; this.stage = stage;
    this.streams = []; this.singles = [];
    for (const ev of stage.events || []) {
      if (Array.isArray(ev.t)) this.streams.push({ ...ev, acc: 0 });
      else this.singles.push({ ...ev, done: false });
    }
    this.singles.sort((a, b) => a.t - b.t);
    this.hasBoss = this.singles.some((e) => e.type === 'boss');
  }
  update(dt, t) {
    const sim = this.sim;
    for (const s of this.streams) {
      if (t < s.t[0] || t >= s.t[1]) continue;
      s.acc += s.rate * dt;
      if (s.pattern === 'burst') {
        // burst：在前方某個方向一次湧出一群
        if (s.acc >= 1 && !s.fired) {
          s.fired = true;
          const n = Math.round(s.rate * (s.t[1] - s.t[0]));
          const ang = sim.player.yaw + sim.rng.range(-0.9, 0.9);
          for (let i = 0; i < n; i++) sim.spawnEnemy(s.enemy, { hpMul: s.hpMul, angle: ang + sim.rng.range(-0.35, 0.35), dist: sim.rng.range(22, 28) });
        }
        continue;
      }
      while (s.acc >= 1) {
        s.acc -= 1;
        if (sim.enemies.count >= sim.maxEnemies) { s.acc = 0; break; }
        sim.spawnEnemy(s.enemy, { hpMul: s.hpMul, pattern: s.pattern });
      }
    }
    for (const e of this.singles) {
      if (e.done || t < e.t) continue;
      e.done = true;
      if (e.type === 'elite' || e.type === 'boss') {
        const m = sim.spawnEnemy(e.enemy, { hpMul: e.hpMul, force: true, angle: sim.player.yaw + sim.rng.range(-0.5, 0.5), dist: 24 });
        if (m) sim.bus.emit(e.type === 'boss' ? 'boss:spawn' : 'elite:spawn', { id: m.id, enemy: e.enemy, name: m.def.name });
      } else if (e.type === 'event') sim.spawnEvent(e.kind, e);
    }
  }
}
