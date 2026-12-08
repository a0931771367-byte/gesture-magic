// 故事劇情部：story.json 的參考實作（純函式＋一個提示佇列，不碰 DOM／Three.js）。
// 程式架構部可直接放到 src/story/storyRuntime.js，或照著改寫進 main.js／hud.js。

/** 一行文字 → 字串。支援 string 或 {gesture, keyboard, byClass:{id: string | {gesture, keyboard}}} */
export function pickLine(l, input = 'keyboard', classId = 'mage') {
  if (l == null) return '';
  if (typeof l === 'string') return l;
  if (l.text != null && l.speaker) return l;   // 第 15 輪：{speaker, text} 名牌格式原樣傳給畫面
  const c = l.byClass?.[classId];
  if (c != null) return typeof c === 'string' ? c : (c[input] || c.keyboard || c.gesture || '');
  return l[input] || l.keyboard || l.gesture || '';
}

export const taughtKey = (classId, input, step) => `${classId}:${input}:${step}`;

/**
 * 這局要教的操作：該職業×輸入方式還沒教過的前 max 步（跟副本無關，換職業第一次上場一定教得到）。
 * 先教這個職業的攻擊；手勢模式第二步教左手移動（所有職業共用一步，依移動模式 proto／joystick）。
 * 回傳 [{key, text}]；請在那句「完整播完」後才把 key 記進存檔 taught[]。
 */
export function pendingTutorial(story, { classId, input, taught = [], max = 2, moveMode = 'proto' }) {
  const T = story?.tutorials || {};
  const steps = [];
  (T[classId] || []).forEach((l, i) => steps.push({ key: taughtKey(classId, input, i), line: l }));
  if (input === 'gesture' && T._move?.[moveMode]) steps.splice(Math.min(1, steps.length), 0, { key: `all:gesture:move:${moveMode}`, line: T._move[moveMode] });   // 先教攻擊，再教移動（站著不動也打得到怪）
  return steps.filter((x) => !taught.includes(x.key)).slice(0, max).map((x) => ({ key: x.key, text: pickLine(x.line, input, classId) })).filter((x) => x.text);
}

/** 依條件觸發的一次性教學（例如第一次能量夠放隕石）。回傳 [{key, when, text}] */
export function triggerTutorials(story, { classId, input, taught = [] }) {
  return Object.entries(story?.tutorial_triggers?.[classId] || {}).map(([id, t]) => ({ key: `${classId}:${input}:${id}`, when: t.when, text: pickLine(t.line, input, classId), speaker: t.speaker }))
    .filter((x) => x.text && !taught.includes(x.key));
}

/** 開場劇情句。看過這關的開場就只播 introShort；有教學要接在後面時劇情最多留 2 句（每關最重要的句子放第 1 句）。 */
export function introLines(story, stageId, { input = 'keyboard', classId = 'mage', seen = false, withTutorial = false } = {}) {
  const st = story?.stages?.[stageId];
  if (!st) return [];
  const base = seen && st.introShort ? [st.introShort] : (st.intro || []);
  return base.map((l) => pickLine(l, input, classId)).filter(Boolean).slice(0, withTutorial ? 2 : 3).map((text) => ({ text, hold: 2.4 }));
}

/** 教學句（停 3.5 秒，播完才算教過） */
export const tutorialLines = (tut) => tut.map((t) => ({ text: t.text, hold: 3.5, key: t.key }));

/** 魔王倒下：主線只播 outro，不出 bosses.defeat。inGame＝遊戲內字幕：只有第一次通關播第 1 句，完整兩句留給結算畫面 */
export function outroLines(story, stageId, { input, classId, inGame = false, firstClear = true } = {}) {
  const L = (story?.stages?.[stageId]?.outro || []).map((l) => pickLine(l, input, classId)).filter(Boolean);
  return inGame ? (firstClear ? L.slice(0, 1) : []) : L;
}

/** 第一次打倒最終魔王：outro 後接 ending 字幕 */
export function endingLines(story, { stageId, firstClear, classId = 'mage' }) {
  return firstClear && stageId === story?.ending_stage ? (story.ending || []).map((l) => pickLine(l, 'keyboard', classId)).filter(Boolean) : [];   // byClass：用雷恩、諾雅打完時講自己用「你」
}

