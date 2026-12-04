// 技能卡系統：持有清單、升級三選一、進化判定。
// 卡片每級的 levels[n-1] 是「該等級的完整修正器組」（取代前一級，不累加）。
export class CardSystem {
  constructor(data, classId, rng, extraChoices = 0) {
    this.data = data; this.classId = classId; this.rng = rng;
    this.owned = new Map();         // id -> level
    this.evolved = new Set();
    this.extraChoices = extraChoices;
  }
  slotsUsed(type) { let n = 0; for (const id of this.owned.keys()) if (this.data.cards.get(id)?.type === type) n++; return n; }
  slotLimit(type) { return this.data.config.slots?.[type] ?? 6; }
  eligible() {
    const out = [];
    for (const c of this.data.cards.values()) {
      if (c.type === 'evolution') continue;
      if (c.class && c.class !== this.classId) continue;
      if (c.target && c.type === 'skill_mod' && !this.classSkillIds().has(c.target)) continue;
      const lv = this.owned.get(c.id) || 0;
      if (lv >= c.maxLevel) continue;
      if ([...this.evolved].some((e) => this.data.cards.get(e)?.replaces === c.id)) continue;
      if (lv === 0 && this.slotsUsed(c.type) >= this.slotLimit(c.type)) continue;
      out.push(c);
    }
    return out;
  }
  classSkillIds() { return new Set((this.data.classes.get(this.classId)?.skills || []).map((s) => s.id)); }
  roll() {
    const pool = this.eligible();
    const n = (this.data.config.cards_per_choice ?? 3) + this.extraChoices;
    const picks = [];
    while (picks.length < n && pool.length) picks.push(pool.splice(Math.floor(this.rng.next() * pool.length), 1)[0]);
    const opts = picks.map((c) => ({ id: c.id, card: c, level: (this.owned.get(c.id) || 0) + 1 }));
    if (!opts.length) opts.push({ id: '_heal', card: { id: '_heal', type: 'fallback', name: '回復藥水', icon: '🧪', desc: '回復 30% 生命' }, level: 1 },
      { id: '_gold', card: { id: '_gold', type: 'fallback', name: '金幣袋', icon: '💰', desc: '金幣 +25' }, level: 1 });
    return opts;
  }
  add(id) {
    const c = this.data.cards.get(id);
    if (!c) return false;
    this.owned.set(id, Math.min(c.maxLevel, (this.owned.get(id) || 0) + 1));
    return true;
  }
  availableEvolution() {
    for (const c of this.data.cards.values()) {
      if (c.type !== 'evolution' || this.evolved.has(c.id)) continue;
      const req = c.requires || [];
      if (!req.length) continue;
      const [main, ...rest] = req;
      const mc = this.data.cards.get(main);
      if (!mc || (this.owned.get(main) || 0) < mc.maxLevel) continue;
      if (rest.every((r) => (this.owned.get(r) || 0) >= 1)) return c;
    }
    return null;
  }
  evolve(id) { this.evolved.add(id); }
  // 目前所有卡片給的修正器
  mods() {
    const out = [];
    for (const [id, lv] of this.owned) {
      const c = this.data.cards.get(id);
      if (!c) continue;
      const evo = [...this.evolved].map((e) => this.data.cards.get(e)).find((e) => e?.replaces === id);
      if (!evo) out.push(...(c.levels[lv - 1] || []));
    }
    for (const e of this.evolved) {
      const c = this.data.cards.get(e);
      const rep = c.replaces && this.data.cards.get(c.replaces);
      if (rep) out.push(...(rep.levels[rep.maxLevel - 1] || []));   // 進化保留原卡滿級效果再加上進化效果
      out.push(...(c.levels[0] || []));
    }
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
