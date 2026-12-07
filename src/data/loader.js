// 資料表載入器：讀 public/data/*.json（設計部格式，見 docs/DATA_SCHEMA.md），轉成程式內部用的形狀並檢查。
// 原則：資料格式由設計部決定，差異在這裡轉接；不認得的 stat 只警告一次、不當掉。
export const DATA_FILES = ['config', 'classes', 'cards', 'enemies', 'waves', 'progression', 'talents', 'equipment', 'story'];
const OPTIONAL = new Set(['story', 'equipment', 'talents']);
export const SUPPORTED_SCHEMA = 1;

// 設計部 stat 名稱 → 程式內部名稱
export const STAT_ALIAS = {
  crit: 'crit_chance', revives: 'revive', choices_per_level: 'extra_choices', energy_cost: 'energy',
  projectiles: 'count', tick: 'hit_interval', orbit_radius: 'radius', rot_speed: 'speed', strikes: 'count',
};
// SCHEMA 列出的所有 stat（內部名稱）；有實作效果的見 IMPLEMENTED
export const KNOWN_STATS = new Set(`max_hp move_speed armor regen crit_chance crit_damage pickup_radius xp_gain gold_gain revive extra_choices reroll low_hp_damage heal_on_kill boss_damage cheat_death gem_burst
damage cooldown radius range speed width length pierce count duration energy delay meteor_count turn_speed invuln
split_count split_damage burn_dps burn_time fire_trail chain chain_falloff always_crit auto_cast_interval wind_reflect_ice freeze frozen_damage_taken shatter_damage seal_hold_time free_cast_chance
max_length linger_time linger_dps linger_slow echo_count echo_damage wave_damage wave_count lifesteal_per_hit parry_window counter_damage pull collapse_damage overheal_to_damage mirror_slash draw_time_max
mine_time mine_max poison_dps poison_stacks poison_spread bounce big_every big_mult always_mine mine_chain poison_pool pool_radius pool_time homing
charge_time damage_full full_charge_hold scatter_count scatter_damage scatter_on_partial scatter_recursive full_charge_crit mark_amp mark_spread rain_dps rain_radius rain_time all_full_charge fan_deg return pierce_full
hit_interval slow slow_time charges burst_damage burst_radius knockback size kill_heal heal_power heal_base heal_per_hit heal_cap smite_damage smite_count zone_dps zone_heal_ps zone_time overheal_shield_cap shield_burst smite_aoe_radius smite_kill_heal zone_follow zone_radius_mul zone_slow echo`.split(/\s+/));
export const IMPLEMENTED_STATS = new Set(`max_hp move_speed armor regen crit_chance crit_damage pickup_radius xp_gain gold_gain revive extra_choices low_hp_damage heal_on_kill boss_damage
damage cooldown radius range speed width length pierce count duration energy delay meteor_count split_count split_damage burn_dps burn_time chain chain_falloff always_crit auto_cast_interval freeze frozen_damage_taken free_cast_chance
max_length charge_time damage_full pierce_full scatter_count hit_interval slow slow_time burst_damage burst_radius knockback size kill_heal heal_power heal_base heal_per_hit heal_cap smite_damage smite_count zone_dps zone_heal_ps zone_time overheal_shield_cap shield_burst smite_aoe_radius smite_kill_heal zone_follow zone_radius_mul zone_slow echo seal_hold_time`.split(/\s+/));

