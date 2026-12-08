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
      if (st.invuln) sim.player.invuln = Math.max(sim.player.invuln || 0, st.invuln);   // v3.30：施放瞬間無敵
      const n = Math.max(1, Math.round(st.meteor_count || 1)), delay = st.delay ?? 0.9;
      for (let i = 0; i < n; i++) {
        const x = target.x + (i ? sim.rng.range(-8, 8) : 0), z = target.z + (i ? sim.rng.range(-8, 8) : 0), dl = delay + i * 0.25;
        sim.bus.emit('fx:meteor_warn', { x, z, r: st.radius, delay: dl });
        sim.spawnProjectile({ skill: 'meteor', x: x + 12, z: z - 10, y: 40, vx: -12 / dl, vz: 10 / dl, vy: -40 / dl, damage: st.damage, radius: st.radius, size: 3, life: dl, explodeOnEnd: true, knock: 22, pierceExplode: true });
      }
    },
  },
  // 🌀 空間斬：沿路徑（世界座標折線）斬斷線上所有怪
  //   linger_*：留下裂縫持續傷害＋減速（進化 pull/collapse_damage：吸怪、消失時爆炸）
  //   echo_*：0.3 秒後在同一條線再斬；wave_*：同時往前射貫穿劍氣；lifesteal_per_hit：每斬中一隻回血（每刀上限 6）
  //   overheal_to_damage：滿血時吸血量轉為額外傷害；parry_window/counter_damage：斬擊後格擋並反擊
  rift: {
    cast(sim, st, { target, path }) {
      const p = sim.player;
      let pts = path && path.length >= 2 ? path : null;
      if (!pts) {   // 沒有畫線（例如手勢只給了方向）：在目標點畫一條橫線
        const { dx, dz } = aimDir(sim, target), dist = Math.min(18, Math.hypot(target.x - p.x, target.z - p.z));
        const cx = p.x + dx * dist, cz = p.z + dz * dist, L = Math.min(8, (st.max_length || 14) / 2);
        pts = [{ x: cx - dz * L, z: cz + dx * L }, { x: cx + dz * L, z: cz - dx * L }];
      }
      const out = clipPathCentered(pts, st.max_length || 14, path ? p : null);
      const hits = riftCut(sim, st, out, st.damage, true);
      sim.bus.emit('fx:rift', { points: out, hits });
      for (let k = 1; k <= Math.round(st.echo_count || 0); k++) sim.later(0.3 * k, () => { const h = riftCut(sim, st, out, st.damage * (st.echo_damage ?? 0.5), false); sim.bus.emit('fx:rift', { points: out, hits: h, echo: true }); });
      if (st.linger_time) sim.spawnZone({ kind: 'rift_linger', x: out[0].x, z: out[0].z, r: 0, points: out, hw: (st.width || 1.8) / 2, life: st.linger_time, tick: 0.5, damage: (st.linger_dps || 10) * 0.5, slow: st.linger_slow || 0, pull: st.pull || 0, collapse: st.collapse_damage || 0, skill: 'rift' });
      const wn = Math.round(st.wave_count || 0);
      if (wn) {
        const { dx, dz } = aimDir(sim, target), m = muzzle(sim);
        for (let i = 0; i < wn; i++) { const v = rotate(dx, dz, (i - (wn - 1) / 2) * 0.22); sim.spawnProjectile({ skill: 'rift_wave', x: m.x, z: m.z, y: 1.1, vx: v.dx * 26, vz: v.dz * 26, damage: st.wave_damage || 18, size: 1.1, pierce: 99, maxDist: 22, life: 1.2, knock: 6 }); }
      }
      if (st.parry_window) { p.parryT = st.parry_window; p.parryDmg = st.counter_damage || 20; sim.bus.emit('player:parry', { on: true, t: st.parry_window }); }
    },
  },
  // 🟢 鼻屎炸彈：快速拋物線小爆炸
  //   projectiles 一次彈幾顆；big_every/big_mult 每第 N 發超大坨（傷害 x big_mult、範圍 x2）；split_* 子母；bounce 彈跳打下一隻再爆
  //   mine_time/mine_max 沒打中變地雷（always_mine 每顆都變；mine_chain 連鎖引爆）；poison_* 中毒；poison_pool 毒沼
  booger: {
    cast(sim, st, { target }) {
      const { dx, dz, d } = aimDir(sim, target), m = muzzle(sim), n = Math.max(1, Math.round(st.projectiles || 1));
      sim.boogerN = (sim.boogerN || 0) + 1;
      const big = st.big_every && sim.boogerN % Math.round(st.big_every) === 0;
      for (let i = 0; i < n; i++) {
        const v = rotate(dx, dz, (i - (n - 1) / 2) * 0.1), dist = d * (1 + (i ? (sim.rng.next() - 0.5) * 0.15 : 0)), T = Math.max(0.25, dist / st.speed);
        sim.spawnProjectile({ skill: 'booger', x: m.x, z: m.z, y: 1.1, vx: v.dx * st.speed, vz: v.dz * st.speed, vy: 9.8 * T / 2 - 1.1 / T, gravity: 9.8,
          damage: st.damage * (big ? st.big_mult || 3 : 1), radius: st.radius * (big ? 2 : 1), size: big ? 0.9 : 0.45, big, life: 3, explodeOnEnd: true, knock: big ? 10 : 5,
          status: boogerStatus(st), onExplode: (s, pr) => boogerAfter(s, st, pr, Math.round(st.bounce || 0)) });
      }
    },
  },
  // 🏹 光之箭：power 0..1 蓄力，damage→damage_full 線性；拉滿貫穿（pierce_full）並在終點爆炸
  //   full_charge_hold：蓄到 85% 就算拉滿；projectiles/fan_deg 多重箭；scatter_* 命中後散射（scatter_on_partial 半蓄也散；scatter_recursive 碎片再散）
  //   full_charge_crit 拉滿必暴；mark_amp 標記易傷 4 秒（mark_spread 死亡時傳給附近）；rain_* 拉滿落點召喚箭雨；all_full_charge 每支都是金箭
  arrow: {
    cast(sim, st, { target, power = 1 }) {
      let { dx, dz } = aimDir(sim, target); const m = muzzle(sim);
      const full = st.all_full_charge || power >= (st.full_charge_hold ? 0.85 : 0.98), pw = full ? 1 : power;
      // v2.7 金箭輔助瞄準：魔王在準心 full_charge_aim_assist_deg 度以內就修正朝魔王飛
      if (full && st.full_charge_aim_assist_deg) {
        const b = sim.enemies.active.find((e) => e.boss && !e.dying);
        if (b) { const v = aimDir(sim, b); if (Math.acos(Math.max(-1, Math.min(1, v.dx * dx + v.dz * dz))) <= st.full_charge_aim_assist_deg * Math.PI / 180) { dx = v.dx; dz = v.dz; } }
      }
      const dmg = st.damage_full ? st.damage + (st.damage_full - st.damage) * pw : st.damage * (0.3 + 0.7 * pw);
      const sp = (st.speed || 60) * (0.6 + 0.4 * pw), n = Math.max(1, Math.round(st.projectiles || 1)), fan = (st.fan_deg ?? 15) * Math.PI / 180;
      const scatter = st.scatter_count && (full || (st.scatter_on_partial && pw >= 0.5));
      const status = st.mark_amp ? { mark: st.mark_amp, markSpread: st.mark_spread } : null;
      for (let i = 0; i < n; i++) {
        const v = n > 1 ? rotate(dx, dz, (i / (n - 1) - 0.5) * fan) : { dx, dz }, main = i === 0;
        sim.spawnProjectile({ skill: 'arrow', x: m.x, z: m.z, y: 1.3, vx: v.dx * sp, vz: v.dz * sp, damage: dmg * (main ? 1 : 0.6), size: full ? 0.8 : 0.5, pierce: full ? (st.pierce_full ?? 99) : (st.pierce || 0), maxDist: st.range || 60, life: 2, full, knock: full ? 10 : 5,
          radius: full ? (st.radius || 3) : (scatter ? 0.01 : 0), pierceExplode: true, explodeOnEnd: full || scatter, alwaysCrit: full && !!st.full_charge_crit, status,
          onExplode: (s, pr) => {
            if (scatter) arrowScatter(s, st, pr, dmg, st.scatter_recursive ? 1 : 0, status);
            if (full && main && st.rain_time) s.spawnZone({ kind: 'rain', x: pr.x, z: pr.z, r: st.rain_radius || 3.5, life: st.rain_time, tick: 0.25, damage: (st.rain_dps || 20) * 0.25, skill: 'arrow_rain' });
          } });
      }
    },
  },
  // 🔱 聖光矛（牧師第二招，v3.14）：往目標方向射出貫穿的光矛（width 寬、range 射程）；boss_damage_mul 在 sim.damageEnemy 套
  lance: {
    cast(sim, st, { target }) {
      const { dx, dz } = aimDir(sim, target), m = muzzle(sim);
      sim.spawnProjectile({ skill: 'lance', x: m.x, z: m.z, y: 1.2, vx: dx * (st.speed || 40), vz: dz * (st.speed || 40), damage: st.damage, size: Math.max(0.6, (st.width || 1.6) / 2), pierce: st.pierce ?? 99, maxDist: st.range || 30, knock: 6, life: 1.5, angle: ang(dx, dz) });
    },
  },
  // ✨ 聖光環（牧師）：以自己為中心擴散，傷害並擊退周圍的怪；回血 = heal_base + min(heal_cap, 命中數×heal_per_hit)
  //   smite_*：同時射光矛打 20m 內血量最高的怪（進化 smite_aoe_radius 落點爆炸、smite_kill_heal 擊殺回血）
  //   zone_*：留下聖域（zone_follow 跟著走、zone_radius_mul、zone_slow）；echo：秒數後原地再放一次 50% 傷害、不回血
  holy: {
    cast(sim, st) {
      const p = sim.player, r = st.radius || 6;
      const hits = sim.damageArea(p.x, p.z, r, st.damage, { skill: 'holy', knock: st.knockback ?? 4 });
      sim.bus.emit('fx:holy', { x: p.x, z: p.z, r, hits });
      const heal = (st.heal_base || 0) + Math.min(st.heal_cap ?? 8, hits * (st.heal_per_hit || 0));
      if (heal > 0) sim.healPlayer(heal, { src: 'holy' });
      const n = Math.round(st.smite_count || 0);
      if (n && st.smite_damage) holySmite(sim, st, n);
      if (st.zone_time) {
        const zr = r * 0.6 * (st.zone_radius_mul || 1);
        if (st.zone_follow) for (const z of sim.zones.active) if (z.kind === 'sanctum' && z.follow) z.life = z.t;   // 跟著走的聖域只留一個
        sim.spawnZone({ kind: 'sanctum', x: p.x, z: p.z, r: zr, life: st.zone_time, tick: 0.5, damage: (st.zone_dps || 0) * 0.5, heal: (st.zone_heal_ps || 0) * 0.5, slow: st.zone_slow || 0, follow: !!st.zone_follow, skill: 'holy' });
      }
      if (st.echo) { const x = p.x, z = p.z; sim.later(st.echo, () => { const h = sim.damageArea(x, z, r, st.damage * 0.5, { skill: 'holy', knock: (st.knockback ?? 4) * 0.5 }); sim.bus.emit('fx:holy', { x, z, r, hits: h, echo: true }); }); }
    },
  },
  // v3.20 大招 ── 魔劍士 次元斷界：以自己為中心斬裂縫，第一刀「＋」、第二刀「×」（間隔 0.4 秒）。fx:ult 格式見 art-src/README.md
  dimension_sever: {
    cast(sim, st) {
      const p = sim.player, R = st.radius || 14, n = Math.max(1, Math.round(st.slashes || 1)), d0 = st.delay ?? 0.6;
      const cut = (k) => {
        const x = p.x, z = p.z, yaw = p.yaw + (k % 2) * Math.PI / 4, f = { dx: -Math.sin(yaw), dz: -Math.cos(yaw) };
        const lines = [[{ x: x - f.dx * R, z: z - f.dz * R }, { x: x + f.dx * R, z: z + f.dz * R }], [{ x: x - f.dz * R, z: z + f.dx * R }, { x: x + f.dz * R, z: z - f.dx * R }]];
        for (const l of lines) riftCut(sim, { width: st.width || 2 }, l, st.damage, false, 'dimension_sever');
        if (st.burst_radius && st.burst_damage) sim.damageArea(x, z, st.burst_radius, st.burst_damage, { skill: 'dimension_sever', knock: 6 });   // v3.23：每斬在玩家中心再爆一次
        sim.bus.emit('fx:ult', { skill: 'dimension_sever', x, z, yaw, r: R, slash: k % 2, width: st.width || 2, burst: st.burst_radius || 0 });
      };
      for (let k = 0; k < n; k++) sim.later(d0 + k * 0.4, () => cut(k));
    },
  },
  // 飛賊 鼻屎流星雨：duration 秒內在周圍 area_radius 落下 count 顆（優先落在有怪的位置）。落點施放時就決定，跟畫面同一組
  booger_barrage: {
    cast(sim, st) {
      const p = sim.player, n = Math.max(1, Math.round(st.count || 20)), dur = st.duration ?? 2, A = st.area_radius || 12, T = 0.55, R = st.radius || 2.5;   // T：畫面上鼻屎下落時間
      const near = []; sim.grid.query(p.x, p.z, A, (e) => { if (!e.dying && Math.hypot(e.x - p.x, e.z - p.z) < A) near.push(e); });
      const drops = [];
      for (let i = 0; i < n; i++) {
        let x, z;
        if (near.length && sim.rng.next() < 0.75) { const e = near[Math.floor(sim.rng.next() * near.length)]; x = e.x + sim.rng.range(-1, 1); z = e.z + sim.rng.range(-1, 1); }
        else { const a = sim.rng.next() * Math.PI * 2, r = Math.sqrt(sim.rng.next()) * A; x = p.x + Math.cos(a) * r; z = p.z + Math.sin(a) * r; }
        const delay = T + dur * i / n; drops.push({ x, z, delay, r: R });
        sim.later(delay, () => sim.damageArea(x, z, R, st.damage, { skill: 'booger_barrage', knock: 9 }));   // 落下的鼻屎由畫面演出（fx:ult），這裡只算落地傷害
      }
      sim.bus.emit('fx:ult', { skill: 'booger_barrage', r: A, drops });
    },
  },
  // 弓箭手 天弓貫日：朝準心方向寬 width、長 range 的直線貫穿（畫面聚光 0.25 秒，傷害至少延後 0.25 秒）
  sun_arrow: {
    cast(sim, st, { target }) {
      const p = sim.player, { dx, dz } = aimDir(sim, target), L = st.range || 60, W = st.width || 5, d0 = Math.max(0.25, st.delay ?? 0.4);
      const x0 = p.x, z0 = p.z, a = { x: x0 + dx, z: z0 + dz }, b = { x: x0 + dx * L, z: z0 + dz * L };
      sim.bus.emit('fx:ult', { skill: 'sun_arrow', x: x0, z: z0, yaw: Math.atan2(-dx, -dz), w: W, len: L });
      sim.later(d0, () => riftCut(sim, { width: W }, [a, b], st.damage, false, 'sun_arrow'));
    },
  },
  // 牧師 天使降臨：duration 秒內共回 heal_pct 最大生命、周圍 radius 每秒 dps、開頭無敵 invuln 秒
  angel_descent: {
    cast(sim, st) {
      const p = sim.player, dur = st.duration || 6, tick = 0.5;
      p.invuln = Math.max(p.invuln, st.invuln || 0);
      sim.spawnZone({ kind: 'sanctum', x: p.x, z: p.z, r: st.radius || 8, life: dur, tick, follow: true, damage: (st.dps || 25) * tick, heal: p.maxHp * (st.heal_pct || 0.3) / (dur / tick), skill: 'angel_descent', angel: true });
      sim.bus.emit('fx:ult', { skill: 'angel_descent', life: dur, r: st.radius || 8 });
    },
  },
};

