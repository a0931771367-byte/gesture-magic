// 故事劇情部：story.json 的參考實作（純函式＋一個提示佇列，不碰 DOM／Three.js）。
// 程式架構部可直接放到 src/story/storyRuntime.js，或照著改寫進 main.js／hud.js。

/** 一行文字 → 字串。支援 string 或 {gesture, keyboard, byClass:{id: string | {gesture, keyboard}}} */
export function pickLine(l, input = 'keyboard', classId = 'mage') {
  if (l == null) return '';
  if (typeof l === 'string') return l;
  const c = l.byClass?.[classId];
  if (c != null) return typeof c === 'string' ? c : (c[input] || c.keyboard || c.gesture || '');
  return l[input] || l.keyboard || l.gesture || '';
}

export const taughtKey = (classId, input, step) => `${classId}:${input}:${step}`;

/**
 * 這局要教的操作：該職業×輸入方式還沒教過的前 max 步（跟副本無關，換職業第一次上場一定教得到）。
 * 回傳 [{key, text}]，播出後請把 key 記進存檔 taught[]。
 */
export function pendingTutorial(story, { classId, input, taught = [], max = 2 }) {
  const steps = story?.tutorials?.[classId] || [];
  const out = [];
  steps.forEach((l, i) => { const key = taughtKey(classId, input, i); if (out.length < max && !taught.includes(key)) out.push({ key, text: pickLine(l, input, classId) }); });
  return out.filter((x) => x.text);
}

/**
 * 開場字幕。看過這關的開場（seen）就只播 introShort；有沒教過的操作時插進教學句（停 3.5 秒），
 * 教學有 2 句時劇情只留第 1 句，總數最多 3 句。回傳 { lines:[{text, hold}], taughtKeys:[] }。
 */
export function introLines(story, stageId, { input = 'keyboard', classId = 'mage', seen = false, taught = [] } = {}) {
  const st = story?.stages?.[stageId];
  if (!st) return { lines: [], taughtKeys: [] };
  const tut = pendingTutorial(story, { classId, input, taught });
  let base = seen && st.introShort ? [st.introShort] : (st.intro || []);
  base = base.map((l) => pickLine(l, input, classId)).filter(Boolean).slice(0, Math.max(1, 3 - tut.length));
  return { lines: [...base.map((text) => ({ text, hold: 2.4 })), ...tut.map((t) => ({ text: t.text, hold: 3.5 }))], taughtKeys: tut.map((t) => t.key) };
}

/** 魔王倒下：主線只播 outro，不出 bosses.defeat（避免同一句出現兩次） */
export function outroLines(story, stageId, { input, classId } = {}) {
  return (story?.stages?.[stageId]?.outro || []).map((l) => pickLine(l, input, classId)).filter(Boolean);
}

