import { describe, it, expect } from 'vitest';
import { createSaveStore, defaultSave, migrate, SAVE_KEY } from '../../src/meta/save.js';
import { applyRunResult, metaMods, talentBuy, talentRespec, equip } from '../../src/meta/meta.js';
import { loadTestData } from './helpers.js';

const memStorage = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), m }; };

describe('存檔', () => {
  it('寫入後重新載入一致', () => {
    const st = memStorage(); const a = createSaveStore(st);
    a.update((s) => { s.gold = 99; });
    expect(createSaveStore(st).get().gold).toBe(99);
  });
  it('損毀的存檔會備份並重建', () => {
    const st = memStorage(); st.setItem(SAVE_KEY, '{oops');
    const s = createSaveStore(st);
    expect(s.get().gold).toBe(0); expect(st.getItem(SAVE_KEY + '.corrupt')).toBe('{oops');
  });
  it('舊存檔缺欄位會補上預設值', () => {
    const s = migrate({ version: 1, gold: 5, settings: { volume: 0.2 } });
    expect(s.gold).toBe(5); expect(s.settings.volume).toBe(0.2); expect(s.settings.turnSpeed).toBe(1);
  });
});

describe('局外成長', async () => {
  const data = await loadTestData();
  it('結算：金幣、帳號升級給天賦點、裝備進背包', () => {
    const s = defaultSave();
    const out = applyRunResult(s, { victory: true, stage: 'prologue', gold: 300, accountXp: 250, kills: 900, time: 250, loot: ['apprentice_staff'] }, data);
    expect(s.gold).toBe(300); expect(out.levelsGained).toBeGreaterThan(0); expect(s.talentPoints).toBe(out.levelsGained);
    expect(s.inventory[0].id).toBe('apprentice_staff'); expect(s.clearedStages).toContain('prologue');
  });
  it('天賦購買、洗點、裝備都轉成修正器', () => {
    const s = defaultSave(); s.talentPoints = 3;
    expect(talentBuy(s, data, 'pow_damage')).toBe(true); talentBuy(s, data, 'pow_damage');
    s.inventory.push({ uid: 'u1', id: 'apprentice_staff' }); equip(s, data, 'u1');
    const mods = metaMods(s, data, 'mage');
    expect(mods.filter((m) => m.stat === 'damage').reduce((a, m) => a + m.value, 0)).toBeCloseTo(0.06 + 0.05);
    expect(metaMods(s, data, 'rogue').some((m) => m.value === 0.05)).toBe(false);   // 法杖只有法師能用
    expect(talentRespec(s, data)).toBe(2); expect(s.talentPoints).toBe(3);
  });
});