// 空間斬判定：回傳斬中數量。吸血每刀上限 6 隻
function riftCut(sim, st, out, dmg, primary, skill = 'rift') {
  const p = sim.player, hw = (st.width || 1.8) / 2, hit = new Set();
  let heals = 0;
  for (let i = 1; i < out.length; i++) {
    const a = out[i - 1], b = out[i], mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, sl = Math.hypot(b.x - a.x, b.z - a.z);
    sim.grid.query(mx, mz, sl / 2 + hw + 2, (e) => {
      if (hit.has(e.id) || e.dying) return;
      if (distToSeg(e.x, e.z, a, b) < hw + e.r) {
        hit.add(e.id);
        let d = dmg;
        const ls = st.lifesteal_per_hit || 0;
        if (ls && heals < 6) { heals++; if (p.hp >= p.maxHp && st.overheal_to_damage) d += ls * 6; else p.hp = Math.min(p.maxHp, p.hp + ls); }
        sim.damageEnemy(e, d, { skill, kx: (e.x - mx) * 0.5, kz: (e.z - mz) * 0.5 });
      }
    });
  }
  return hit.size;
}
function boogerStatus(st) { return st.poison_dps ? { poison: st.poison_dps, stacks: Math.round(st.poison_stacks || 3), spread: !!st.poison_spread } : null; }
// 鼻屎爆炸之後：彈跳到下一隻、子母分裂、沒打中變地雷、毒沼
function boogerAfter(sim, st, pr, bounceLeft) {
  const k = Math.round(st.split_count || 0);
  for (let j = 0; j < k; j++) {
    const a = j / k * Math.PI * 2 + sim.rng.next();
    sim.spawnProjectile({ skill: 'booger', x: pr.x, z: pr.z, y: 0.8, vx: Math.cos(a) * 6, vz: Math.sin(a) * 6, vy: 4, gravity: 9.8, damage: st.damage * (st.split_damage ?? 0.3), radius: st.radius * 0.5, size: 0.3, life: 1.5, explodeOnEnd: true, knock: 3, status: pr.status });
  }
  if (bounceLeft > 0 && pr.lastHits) {
    const nx = sim.nearestEnemy(pr.x, pr.z, 9, (e) => Math.hypot(e.x - pr.x, e.z - pr.z) > st.radius * 0.8);
    if (nx) { const dx = nx.x - pr.x, dz = nx.z - pr.z, d = Math.hypot(dx, dz) || 1, T = Math.max(0.2, d / 18);
      sim.spawnProjectile({ skill: 'booger', x: pr.x, z: pr.z, y: 0.6, vx: dx / T, vz: dz / T, vy: 9.8 * T / 2 - 0.6 / T, gravity: 9.8, damage: pr.damage, radius: pr.radius, size: pr.size, life: 2, explodeOnEnd: true, knock: 5, status: pr.status, onExplode: (s, q) => boogerAfter(s, st, q, bounceLeft - 1) }); }
  }
  if (st.mine_time && (st.always_mine || !pr.lastHits)) {
    const mines = sim.zones.active.filter((z) => z.kind === 'mine');
    if (mines.length >= (st.mine_max || 6)) mines[0].life = mines[0].t;   // 超過上限：最舊的消失
    sim.spawnZone({ kind: 'mine', x: pr.x, z: pr.z, r: 1.2, life: st.mine_time, damage: st.damage * 1.5, blast: st.radius * 1.3, chain: !!st.mine_chain, status: pr.status, skill: 'booger' });
  }
  if (st.poison_pool) sim.spawnZone({ kind: 'pool', x: pr.x, z: pr.z, r: st.pool_radius || 3, life: st.pool_time || 4, tick: 0.5, status: pr.status || boogerStatus(st), skill: 'booger' });
}
function arrowScatter(sim, st, pr, dmg, depth, status) {
  const n = Math.round(st.scatter_count || 0);
  for (let j = 0; j < n; j++) {
    const a = j / n * Math.PI * 2 + sim.rng.next() * 0.3;
    sim.spawnProjectile({ skill: 'arrow', x: pr.x, z: pr.z, y: 1.2, vx: Math.cos(a) * 30, vz: Math.sin(a) * 30, damage: dmg * (st.scatter_damage ?? 0.35), size: 0.4, maxDist: 10, life: 1, status,
      radius: depth > 0 ? 0.01 : 0, pierceExplode: true, explodeOnEnd: depth > 0, onExplode: depth > 0 ? (s, q) => arrowScatter(s, { ...st, scatter_count: Math.max(2, Math.round(n / 2)) }, q, dmg * (st.scatter_damage ?? 0.35), depth - 1, status) : null });
  }
}

