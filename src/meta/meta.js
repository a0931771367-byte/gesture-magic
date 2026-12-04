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
    const item = inv && data.equipment.items.get(inv.id);
    if (!item || (item.class && item.class !== classId)) continue;
    mods.push(...(item.mods || []));
  }
  return mods;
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
  for (const id of result.loot || []) save.inventory.push({ uid: newUid(), id });
  save.stats.runs++; save.stats.kills += result.kills; save.stats.playSeconds += Math.round(result.time);
  if (result.victory) {
    save.stats.wins++;
    if (!save.clearedStages.includes(result.stage)) save.clearedStages.push(result.stage);
    const st = data.stages.get(result.stage);
    for (const u of st?.unlocks || []) {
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
  return true;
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
  const inv = save.inventory.find((i) => i.uid === uid); const item = inv && data.equipment.items.get(inv.id);
  if (!item) return false;
  let slot = item.slot;
  if (slot === 'trinket') slot = !save.equipped.trinket1 || save.equipped.trinket1 === uid ? 'trinket1' : (!save.equipped.trinket2 ? 'trinket2' : 'trinket1');
  for (const k of Object.keys(save.equipped)) if (save.equipped[k] === uid) save.equipped[k] = null;
  save.equipped[slot] = uid; return slot;
}
export function unequip(save, slot) { save.equipped[slot] = null; }