// 自動技能卡 id → 行為（卡片可用 behavior 欄位覆寫）
const AUTO_BEHAVIOR = { auto_orbs: 'orbit', auto_aura: 'aura', auto_sprite: 'homing', auto_thunder_cloud: 'storm', auto_frost_nova: 'nova', auto_missile: 'homing', auto_boomerang: 'boomerang', auto_guard: 'guard' };
// 暫定圖的造型（依怪物原型）
const ARCH_SHAPE = { swarm: 'blob', runner: 'bat', tank: 'golem', ranged: 'goblin', charger: 'boar', exploder: 'imp', splitter: 'blob' };
const THEME_COLORS = { village: ['#6fd36b', '#8a6cc8', '#a07850', '#9be04a', '#b0684a', '#ff7a3a', '#4fb84a'], forest: ['#c87a5a', '#cfe8ff', '#6a8a3a', '#7aa04a', '#8a8a9a', '#c0a0ff', '#4a8a5a'], desert: ['#e8a050', '#a07a5a', '#b8a080', '#d08040', '#c89060', '#5a4a8a', '#e8d8a0'], frost: ['#a0c8ff', '#4a5a8a', '#8aa0c8', '#6aa0ff', '#c8d8ff', '#5ad0ff', '#f0f8ff'], void: ['#8a4aff', '#ff4ab0', '#5a2a8a', '#b04aff', '#3a2a6a', '#ff6aff', '#6a4a9a'] };
const ARCH_ORDER = ['swarm', 'runner', 'tank', 'ranged', 'charger', 'exploder', 'splitter'];

const warned = new Set();
function warnOnce(warnings, msg) { if (!warned.has(msg)) { warned.add(msg); warnings.push(msg); } }

function toMap(v) {
  const m = new Map();
  if (!v) return m;
  if (Array.isArray(v)) for (const o of v) m.set(o.id, o);
  else for (const [id, o] of Object.entries(v)) if (id !== 'schemaVersion' && o && typeof o === 'object') m.set(id, { id, ...o });
  return m;
}
function fixMod(m, warnings, where) {
  const stat = STAT_ALIAS[m.stat] || m.stat;
  if (!KNOWN_STATS.has(stat)) warnOnce(warnings, `不認得的 stat「${m.stat}」（${where}），已忽略`);
  return { ...m, stat };
}
function fixStats(s = {}) { const o = {}; for (const [k, v] of Object.entries(s)) o[STAT_ALIAS[k] || k] = v; return o; }
const normKey = (k) => { const s = String(k || '').toLowerCase(); return s === 'space' ? 'space' : s.startsWith('lmb(hold') ? 'hold' : s.startsWith('lmb') ? 'click' : s === 'rmb' ? 'drag' : s; };