function distToSeg(px, pz, a, b) {
  const vx = b.x - a.x, vz = b.z - a.z, L = vx * vx + vz * vz || 1;
  const t = Math.max(0, Math.min(1, ((px - a.x) * vx + (pz - a.z) * vz) / L));
  return Math.hypot(px - (a.x + vx * t), pz - (a.z + vz * t));
}

// 光矛：25m 內的魔王優先，再來是 20m 內血量最高的（n 隻不重複），進化後落點爆炸
function holySmite(sim, st, n) {
  const p = sim.player, list = [];
  for (const e of sim.enemies.active) { if (e.dying) continue; const d = Math.hypot(e.x - p.x, e.z - p.z); if (d > (e.boss ? 25 : 20)) continue; list.push(e); }
  list.sort((a, b) => (b.boss ? 1 : 0) - (a.boss ? 1 : 0) || b.hp - a.hp);   // v3.11：25m 內有魔王先打魔王，其餘打血量最高的
  const src = { skill: 'holy_smite', killHeal: st.smite_kill_heal || 0 };
  for (const e of list.slice(0, n)) {
    if (st.smite_aoe_radius) sim.damageArea(e.x, e.z, st.smite_aoe_radius, st.smite_damage, { ...src, knock: 6 });
    else sim.damageEnemy(e, st.smite_damage, src);
    sim.bus.emit('fx:smite', { x: e.x, z: e.z, fromX: p.x, fromZ: p.z, r: st.smite_aoe_radius || 0 });
  }
}

