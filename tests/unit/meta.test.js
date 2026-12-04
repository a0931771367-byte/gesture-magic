import { describe, it, expect } from 'vitest';
import { createSaveStore, defaultSave, migrate, SAVE_KEY } from '../../src/meta/save.js';
import { applyRunResult, metaMods, talentBuy, talentCanBuy, talentRespec, equip } from '../../src/meta/meta.js';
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
    const item = { id: 'w_staff', name: '學徒法杖', slot: 'weapon', class: 'mage', rarity: 'rare', mods: [{ stat: 'damage', op: 'mul', value: 0.0625 }] };
    const out = applyRunResult(s, { victory: true, stage: 'p_1', gold: 300, accountXp: 250, kills: 900, time: 250, loot: [item], firstClearGold: 50 }, data);
    expect(s.gold).toBe(350); expect(out.firstClearGold).toBe(50);
    expect(out.levelsGained).toBeGreaterThan(0); expect(s.talentPoints).toBe(out.levelsGained);
    expect(s.inventory[0]).toMatchObject({ id: 'w_staff', rarity: 'rare' }); expect(s.clearedStages).toContain('p_1');
    expect(s.unlockedStages).toContain('c1_s1'); expect(out.newUnlocks).toContain('c1_s1');
    // 第二次通關沒有首通金幣
    const out2 = applyRunResult(s, { victory: true, stage: 'p_1', gold: 10, accountXp: 0, kills: 0, time: 1, loot: [], firstClearGold: 50 }, data);
    expect(out2.firstClearGold).toBeUndefined(); expect(s.gold).toBe(360);
  });
  it('通關職業的解鎖關卡就解鎖職業（盜賊＝古樹巨人）', () => {
    const s = defaultSave();
    const out = applyRunResult(s, { victory: true, stage: 'c1_boss', gold: 0, accountXp: 0, kills: 0, time: 1, loot: [] }, data);
    expect(s.unlockedClasses).toContain('rogue'); expect(out.newUnlocks).toContain('rogue');
  });
  it('頂點天賦要先在同分支投 15 點', () => {
    const s = defaultSave(); s.talentPoints = 30;
    expect(talentCanBuy(s, data, 't_fury')).toBe(false);
    for (let i = 0; i < 10; i++) talentBuy(s, data, 't_might');
    for (let i = 0; i < 5; i++) talentBuy(s, data, 't_crit');
    expect(talentCanBuy(s, data, 't_fury')).toBe(true);
  });
  it('v1 舊存檔遷移：飾品欄改名、舊序章 id 換掉', () => {
    const s = migrate({ version: 1, unlockedStages: ['prologue', 'sandbox'], equipped: { weapon: 'a', trinket1: 'b', trinket2: null } });
    expect(s.unlockedStages).toEqual(['sandbox']); expect(s.equipped).toEqual({ weapon: 'a', armor: null, accessory1: 'b', accessory2: null });
  });
  it('天賦購買、洗點、裝備都轉成修正器', () => {
    const s = defaultSave(); s.talentPoints = 3;
    expect(talentBuy(s, data, 't_might')).toBe(true); talentBuy(s, data, 't_might');
    s.inventory.push({ uid: 'u1', id: 'w_staff' }); expect(equip(s, data, 'u1')).toBe('weapon');
    const mods = metaMods(s, data, 'mage');
    expect(mods.filter((m) => m.stat === 'damage').reduce((a, m) => a + m.value, 0)).toBeCloseTo(0.06 + 0.05);
    // 飾品可以放兩格
    const acc = [...data.equipment.items.values()].find((i) => i.slot === 'accessory');
    s.inventory.push({ uid: 'a1', id: acc.id }, { uid: 'a2', id: acc.id });
    expect(equip(s, data, 'a1')).toBe('accessory1'); expect(equip(s, data, 'a2')).toBe('accessory2');
    expect(metaMods(s, data, 'rogue').some((m) => m.value === 0.05)).toBe(false);   // 法杖只有法師能用
    expect(talentRespec(s, data)).toBe(2); expect(s.talentPoints).toBe(3);
  });
});