/** 城鎮旁白：解鎖職業那次＝unlock 句＋town 句都給；同一句看過就換 repeat 隨機句 */
export function townLines(story, { lastCleared, newClass, seenTown = [], rand = Math.random, classId = 'mage', joined = [], greet = null }) {
  const key = lastCleared || '_start';
  const tv = story?.town?.[key], perClass = key === '_start' && tv?.byClass?.[classId];
  const seenKey = perClass ? `_start:${classId}` : key;   // 第 13 輪：每個職業第一次被選時都講一次自己的開場
  const main = pickLine(tv, 'keyboard', classId);   // town 句也支援 byClass（例如選雷恩時不講「雷恩快撐不住了」）
  const out = [];
  if (newClass && story?.classes?.[newClass]?.unlock) out.push(story.classes[newClass].unlock);
  if (main && (!seenTown.includes(seenKey) || out.length)) out.push(main);
  if (!out.length) {
    // 第 17 輪：本人版（只有 byClass 有字、或標 self）要等這位夥伴在劇情上加入後才抽，開局用雷恩不會聽到「冰在退」
    const selfOnly = (l) => l && typeof l === 'object' && !l.prejoin && (l.self || (!l.keyboard && !l.gesture && l.byClass?.[classId]));
    // 劇情部 v19：prejoin＝加入前的本人版（例如雷恩還在冰裡時「你的印比你的身體先醒了」），加入後就不再抽
    const preOk = (l) => !l?.prejoin || !joined.includes(classId);
    const ok = (l) => (!l?.party || (l.party !== classId && joined.includes(l.party))) && (!selfOnly(l) || joined.includes(classId)) && preOk(l);   // party：這位夥伴已加入、又不是正在玩的職業時才抽（艾德對主角講夥伴）
    const reps = (story?.town?.repeat || []).filter(ok);
    // 第 17 輪：夥伴剛加入後第一次回城，固定講一句這位新夥伴在營地的事
    const g = greet && greet !== classId ? reps.filter((l) => l?.party === greet).map((l) => pickLine(l, 'keyboard', classId)).filter(Boolean) : [];
    const r = reps.map((l) => pickLine(l, 'keyboard', classId)).filter(Boolean);   // byClass 為空字串＝這個職業不抽這句
    const pool = g.length ? g : r;
    out.push(pool.length ? pool[Math.floor(rand() * pool.length)] : main || '');
  }
  return { lines: out, markSeen: seenKey };
}

const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? `{${k}}`));
const hasAll = (t, v) => [...t.matchAll(/\{(\w+)\}/g)].every(([, k]) => v[k] != null);
const pickNot = (pool, last, rand) => { const p = pool.length > 1 ? pool.filter((x) => x !== last) : pool; return p[Math.floor(rand() * p.length)] || ''; };

/**
 * 死亡結算一句。打到魔王才死：vars.bossHp（魔王剩餘 %）→ 用帶數字的句子。
 * 魔王前死：結算畫面已有進度條，不再講「差幾秒」，改抽章節提示或打氣，且不和上一句重複（last）。
 */