export function normalize(raw) {
  const warnings = [];
  for (const [name, file] of Object.entries(raw)) {
    if (file && file.schemaVersion != null && file.schemaVersion > SUPPORTED_SCHEMA) warnings.push(`${name}.json schemaVersion ${file.schemaVersion} 比程式支援的 ${SUPPORTED_SCHEMA} 新`);
  }
  // ---- config ----
  const rc = raw.config || {};
  const config = {
    ...rc,
    player: { invuln: rc.player_iframes ?? 0.5, crit_damage: rc.crit_damage_base ?? 1.5, turn_speed: 2.4, ...(rc.player || {}) },
    slots: rc.slots || { active: rc.max_active_slots ?? 6, passive: rc.max_passive_slots ?? 6 },
    cards_per_choice: rc.cards_per_choice ?? rc.choices_per_level ?? 3,
  };
  delete config.schemaVersion;

  // ---- classes ----
  const classes = toMap(raw.classes?.classes ?? raw.classes);
  for (const c of classes.values()) {
    c.base = fixStats(c.base || c.stats || {});
    c.unlocked = c.unlocked ?? (c.unlock === 'start' || c.unlock == null);
    c.icon = c.icon || { mage: '🥷', sword: '⚔️', rogue: '😈', archer: '🏹', priest: '🙏' }[c.id] || '✦';
    c.skills = (c.skills || []).map((s) => {
      s = typeof s === 'string' ? { id: s } : { ...s };
      s.stats = fixStats(s.stats);
      s.key = normKey(s.key);
      s.icon = s.icon || { fire: '🔥', lightning: '⚡', wind: '🌪️', ice: '🧊', meteor: '☄️', rift: '🌀', booger: '🟢', arrow: '🏹', holy: '✨', lance: '🔱', dimension_sever: '🌌', booger_barrage: '🤧', sun_arrow: '🌞', angel_descent: '👼' }[s.id] || '✦';
      s.color = s.color || { fire: '#ff8a3a', lightning: '#cfe3ff', wind: '#b8ffd8', ice: '#9fe6ff', meteor: '#ffcf6b', rift: '#d8b4ff', booger: '#9be15d', arrow: '#ffe27a' }[s.id];
      return s;
    });
  }

  // ---- cards ----
  const cards = new Map();
  const cardRules = raw.cards?.rules || {};
  for (const c0 of raw.cards?.cards ?? []) {
    const c = { ...c0 };
    c.type = c.type || ({ skill: 'skill_mod', auto: 'auto', stat: 'stat' }[c.kind] || c.kind);
    const lv = (c.levels || []).map((l) => (l || []).map((m) => fixMod(m, warnings, `cards.${c.id}`)));
    // 設計部：levels[i] 是升到第 i+1 級「新增」的修正器 → 內部存成每級的累積完整組
    c.levelsRaw = lv;
    c.levels = c.cumulative === false || c.levelsAreTotals ? lv : lv.map((_, i) => lv.slice(0, i + 1).flat());
    c.maxLevel = c.maxLevel ?? c.max_level ?? (c.levels.length || config.card_max_level || 5);
    c.icon = c.icon || iconFor(c);
    c.weight = c.weight ?? 1;
    if (c.type === 'auto') c.weapon = c.weapon || { behavior: c.behavior || AUTO_BEHAVIOR[c.id] || 'homing', stats: fixStats(c.stats) };
    if (c.type === 'auto' && c.weapon) c.weapon.stats = fixStats(c.weapon.stats);
    cards.set(c.id, c);
  }
  const evo = raw.cards?.evolutions;
  for (const e of (Array.isArray(evo) ? evo : Object.entries(evo || {}).map(([id, o]) => ({ id, ...o })))) {
    const req = (e.requires || []).map((r) => (typeof r === 'string' ? { id: r.split('@')[0], level: Number(r.split('@')[1] || 1) } : r));
    cards.set(e.id, { type: 'evolution', maxLevel: 1, icon: e.icon || '🌟', ...e, requires: req, levels: [(e.mods || e.levels?.[0] || []).map((m) => fixMod(m, warnings, `evolutions.${e.id}`))] });
  }

  // ---- enemies ----
  const enemies = toMap(raw.enemies?.enemies ?? raw.enemies);
  const themeMap = raw.enemies?.theme_map || {};
  for (const e of enemies.values()) {
    const vis = e.radius ?? 1;
    e.size = e.size ?? vis * 1.3;
    e.r = e.collision_radius ?? (e.boss ? vis * 0.55 : vis * 0.6);
    e.damage = e.damage ?? e.contact_damage ?? 5;
    e.behavior = { keep_distance: 'ranged', charge: 'charger' }[e.behavior] || e.behavior || (e.boss ? 'boss' : 'chase');
    if (e.boss) e.behavior = 'boss';
    const a = e.attack || {};
    if (e.behavior === 'ranged') Object.assign(e, { range: e.range ?? a.range ?? 14, shot_cooldown: e.shot_cooldown ?? a.cooldown ?? 2.5, shot_speed: e.shot_speed ?? a.speed ?? 10, shot_damage: a.damage ?? e.damage, telegraph: a.telegraph ?? 0.5 });
    if (e.behavior === 'charger') Object.assign(e, { charge_speed: e.charge_speed ?? a.dash_speed ?? 13, charge_range: e.charge_range ?? a.trigger_range ?? 11, windup: a.windup ?? 0.7, charge_cooldown: a.cooldown ?? 3, dash_damage: a.damage ?? e.damage });
    if (e.behavior === 'suicide') Object.assign(e, { fuse: a.fuse ?? 0.7, blast_damage: a.damage ?? 15, blast_radius: a.radius ?? 2.5 });
    if (typeof e.sprite === 'string') e.sprite = { src: `assets/${e.sprite}`, frames: 4 };
    const arch = e.archetype || (e.elite ? (e.behavior === 'charger' ? 'charger' : 'tank') : null);
    // 魔王／守關者的暫定外觀依名稱區分（美術部正式圖之前，至少名字和樣子對得上）
    const BOSS_LOOK = [[/treant|樹人|古樹/, 'treant', '#6a8a3a'], [/bat|蝙/, 'bat', '#8a5ad0'], [/野豬|boar/, 'boar', '#a0603a'], [/石像|golem/, 'golem', '#b0a080'], [/騎士|knight/, 'golem', '#9ab8d8'], [/巨漢|brute/, 'golem', '#6a3a9a'], [/void|虛無/, 'imp', '#7a3ab0'], [/slime|史萊姆/, 'king', '#4fc0ff']];
    if (!e.shape && (e.boss || e.guardian)) { const key = `${e.id} ${e.name || ''}`; const m = BOSS_LOOK.find(([re]) => re.test(key)); if (m) { e.shape = m[1]; e.color = e.color || m[2]; } e.crown = true; }
    // 一般怪：名字有明顯特徵的先給對應造型（樹人、毒菇、寶藏小鬼）
    if (!e.shape && !e.boss && !e.guardian) {
      if (/樹人|treant/.test(`${e.id}${e.name}`)) { e.shape = 'treant'; }
      else if (/菇|mushroom/.test(`${e.id}${e.name}`)) e.shape = 'mushroom';
      else if (/寶藏|treasure/.test(`${e.id}${e.name}`)) { e.shape = 'treasure'; e.color = e.color || '#ffcf3a'; }
    }
    if (e.guardian && /樹人/.test(e.name || '')) e.color = '#9acb5a';   // 守關者樹人幼苗：淺綠、比古樹巨人小，兩者分得出來
    e.shape = e.shape || (e.boss ? 'king' : ARCH_SHAPE[arch] || 'blob');
    if (!e.color) { const pal = THEME_COLORS[e.theme] || THEME_COLORS.village; e.color = e.boss ? '#4fc0ff' : pal[Math.max(0, ARCH_ORDER.indexOf(arch))] || pal[0]; }
    e.name = e.name?.replace(/（精英）$/, '');
  }

  // ---- stages ----
  const stages = toMap(raw.waves?.stages ?? Object.fromEntries(Object.entries(raw.waves || {}).filter(([k]) => k !== 'schemaVersion' && k !== 'endless')));
  const stageOrder = [...stages.keys()];
  stageOrder.forEach((id, i) => { const st = stages.get(id); st.next = st.next ?? stageOrder[i + 1] ?? null; st.duration = st.duration ?? config.run_duration ?? 240; });
  if (!stages.has('sandbox')) stages.set('sandbox', { id: 'sandbox', name: '空白關卡（測試）', dev: true, theme: 'village', duration: 240, events: [{ t: [0, 240], enemy: enemies.has('slime') ? 'slime' : [...enemies.keys()][0], rate: 2, pattern: 'front_arc' }] });

  // ---- progression ----
  const rp = raw.progression || {};
  const progression = {
    ...rp,
    xp_curve: rp.xp_curve || rp.run_level?.xp_to_next || { base: 5, add: 3, growth: 1.12 },
    account_xp_curve: rp.account_xp_curve || rp.account_level?.xp_to_next || { base: 100, add: 40, growth: 1.08 },
    talent_points_per_level: rp.talent_points_per_level ?? rp.account_level?.talent_points_per_level ?? 1,
    gem_values: rp.run_level?.gem_values || { small: 1, medium: 5, large: 25 },
  };

  // ---- talents ----
  const talents = new Map();
  const branches = raw.talents?.branches || [];
  for (const b of branches) for (const n of b.nodes || []) talents.set(n.id, { ...n, branch: b.id, maxLevel: n.max ?? n.maxLevel ?? 10, perLevel: (n.per_level || n.perLevel || []).map((m) => fixMod(m, warnings, `talents.${n.id}`)), desc: n.desc || describeMods(n.per_level || n.perLevel || [], '／級') });
  for (const t of raw.talents?.talents || []) talents.set(t.id, { ...t, perLevel: (t.perLevel || []).map((m) => fixMod(m, warnings, `talents.${t.id}`)) });
  const talentRules = raw.talents?.rules || {};

  // ---- equipment ----
  const re = raw.equipment || {};
  const equipment = { slots: ['weapon', 'armor', 'trinket1', 'trinket2'], ...re };
  // 欄位展開：{id:'accessory', count:2} → accessory1、accessory2（顯示名「飾品一／飾品二」）
  const NUM = ['一', '二', '三', '四'];
  equipment.slotList = [];
  for (const sl of re.slots || equipment.slots) {
    const o = typeof sl === 'string' ? { id: sl, name: sl } : sl;
    const n = o.count ?? 1;
    for (let i = 0; i < n; i++) equipment.slotList.push({ id: n > 1 ? `${o.id}${i + 1}` : o.id, base: o.id, name: n > 1 ? `${o.name}${NUM[i]}` : o.name });
  }
  equipment.slots = equipment.slotList.map((x) => x.id);
  equipment.rarities = (re.rarities || []).map((r) => ({ ...r, weight: r.weight ?? r.drop_weight ?? 1 }));
  equipment.items = toMap(re.items ?? re.bases ?? []);
  for (const it of equipment.items.values()) { it.mods = (it.mods || (it.main ? [it.main] : [])).map((m) => fixMod(m, warnings, `equipment.${it.id}`)); }
  equipment.affixes = (re.affixes || []).map((a) => ({ ...a, mod: fixMod(a.mod, warnings, `affix.${a.id}`) }));

  const story = raw.story || {};

  for (const st of stages.values()) for (const ev of st.events || []) {
    if (ev.enemy && !enemies.has(ev.enemy)) warnings.push(`waves.${st.id}: 怪物 ${ev.enemy} 不在 enemies.json`);
  }
  for (const c of cards.values()) if (c.class && !classes.has(c.class)) warnings.push(`cards.${c.id}: 職業 ${c.class} 不存在`);
  return { config, classes, cards, cardRules, enemies, themeMap, stages, stageOrder, progression, talents, talentRules, branches, equipment, story, warnings };
}