// 第 13 輪：裂縫超過最長長度時，以筆畫弧長的中點為中心往兩邊各留一半（不管從哪邊劃，留下的都是中間那段）。畫面預覽也用這個。
// 第 15 輪：給 origin（玩家位置）時，長度改算「橫向弧長＋四分之一深度變化」，劃過遠近不同的怪時深度來回不會吃掉長度
// 第 17 輪：一串方向（ux,uz）相對玩家朝向的角度展開（弧度）。先轉成相對朝向的角度再取 max−min，
// 避免 atan2 在 ±π 接縫（yaw=0 時正前方剛好在接縫上）把一條豎線算成接近 2π 的大展開。
export function angularSpan(dirs, yaw) {
  const f = Math.atan2(-Math.sin(yaw), -Math.cos(yaw));
  let lo = Infinity, hi = -Infinity;
  for (const q of dirs) { const t = Math.atan2(q.ux, q.uz) - f, a = Math.atan2(Math.sin(t), Math.cos(t)); if (a < lo) lo = a; if (a > hi) hi = a; }
  return dirs.length ? hi - lo : 0;
}
export function clipPathCentered(pts, max, origin) {
  const cum = [0];
  const seg = (a, b) => {
    if (!origin) return Math.hypot(b.x - a.x, b.z - a.z);
    const ra = Math.hypot(a.x - origin.x, a.z - origin.z), rb = Math.hypot(b.x - origin.x, b.z - origin.z);
    let dt = Math.atan2(b.x - origin.x, b.z - origin.z) - Math.atan2(a.x - origin.x, a.z - origin.z);
    while (dt > Math.PI) dt -= Math.PI * 2; while (dt < -Math.PI) dt += Math.PI * 2;
    return Math.abs(dt) * (ra + rb) / 2 + Math.abs(rb - ra) * 0.25;
  };
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + seg(pts[i - 1], pts[i]));
  const L = cum[cum.length - 1];
  if (L <= max) return pts.slice();
  const a = (L - max) / 2, b = a + max;
  const at = (d) => { let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const k = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1); return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k, z: pts[i - 1].z + (pts[i].z - pts[i - 1].z) * k }; };
  const out = [at(a)];
  for (let i = 1; i < pts.length - 1; i++) if (cum[i] > a && cum[i] < b) out.push(pts[i]);
  out.push(at(b));
  return out;
}
