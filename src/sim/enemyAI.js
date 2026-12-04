// 怪物行為：chase（追擊）、ranged（保持距離射擊）、charger（蓄力衝撞）、boss（追擊＋彈幕＋召喚）
import { PLAYER_RADIUS } from './sim.js';

export function updateEnemyAI(sim, dt) {
  const p = sim.player;
  sim.enemies.forEach((e) => {
    e.anim += dt; e.flash = Math.max(0, e.flash - dt);
    // 擊退衰減
    e.x += e.kx * dt; e.z += e.kz * dt; e.kx *= Math.max(0, 1 - dt * 8); e.kz *= Math.max(0, 1 - dt * 8);
    if (e.frozen > 0) { e.frozen -= dt; return; }
    if (e.slowT > 0) e.slowT -= dt; else e.slow = 0;
    const dx = p.x - e.x, dz = p.z - e.z, d = Math.hypot(dx, dz) || 0.001, nx = dx / d, nz = dz / d;
    let sp = e.speed * (1 - e.slow), mx = nx, mz = nz;
    const B = BEHAVIOR[e.def.behavior] || BEHAVIOR.chase;
    const r = B(sim, e, dt, d, nx, nz);
    if (r) { mx = r.mx; mz = r.mz; sp = r.sp * (1 - e.slow); }
    // 分離：和附近的怪互推，避免疊成一團
    let sx = 0, sz = 0;
    sim.grid.query(e.x, e.z, e.r + 1.5, (o) => {
      if (o === e) return;
      const ox = e.x - o.x, oz = e.z - o.z, od = Math.hypot(ox, oz), min = e.r + o.r;
      if (od < min && od > 0.0001) { const k = (min - od) / min; sx += ox / od * k; sz += oz / od * k; }
    });
    e.x += (mx * sp + sx * 3) * dt; e.z += (mz * sp + sz * 3) * dt;
    const ar = Math.hypot(e.x, e.z), lim = sim.arena - 0.5;
    if (ar > lim) { e.x *= lim / ar; e.z *= lim / ar; }
    // 接觸傷害
    if (d < e.r + PLAYER_RADIUS + 0.15 && (!e.def.fly || true)) sim.hurtPlayer(e.dmg, { x: e.x, z: e.z });
  });
}

const BEHAVIOR = {
  chase() { return null; },
  ranged(sim, e, dt, d, nx, nz) {
    const range = e.def.range ?? 12;
    e.shotT -= dt;
    if (e.shotT <= 0 && d < range + 4) {
      e.shotT = e.def.shot_cooldown ?? 2.5;
      const sp = e.def.shot_speed ?? 10;
      sim.spawnProjectile({ owner: 'enemy', x: e.x, z: e.z, y: 1.2, vx: nx * sp, vz: nz * sp, damage: e.dmg, size: 0.45, life: 4, skill: 'enemy_shot' });
      sim.bus.emit('enemy:shoot', { id: e.id, x: e.x, z: e.z });
    }
    if (d < range * 0.7) return { mx: -nx, mz: -nz, sp: e.speed * 0.6 };     // 太近就退
    if (d < range) return { mx: -nz, mz: nx, sp: e.speed * 0.4 };            // 範圍內橫移
    return null;
  },
  charger(sim, e, dt, d, nx, nz) {
    e.timer -= dt;
    if (e.state === 'walk') {
      if (d < (e.def.charge_range ?? 10) && e.timer <= 0) { e.state = 'windup'; e.timer = 0.7; e.dirX = nx; e.dirZ = nz; sim.bus.emit('enemy:windup', { id: e.id, x: e.x, z: e.z }); }
      return null;
    }
    if (e.state === 'windup') { if (e.timer <= 0) { e.state = 'dash'; e.timer = 0.9; } return { mx: 0, mz: 0, sp: 0 }; }
    if (e.state === 'dash') { if (e.timer <= 0) { e.state = 'walk'; e.timer = 2.2; } return { mx: e.dirX, mz: e.dirZ, sp: e.def.charge_speed ?? 12 }; }
    return null;
  },
  boss(sim, e, dt, d, nx, nz) {
    e.shotT -= dt; e.summonT -= dt;
    if (e.shotT <= 0) {
      e.shotT = (e.def.shot_cooldown ?? 3) * (e.hp < e.maxHp * 0.5 ? 0.7 : 1);
      const n = e.hp < e.maxHp * 0.5 ? 16 : 10, sp = e.def.shot_speed ?? 9, off = sim.rng.range(0, 1);
      for (let i = 0; i < n; i++) {
        const a = (i + off) / n * Math.PI * 2;
        sim.spawnProjectile({ owner: 'enemy', x: e.x, z: e.z, y: 1.5, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, damage: Math.round(e.dmg * 0.5), size: 0.6, life: 5, skill: 'boss_shot' });
      }
      sim.bus.emit('boss:attack', { id: e.id, kind: 'ring' });
    }
    if (e.summonT <= 0 && e.def.summon) {
      e.summonT = 9;
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; sim.spawnEnemy(e.def.summon, { x: e.x + Math.cos(a) * 4, z: e.z + Math.sin(a) * 4, force: true, hpMul: 1.5 }); }
      sim.bus.emit('boss:attack', { id: e.id, kind: 'summon' });
    }
    return null;
  },
};
