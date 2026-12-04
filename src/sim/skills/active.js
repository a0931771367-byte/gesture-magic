// 主動招：每個招式 id 一個實作。數值全部來自 classes.json 的 stats 套上修正器之後的最終值（st）。
// 新招式：在這裡加一個 key，classes.json 加對應 skills[].id 即可。
const ang = (x, z) => Math.atan2(x, z);

function aimDir(sim, target) {
  const p = sim.player, dx = target.x - p.x, dz = target.z - p.z, d = Math.hypot(dx, dz) || 1;
  return { dx: dx / d, dz: dz / d, d };
}
function muzzle(sim) { const p = sim.player; return { x: p.x - Math.sin(p.yaw) * 0.8 + Math.cos(p.yaw) * 0.5, z: p.z - Math.cos(p.yaw) * 0.8 - Math.sin(p.yaw) * 0.5 }; }
function rotate(dx, dz, a) { const c = Math.cos(a), s = Math.sin(a); return { dx: dx * c - dz * s, dz: dx * s + dz * c }; }

export const ACTIVE_SKILLS = {
  // 🔥 火球：飛行後爆炸；split_count＞0 時爆炸後分裂成小火球（每顆 split_damage 傷害）；burn_dps/burn_time 留下燃燒地面
  fire: {
    cast(sim, st, { target }) {
      const { dx, dz, d } = aimDir(sim, target), m = muzzle(sim), n = Math.max(1, Math.round(st.count || 1));
      for (let i = 0; i < n; i++) {
        const v = rotate(dx, dz, (i - (n - 1) / 2) * 0.16);
        sim.spawnProjectile({
          skill: 'fire', x: m.x, z: m.z, y: 1.1, vx: v.dx * (st.speed || 22), vz: v.dz * (st.speed || 22), damage: st.damage, radius: st.radius, size: 0.7,
          maxDist: Math.min(st.range || 40, Math.max(6, d + 1.5)), explodeOnEnd: true, knock: 8, life: 3,
          onExplode: (s, pr) => {
            if (st.burn_dps) s.spawnZone({ kind: 'burn', x: pr.x, z: pr.z, r: st.radius * 0.8, damage: Math.round(st.burn_dps * 0.5), tick: 0.5, life: st.burn_time || 3, skill: 'fire' });
            const k = Math.round(st.split_count || 0);
            for (let j = 0; j < k; j++) {
              const a = j / k * Math.PI * 2 + s.rng.next();
              s.spawnProjectile({ skill: 'fire', x: pr.x, z: pr.z, y: 1, vx: Math.cos(a) * 9, vz: Math.sin(a) * 9, damage: st.damage * (st.split_damage ?? 0.4), radius: st.radius * 0.45, size: 0.4, maxDist: 4.5, explodeOnEnd: true, knock: 4, life: 1 });
            }
          },
        });
      }
    },
  },
  // ⚡ 落雷：瞬間打落點最近的怪（單體高傷），chain 彈跳、chain_falloff 每跳保留比例、always_crit 必定暴擊
  lightning: {
    cast(sim, st, { target }) {
      let victim = target.enemy && target.enemy.alive ? target.enemy : sim.nearestEnemy(target.x, target.z, 5);
      const pts = [], hit = new Set(), crit = !!st.always_crit;
      let dmg = st.damage, x = target.x, z = target.z;
      if (victim) { x = victim.x; z = victim.z; }
      pts.push({ x, z });
      if (victim) { hit.add(victim.id); sim.damageEnemy(victim, dmg, { skill: 'lightning', alwaysCrit: crit }); }
      sim.damageArea(x, z, Math.max(1.2, st.radius || 0), Math.round(dmg * 0.25), { skill: 'lightning', knock: 3 });
      for (let i = 0; i < Math.round(st.chain || 0) && victim; i++) {
        const nx = sim.nearestEnemy(victim.x, victim.z, 8, (e) => !hit.has(e.id));
        if (!nx) break;
        dmg *= st.chain_falloff ?? 0.85; hit.add(nx.id); pts.push({ x: nx.x, z: nx.z });
        sim.damageEnemy(nx, dmg, { skill: 'lightning', alwaysCrit: crit }); victim = nx;
      }
      sim.bus.emit('fx:lightning', { points: pts });
    },
  },
  // 🌪️ 風刃：寬幅貫穿，count 可同時發多道
  wind: {
    cast(sim, st, { target }) {
      const { dx, dz } = aimDir(sim, target), m = muzzle(sim), n = Math.max(1, Math.round(st.count || 1));
      for (let i = 0; i < n; i++) {
        const v = rotate(dx, dz, (i - (n - 1) / 2) * 0.25);
        sim.spawnProjectile({ skill: 'wind', x: m.x, z: m.z, y: 1.2, vx: v.dx * st.speed, vz: v.dz * st.speed, damage: st.damage, size: Math.max(0.8, (st.width || 3) / 2), pierce: st.pierce ?? 99, maxDist: st.range || 40, knock: 9, life: 2, angle: ang(v.dx, v.dz) });
      }
    },
  },
  // 🧊 冰牆：在落點長出垂直視線的牆，凍住牆上的怪並阻擋
  ice: {
    cast(sim, st, { target }) {
      const p = sim.player, { dx, dz, d } = aimDir(sim, target);
      // 被包圍（3.5m 內 ≥2 隻）：改成貼身冰環——身邊的怪全部凍住並推開，牆立在正前方 2.5m
      // 貼身判定：3.5m 內 ≥2 隻，或最近一隻（身體邊緣）在 2.5m 內——大隻的怪單獨貼臉也算
      let close = 0, nearest = Infinity;
      sim.grid.query(p.x, p.z, 8, (e) => { const d = Math.hypot(e.x - p.x, e.z - p.z); if (d < 3.5 + e.r * 0.5) close++; nearest = Math.min(nearest, d - e.r); });
      const emergency = close >= 2 || nearest < 2.5;
      if (emergency) {
        const R = 4.8;
        sim.grid.query(p.x, p.z, R + 2, (e) => {
          const ex = e.x - p.x, ez = e.z - p.z, ed = Math.hypot(ex, ez) || 0.01; if (ed > R + e.r) return;
          e.frozen = Math.max(e.frozen, (st.freeze || 3) * (1 - (e.def.freeze_resist ?? (e.boss ? 0.75 : 0)))); e.frozenAmp = st.frozen_damage_taken || 0;
          if (!e.boss) { const push = Math.max(0, R - ed) + 0.5; e.x += ex / ed * push; e.z += ez / ed * push; }
          sim.damageEnemy(e, st.damage, { skill: 'ice', noCrit: true });
        });
        sim.bus.emit('fx:nova', { x: p.x, z: p.z, r: R, color: 0x9fe6ff });
      }
      const dist = emergency ? 2.5 : Math.max(6, Math.min(28, d));
      const x = p.x + dx * dist, z = p.z + dz * dist, w = st.length || st.width || 11;
      const angle = Math.atan2(dx, -dz);   // 牆的走向＝垂直視線
      const cs = Math.cos(angle), sn = Math.sin(angle);
      let frozen = 0;
      sim.grid.query(x, z, w / 2 + 4, (e) => {
        const ex = e.x - x, ez = e.z - z, along = ex * cs + ez * sn, across = -ex * sn + ez * cs;
        if (Math.abs(along) < w / 2 + e.r && Math.abs(across) < 3 + e.r) { e.frozen = Math.max(e.frozen, (st.freeze || 3) * (1 - (e.def.freeze_resist ?? (e.boss ? 0.75 : 0)))); e.frozenAmp = st.frozen_damage_taken || 0; frozen++; sim.damageEnemy(e, st.damage, { skill: 'ice', noCrit: true }); }
      });
      sim.spawnZone({ kind: 'icewall', x, z, w, angle, life: st.duration || 5, skill: 'ice' });
      sim.bus.emit('fx:ice', { x, z, w, angle, frozen });
    },
  },
  // ☄️ 隕石：大招，delay 秒後落地的超大範圍；meteor_count 多顆
  meteor: {
    cast(sim, st, { target }) {
      const n = Math.max(1, Math.round(st.meteor_count || 1)), delay = st.delay ?? 0.9;
      for (let i = 0; i < n; i++) {
        const x = target.x + (i ? sim.rng.range(-8, 8) : 0), z = target.z + (i ? sim.rng.range(-8, 8) : 0), dl = delay + i * 0.25;
        sim.bus.emit('fx:meteor_warn', { x, z, r: st.radius, delay: dl });
        sim.spawnProjectile({ skill: 'meteor', x: x + 12, z: z - 10, y: 40, vx: -12 / dl, vz: 10 / dl, vy: -40 / dl, damage: st.damage, radius: st.radius, size: 3, life: dl, explodeOnEnd: true, knock: 22, pierceExplode: true });
      }
    },
  },
  // 🌀 空間斬：沿路徑（世界座標折線）斬斷線上所有怪
  rift: {
    cast(sim, st, { target, path }) {
      const p = sim.player;
      let pts = path && path.length >= 2 ? path : null;
      if (!pts) {   // 沒有畫線（例如手勢只給了方向）：在目標點畫一條橫線
        const { dx, dz } = aimDir(sim, target), dist = Math.min(18, Math.hypot(target.x - p.x, target.z - p.z));
        const cx = p.x + dx * dist, cz = p.z + dz * dist, L = 8;
        pts = [{ x: cx - dz * L, z: cz + dx * L }, { x: cx + dz * L, z: cz - dx * L }];
      }
      // 長度上限
      const out = [pts[0]]; let len = 0;
      for (let i = 1; i < pts.length && len < (st.max_length || 14); i++) { len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); out.push(pts[i]); }
      const hw = (st.width || 1.8) / 2, hit = new Set();
      for (let i = 1; i < out.length; i++) {
        const a = out[i - 1], b = out[i], mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, sl = Math.hypot(b.x - a.x, b.z - a.z);
        sim.grid.query(mx, mz, sl / 2 + hw + 2, (e) => {
          if (hit.has(e.id)) return;
          if (distToSeg(e.x, e.z, a, b) < hw + e.r) { hit.add(e.id); sim.damageEnemy(e, st.damage, { skill: 'rift', kx: (e.x - mx) * 0.5, kz: (e.z - mz) * 0.5 }); }
        });
      }
      sim.bus.emit('fx:rift', { points: out, hits: hit.size });
    },
  },
  // 🟢 鼻屎炸彈：快速拋物線小爆炸
  booger: {
    cast(sim, st, { target }) {
      const { dx, dz, d } = aimDir(sim, target), m = muzzle(sim), T = Math.max(0.25, d / st.speed);
      sim.spawnProjectile({ skill: 'booger', x: m.x, z: m.z, y: 1.1, vx: dx * st.speed, vz: dz * st.speed, vy: 9.8 * T / 2 - 1.1 / T, gravity: 9.8, damage: st.damage, radius: st.radius, size: 0.45, life: 3, explodeOnEnd: true, knock: 5 });
    },
  },
  // 🏹 光之箭：power 0..1 蓄力，damage→damage_full 線性；拉滿貫穿（pierce_full）並在終點爆炸；scatter_count 命中後散射
  arrow: {
    cast(sim, st, { target, power = 1 }) {
      const { dx, dz } = aimDir(sim, target), m = muzzle(sim), full = power >= 0.98;
      const dmg = st.damage_full ? st.damage + (st.damage_full - st.damage) * power : st.damage * (0.3 + 0.7 * power);
      const sp = (st.speed || 60) * (0.6 + 0.4 * power);
      sim.spawnProjectile({ skill: 'arrow', x: m.x, z: m.z, y: 1.3, vx: dx * sp, vz: dz * sp, damage: dmg, size: full ? 0.8 : 0.5, pierce: full ? (st.pierce_full ?? 99) : (st.pierce || 0), maxDist: st.range || 60, life: 2, full, knock: full ? 10 : 5, radius: full ? (st.radius || 3) : 0, pierceExplode: true, explodeOnEnd: full,
        onExplode: st.scatter_count ? (s, pr) => { for (let j = 0; j < st.scatter_count; j++) { const a = j / st.scatter_count * Math.PI * 2; s.spawnProjectile({ skill: 'arrow', x: pr.x, z: pr.z, y: 1.2, vx: Math.cos(a) * 30, vz: Math.sin(a) * 30, damage: dmg * (st.scatter_damage ?? 0.3), size: 0.4, maxDist: 10, life: 1 }); } } : null });
    },
  },
};

function distToSeg(px, pz, a, b) {
  const vx = b.x - a.x, vz = b.z - a.z, L = vx * vx + vz * vz || 1;
  const t = Math.max(0, Math.min(1, ((px - a.x) * vx + (pz - a.z) * vz) / L));
  return Math.hypot(px - (a.x + vx * t), pz - (a.z + vz * t));
}
