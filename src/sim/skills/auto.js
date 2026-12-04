// 自動技能（倖存者式的主體）：拿到卡就自動運作。behavior 對應 cards.json 的 weapon.behavior。
export const AUTO_WEAPONS = {
  // 環繞光球
  orbit: {
    update(sim, w, dt) {
      const st = w.stats, p = sim.player, n = Math.max(1, Math.round(st.count || 1)), R = (st.radius || 3);
      w.t += dt * (st.speed || 2.5);
      w.positions = w.positions || [];
      w.positions.length = n;
      for (let i = 0; i < n; i++) {
        const a = w.t + i / n * Math.PI * 2, x = p.x + Math.cos(a) * R, z = p.z + Math.sin(a) * R;
        w.positions[i] = { x, z };
        sim.grid.query(x, z, (st.size || 0.7) + 2, (e) => {
          if (Math.hypot(e.x - x, e.z - z) > (st.size || 0.7) + e.r) return;
          const last = w.hitT.get(e.id) || -9;
          if (sim.time - last < (st.hit_interval || 0.5)) return;
          w.hitT.set(e.id, sim.time);
          sim.damageEnemy(e, st.damage, { skill: w.id, kx: (e.x - p.x) * 0.8, kz: (e.z - p.z) * 0.8 });
        });
      }
      if (w.hitT.size > 400) w.hitT.clear();
    },
  },
  // 腳下光環
  aura: {
    update(sim, w, dt) {
      const st = w.stats, p = sim.player, R = (st.radius || 3);
      w.radius = R; w.cd -= dt;
      if (st.slow) sim.grid.query(p.x, p.z, R + 2, (e) => { if (Math.hypot(e.x - p.x, e.z - p.z) < R + e.r) { e.slow = Math.max(e.slow, st.slow); e.slowT = 0.2; } });
      if (w.cd <= 0) { w.cd = st.hit_interval || 0.6; sim.damageArea(p.x, p.z, R, st.damage, { skill: w.id, knock: 1.5, noCrit: true }); }
    },
  },
  // 小精靈追蹤彈
  homing: {
    update(sim, w, dt) {
      const st = w.stats, p = sim.player;
      w.cd -= dt;
      if (w.cd > 0) return;
      w.cd = Math.max(0.15, st.cooldown || 1.2);
      const n = Math.max(1, Math.round(st.count || 1));
      for (let i = 0; i < n; i++) {
        const t = sim.nearestEnemy(p.x, p.z, st.range || 24);
        if (!t) return;
        const a = sim.rng.range(0, Math.PI * 2), sp = st.speed || 15;
        sim.spawnProjectile({ skill: w.id, x: p.x, z: p.z, y: 2.2, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, damage: st.damage, size: 0.4, homing: 6, target: t, life: 3 });
      }
    },
  },
  // 雷雲
  storm: {
    update(sim, w, dt) {
      const st = w.stats, p = sim.player;
      w.cd -= dt;
      if (w.cd > 0) return;
      w.cd = Math.max(0.2, st.cooldown || 1.5);
      const cands = sim.enemies.active.filter((e) => Math.hypot(e.x - p.x, e.z - p.z) < (st.range || 14));
      for (let i = 0; i < Math.round(st.count || 1) && cands.length; i++) {
        const e = cands.splice(Math.floor(sim.rng.next() * cands.length), 1)[0];
        sim.damageArea(e.x, e.z, (st.radius || 1.8), st.damage, { skill: w.id, knock: 2 });
        sim.bus.emit('fx:lightning', { points: [{ x: e.x, z: e.z }], small: true });
      }
    },
  },
  // 寒氣爆發：定時向外爆開，傷害＋減速
  nova: {
    update(sim, w, dt) {
      const st = w.stats, p = sim.player; w.cd -= dt;
      if (w.cd > 0) return;
      w.cd = Math.max(0.5, st.cooldown || 5);
      const R = st.radius || 6;
      sim.grid.query(p.x, p.z, R + 2, (e) => { if (Math.hypot(e.x - p.x, e.z - p.z) < R + e.r) { e.slow = Math.max(e.slow, st.slow || 0.4); e.slowT = st.slow_time || 2; } });
      sim.damageArea(p.x, p.z, R, st.damage, { skill: w.id, knock: 6 });
      sim.bus.emit('fx:nova', { x: p.x, z: p.z, r: R });
    },
  },
  // 迴旋刃：往面向丟出，飛到 range 後折返，來回貫穿
  boomerang: {
    update(sim, w, dt) {
      const st = w.stats, p = sim.player; w.cd -= dt;
      if (w.cd > 0) return;
      w.cd = Math.max(0.4, st.cooldown || 2.2);
      const n = Math.max(1, Math.round(st.count || 1)), t = sim.autoTarget(st.range || 14);
      const base = t ? Math.atan2(t.x - p.x, t.z - p.z) : Math.atan2(-Math.sin(p.yaw), -Math.cos(p.yaw));
      for (let i = 0; i < n; i++) {
        const a = base + (i - (n - 1) / 2) * 0.5, sp = 16;
        sim.spawnProjectile({ skill: w.id, x: p.x, z: p.z, y: 1.1, vx: Math.sin(a) * sp, vz: Math.cos(a) * sp, damage: st.damage, size: 0.8, pierce: 999, life: 3, maxDist: (st.range || 14) * 2, boomerang: true, turnAt: st.range || 14, knock: 4 });
      }
    },
  },
  // 結界：定時生成擋一次傷害的護盾，破掉時震開周圍
  guard: {
    update(sim, w, dt) {
      const st = w.stats, p = sim.player;
      if (p.shield) return;
      w.cd -= dt;
      if (w.cd > 0) return;
      w.cd = st.cooldown || 10;
      p.shield = { damage: st.burst_damage || 26, radius: st.burst_radius || 4, knock: st.knockback || 8, skill: w.id };
      sim.bus.emit('player:shield', { on: true });
    },
  },
};
// 註：全域修正器（無 target，例如屬性卡「擴散法典」radius +10%）已在 computeStats 時套進 w.stats，這裡不用再乘。
