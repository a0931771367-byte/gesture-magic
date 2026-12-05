// 怪物行為：chase 追擊、ranged 保持距離射擊（有預警）、charger 蓄力衝撞、suicide 自爆、flee 逃跑（寶藏小鬼）、boss（依 phases 用 skills）
import { PLAYER_RADIUS } from './sim.js';

export function updateEnemyAI(sim, dt) {
  const p = sim.player;
  sim.enemies.forEach((e) => {
    e.anim += dt; e.flash = Math.max(0, e.flash - dt); e.age = (e.age || 0) + dt;
    if (e.markT > 0) e.markT -= dt;
    if (e.poisonT > 0) {   // 中毒：每秒 poisonDps × 層數，0.5 秒結算一次
      e.poisonT -= dt; e.poisonAcc += dt;
      if (e.poisonAcc >= 0.5) { e.poisonAcc -= 0.5; sim.damageEnemy(e, e.poisonDps * e.poisonStacks * 0.5, { skill: 'poison', noCrit: true }); if (!e.alive || e.dying) return; }
      if (e.poisonT <= 0) e.poisonStacks = 0;
    }
    e.x += e.kx * dt; e.z += e.kz * dt; e.kx *= Math.max(0, 1 - dt * 8); e.kz *= Math.max(0, 1 - dt * 8);
    if (e.def.despawn_after && e.age > e.def.despawn_after) {
      if (e.drops?.chest) sim.dropGem(e.x, e.z, 0, 'chest', { source: 'elite', quality: e.drops.quality || 'bronze' });   // 寶藏小鬼逃走也留下寶箱
      sim.bus.emit('enemy:vanish', { id: e.id, type: e.type, x: e.x, y: e.y, z: e.z, escaped: true }); sim.enemies.release(e); return; }
    if (e.frozen > 0) { e.frozen -= dt; return; }
    if (e.slowT > 0) e.slowT -= dt; else e.slow = 0;
    const dx = p.x - e.x, dz = p.z - e.z, d = Math.hypot(dx, dz) || 0.001, nx = dx / d, nz = dz / d;
    let sp = e.speed * (1 - e.slow), mx = nx, mz = nz;
    const r = (BEHAVIOR[e.def.behavior] || BEHAVIOR.chase)(sim, e, dt, d, nx, nz);
    if (!e.alive) return;                         // 自爆等行為可能已移除自己
    if (r) { mx = r.mx; mz = r.mz; sp = r.sp * (1 - e.slow); }
    let sx = 0, sz = 0;
    sim.grid.query(e.x, e.z, e.r + 1.5, (o) => {
      if (o === e) return;
      const ox = e.x - o.x, oz = e.z - o.z, od = Math.hypot(ox, oz), min = e.r + o.r;
      if (od < min && od > 0.0001) { const k = (min - od) / min; sx += ox / od * k; sz += oz / od * k; }
    });
    e.x += (mx * sp + sx * 3) * dt; e.z += (mz * sp + sz * 3) * dt;
    // 大型敵人（魔王、精英、守關者）不能和鏡頭重疊：身體邊緣至少離玩家 0.6m
    if (e.boss || e.elite || e.r >= 1.2) {
      const qx = e.x - p.x, qz = e.z - p.z, qd = Math.hypot(qx, qz) || 0.001, min = e.r + PLAYER_RADIUS + 0.6;
      if (qd < min) { e.x = p.x + qx / qd * min; e.z = p.z + qz / qd * min; }
    }
    const ar = Math.hypot(e.x, e.z), lim = sim.arena - 0.5;
    if (ar > lim) { e.x *= lim / ar; e.z *= lim / ar; }
    if (e.dmg > 0 && d < e.r + PLAYER_RADIUS + (e.boss || e.elite || e.r >= 1.2 ? 0.75 : 0.15)) sim.hurtPlayer(e.state === 'dash' ? (e.def.dash_damage ?? e.dmg) : e.dmg, { x: e.x, z: e.z });
  });
}

