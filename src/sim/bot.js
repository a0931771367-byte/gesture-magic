// 自動遊玩機器人：測試部用來「不用真人」跑完整局。輸出跟鍵盤／手勢同形狀的指令。
// 策略：遠離最近的怪群、靠近寶石、對最近的怪出招、選卡選第 1 張（或偏好清單）。
export function createBot(sim, opts = {}) {
  const { prefer = [] } = opts;
  let t = 0, castIdx = 0; const lastShot = {}, nextPower = {};
  return {
    // 回傳這一步的 move 與要施放的 cast（交給 sim 或 commandBus）
    think(dt) {
      t += dt;
      const p = sim.player;
      const cmds = [];
      if (sim.state === 'levelup' && sim.choice) {
        const opts = sim.choice.options;
        // 像真人一樣：優先拿「進化素材」，其次偏好清單
        let idx = opts.findIndex((o) => sim.cards.evoPath?.().has(o.id));
        if (idx < 0) idx = opts.findIndex((o) => prefer.includes(o.id));
        cmds.push({ type: 'choose', index: idx >= 0 ? idx + 1 : 1, source: 'bot' });
        return { move: { forward: 0, strafe: 0, turn: 0 }, cmds };
      }
      // 威脅向量
      // 近身職業（牧師聖光環以自己為中心）：讓怪靠近到招式範圍內，只閃魔王和真的貼身的怪
      const holy = sim.skills.get('holy'), keep = holy ? Math.max(2.5, (holy.stats.radius || 6) * 0.55) : 9;
      let ax = 0, az = 0;
      for (const e of sim.enemies.active) {
        const dx = p.x - e.x, dz = p.z - e.z, d = Math.hypot(dx, dz), R = e.boss ? 9 : keep;
        if (d < R) { const w = (R - d) / R * (e.boss ? 3 : 1); ax += dx / (d || 1) * w; az += dz / (d || 1) * w; }
      }
      // 寶石吸引
      let g = null, gd = 22;
      for (const o of sim.gems.active) { const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < gd) { gd = d; g = o; } }
      if (g) { const w = len0(ax, az) < 1.2 ? 1.6 : 0.7; ax += (g.x - p.x) / gd * w; az += (g.z - p.z) / gd * w; }
      // 留在場地中央附近
      const r = Math.hypot(p.x, p.z); if (r > sim.arena * 0.6) { const w = r > sim.arena - 8 ? 1.2 + (r - (sim.arena - 8)) * 0.6 : 1.2; ax -= p.x / r * w; az -= p.z / r * w; }
      // 寶箱、升級球、守護據點：真人一定會去拿／去站
      for (const o of sim.gems.active) if (o.kind === 'chest' || o.kind === 'level') { const d = Math.hypot(o.x - p.x, o.z - p.z) || 1; if (d < 30) { ax += (o.x - p.x) / d * 2.2; az += (o.z - p.z) / d * 2.2; } }
      for (const z of sim.zones.active) if (z.kind === 'defend' && !z.done) { const d = Math.hypot(z.x - p.x, z.z - p.z) || 1; const w = d > z.r * 0.6 ? 3 : 0; ax += (z.x - p.x) / d * w; az += (z.z - p.z) / d * w; }
      // 祭壇
      for (const z of sim.zones.active) if (z.kind === 'altar' && p.hp < p.maxHp * 0.7) { const d = Math.hypot(z.x - p.x, z.z - p.z) || 1; ax += (z.x - p.x) / d * 2; az += (z.z - p.z) / d * 2; }
      // 面向最近的怪（轉向），移動用世界向量換算成 forward/strafe
      // 遠程怪會在 18m 外放風箏，只打最近的怪會被慢慢射死 → 每隔一招優先點掉 22m 內的遠程怪（像真人一樣）
      let tgt = sim.nearestEnemy(p.x, p.z, 40);
      if (castIdx % 2 === 0) {
        let rd = 22;
        for (const e of sim.enemies.active) if (e.def.behavior === 'ranged') { const d = Math.hypot(e.x - p.x, e.z - p.z); if (d < rd) { rd = d; tgt = e; } }
      }
      // opts.bossFocus：魔王在場、身邊 5 公尺內沒有怪時，優先打魔王（比較像真人）
      if (opts.bossFocus) { const b = sim.enemies.active.find((e) => e.boss && !e.dying); if (b && (!tgt || Math.hypot(tgt.x - p.x, tgt.z - p.z) > 5)) tgt = b; }
      let turn = 0;
      if (tgt) {
        const want = Math.atan2(-(tgt.x - p.x), -(tgt.z - p.z));
        let da = want - p.yaw; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
        turn = Math.max(-1, Math.min(1, -da * 2));
      }
      const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
      const len = Math.hypot(ax, az);
      const move = len > 0.05 ? { forward: (ax * fx + az * fz) / len, strafe: (ax * rx + az * rz) / len, turn } : { forward: 0, strafe: 0, turn };
      // 出招：輪流用所有可用招式
      const ids = [...sim.skills.keys()];
      for (let k = 0; k < ids.length; k++) {
        const id = ids[(castIdx + k) % ids.length], s = sim.skills.get(id);
        if (s.cd > 0) continue;
        if (s.stats.energy && p.energy < s.stats.energy) continue;
        if (!tgt) break;
        if (id === 'holy') { const near = sim.nearestEnemy(p.x, p.z, (s.stats.radius || 6) * 0.9); if (!near) continue; }
        // 蓄力招（弓箭手）：要真的「拉」滿 charge_time 才放，不能每 0.25 秒射一發金箭
        // opts.partialCharge = [lo, hi]：模擬真人半蓄就放（蓄到 lo–hi 隨機）
        let power = 1;
        if (s.stats.charge_time) {
          if (nextPower[id] == null) nextPower[id] = opts.partialCharge ? opts.partialCharge[0] + sim.rng.next() * (opts.partialCharge[1] - opts.partialCharge[0]) : 1;
          if (sim.time - (lastShot[id] ?? -9) < s.stats.charge_time * nextPower[id] + s.stats.cooldown) break;
          lastShot[id] = sim.time; power = nextPower[id]; nextPower[id] = null;
        }
        cmds.push({ type: 'cast', skill: id, target: { x: tgt.x, z: tgt.z }, enemyId: tgt.id, power, source: 'bot' });
        castIdx = (castIdx + k + 1) % ids.length;
        break;
      }
      return { move: { ...move, source: 'bot' }, cmds };
    },
  };
}
const len0 = (x, z) => Math.hypot(x, z);
