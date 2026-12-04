// 存檔：瀏覽器 localStorage，免登入、免伺服器。有版本號與遷移，壞檔會備份後重建。
export const SAVE_KEY = 'okokok.save';
export const SAVE_VERSION = 1;

export function defaultSave() {
  return {
    version: SAVE_VERSION,
    gold: 0, accountXp: 0, accountLevel: 1, talentPoints: 0,
    talents: {},                      // talentId -> level
    inventory: [],                    // [{ uid, id }]
    equipped: { weapon: null, armor: null, trinket1: null, trinket2: null },   // slot -> uid
    unlockedClasses: ['mage'], clearedStages: [], unlockedStages: ['prologue', 'sandbox'],
    selectedClass: 'mage',
    settings: { turnSpeed: 1, moveMode: 'proto', volume: 0.8, showRadar: true, handedness: 'right', tutorialDone: false },
    stats: { runs: 0, wins: 0, kills: 0, bestTime: 0, playSeconds: 0 },
    history: [],                      // 最近 20 局結果（審查與平衡用）
  };
}

const MIGRATIONS = {
  // 0: (s) => ({ ...s, version: 1 }),   之後改格式時在這裡加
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