const BEHAVIOR = {
  chase() { return null; },
  ranged(sim, e, dt, d, nx, nz) {
    const range = e.def.range ?? 12;
    e.shotT -= dt;
    if (e.state === 'aim') {   // 出手前預警
      e.timer -= dt;
      if (e.timer <= 0) {
        e.state = 'walk'; const sp = e.def.shot_speed ?? 10;
        sim.spawnProjectile({ owner: 'enemy', x: e.x, z: e.z, y: 1.2, vx: nx * sp, vz: nz * sp, damage: Math.round((e.def.shot_damage ?? e.dmg) * (sim.stage.damageMul ?? 1)), size: 0.45, life: 4, skill: 'enemy_shot' });
        sim.bus.emit('enemy:shoot', { id: e.id, x: e.x, z: e.z });
      }
      return { mx: 0, mz: 0, sp: 0 };
    }
    if (e.shotT <= 0 && d < range + 4) { e.shotT = e.def.shot_cooldown ?? 2.5; e.state = 'aim'; e.timer = e.def.telegraph ?? 0.5; sim.bus.emit('enemy:windup', { id: e.id, x: e.x, z: e.z, kind: 'shot' }); }
    if (d < range * 0.7) return { mx: -nx, mz: -nz, sp: e.speed * 0.6 };
    if (d < range) return { mx: -nz, mz: nx, sp: e.speed * 0.4 };
    return null;
  },
  charger(sim, e, dt, d, nx, nz) {
    e.timer -= dt;
    if (e.state === 'walk') {
      if (d < (e.def.charge_range ?? 10) && e.timer <= 0) { e.state = 'windup'; e.timer = e.def.windup ?? 0.7; e.dirX = nx; e.dirZ = nz; sim.bus.emit('enemy:windup', { id: e.id, x: e.x, z: e.z, kind: 'dash' }); }
      return null;
    }
    if (e.state === 'windup') { if (e.timer <= 0) { e.state = 'dash'; e.timer = 0.9; } return { mx: 0, mz: 0, sp: 0 }; }
    if (e.state === 'dash') { if (e.timer <= 0) { e.state = 'walk'; e.timer = e.def.charge_cooldown ?? 2.5; } return { mx: e.dirX, mz: e.dirZ, sp: e.def.charge_speed ?? 12 }; }
    return null;
  },
  suicide(sim, e, dt, d) {
    if (e.state === 'fuse') {
      e.timer -= dt;
      if (e.timer <= 0) {
        const R = e.def.blast_radius ?? 2.5, p = sim.player;
        if (Math.hypot(p.x - e.x, p.z - e.z) < R + 0.5) sim.hurtPlayer(e.def.blast_damage ?? 15, { x: e.x, z: e.z });
        sim.bus.emit('fx:explode', { x: e.x, y: 0.8, z: e.z, r: R, skill: 'enemy_blast' });
        sim.bus.emit('enemy:vanish', { id: e.id, type: e.type, x: e.x, y: e.y, z: e.z, exploded: true });
        sim.enemies.release(e);
        return null;
      }
      return { mx: 0, mz: 0, sp: 0 };
    }
    if (d < (e.def.blast_radius ?? 2.5) * 0.7) { e.state = 'fuse'; e.timer = Math.max(0.8, e.def.fuse ?? 0.8);   // 引信至少 0.8 秒，地面同時出現爆炸範圍圈
      sim.bus.emit('enemy:windup', { id: e.id, x: e.x, z: e.z, kind: 'fuse' }); }
    return null;
  },
  // 迷路的寶藏小鬼：慢慢亂走、不逃跑
  wander(sim, e, dt) {
    e.timer -= dt;
    if (e.timer <= 0) { e.timer = sim.rng.range(1.2, 2.5); const a = sim.rng.range(0, Math.PI * 2); e.dirX = Math.cos(a); e.dirZ = Math.sin(a); }
    return { mx: e.dirX, mz: e.dirZ, sp: e.speed, noContact: true };
  },
  flee(sim, e, dt, d, nx, nz) { return { mx: -nx * 0.9 + -nz * 0.4, mz: -nz * 0.9 + nx * 0.4, sp: e.speed }; },
  boss(sim, e, dt, d, nx, nz) {
    const def = e.def, phases = def.phases || [{ until_hp: 0, skills: Object.keys(def.skills || {}) }];
    const hpk = e.hp / e.maxHp;
    let pi = phases.findIndex((ph) => hpk >= (ph.until_hp ?? 0)); if (pi < 0) pi = phases.length - 1;
    if (pi !== e.phase) {
      e.phase = pi; sim.bus.emit('boss:phase', { id: e.id, phase: pi });
      for (const k of phases[pi].skills || []) { const sk = def.skills?.[k]; if (sk?.once && !e.usedOnce[k]) { e.usedOnce[k] = true; bossSkill(sim, e, k, sk, nx, nz); } }
    }
    const ph = phases[pi];
    // 設計部 v2.0 phase_overrides：各階段定時召喚主題小怪；enrage_after 秒（從登場算）後狂暴
    const po = def.phase_overrides?.[pi];
    if (po?.summon) {
      e.summonAcc += dt;
      if (e.summonAcc >= (po.summon.interval || 8)) {
        e.summonAcc = 0;
        const n = po.summon.count || 6;
        for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + sim.rng.next(); sim.spawnEnemy(po.summon.enemy, { x: e.x + Math.cos(a) * (e.r + 2.5), z: e.z + Math.sin(a) * (e.r + 2.5), hpMul: sim.stage.hpMul ?? 1 }); }
        sim.bus.emit('boss:summon', { id: e.id, enemy: po.summon.enemy, count: n });
      }
    }
    if (!e.enraged && hpk < (def.enrage_hp ?? 0.3)) { e.enraged = true; e.dmg *= 1.4; e.speed *= 1.3; sim.bus.emit('boss:enrage', { id: e.id, reason: 'hp' }); }   // 血量 30% 狂暴：短魔王戰也看得到
    if (def.fatigue && !e.fatigued && e.age > (def.fatigue.start ?? 60)) { e.fatigued = true; sim.bus.emit('boss:fatigue', { id: e.id, text: def.fatigue.show_ui }); }
    // 設計部 v3.13 bleed：魔王戰開打 bleed_start 秒後魔王每秒自己掉 bleed_pct_per_sec 最大血量（不受掉血上限、不吃倍率），每 0.5 秒結算一次
    const fb = def.fatigue;
    if (fb?.bleed_pct_per_sec && e.age > (fb.bleed_start ?? 40) && !e.dying && sim.victoryAt == null) {
      e.bleedAcc = (e.bleedAcc || 0) + e.maxHp * fb.bleed_pct_per_sec * dt;
      if (e.bleedAcc >= e.maxHp * fb.bleed_pct_per_sec * 0.5) {
        const a2 = Math.round(e.bleedAcc); e.bleedAcc = 0; e.hp -= a2; sim.stats.damage += a2;
        sim.bus.emit('enemy:hit', { id: e.id, x: e.x, y: e.y, z: e.z, amount: a2, crit: false, skill: 'bleed', elite: true });
        if (!e.halfDone && e.hp > 0 && e.hp <= e.maxHp * 0.5) { e.halfDone = true; sim.bus.emit('boss:half', { id: e.id, enemy: e.type }); }
        if (e.hp <= 0) { sim.killEnemy(e, { skill: 'bleed' }); return { mx: 0, mz: 0, sp: 0 }; }
      }
    }
    if (def.enrage_after && !e.enraged && e.age > def.enrage_after) { e.enraged = true; e.dmg *= 1.5; e.speed *= 1.35; sim.bus.emit('boss:enrage', { id: e.id }); }
    if (e.state === 'dash') { e.timer -= dt; if (e.timer <= 0) e.state = 'walk'; return { mx: e.dirX, mz: e.dirZ, sp: e.dashSpeed || 16 }; }
    if (e.state === 'windup') { e.timer -= dt; if (e.timer <= 0) { e.state = 'dash'; e.timer = 0.8; } return { mx: 0, mz: 0, sp: 0 }; }
    for (const k of ph.skills || []) {
      const sk = def.skills?.[k]; if (!sk || sk.once) continue;
      e.skillT[k] = (e.skillT[k] ?? (sk.cooldown || 6) * 0.5) - dt;
      if (e.skillT[k] <= 0) { e.skillT[k] = (sk.cooldown || 6) * (e.enraged ? 0.6 : 1); bossSkill(sim, e, k, sk, nx, nz); break; }
    }
    // 沒有技能資料時的通用攻擊（舊格式）
    if (!def.skills && def.shot_cooldown) { e.shotT -= dt; if (e.shotT <= 0) { e.shotT = def.shot_cooldown; bossSkill(sim, e, 'ring', { count: 12, speed: def.shot_speed ?? 9, damage: e.dmg * 0.5 }, nx, nz); } }
    return { mx: nx, mz: nz, sp: e.speed * (ph.speed_mul ?? 1) };
  },
};

