// 技能卡系統：持有清單、升級抽卡、寶箱升級、進化判定。規則來自 cards.json 的 rules 與 config。
// 內部約定：card.levels[n-1] 是「持有 n 級時的完整修正器組」（載入器已把設計部的逐級新增轉成累積）。
const GROUP = (type) => (type === 'stat' ? 'passive' : 'active');   // 招式強化與自動技能共用 active 欄位

export class CardSystem {
  constructor(data, classId, rng, extraChoices = 0) {
    this.data = data; this.classId = classId; this.rng = rng;
    this.owned = new Map();         // id -> level
    this.evolved = new Set();
    this.extraChoices = extraChoices;
    this.offers = 0;
    this.rules = data.cardRules || {};
    this.recent = new Map();        // id -> 最近出現次數（沒被選就降低權重，避免同一張卡一直出現）
  }
  slotsUsed(group) { let n = 0; for (const id of this.owned.keys()) if (GROUP(this.data.cards.get(id)?.type) === group) n++; return n; }
  slotLimit(group) { return this.data.config.slots?.[group] ?? 6; }
  classSkillIds() { return new Set((this.data.classes.get(this.classId)?.skills || []).map((s) => s.id)); }
  replacedBy(id) { for (const e of this.evolved) if (this.data.cards.get(e)?.replaces === id) return e; return null; }
  eligible() {
    const out = [];
    for (const c of this.data.cards.values()) {
      if (c.type === 'evolution' || c.hidden) continue;
      if (c.class && c.class !== this.classId) continue;
      if (c.type === 'skill_mod' && c.target && !this.classSkillIds().has(c.target)) continue;
      const lv = this.owned.get(c.id) || 0;
      if (lv >= c.maxLevel || this.replacedBy(c.id)) continue;
      if (lv === 0 && this.slotsUsed(GROUP(c.type)) >= this.slotLimit(GROUP(c.type))) continue;
      out.push(c);
    }
    return out;
  }
  weightOf(c, level) {
    let w = c.weight ?? 1;
    if (this.owned.has(c.id)) w *= this.rules.owned_weight_mult ?? 2;
    const late = this.rules.new_auto_weight_mult_after_level;
    if (late && c.type === 'auto' && !this.owned.has(c.id) && level >= late.level) w *= late.mult;
    w *= (this.rules.recent_weight_mult ?? 0.45) ** (this.recent.get(c.id) || 0);
    return w;
  }
  pickWeighted(pool, level) {
    const total = pool.reduce((s, c) => s + this.weightOf(c, level), 0);
    let r = this.rng.next() * total;
    for (let i = 0; i < pool.length; i++) { r -= this.weightOf(pool[i], level); if (r <= 0) return pool.splice(i, 1)[0]; }
    return pool.pop();
  }
  roll(level = 1) {
    const pool = this.eligible();
    const n = (this.data.config.cards_per_choice ?? 3) + this.extraChoices;
    const picks = [];
    // 第一次升級：保底 2 張本職業招式強化 + 1 張自動技能（設計部規則）
    if (this.offers === 0) {
      for (const [type, k] of [['skill_mod', 2], ['auto', 1]]) for (let i = 0; i < k; i++) {
        const sub = pool.filter((c) => c.type === type);
        if (!sub.length || picks.length >= n) continue;
        const c = this.pickWeighted(sub, level); pool.splice(pool.indexOf(c), 1); picks.push(c);
      }
    }
    // 進化保底（設計部 v1.7 rules）
    const take = (c) => { if (c && picks.length < n && !picks.includes(c)) { const i = pool.indexOf(c); if (i >= 0) pool.splice(i, 1); picks.push(c); } };
    if (this.offers > 0 && this.rules.evolution_path_offer) {
      // 持有進化路線上的招式強化卡、且未滿級 → 必出（多張取等級最高）
      const path = [...this.owned].filter(([id]) => this.evoPath().has(id) && this.data.cards.get(id)?.type === 'skill_mod')
        .map(([id, lv]) => ({ c: pool.find((x) => x.id === id), lv })).filter((x) => x.c).sort((a, b) => b.lv - a.lv);
      take(path[0]?.c);
    }
    if (this.offers > 0 && this.rules.evolution_stat_offer) {
      // 招式強化卡到 Lv4 以上、還沒有對應的屬性卡 → 必出那張屬性卡
      for (const e of this.data.cards.values()) {
        if (e.type !== 'evolution' || this.evolved.has(e.id) || (e.class && e.class !== this.classId)) continue;
        const req = e.requires || [];
        const mainOk = req.some((r) => this.data.cards.get(r.id)?.type === 'skill_mod' && (this.owned.get(r.id) || 0) >= 4);
        if (!mainOk) continue;
        for (const r of req) if (this.data.cards.get(r.id)?.type === 'stat' && (this.owned.get(r.id) || 0) < (r.level ?? 1)) take(pool.find((x) => x.id === r.id));
      }
    }
    while (picks.length < n && pool.length) picks.push(this.pickWeighted(pool, level));
    // 保底卡不要永遠在第 1 格
    for (let i = picks.length - 1; i > 0; i--) { const j = Math.floor(this.rng.next() * (i + 1)); [picks[i], picks[j]] = [picks[j], picks[i]]; }
    this.offers++;
    // 最近出現但沒被選的卡：權重遞減；每次抽卡全體衰減一次
    for (const [id, k] of this.recent) { const v = k * 0.5; if (v < 0.2) this.recent.delete(id); else this.recent.set(id, v); }
    for (const c of picks) this.recent.set(c.id, (this.recent.get(c.id) || 0) + 1);
    // 稀有度：稀有＝直升 2 級、史詩＝直升 3 級（不超過上限；第一次升級不給，避免教學期混亂）
    const R = this.rules.rarity || { rare: 0.14, epic: 0.03 };
    const opts = picks.map((c) => {
      const cur = this.owned.get(c.id) || 0, room = c.maxLevel - cur;
      let steps = 1, rarity = 'common';
      if (this.offers > 1 && room >= 2 && c.type !== 'fallback') {
        const r = this.rng.next();
        if (r < R.epic && room >= 3) { steps = 3; rarity = 'epic'; } else if (r < R.epic + R.rare) { steps = 2; rarity = 'rare'; }
      }
      return { id: c.id, card: c, level: cur + steps, from: cur, steps, rarity };
    });
    if (!opts.length) for (const f of this.data.config.full_build_fallback || [{ id: '_heal', name: '回復藥水', desc: '回復 30 生命', effect: { heal: 30 } }, { id: '_gold', name: '金幣袋', desc: '金幣 +25', effect: { gold: 25 } }])
      opts.push({ id: f.id, card: { ...f, type: 'fallback', icon: f.effect?.heal ? '🍗' : '💰' }, level: 1 });
    return opts;
  }
  add(id, steps = 1) {
    const c = this.data.cards.get(id);
    if (!c) return false;
    this.recent.delete(id);
    this.owned.set(id, Math.min(c.maxLevel, (this.owned.get(id) || 0) + steps));
    return true;
  }
  availableEvolution() {
    for (const c of this.data.cards.values()) {
      if (c.type !== 'evolution' || this.evolved.has(c.id)) continue;
      if (c.class && c.class !== this.classId) continue;
      const req = c.requires || [];
      if (req.length && req.every((r) => (this.owned.get(r.id) || 0) >= (r.level ?? 1))) return c;
    }
    return null;
  }
  // 本職業所有進化路線上的卡 id
  evoPath() {
    if (!this._evoPath) { this._evoPath = new Set(); for (const c of this.data.cards.values()) if (c.type === 'evolution' && (!c.class || c.class === this.classId)) for (const r of c.requires || []) this._evoPath.add(r.id); }
    return this._evoPath;
  }
  // 寶箱：升級已持有、未滿級的卡（優先進化路線上的招式強化卡）
  chestUpgrades(n = 1) {
    const evoPath = this.evoPath();
    const out = [];
    for (let i = 0; i < n; i++) {
      const cand = [...this.owned].filter(([id, lv]) => lv < (this.data.cards.get(id)?.maxLevel ?? 5) && !this.replacedBy(id)).map(([id]) => id);
      if (!cand.length) break;
      const pref = cand.filter((id) => evoPath.has(id) && this.data.cards.get(id)?.type === 'skill_mod');
      const pick = pref.length ? pref[0] : cand[Math.floor(this.rng.next() * cand.length)];
      this.add(pick); out.push({ id: pick, level: this.owned.get(pick), card: this.data.cards.get(pick) });
    }
    return out;
  }
  evolve(id) { this.evolved.add(id); }
  mods() {
    const out = [];
    for (const [id, lv] of this.owned) { const c = this.data.cards.get(id); if (c) out.push(...(c.levels[lv - 1] || [])); }
    for (const e of this.evolved) out.push(...(this.data.cards.get(e)?.levels[0] || []));   // 進化：疊在原卡滿級之上
    return out;
  }
  autoWeapons() { return [...this.owned.keys()].map((id) => this.data.cards.get(id)).filter((c) => c?.type === 'auto' && c.weapon); }
  summary() { return [...this.owned].map(([id, level]) => ({ id, level, card: this.data.cards.get(id) })); }
}

export function xpForLevel(curve, level) {
  if (Array.isArray(curve)) return curve[Math.min(level - 1, curve.length - 1)];
  const { base = 5, add = 3, growth = 1.12 } = curve || {};
  return Math.round((base + add * (level - 1)) * growth ** (level - 1));
}
