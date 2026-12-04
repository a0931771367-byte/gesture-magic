// 局外成長：把存檔（天賦、裝備）轉成修正器帶進局內；把結算結果寫回存檔。
import { xpForLevel } from '../sim/cards.js';

export function metaMods(save, data, classId) {
  const mods = [];
  for (const [id, lv] of Object.entries(save.talents || {})) {
    const t = data.talents.get(id);
    if (!t || !lv) continue;
    for (const m of t.perLevel || []) mods.push({ ...m, value: m.value * lv });
  }
  for (const uid of Object.values(save.equipped || {})) {
    if (!uid) continue;
    const inv = save.inventory.find((i) => i.uid === uid);
    const item = itemOf(inv, data);
    if (!item || (item.class && item.class !== classId)) continue;
    mods.push(...(item.mods || []));
  }
  return mods;
}

// 背包物品：v1.1 起存「掉落當下的實際數值」；舊存檔只有 id，就回頭查底材
export function itemOf(inv, data) {
  if (!inv) return null;
  const base = data.equipment.items.get(inv.id);
  if (inv.mods) return { ...base, ...inv };
  return base ? { ...base, ...inv, rarity: inv.rarity ?? base.rarity ?? 'common' } : null;
}
export function slotFits(slotId, item, data) {
  const sl = (data.equipment.slotList || []).find((x) => x.id === slotId);
  return !!item && (sl ? sl.base === item.slot : slotId === item.slot);
}

let uidN = 0;
const newUid = () => `${Date.now().toString(36)}${(uidN++).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export function applyRunResult(save, result, data) {
  const out = { levelsGained: 0, newUnlocks: [] };
  save.gold += result.gold;
  save.accountXp += result.accountXp;
  const curve = data.progression.account_xp_curve || { base: 100, add: 40, growth: 1.08 };
  while (save.accountXp >= xpForLevel(curve, save.accountLevel)) {
    save.accountXp -= xpForLevel(curve, save.accountLevel);
    save.accountLevel++; save.talentPoints += data.progression.talent_points_per_level ?? 1; out.levelsGained++;
  }
  out.autoEquipped = [];
  for (const it of result.loot || []) {
    const inv = typeof it === 'string' ? { uid: newUid(), id: it, new: true } : { uid: newUid(), ...it, new: true };
    save.inventory.push(inv);
    // 對應欄位是空的、而且是這個職業能用的 → 自動裝上
    const item = itemOf(inv, data);
    if (item && (!item.class || item.class === result.classId)) {
      const free = (data.equipment.slots || []).find((sl) => slotFits(sl, item, data) && !save.equipped[sl]);
      if (free) { save.equipped[free] = inv.uid; out.autoEquipped.push(item.name); }
    }
  }
  save.best = save.best || {};
  out.best = save.best[result.stage] || 0;
  if (!result.victory && result.time > out.best) save.best[result.stage] = Math.round(result.time);
  out.firstClear = false;
  save.stats.runs++; save.stats.kills += result.kills; save.stats.playSeconds += Math.round(result.time);
  if (result.victory) {
    save.stats.wins++;
    const st = data.stages.get(result.stage);
    if (!save.unlockedStages.includes(result.stage) && data.stages.has(result.stage)) save.unlockedStages.push(result.stage);   // 從網址直接開的關卡：通關後也算解鎖，不會出現「已通關卻上鎖」
    if (!save.clearedStages.includes(result.stage)) {
      save.clearedStages.push(result.stage);
      out.firstClear = true;
      out.firstClearGold = result.firstClearGold || 0;
      save.gold += out.firstClearGold;
    }
    // 解鎖：下一關（stage.next）＋ unlock 條件等於這關的職業
    const unlocks = [...(st?.unlocks || [])];
    if (st?.next) unlocks.push(st.next);
    for (const c of data.classes.values()) if (c.unlock === result.stage) unlocks.push(c.id);
    for (const u of unlocks) {
      if (data.classes.has(u) && !save.unlockedClasses.includes(u)) { save.unlockedClasses.push(u); out.newUnlocks.push(u); }
      else if (data.stages.has(u) && !save.unlockedStages.includes(u)) { save.unlockedStages.push(u); out.newUnlocks.push(u); }
    }
  }
  save.history.unshift({ at: Date.now(), ...result, levelTimes: undefined });
  save.history.length = Math.min(save.history.length, 20);
  return out;
}

export function talentCanBuy(save, data, id) {
  const t = data.talents.get(id); if (!t) return false;
  const lv = save.talents[id] || 0;
  if (lv >= (t.maxLevel ?? 10) || save.talentPoints < (t.cost ?? 1)) return false;
  for (const [rid, rlv] of Object.entries(t.requires || {})) if ((save.talents[rid] || 0) < rlv) return false;
  if (t.capstone) return branchPoints(save, data, t.branch) >= (data.talentRules?.capstone_requires_points_in_branch ?? 15);
  return true;
}
// 某分支已投入的點數（頂點天賦本身不算）
export function branchPoints(save, data, branch) {
  let n = 0;
  for (const [id, lv] of Object.entries(save.talents || {})) { const t = data.talents.get(id); if (t && t.branch === branch && !t.capstone) n += lv * (t.cost ?? 1); }
  return n;
}
export function talentBuy(save, data, id) {
  if (!talentCanBuy(save, data, id)) return false;
  const t = data.talents.get(id);
  save.talents[id] = (save.talents[id] || 0) + 1; save.talentPoints -= t.cost ?? 1; return true;
}
// 免費洗點
export function talentRespec(save, data) {
  let refund = 0;
  for (const [id, lv] of Object.entries(save.talents)) refund += lv * (data.talents.get(id)?.cost ?? 1);
  save.talents = {}; save.talentPoints += refund; return refund;
}
export function equip(save, data, uid) {
  const inv = save.inventory.find((i) => i.uid === uid); const item = itemOf(inv, data);
  if (!item) return false;
  const fits = (data.equipment.slots || []).filter((sl) => slotFits(sl, item, data));
  if (!fits.length) return false;
  const slot = fits.find((sl) => save.equipped[sl] === uid) || fits.find((sl) => !save.equipped[sl]) || fits[0];
  for (const k of Object.keys(save.equipped)) if (save.equipped[k] === uid) save.equipped[k] = null;
  save.equipped[slot] = uid; return slot;
}
export function unequip(save, slot) { save.equipped[slot] = null; }
