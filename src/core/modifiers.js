// 統一修正器（卡片、天賦、裝備詞綴共用，格式由設計部定義）：
//   { stat: "damage", op: "add" | "mul" | "set", value: 0.1, target?: "fire" }
// 計算順序：base → 加總所有 add → ×(1 + Σmul) → 最後一個 set 覆蓋。
// target 省略＝全域：查詢任何 target 的同名數值都會套用。
// 設計部規則：cooldown 的 Σmul 下限 −0.6、冷卻最低 0.15 秒（base 為 0 的不受最低值限制）
export const COOLDOWN_MUL_MIN = -0.6, COOLDOWN_MIN = 0.15;
export function computeStat(base, mods, stat, target) {
  let add = 0, mul = 0, set, hasSet = false;
  for (let i = 0; i < mods.length; i++) {
    const m = mods[i];
    if (m.stat !== stat) continue;
    if (m.target && m.target !== target) continue;
    if (m.op === 'add') add += m.value;
    else if (m.op === 'mul') mul += m.value;
    else if (m.op === 'set') { set = m.value; hasSet = true; }
  }
  if (hasSet) return set;
  if (stat === 'cooldown') { mul = Math.max(COOLDOWN_MUL_MIN, mul); const v = ((base ?? 0) + add) * (1 + mul); return base ? Math.max(COOLDOWN_MIN, v) : v; }
  return ((base ?? 0) + add) * (1 + mul);
}

// 把一整組基礎數值套上修正器，回傳新物件（含只出現在 set/add 旗標裡的數值，例如 split_count）。
export function computeStats(baseStats, mods, target) {
  const out = {};
  const keys = new Set(Object.keys(baseStats || {}));
  for (const m of mods) if (!m.target || m.target === target) keys.add(m.stat);
  for (const k of keys) out[k] = computeStat(baseStats?.[k], mods, k, target);
  return out;
}

// 只取有指定 target 的修正器（給「這張卡改了什麼」的 UI 用）
export const modsFor = (mods, target) => mods.filter((m) => m.target === target);
