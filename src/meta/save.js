// 存檔：瀏覽器 localStorage，免登入、免伺服器。有版本號與遷移，壞檔會備份後重建。
export const SAVE_KEY = 'okokok.save';
export const SAVE_VERSION = 2;

export function defaultSave() {
  return {
    version: SAVE_VERSION,
    gold: 0, accountXp: 0, accountLevel: 1, talentPoints: 0,
    talents: {},                      // talentId -> level
    inventory: [],                    // [{ uid, id, name, slot, class, rarity, mods }]（掉落當下的實際數值）
    equipped: { weapon: null, armor: null, accessory1: null, accessory2: null },   // slot -> uid
    unlockedClasses: ['mage'], clearedStages: [], unlockedStages: ['p_1'],
    selectedClass: 'mage',
    settings: { turnSpeed: 1, mouseSensitivity: 1, screenShake: true, viewBob: true, fov: 70, turnMode: 'smooth', fxIntensity: 1, hurtVignette: 1, moveMode: 'proto', cruise: false, volume: 0.8, showRadar: true, bloom: true, handedness: 'right', tutorialDone: false },
    stats: { runs: 0, wins: 0, kills: 0, bestTime: 0, playSeconds: 0 },
    best: {},                         // stageId -> 最久存活秒數
    history: [],                      // 最近 20 局結果（審查與平衡用）
  };
}

const MIGRATIONS = {
  // v1 → v2：設計部 v1.1 資料（副本 id 改為 p_1…、飾品欄改名）
  1: (s) => {
    const eq = s.equipped || {};
    const stages = (s.unlockedStages || []).filter((id) => id !== 'prologue');
    return { ...s, unlockedStages: stages.length ? stages : ['p_1'], equipped: { weapon: eq.weapon ?? null, armor: eq.armor ?? null, accessory1: eq.trinket1 ?? eq.accessory1 ?? null, accessory2: eq.trinket2 ?? eq.accessory2 ?? null } };
  },
};

export function migrate(s) {
  if (!s || typeof s !== 'object') return defaultSave();
  let v = s.version ?? 0;
  while (v < SAVE_VERSION) { const m = MIGRATIONS[v]; s = m ? m(s) : { ...s }; v++; s.version = v; }
  const d = defaultSave();
  return { ...d, ...s, settings: { ...d.settings, ...s.settings }, stats: { ...d.stats, ...s.stats }, equipped: { ...d.equipped, ...s.equipped } };
}

export function createSaveStore(storage = globalThis.localStorage) {
  let data;
  try { data = migrate(JSON.parse(storage?.getItem(SAVE_KEY) || 'null')); }
  catch (e) { console.warn('[save] 存檔損毀，已備份並重建', e); try { storage.setItem(SAVE_KEY + '.corrupt', storage.getItem(SAVE_KEY)); } catch {} data = defaultSave(); }
  const listeners = new Set();
  return {
    get: () => data,
    update(fn) { fn(data); this.flush(); listeners.forEach((l) => l(data)); },
    flush() { try { storage?.setItem(SAVE_KEY, JSON.stringify(data)); } catch (e) { console.warn('[save] 寫入失敗', e); } },
    reset() { data = defaultSave(); this.flush(); listeners.forEach((l) => l(data)); },
    export: () => JSON.stringify(data),
    import(json) { data = migrate(JSON.parse(json)); this.flush(); listeners.forEach((l) => l(data)); },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