/** 第一次打倒最終魔王：outro 後接 ending 字幕 */
export function endingLines(story, { stageId, firstClear }) {
  return firstClear && stageId === story?.ending_stage ? (story.ending || []) : [];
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
const pickNot = (pool, last, rand) => { const p = pool.length > 1 ? pool.filter((x) => x !== last) : pool; return p[Math.floor(rand() * p.length)] || ''; };

/**
 * 死亡結算一句。打到魔王才死：vars.bossHp（魔王剩餘 %）→ 用帶數字的句子。
 * 魔王前死：結算畫面已有進度條，不再講「差幾秒」，改抽章節提示或打氣，且不和上一句重複（last）。
 */
export function defeatLine(story, { chapter = 0, vars = {}, last = '', rand = Math.random }) {
  const d = story?.defeat;
  if (!d) return '';
  if (Array.isArray(d)) return pickNot(d, last, rand);
  const withVars = (d.withVars || []).filter((t) => hasAll(t, vars));
  if (withVars.length) return fill(withVars[Math.floor(rand() * withVars.length)], vars);
  return pickNot([d.byChapter?.[chapter], ...(d.any || [])].filter(Boolean), last, rand);
}

/** 無盡模式死亡。vars: time, delta（比上次多幾秒，>0 才給）, gap（離紀錄差幾秒，沒破才給）；record＝新紀錄 */
export function endlessDefeatLine(story, { vars = {}, record = false, rand = Math.random }) {
  const L = story?.endless?.defeat || [];
  const recordLine = L.find((t) => t.includes('新紀錄'));
  if (record && recordLine) return fill(recordLine, vars);
  const ok = L.filter((t) => t !== recordLine && /\{/.test(t) && hasAll(t, vars));
  const plain = L.filter((t) => !/\{/.test(t));
  const pool = ok.length ? ok : plain;
  return pool.length ? fill(pool[Math.floor(rand() * pool.length)], vars) : '';
}

/** 魔王台詞：{speaker?, text}。氣氛台詞優先度 2.5（低於存活警告 3），不丟。 */
export function bossToast(story, enemyId, phase, { endless = false } = {}) {
  if (phase === 'defeat' && !endless) return null;
  const v = story?.bosses?.[enemyId]?.[phase];
  if (!v) return null;
  return { ...(typeof v === 'string' ? { text: v } : v), priority: 2.5, keep: true };
}

/** 地圖事件提示。duration＝事件持續秒數（祭壇、商人這類會停留的事件，提示在事件結束前都還有效） */
export function eventToast(story, kind, { duration } = {}) {
  const v = story?.events?.[kind];
  if (!v) return null;
  const o = typeof v === 'string' ? { text: v, priority: 2 } : { text: v.text, priority: v.priority ?? 2 };
  if (duration) o.life = Math.max(4, duration - 5);
  return o;
}

/**
 * 一次只顯示一則的提示佇列（時間用遊戲時間；選卡、暫停時呼叫端傳 dt=0 並 blocked）。
 * - 優先度高的先出；兩則之間隔 gap（0.7 秒）。
 * - 停留 1.2＋0.12×字數秒，上限 3.5；呼叫端給的 sec 取較大者，上限 4.5。
 * - 存活警告（3）可以插隊：打斷正在顯示的 <3 項目，被打斷的放回佇列最前面、剩下的時間保留；
 *   存活警告 1.5 秒內先後到：併成一則（最多三則）。
 * - 同時（0.4 秒內）進來的兩則一般提示合併成一則。
 * - 過期：存活警告 2.5 秒、一般 5 秒、閒聊 8 秒；給了 life（事件持續時間）就用 life；keep 不丟。
 * - 突襲中閒聊（1）延後。
 * - delay：幾秒後才可以出（魔王台詞等大字演完）。
 * - suspend()：畫面被別的東西蓋住（選卡、魔王登場大字）時，把正在顯示的放回佇列。
 */
export class ToastQueue {
  constructor({ gap = 0.7, wait = { 1: 8, 2: 5, 2.5: 99, 3: 2.5 } } = {}) {
    Object.assign(this, { gap, wait, q: [], t: 0, cooldown: 0, showing: null });
  }
  static dwell(it) { const len = [...it.text].length + (it.speaker ? [...it.speaker].length : 0); return Math.min(it.sec ? 4.5 : 3.5, Math.max(it.sec || 0, 1.2 + 0.12 * len)); }
  push(item) {
    if (!item?.text) return;
    if (item.tag === 'enrage') this.q = this.q.filter((x) => !(x.tag === 'half' && x.boss === item.boss));
    this.q.push({ priority: 2, ...item, at: this.t + (item.delay || 0) });
  }
  suspend() {
    if (!this.showing) return;
    const s = this.showing; this.showing = null;
    if (s.left > 0.6) this.q.unshift({ ...s, at: this.t, keep: true, resumed: true });
  }
  expired(x) { if (x.keep) return false; const w = x.life ?? this.wait[x.priority] ?? 5; return this.t - x.at > w; }
  /** 回傳這一 frame 要開始顯示的提示（或 null）。顯示由呼叫端負責；回傳物件的 left＝要停幾秒 */
  update(dt, { blocked = false, surge = false } = {}) {
    this.t += dt;
    if (this.showing) { this.showing.left -= dt; if (this.showing.left <= 0) { this.showing = null; this.cooldown = this.gap; } }
    if (this.cooldown > 0) this.cooldown -= dt;
    this.q = this.q.filter((x) => !this.expired(x));
    if (blocked) return null;
    const ready = this.q.filter((x) => x.at <= this.t && !(surge && x.priority <= 1));
    if (!ready.length) return null;
    ready.sort((a, b) => (b.priority >= 3) - (a.priority >= 3) || (b.resumed ? 1 : 0) - (a.resumed ? 1 : 0) || b.priority - a.priority || a.at - b.at);
    let cand = ready[0];
    if (this.showing) {
      if (cand.priority >= 3 && this.showing.priority >= 3 && this.t - this.showing.shownAt < 1.5 && (this.showing.merged || 0) < 2) {   // 兩則存活警告幾乎同時：併成一則
        this.q.splice(this.q.indexOf(cand), 1);
        const text = `${this.showing.text}　${cand.text}`;
        this.showing = { ...this.showing, text, merged: (this.showing.merged || 0) + 1, left: ToastQueue.dwell({ text }), _k2: cand._k };
        return this.showing;
      }
      if (!(cand.priority >= 3 && this.showing.priority < 3)) return null;
      this.suspend();                                  // 存活警告插隊
    } else if (this.cooldown > 0 && cand.priority < 3) return null;
    this.q.splice(this.q.indexOf(cand), 1);
    if (cand.priority <= 2 && !cand.resumed) {        // 同時進來的一般提示合併
      const mate = this.q.find((x) => x.priority <= 2 && !x.speaker && !x.resumed && x.at <= this.t && Math.abs(x.at - cand.at) < 0.4 && [...x.text].length + [...cand.text].length <= 30);
      if (mate) { this.q.splice(this.q.indexOf(mate), 1); cand = { ...cand, text: `${cand.text}　${mate.text}`, sec: Math.max(cand.sec || 0, mate.sec || 0) || undefined, _k2: mate._k }; }
    }
    this.showing = { ...cand, shownAt: this.t, left: cand.resumed ? cand.left : ToastQueue.dwell(cand) };
    this.cooldown = 0;
    return this.showing;
  }
}