const GUARDIAN_DEFAULT = [{ text: '守關者只剩 {guardianHp}%，下次一口氣推過去！', max: 40 }, { text: '守關者還有 {guardianHp}%，先把小怪清乾淨再打它！', min: 41 }];
export function defeatLine(story, { chapter = 0, vars = {}, last = '', rand = Math.random, classId } = {}) {
  const d = story?.defeat;
  if (!d) return '';
  if (Array.isArray(d)) return pickNot(d, last, rand);
  // withVars：字串或 {text, min, max}（bossHp 在範圍內才用）
  const withVars = (d.withVars || []).map((t) => (typeof t === 'string' ? { text: t } : t))
    .filter((t) => hasAll(t.text, vars) && (vars.bossHp == null || ((t.min ?? 0) <= vars.bossHp && vars.bossHp <= (t.max ?? 100))));
  const own = [].concat(d.byClass?.[classId] || []).filter(Boolean);   // byClass：字串或陣列，每個職業自己的艾德安慰
  // 第 17 輪：死在守關者手上也報血量（guardianVars，劇情部沒給就用內建句）
  if (vars.guardianHp != null && vars.bossHp == null) {
    const gv = (d.guardianVars?.length ? d.guardianVars : GUARDIAN_DEFAULT).map((t) => (typeof t === 'string' ? { text: t } : t))
      .filter((t) => hasAll(t.text, vars) && (t.min ?? 0) <= vars.guardianHp && vars.guardianHp <= (t.max ?? 100));
    if (gv.length) { const t = fill(pickNot(gv.map((x) => x.text), last, rand), vars); return own.length ? `${t}\n${pickNot(own, '', rand)}` : t; }
  }
  // 死在魔王手上：血量句（戰況）和安慰句分兩行（第 17 輪：兩半說話人不同，不再擠同一行）
  if (withVars.length) { const t = fill(pickNot(withVars.map((x) => x.text), last, rand), vars); return own.length ? `${t}\n${pickNot(own, '', rand)}` : t; }
  if (own.length && rand() < 0.5) return pickNot(own, last, rand);   // 一半機率先抽自己的安慰句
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

/**
 * 夥伴喊話：魔王登場時，已經在劇情中加入的夥伴（不含正在玩的職業）隨機一人喊一句。
 * story.party_lines[bossId][classId] = 句子；joined＝已加入的夥伴 id 陣列。回傳 {speaker, text} 或 null。
 */
export function partyLine(story, bossId, { classId, joined = [], rand = Math.random } = {}) {
  const P = story?.party_lines?.[bossId]; if (!P) return null;
  const ids = joined.filter((c) => c !== classId && P[c]);
  if (!ids.length) return null;
  const c = ids[Math.floor(rand() * ids.length)];
  return { speaker: story.classes?.[c]?.name || c, text: P[c] };
}

/** 魔王台詞：{speaker?, text}。優先度 2.7（只低於存活警告 3），不丟。 */
export function bossToast(story, enemyId, phase, { endless = false, classId } = {}) {
  if (phase === 'defeat' && !endless) return null;
  let v = story?.bosses?.[enemyId]?.[phase];
  if (!v) return null;
  if (v.byClass?.[classId]) v = v.byClass[classId];   // 例如雷恩重打墮落騎士：說話的換成黑影
  const { byClass, ...o } = typeof v === 'string' ? { text: v } : v;
  return { ...o, priority: 2.7, keep: true };
}

/** 地圖事件提示。duration＝事件持續秒數（祭壇、商人這類會停留的事件，提示在事件結束前都還有效） */
export function eventToast(story, kind, { duration, classId } = {}) {
  const v = story?.events?.[kind];
  if (!v) return null;
  const o = typeof v === 'string' ? { text: v, priority: 2 } : { text: (v.byClass?.[classId]) ?? v.text, priority: v.priority ?? 2 };   // byClass：例如牧師打序章時不說「諾雅被困在鐘樓」
  o.life = duration ? Math.max(4, duration - 5) : 10;   // 地圖事件至少持續 15 秒，10 秒內的提示都還有用
  return o;
}

/**
 * 一次只顯示一則的提示佇列（時間用遊戲時間；選卡、暫停時呼叫端傳 dt=0 並 blocked）。
 * - 優先度高的先出；兩則之間隔 gap（0.7 秒）。
 * - 停留 0.16×字數秒，最少 1.8、上限 4；呼叫端給的 sec 取較大者，上限 4.5。
 * - 存活警告（3）可以插隊：打斷正在顯示的 <3 項目，被打斷的放回佇列最前面、剩下的時間保留；
 *   存活警告 1.5 秒內先後到：併成一則（合併後 24 字內，超過就排隊）。
 * - 同時（0.4 秒內）進來的兩則一般提示合併成一則（24 字內）。
 * - noResume：被打斷就不補播（例如「魔王就要來了」）。
 * - 過期：存活警告 4 秒、一般 5 秒、閒聊 8 秒；給了 life（事件持續時間）就用 life；keep 不丟。
 * - 存活警告遇到正在顯示、已看 1.2 秒的另一則警告：讓位（舊的剩餘時間之後補完）。
 * - 突襲中閒聊（1）延後。
 * - delay：幾秒後才可以出（魔王台詞等大字演完）。
 * - suspend()：畫面被別的東西蓋住（選卡、暫停、魔王登場大字）時，把正在顯示的放回佇列（已看 1.5 秒的一般提示算看過）。
 * - 排序：優先度 → 補播 → 先來；魔王台詞 1 秒內就要出時不開始一般提示。
 * - dedupe：同一個 key 40 秒內只出一次（例如「魔王召喚了手下」）。
 * - onlyDanger：開場字幕整段播放中（含句間空檔）只出存活警告。
 * - 合併的兩則：tag2 帶另一則的 tag（drop 兩個都比對），noResume 任一則有就帶。
 */
export class ToastQueue {
  constructor({ gap = 0.7, wait = { 1: 8, 2: 5, 2.5: 99, 2.6: 99, 2.7: 99, 3: 4 }, mergeMax = 24 } = {}) {
    Object.assign(this, { gap, wait, mergeMax, q: [], t: 0, cooldown: 0, showing: null, recent: new Map() });
  }
  static dwell(it) { const len = [...it.text].length + (it.speaker ? [...it.speaker].length : 0); return Math.min(it.sec ? 4.5 : 4, Math.max(it.sec || 0, 1.8, 0.16 * len)); }
  push(item) {
    if (!item?.text) return;
    if (item.dedupe) { const last = this.recent.get(item.dedupe); if ((last != null && this.t - last < (item.dedupeWindow ?? 40)) || this.q.some((x) => x.dedupe === item.dedupe)) return; }   // 從上次「顯示」起算；還在排隊的也不重複排
    if (item.tag === 'enrage') this.q = this.q.filter((x) => !(x.tag === 'half' && x.boss === item.boss));
    this.q.push({ priority: 2, ...item, at: this.t + (item.delay || 0) });
  }
  suspend() {
    if (!this.showing) return;
    const s = this.showing; this.showing = null;
    const seen = s.priority < 3 && !s.key && this.t - s.shownAt >= 1.5;   // 已經看了 1.5 秒的一般提示算看過，不補播（教學提示例外：沒播完就補播）
    if (s.left > 0.6 && !s.noResume && !seen) this.q.unshift({ ...s, at: this.t, resumed: true });
  }
  /** 拿掉某個 tag 的提示（例如魔王出場後「魔王就要來了」就不該再出） */
  drop(tag) { const m = (x) => x.tag === tag || x.tag2 === tag; this.q = this.q.filter((x) => !m(x)); if (this.showing && m(this.showing)) { this.showing = null; return true; } return false; }   // 回傳 true＝正在顯示的被拿掉了（呼叫端要收起畫面）
  expired(x) { if (x.keep) return false; const w = x.life ?? this.wait[x.priority] ?? 5; return this.t - x.at > w; }
  /** 回傳這一 frame 要開始顯示的提示（或 null）。顯示由呼叫端負責；回傳物件的 left＝要停幾秒 */
  update(dt, { blocked = false, surge = false, onlyDanger = false } = {}) {
    this.t += dt;
    if (this.showing) { this.showing.left -= dt; if (this.showing.left <= 0) { this.onDone?.(this.showing); this.showing = null; this.cooldown = this.gap; } }
    if (this.cooldown > 0) this.cooldown -= dt;
    this.q = this.q.filter((x) => !this.expired(x));
    if (blocked) return null;
    const ready = this.q.filter((x) => x.at <= this.t && !(surge && x.priority <= 1) && !(onlyDanger && x.priority < 3));
    if (!ready.length) return null;
    ready.sort((a, b) => b.priority - a.priority || (b.resumed ? 1 : 0) - (a.resumed ? 1 : 0) || a.at - b.at);
    let cand = ready[0];
    if (cand.priority < 2.7 && this.q.some((x) => x.priority >= 2.7 && x.priority < 3 && x.at > this.t && x.at - this.t <= 1)) return null;   // 魔王台詞 1 秒內就要出：先別開始一般提示
    if (this.showing) {
      if (cand.priority >= 3 && this.showing.priority >= 3 && this.t - this.showing.shownAt < 1.5 && [...this.showing.text].length + [...cand.text].length <= this.mergeMax) {   // 兩則存活警告幾乎同時：併成一則
        this.q.splice(this.q.indexOf(cand), 1);
        const text = `${this.showing.text}　${cand.text}`;
        this.showing = { ...this.showing, text, shownAt: this.t, merged: (this.showing.merged || 0) + 1, left: ToastQueue.dwell({ text }), _k2: cand._k };
        return this.showing;
      }
      const dangerOverDanger = cand.priority >= 3 && this.showing.priority >= 3 && this.t - this.showing.shownAt >= 1.2;   // 前一則警告已看 1.2 秒：讓位
      if (!(cand.priority >= 3 && this.showing.priority < 3) && !dangerOverDanger) return null;
      this.suspend();                                  // 存活警告插隊
    } else if (this.cooldown > 0 && cand.priority < 3) return null;
    this.q.splice(this.q.indexOf(cand), 1);
    if (cand.priority <= 2 && !cand.resumed) {        // 同時進來的一般提示合併
      const mate = this.q.find((x) => x.priority <= 2 && !x.speaker && !x.resumed && x.at <= this.t && Math.abs(x.at - cand.at) < 0.4 && [...x.text].length + [...cand.text].length <= this.mergeMax);
      if (mate) { this.q.splice(this.q.indexOf(mate), 1); cand = { ...cand, text: `${cand.text}　${mate.text}`, sec: Math.max(cand.sec || 0, mate.sec || 0) || undefined, _k2: mate._k, tag2: mate.tag, noResume: cand.noResume || mate.noResume }; }
    }
    this.showing = { ...cand, shownAt: this.t, left: cand.resumed ? cand.left : ToastQueue.dwell(cand) };
    if (cand.dedupe && !cand.resumed) this.recent.set(cand.dedupe, this.t);
    this.cooldown = 0;
    return this.showing;
  }
}

// {speaker, text} 或字串 → 純文字（給只能顯示字串的地方，例如 toast）
export const lineText = (l) => (l && typeof l === 'object' ? `${l.speaker}：「${l.text}」` : l || '');
