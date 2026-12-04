import { describe, it, expect } from 'vitest';
import { normalize } from '../../src/data/loader.js';
import { loadTestData } from './helpers.js';

describe('資料載入器', () => {
  it('讀得到所有資料表且沒有交叉引用警告', async () => {
    const d = await loadTestData();
    expect(d.classes.get('mage').skills.map((s) => s.id)).toEqual(['fire', 'lightning', 'wind', 'ice', 'meteor']);
    expect(d.stages.has('p_1')).toBe(true);
    expect(d.stages.get('p_1').next).toBe('c1_s1');
    expect(d.cards.get('evo_sun_burst').type).toBe('evolution');
    expect(d.cards.get('evo_sun_burst').requires).toEqual([{ id: 'mage_fire_split', level: 5 }, { id: 'stat_area', level: 1 }]);
    // 設計格式 levels[i] 是「第 i+1 級新增」→ 轉接層轉成累積值，原始保留在 levelsRaw
    const c = d.cards.get('mage_fire_split');
    expect(c.levels.length).toBe(c.maxLevel); expect(c.levelsRaw.length).toBe(c.maxLevel);
    expect(d.equipment.slots).toEqual(['weapon', 'armor', 'accessory1', 'accessory2']);
    expect(d.warnings).toEqual([]);
  });
  it('陣列或物件格式都接受，並抓出不存在的怪物', () => {
    const d = normalize({ config: {}, classes: { classes: { mage: { skills: ['fire'] } } }, cards: { cards: [] }, enemies: { enemies: [{ id: 'slime' }] }, waves: { stages: { s1: { events: [{ t: [0, 1], enemy: 'ghost', rate: 1 }] } } }, progression: {} });
    expect(d.classes.get('mage').skills[0].id).toBe('fire');
    expect(d.warnings.some((w) => w.includes('ghost'))).toBe(true);
  });
  it('每個副本引用的怪物、魔王都存在，解鎖鏈連到最後一關', async () => {
    const d = await loadTestData();
    let id = 'p_1', n = 0;
    while (id && n < 50) { const st = d.stages.get(id); expect(st, id).toBeTruthy(); expect(d.enemies.has(st.boss), `${id} boss`).toBe(true); id = st.next; n++; }
    expect(n).toBe(d.stageOrder.length);
    for (const c of d.classes.values()) if (c.unlock !== 'start') expect(d.stages.has(c.unlock), c.id).toBe(true);
  });
});
