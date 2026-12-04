import { describe, it, expect } from 'vitest';
import { Sim } from '../../src/sim/sim.js';
import { describeMods, describeLevelChange } from '../../src/data/loader.js';
import { loadTestData } from './helpers.js';

describe('第四輪：卡片文字、寶箱品質、重抽、魔王登場', async () => {
  const data = await loadTestData();
  it('所有卡片每一級的說明都不會露出內部欄位名稱（例如 shatter_damage）', () => {
    for (const c of data.cards.values()) {
      for (let lv = 1; lv <= (c.levels?.length || 0); lv++) {
        const txt = describeLevelChange(c, lv - 1, lv) + describeMods(c.levelsRaw?.[lv - 1] || []);
        expect(txt, `${c.id} Lv${lv}`).not.toMatch(/[a-z]+_[a-z_]+/);
      }
    }
  });
  it('升級說明寫出「舊值 → 新值」', () => {
    const c = [...data.cards.values()].find((x) => x.type === 'skill_mod' && x.levels?.length >= 3);
    const all = [2, 3, 4, 5].map((lv) => describeLevelChange(c, lv - 1, lv)).join('｜');
    expect(all).toMatch(/→/);
  });
  it('金寶箱一次升級 3 張已持有的卡；魔王大寶箱必給裝備', () => {
    const sim = new Sim({ data, classId: 'mage', stageId: 'p_1', seed: 1 });
    const ids = [...data.cards.values()].filter((c) => c.type === 'stat').slice(0, 3).map((c) => c.id);
    ids.forEach((id) => sim.cards.add(id));
    const ev = []; sim.bus.on('chest:open', (e) => ev.push(e));
    sim.openChest({ source: 'event', quality: 'gold' });
    expect(ev[0].upgrades.length).toBe(3);
    sim.openChest({ source: 'boss', quality: 'boss' });
    expect(ev[1].item).toBeTruthy();
  });
  it('每局可以重抽 1 次', () => {
    const sim = new Sim({ data, classId: 'mage', stageId: 'p_1', seed: 2 });
    sim.player.xp = sim.player.xpNext; sim.tryLevelUp(); sim.update(1 / 60, {});
    expect(sim.state).toBe('levelup');
    expect(sim.reroll()).toBe(true);
    expect(sim.reroll()).toBe(false);
  });
  it('魔王登場 2 秒內不跳選卡；魔王出現在玩家前方', () => {
    const sim = new Sim({ data, classId: 'mage', stageId: 'p_1', seed: 3 });
    sim.time = 210.05; sim.update(1 / 60, {}); if (sim.state === 'levelup') sim.choose(1); sim.update(1 / 60, {});
    const boss = sim.enemies.active.find((e) => e.boss);
    expect(boss).toBeTruthy();
    const p = sim.player, fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    expect(((boss.x - p.x) * fx + (boss.z - p.z) * fz)).toBeGreaterThan(5);
    sim.player.xp = sim.player.xpNext; sim.update(1 / 60, {});
    expect(sim.state).toBe('playing');
  });
});