function iconFor(c) {
  const t = c.target || '';
  if (c.type === 'skill_mod') return { fire: '🔥', lightning: '⚡', wind: '🌪️', ice: '🧊', meteor: '☄️', rift: '🌀', booger: '🟢', arrow: '🏹' }[t] || '📜';
  if (c.type === 'auto') return { auto_orbs: '🔮', auto_aura: '✨', auto_sprite: '🧚', auto_thunder_cloud: '🌩️', auto_frost_nova: '❄️', auto_missile: '🎯', auto_boomerang: '🪃', auto_guard: '🛡️' }[c.id] || '⚙️';
  return { stat_might: '💥', stat_haste: '⏳', stat_area: '📖', stat_swift: '👟', stat_magnet: '🧲', stat_precision: '🎯', stat_vitality: '❤️', stat_growth: '🌱' }[c.id] || '⭐';
}

// 修正器 → 中文短描述（卡片每級說明、天賦說明用）
export const STAT_NAME = { damage: '傷害', cooldown: '冷卻', radius: '範圍', move_speed: '移動速度', pickup_radius: '拾取範圍', crit_chance: '暴擊率', crit_damage: '暴擊傷害', max_hp: '最大生命', xp_gain: '經驗獲得', gold_gain: '金幣獲得', regen: '每秒回復', armor: '護甲', count: '數量', speed: '速度', width: '寬度', length: '長度', chain: '連鎖次數', split_count: '分裂數', split_damage: '分裂傷害', freeze: '凍結秒數', duration: '持續時間', pierce: '貫穿', revive: '復活次數', extra_choices: '選卡數', meteor_count: '隕石數', slow: '減速', burn_dps: '燃燒每秒傷害', burn_time: '燃燒秒數', range: '射程', hit_interval: '攻擊間隔', energy: '所需能量', free_cast_chance: '免冷卻機率', low_hp_damage: '低血量傷害', heal_on_kill: '擊殺回血', seal_hold_time: '結印時間', always_crit: '必定暴擊', chain_falloff: '連鎖不衰減', auto_cast_interval: '自動施放間隔', frozen_damage_taken: '凍結時受傷', kill_heal: '擊殺回血', heal_power: '回血效果', heal_base: '基礎回血', heal_per_hit: '每命中回血', heal_cap: '回血上限', smite_damage: '光矛傷害', smite_count: '光矛數', zone_dps: '聖域傷害', zone_heal_ps: '聖域回血', zone_time: '聖域秒數', overheal_shield_cap: '護盾上限', shield_burst: '護盾爆發', knockback: '擊退' };

