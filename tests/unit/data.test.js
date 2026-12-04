import { describe, it, expect } from 'vitest';
import { normalize } from '../../src/data/loader.js';
import { loadTestData } from './helpers.js';

describe('資料載入器', () => {
  it('讀得到所有資料表且沒有交叉引用警告', async () => {
    const d = await loadTestData();
    expect(d.classes.get('mage').skills.map((s) => s.id)).toEqual(['fire', 'lightning', 'wind', 'ice', 'meteor']);
    expect(d.stages.has('prologue')).toBe(true);
    expect(d.cards.get('sun_burst').type).toBe('evolution');
    expect(d.warnings).toEqual([]);
  });
  it('陣列或物件格式都接受，並抓出不存在的怪物', () => {
    const d = normalize({ config: {}, classes: { classes: { mage: { skills: ['fire'] } } }, cards: { cards: [] }, enemies: { enemies: [{ id: 'slime' }] }, waves: { stages: { s1: { events: [{ t: [0, 1], enemy: 'ghost', rate: 1 }] } } }, progression: {} });
    expect(d.classes.get('mage').skills[0].id).toBe('fire');
    expect(d.warnings.some((w) => w.includes('ghost'))).toBe(true);
  });
});
