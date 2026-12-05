// 故事劇情部：story.json 的參考實作（純函式＋一個 toast 佇列，不碰 DOM／Three.js）。
// 程式架構部可直接放到 src/story/storyRuntime.js，或照著改寫進 main.js／hud.js。

/** 一行文字 → 字串。支援 string 或 {gesture, keyboard, byClass:{id: string | {gesture, keyboard}}} */
export function pickLine(l, input = 'keyboard', classId = 'mage') {
  if (l == null) return '';
  if (typeof l === 'string') return l;
  const c = l.byClass?.[classId];
  if (c != null) return typeof c === 'string' ? c : (c[input] || c.keyboard || c.gesture || '');
  return l[input] || l.keyboard || l.gesture || '';
}

/** 有分版（手勢／鍵盤）的教學行停久一點；byClass 給的純字串算一般句 */
export function isTeachLine(l, classId = 'mage') {
  if (!l || typeof l !== 'object') return false;
  const c = l.byClass?.[classId];
  return c != null ? typeof c === 'object' : true;
}

/**
 * 開場要播哪些句子。已通關或看過的副本只播 introShort 一句。
 * 回傳 [{text, hold}]，hold＝這句顯示秒數（一般 2.4、教學 3.5）。
 */
export function introLines(story, stageId, { input, classId, seen }) {
  const st = story?.stages?.[stageId];
  if (!st) return [];
  if (seen && st.introShort) return [{ text: st.introShort, hold: 2.4 }];
  return (st.intro || []).map((l) => ({ text: pickLine(l, input, classId), hold: isTeachLine(l, classId) ? 3.5 : 2.4 })).filter((x) => x.text);
}

/** 魔王倒下：主線只播 outro，不出 bosses.defeat（避免同一句出現兩次） */
export function outroLines(story, stageId, { input, classId }) {
  return (story?.stages?.[stageId]?.outro || []).map((l) => pickLine(l, input, classId)).filter(Boolean);
}

/** 城鎮旁白：解鎖職業那次＝unlock 句＋town 句都給；同一句看過就換 repeat 隨機句 */
export function townLines(story, { lastCleared, newClass, seenTown = [], rand = Math.random }) {
  const key = lastCleared || '_start';
  const main = story?.town?.[key];
  const out = [];
  if (newClass && story?.classes?.[newClass]?.unlock) out.push(story.classes[newClass].unlock);
  if (main && (!seenTown.includes(key) || out.length)) out.push(main);
  if (!out.length) {
    const r = story?.town?.repeat || [];
    out.push(r.length ? r[Math.floor(rand() * r.length)] : main || '');
  }
  return { lines: out, markSeen: key };
}

const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? `{${k}}`));
const hasAll = (t, v) => [...t.matchAll(/\{(\w+)\}/g)].every(([, k]) => v[k] != null);

/** 死亡結算一句。vars 可給 time（字串）、bossHp、toBoss；chapter 為數字 */
export function defeatLine(story, { chapter = 0, vars = {}, rand = Math.random }) {
  const d = story?.defeat;
  if (!d) return '';
  if (Array.isArray(d)) return d[Math.floor(rand() * d.length)] || '';
  const withVars = (d.withVars || []).filter((t) => hasAll(t, vars));
  if (withVars.length) return fill(withVars[Math.floor(rand() * withVars.length)], vars);
  const pool = [d.byChapter?.[chapter], ...(d.any || [])].filter(Boolean);
  return pool[Math.floor(rand() * pool.length)] || '';
}

/** 無盡模式死亡。vars: time, delta（比上次多幾秒，>0 才給）, gap（離紀錄差幾秒，沒破才給）, record（true＝新紀錄） */
export function endlessDefeatLine(story, { vars = {}, record = false, rand = Math.random }) {
  const L = story?.endless?.defeat || [];
  const recordLine = L.find((t) => t.includes('新紀錄'));
  if (record && recordLine) return fill(recordLine, vars);
  const ok = L.filter((t) => t !== recordLine && /\{/.test(t) && hasAll(t, vars));
  const plain = L.filter((t) => !/\{/.test(t));
  const pool = ok.length ? ok : plain;
  return pool.length ? fill(pool[Math.floor(rand() * pool.length)], vars) : '';
}

/** 魔王 toast：{speaker?, text} 或舊格式字串 */
export function bossToast(story, enemyId, phase, { endless = false } = {}) {
  if (phase === 'defeat' && !endless) return null;
  const v = story?.bosses?.[enemyId]?.[phase];
  if (!v) return null;
  return typeof v === 'string' ? { text: v, priority: 4 } : { ...v, priority: 4 };
}

export function eventToast(story, kind) {
  const v = story?.events?.[kind];
  if (!v) return null;
  return typeof v === 'string' ? { text: v, priority: 2 } : { text: v.text, priority: v.priority ?? 2 };
}

/**
 * 一次只顯示一則的 toast 佇列。
 * - 優先順序高的先出；兩則之間至少隔 gap 秒。
 * - 停留時間＝1 + 0.2×字數，上限 5 秒。
 * - blocked()（選卡、暫停、開場字幕、慢動作）為 true 時不出，延後。
 * - 低優先（priority 1）在突襲中延後；一般提示排隊超過 3 秒、存活警告與閒聊超過 6 秒就丟掉（過時的指示比沒有更糟）。
 * - keep:true（寶箱內容、魔王台詞）不丟。
 * - 同一隻魔王 half 與 enrage 相隔 < 3 秒：只留 enrage。
 */
export class ToastQueue {
  constructor({ gap = 2.5, maxWait = 3, maxWaitLow = 6 } = {}) {
    Object.assign(this, { gap, maxWait, maxWaitLow, q: [], t: 0, cooldown: 0, showing: null });
  }
  push(item) {
    if (!item?.text) return;
    if (item.tag === 'enrage') this.q = this.q.filter((x) => !(x.tag === 'half' && x.boss === item.boss));
    this.q.push({ ...item, at: this.t });
  }
  /** 回傳這一 frame 要開始顯示的 toast（或 null）。show 由呼叫端負責 */
  update(dt, { blocked = false, surge = false } = {}) {
    this.t += dt;
    if (this.showing) { this.showing.left -= dt; if (this.showing.left <= 0) { this.showing = null; this.cooldown = this.gap; } }
    if (this.cooldown > 0) this.cooldown -= dt;
    this.q = this.q.filter((x) => x.keep || (x.priority >= 4) || this.t - x.at <= (x.priority === 2 ? this.maxWait : this.maxWaitLow));   // 會影響存活（3）與閒聊（1）最多等 6 秒，一般提示 3 秒
    if (this.showing || this.cooldown > 0 || blocked || !this.q.length) return null;
    const cand = this.q.filter((x) => !(surge && x.priority <= 1)).sort((a, b) => b.priority - a.priority || a.at - b.at)[0];
    if (!cand) return null;
    this.q.splice(this.q.indexOf(cand), 1);
    const len = [...cand.text].length + (cand.speaker ? [...cand.speaker].length : 0);
    this.showing = { ...cand, left: cand.sec ?? Math.min(5, 1 + 0.2 * len) };
    return this.showing;
  }
}