Object.assign(STAT_NAME, { projectiles: '彈數', shatter_damage: '碎冰傷害', energy_cost: '大招能量', linger_time: '殘留秒數', linger_dps: '殘留每秒傷害', linger_slow: '殘留減速', max_length: '最大長度', echo_count: '回音次數', echo_damage: '回音傷害', wave_damage: '劍氣傷害', wave_count: '劍氣數', lifesteal_per_hit: '每擊吸血', parry_window: '格擋時間', counter_damage: '反擊傷害', mine_time: '地雷秒數', mine_max: '地雷上限', poison_dps: '毒每秒傷害', poison_stacks: '毒層數', poison_spread: '毒擴散', bounce: '彈跳次數', big_every: '每幾發強化', big_mult: '強化倍率', charge_time: '蓄力時間', full_charge_hold: '滿蓄保持', scatter_count: '散射數', scatter_damage: '散射傷害', scatter_on_partial: '未滿蓄也散射', crit: '暴擊率', full_charge_crit: '滿蓄必暴', mark_amp: '標記增傷', mark_spread: '標記擴散', rain_dps: '箭雨每秒傷害', rain_radius: '箭雨範圍', rain_time: '箭雨秒數', orbit_radius: '環繞半徑', strikes: '落雷次數', burst_damage: '爆發傷害', charges: '充能次數', pull: '吸引力', collapse_damage: '坍縮傷害', overheal_to_damage: '溢補轉傷害', always_mine: '必定留雷', mine_chain: '地雷連爆', poison_pool: '毒池', pool_radius: '毒池範圍', pool_time: '毒池秒數', scatter_recursive: '散射再散射', all_full_charge: '永遠滿蓄', fan_deg: '扇形角度', revives: '復活次數', choices_per_level: '選卡數', reroll: '重抽次數', wind_reflect_ice: '風刃反彈冰', fire_trail: '火焰足跡', mirror_slash: '鏡像斬擊', homing: '追蹤', return: '回旋', gem_burst: '寶石爆發', cheat_death: '免死一次' });
const FLAG = new Set(['always_crit', 'chain_falloff', 'scatter_on_partial', 'full_charge_crit', 'always_mine', 'mine_chain', 'poison_pool', 'scatter_recursive', 'all_full_charge', 'wind_reflect_ice', 'fire_trail', 'mirror_slash', 'homing', 'return', 'gem_burst', 'cheat_death', 'overheal_to_damage', 'mark_spread', 'poison_spread']);
const PCT = new Set(['crit', 'linger_slow', 'echo_damage', 'scatter_damage', 'mark_amp', 'lifesteal_per_hit', 'crit_chance', 'free_cast_chance', 'split_damage', 'slow', 'low_hp_damage', 'frozen_damage_taken']);
export function describeMods(mods, suffix = '') {
  return mods.map((m) => {
    const s = STAT_ALIAS[m.stat] || m.stat;
    const n = STAT_NAME[s] || STAT_NAME[m.stat];
    if (!n) return null; // 沒有中文名稱就不顯示，絕不露出內部欄位
    if (FLAG.has(s) && (m.value === true || m.op === 'set')) return n;
    if (m.op === 'mul') return `${n} ${m.value >= 0 ? '+' : '−'}${Math.round(Math.abs(m.value) * 100)}%${suffix}`;
    if (m.op === 'add') return `${n} ${m.value >= 0 ? '+' : '−'}${PCT.has(s) ? Math.round(Math.abs(m.value) * 100) + '%' : +Math.abs(m.value).toFixed(2)}${suffix}`;
    if (FLAG.has(s) || typeof m.value === 'boolean') return n;
    if (typeof m.value !== 'number') return n;
    return `${n} ${PCT.has(s) ? Math.round(m.value * 100) + '%' : m.value}`;
  }).filter(Boolean).join('，');
}

