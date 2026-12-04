import { describe, it, expect } from 'vitest';
import { Sim } from '../../src/sim/sim.js';
import { createBot } from '../../src/sim/bot.js';
import { loadTestData } from './helpers.js';

function play(data, opts) {
  const sim = new Sim({ data, ...opts });
  const bot = createBot(sim);
  for (let i = 0; i < 60 * 60 * 8 && sim.state !== 'ended'; i++) {
    const { move, cmds } = bot.think(1 / 60);
    for (const c of cmds) c.type === 'choose' ? sim.choose(c.index) : sim.cast(c.skill, c);
    sim.update(1 / 60, move);
  }
  return sim;
}

describe('整局模擬（企劃書完成標準：玩完一局 4 分鐘）', async () => {
  const data = await loadTestData();
  // 自動玩家（bot）不會閃招，偶爾會倒；所以要求 5 個種子裡至少 4 局通關，通關的那幾局要在 3.5–5 分鐘
  it('法師・燃燒的村莊 5 個種子：至少 4 局通關、3.5–5 分鐘、升 10 級以上、沒有超過 30 秒沒事做', () => {
    const rs = [1, 2, 3, 4, 5].map((seed) => play(data, { classId: 'mage', stageId: 'p_1', seed }).result);
    for (const r of rs) { expect(r).toBeTruthy(); expect(r.level).toBeGreaterThanOrEqual(10); expect(r.maxGap).toBeLessThan(30); }
    const wins = rs.filter((r) => r.victory);
    expect(wins.length).toBeGreaterThanOrEqual(4);
    for (const r of wins) { expect(r.time).toBeGreaterThan(210); expect(r.time).toBeLessThan(300); }
  });
  it('空白關卡 4 分鐘撐完即勝利', () => {
    const r = play(data, { classId: 'mage', stageId: 'sandbox', seed: 1 }).result;
    expect(r.victory).toBe(true); expect(Math.round(r.time)).toBe(240);
  });
  it.each(['sword', 'rogue', 'archer'])('%s 的主動招可以施放並造成傷害', (classId) => {
    const sim = new Sim({ data, classId, stageId: 'sandbox', seed: 1 });
    for (let i = 0; i < 120; i++) sim.update(1 / 60);
    const id = sim.classDef.skills[0].id;
    let ok = false;
    for (let i = 0; i < 1200 && !ok; i++) {
      sim.update(1 / 60);
      const e = sim.nearestEnemy(sim.player.x, sim.player.z, 14);
      if (e && sim.cast(id, { power: 1, target: { x: e.x, z: e.z }, enemyId: e.id })) ok = true;
    }
    for (let i = 0; i < 120; i++) sim.update(1 / 60);
    expect(ok).toBe(true); expect(sim.stats.damage).toBeGreaterThan(0);
  });
});

describe('升級與技能卡', async () => {
  const data = await loadTestData();
  it('撿經驗 → 升級暫停 → choose 後繼續', () => {
    const sim = new Sim({ data, classId: 'mage', stageId: 'sandbox', seed: 3 });
    const open = []; sim.bus.on('choice:open', (c) => open.push(c));
    sim.dropGem(sim.player.x, sim.player.z, 100);
    sim.update(1 / 60);
    expect(sim.state).toBe('levelup'); expect(open[0].options.length).toBe(3);
    const t = sim.time; sim.update(1); expect(sim.time).toBe(t);   // 選卡時時間停止
    while (sim.state === 'levelup') sim.choose(1);
    expect(sim.state).toBe('playing'); expect(sim.cards.owned.size).toBeGreaterThan(0);
  });
  it('分裂火球滿級 + 擴散法典 → 寶箱進化成太陽爆發', () => {
    const sim = new Sim({ data, classId: 'mage', stageId: 'sandbox', seed: 3 });
    for (let i = 0; i < 5; i++) sim.cards.add('mage_fire_split');
    sim.cards.add('stat_area'); sim.recomputeStats();
    const ev = []; sim.bus.on('chest:open', (e) => ev.push(e));
    sim.openChest();
    expect(ev[0].evolution.id).toBe('evo_sun_burst');
    expect(sim.skillStats('fire').burn_dps).toBe(30);
    expect(sim.cards.eligible().some((c) => c.id === 'mage_fire_split')).toBe(false);
  });
  it('局外修正器（天賦）會進到局內數值', () => {
    const sim = new Sim({ data, classId: 'mage', stageId: 'sandbox', metaMods: [{ stat: 'max_hp', op: 'mul', value: 0.5 }] });
    expect(sim.player.maxHp).toBe(Math.round(data.classes.get('mage').base.max_hp * 1.5));
  });
  it('每個職業的每個招式在第 0 幀都能施放而不報錯', () => {
    for (const c of data.classes.values()) {
      const sim = new Sim({ data, classId: c.id, stageId: 'sandbox', seed: 2 });
      sim.spawnEnemy('slime', { x: sim.player.x, z: sim.player.z - 8, force: true });
      sim.player.energy = 999;
      for (const sk of c.skills) expect(() => sim.cast(sk.id, { power: 1, target: { x: sim.player.x, z: sim.player.z - 8 }, path: [{ x: 0, z: -2 }, { x: 0, z: -10 }] }), `${c.id}.${sk.id}`).not.toThrow();
      expect(() => { for (let i = 0; i < 180; i++) sim.update(1 / 60); }).not.toThrow();
    }
  });
  it('魔王倒下後有 2.5 秒勝利演出才結算，期間不再生怪', () => {
    const sim = new Sim({ data, classId: 'mage', stageId: 'p_1', seed: 1 });
    const boss = sim.spawnEnemy(sim.stage.boss, { x: 0, z: -10, force: true }); boss.boss = true;
    sim.damageEnemy(boss, 1e9);
    expect(sim.state).toBe('playing');
    for (let i = 0; i < 60; i++) sim.update(1 / 60);
    expect(sim.enemies.active.filter((e) => !e.boss).length).toBe(0);
    for (let i = 0; i < 120; i++) sim.update(1 / 60);
    expect(sim.state).toBe('ended'); expect(sim.result.victory).toBe(true);
  });
  it('技能冷卻中會拒絕施放', () => {
    const sim = new Sim({ data, classId: 'mage', stageId: 'sandbox' });
    expect(sim.cast('fire')).toBe(true); expect(sim.cast('fire')).toBe(false);
    expect(sim.cast('meteor')).toBe(false);   // 能量不足
  });
});