// 魔王技能：依名稱分類成幾種通用招式（之後關卡部加新魔王時沿用）
function bossSkill(sim, e, key, sk, nx, nz) {
  const p = sim.player, k = key.toLowerCase();
  const telegraph = sk.telegraph ?? 1.0;
  if (k.includes('summon') || k.startsWith('split') || (sk.spawn && sk.count)) {
    const n = sk.count || 6;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; sim.spawnEnemy(sk.spawn || 'slime', { x: e.x + Math.cos(a) * (e.r + 2), z: e.z + Math.sin(a) * (e.r + 2), force: true }); }
  } else if (k.includes('slam')) {
    // 跳砸：落在玩家面前（朝魔王的方向），落點離玩家至少「魔王半徑＋1.5m」——身體不會壓到鏡頭，玩家在圈邊有 1 秒可以退出
    let tx = e.x, tz = e.z;
    if (k.includes('jump')) { const dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz) || 1, L = Math.max(3.5, e.r + PLAYER_RADIUS + 1.5); tx = p.x + dx / d * L; tz = p.z + dz / d * L; }
    sim.spawnZone({ kind: 'hazard', x: tx, z: tz, r: sk.radius ?? 5, delay: telegraph, damage: sk.damage ?? 20, life: telegraph + 0.05, moveBoss: k.includes('jump') ? e : null });
  } else if (k.includes('rain')) {
    for (let i = 0; i < (sk.count || 6); i++) sim.spawnZone({ kind: 'hazard', x: p.x + sim.rng.range(-7, 7), z: p.z + sim.rng.range(-7, 7), r: sk.radius ?? 2.5, delay: telegraph + i * 0.08, damage: sk.damage ?? 10, life: telegraph + i * 0.08 + 0.05 });
  } else if (k.includes('line') || k.includes('wave') && sk.speed == null) {
    const L = sk.length ?? 20;
    for (let i = 1; i <= 6; i++) sim.spawnZone({ kind: 'hazard', x: e.x + nx * L * i / 6, z: e.z + nz * L * i / 6, r: (sk.width ?? 2) * 0.8, delay: telegraph, damage: sk.damage ?? 20, life: telegraph + 0.05, group: e.id + key });
  } else if (k.includes('ring') || k.includes('orbs')) {
    const n = sk.count || 12, sp = sk.speed ?? 8, off = sim.rng.next();
    for (let i = 0; i < n; i++) { const a = (i + off) / n * Math.PI * 2; sim.spawnProjectile({ owner: 'enemy', x: e.x, z: e.z, y: 1.5, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, damage: sk.damage ?? 10, size: 0.6, life: 6, skill: 'boss_shot' }); }
  } else if (k.includes('wave')) {
    const sp = sk.speed ?? 12;
    for (const a of [-0.25, 0, 0.25]) { const c = Math.cos(a), s = Math.sin(a); sim.spawnProjectile({ owner: 'enemy', x: e.x, z: e.z, y: 1.2, vx: (nx * c - nz * s) * sp, vz: (nx * s + nz * c) * sp, damage: sk.damage ?? 15, size: 0.9, life: 4, skill: 'boss_shot' }); }
  } else if (k.includes('charge') || k.includes('dive')) {
    e.state = 'windup'; e.timer = sk.windup ?? 1; e.dirX = nx; e.dirZ = nz; e.dashSpeed = sk.dash_speed ?? 16;
    sim.bus.emit('enemy:windup', { id: e.id, x: e.x, z: e.z, kind: 'dash' });
  } else return;   // 尚未實作的特殊技能（vine_wall、sandstorm、beam…）先略過
  sim.bus.emit('boss:attack', { id: e.id, kind: key, telegraph });
}