export async function loadData(baseUrl = './data/', fetchJson) {
  const get = fetchJson || (async (name) => {
    const r = await fetch(`${baseUrl}${name}.json`, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${name}.json 讀取失敗 (${r.status})`);
    return r.json();
  });
  const raw = {};
  await Promise.all(DATA_FILES.map(async (n) => {
    try { raw[n] = await get(n); } catch (e) { if (!OPTIONAL.has(n)) throw e; raw[n] = null; }
  }));
  const data = normalize(raw);
  for (const w of data.warnings) console.warn('[data]', w);
  return data;
}

// 卡片升級說明：把累積修正器彙總，寫成「分裂數 3 → 5」「傷害 +30% → +60%」這種看得出玩法變化的句子
function aggregate(mods) {
  const m = new Map();
  for (const x of mods || []) {
    const s = STAT_ALIAS[x.stat] || x.stat, k = `${s}|${x.op || 'set'}`;
    const prev = m.get(k);
    if (x.op === 'add' || x.op === 'mul') m.set(k, { s, op: x.op, v: (prev?.v || 0) + Number(x.value || 0) });
    else m.set(k, { s, op: 'set', v: x.value });
  }
  return m;
}
function fmtVal(s, op, v) {
  if (typeof v === 'boolean') return v ? '有' : '無';
  if (op === 'mul') return `${v >= 0 ? '+' : '−'}${Math.round(Math.abs(v) * 100)}%`;
  if (PCT.has(s)) return `${Math.round(v * 100)}%`;
  return op === 'add' ? `${v >= 0 ? '+' : '−'}${+Math.abs(v).toFixed(2)}` : `${+Number(v).toFixed(2)}`;
}
export function describeLevelChange(card, from, to) {
  const a = aggregate(from > 0 ? card.levels?.[from - 1] : []), b = aggregate(card.levels?.[to - 1]);
  const out = [];
  for (const [k, nb] of b) {
    const n = STAT_NAME[nb.s]; if (!n) continue;
    const na = a.get(k);
    if (FLAG.has(nb.s) || typeof nb.v === 'boolean') { if (!na) out.push(`✦ 解鎖：${n}`); continue; }
    if (na && na.v === nb.v) continue;
    // 加法型的整數數值（分裂數、連鎖次數…）用「基礎值 → 新值」比較有感；沒有基礎值就寫增量
    out.push(na ? `${n} ${fmtVal(nb.s, nb.op, na.v)} → ${fmtVal(nb.s, nb.op, nb.v)}` : `${n} ${fmtVal(nb.s, nb.op, nb.v)}`);
  }
  return out.join('，');
}
