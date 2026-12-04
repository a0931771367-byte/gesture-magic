// 資料表載入器：讀 public/data/*.json，正規化成程式好用的形狀並檢查必要欄位。
// 設計部改 JSON 就生效；格式說明見 docs/ARCHITECTURE.md 與設計部的 SCHEMA.md。
export const DATA_FILES = ['config', 'classes', 'cards', 'enemies', 'waves', 'progression', 'talents', 'equipment', 'story'];
const OPTIONAL = new Set(['story', 'equipment', 'talents']);
export const SUPPORTED_SCHEMA = 1;

// 陣列或 {id: obj} 物件都接受，統一成 Map
function toMap(v, key) {
  const m = new Map();
  if (!v) return m;
  if (Array.isArray(v)) for (const o of v) m.set(o.id, o);
  else for (const [id, o] of Object.entries(v)) m.set(id, { id, ...o });
  if (key && m.has(undefined)) throw new Error(`${key}: 有項目缺少 id`);
  return m;
}

export function normalize(raw) {
  const warnings = [];
  for (const [name, file] of Object.entries(raw)) {
    if (file && file.schemaVersion != null && file.schemaVersion > SUPPORTED_SCHEMA)
      warnings.push(`${name}.json schemaVersion ${file.schemaVersion} 比程式支援的 ${SUPPORTED_SCHEMA} 新`);
  }
  const config = { ...(raw.config || {}) };
  delete config.schemaVersion;
  const classes = toMap(raw.classes?.classes ?? raw.classes, 'classes');
  classes.delete('schemaVersion');
  for (const c of classes.values()) {
    c.skills = (c.skills || []).map((s) => (typeof s === 'string' ? { id: s } : s));
    c.base = c.base || c.stats || {};
  }
  const cards = toMap(raw.cards?.cards ?? [], 'cards');
  for (const c of cards.values()) {
    c.levels = c.levels || [];
    c.maxLevel = c.maxLevel ?? c.max_level ?? (c.levels.length || 1);
  }
  const evo = raw.cards?.evolutions;
  if (evo) for (const e of (Array.isArray(evo) ? evo : Object.entries(evo).map(([id, o]) => ({ id, ...o })))) {
    cards.set(e.id, { type: 'evolution', maxLevel: 1, levels: e.levels || [e.mods || []], ...e });
  }
  const enemies = toMap(raw.enemies?.enemies ?? raw.enemies, 'enemies');
  enemies.delete('schemaVersion');
  const stages = toMap(raw.waves?.stages ?? Object.fromEntries(Object.entries(raw.waves || {}).filter(([k]) => k !== 'schemaVersion')), 'waves');
  const progression = { ...(raw.progression || {}) };
  const talents = toMap(raw.talents?.talents ?? [], 'talents');
  const equipment = { slots: ['weapon', 'armor', 'trinket1', 'trinket2'], rarities: [], ...(raw.equipment || {}) };
  equipment.items = toMap(raw.equipment?.items ?? raw.equipment?.bases ?? []);
  const story = raw.story || {};

  // 交叉檢查：波次引用的怪物都要存在
  for (const st of stages.values()) for (const ev of st.events || []) {
    if (ev.enemy && !enemies.has(ev.enemy)) warnings.push(`waves.${st.id}: 怪物 ${ev.enemy} 不在 enemies.json`);
  }
  for (const c of cards.values()) {
    if (c.class && !classes.has(c.class)) warnings.push(`cards.${c.id}: 職業 ${c.class} 不存在`);
  }
  return { config, classes, cards, enemies, stages, progression, talents, equipment, story, warnings };
}

// fetchJson 可注入（node 測試用 fs 讀）
export async function loadData(baseUrl = './data/', fetchJson) {
  const get = fetchJson || (async (name) => {
    const r = await fetch(`${baseUrl}${name}.json`, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${name}.json 讀取失敗 (${r.status})`);
    return r.json();
  });
  const raw = {};
  await Promise.all(DATA_FILES.map(async (n) => {
    try { raw[n] = await get(n); }
    catch (e) { if (!OPTIONAL.has(n)) throw e; raw[n] = null; }
  }));
  const data = normalize(raw);
  for (const w of data.warnings) console.warn('[data]', w);
  return data;
}
