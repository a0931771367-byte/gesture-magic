import { ToastQueue, bossToast, partyLine, eventToast } from '../story/storyRuntime.js';
// HUD：血量、經驗、計時、技能欄冷卻、能量、魔王血條、受擊方向、背後來襲箭頭、雷達、傷害數字。
// DOM 只在數值改變時更新；箭頭／雷達／傷害數字畫在一張 2D 疊加畫布。UI／UX 部之後可以整個換掉，只要吃同樣的 snapshot。
const $ = (s, r = document) => r.querySelector(s);
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

export class Hud {
  constructor(root) {
    this.root = root;
    root.innerHTML = `
      <div class="xpbar"><i></i><span class="lv">Lv 1</span></div>
      <div class="topline"><span class="timer">0:00</span><span class="kills">💀 0</span></div>
      <div class="hp"><div class="bar"><i></i></div><span class="txt"></span></div>
      <div class="boss hidden"><div class="name"></div><div class="bar"><i></i></div></div>
      <div class="skills"></div>
      <div class="energy hidden"><div class="bar"><i></i></div><span><em class="ultname">☄️ 隕石</em> <b></b></span></div>
      <div class="splash"></div>
      <div class="toast"></div>
      <div class="story"></div>
      <div class="picked"></div>
      <div class="hurt"></div>
      <div class="danger"><span>⚠ 離開紅圈！</span></div>
      <div class="blink"></div>
      <div class="dodgev"></div>
      <canvas class="overlay"></canvas>
      <div class="crosshair"></div>`;
    this.el = {
      xp: $('.xpbar i', root), lv: $('.xpbar .lv', root), timer: $('.timer', root), kills: $('.kills', root),
      hp: $('.hp .bar i', root), hpTxt: $('.hp .txt', root), boss: $('.boss', root), bossName: $('.boss .name', root), bossBar: $('.boss .bar i', root),
      skills: $('.skills', root), energy: $('.energy', root), energyBar: $('.energy .bar i', root), energyTxt: $('.energy b', root),
      splash: $('.splash', root), story: $('.story', root), toast: $('.toast', root), hurt: $('.hurt', root), overlay: $('.overlay', root), cross: $('.crosshair', root),
    };
    this.ctx = this.el.overlay.getContext('2d');
    this.last = {}; this.hurtA = 0; this.hurtFrom = null; this.toastT = 0; this.tq = new ToastQueue(); this.surgeUntil = 0;
    addEventListener('resize', () => this.resize()); this.resize();
  }
  resize() { this.el.overlay.width = innerWidth; this.el.overlay.height = innerHeight; }
  setup(sim, settings = {}) {
    this.tq = new ToastQueue(); this.tq.onDone = (it) => it.key && this.onStoryDone?.(it.key); this.surgeUntil = 0; this.triggers = [];   // 條件教學：完整顯示完才記成教過（被打斷會補播）
    this.wasFrozen = false;   // 每局重建提示佇列
    this.sim = sim; this.settings = settings;
    const skills = sim.classDef.skills;
    this.el.skills.innerHTML = skills.map((s, i) => `<div class="sk" data-id="${s.id}"><div class="ic">${s.icon || '✦'}</div><div class="key">${s.key === 'space' ? '␣' : s.key && s.key.length === 1 ? s.key : ['click', 'hold', 'drag'].includes(s.key) ? '🖱' : ''}</div><div class="cd"></div><div class="nm">${s.name}</div></div>`).join('');
    this.el.energy.classList.toggle('hidden', !skills.some((s) => s.ultimate));
    this.skillEls = new Map([...this.el.skills.children].map((e) => [e.dataset.id, { root: e, cd: e.querySelector('.cd') }]));
    this.last = {};
    const b = sim.bus;
    b.on('player:hurt', (e) => { this.hurtA = 0.8 * (this.settings.hurtVignette ?? 1); this.hurtFrom = e.fromX != null ? { x: e.fromX, z: e.fromZ } : null; });
    const story = sim.data?.story;
    b.on('boss:spawn', (e) => { const pl = partyLine(story, e.enemy, { classId: sim.classId, joined: this.partyJoined || [] }); if (pl) this.tq.push({ ...pl, delay: 6, priority: 2, life: 12 }); });   // 劇情部 v16：夥伴喊話（魔王台詞之後）
    b.on('boss:spawn', (e) => { this.tq.drop('preboss'); this.tq.suspend(); const bt = bossToast(story, e.enemy, 'spawn', { classId: sim.classId }); if (bt) this.tq.push({ ...bt, delay: 2.2 }); });   // 大字「XXX 出現了！」演完再出台詞（遊戲時間）
    b.on('boss:defeated', () => { this.dropToast('enrage'); this.dropToast('half'); });   // 第 7 輪：擊敗畫面不再掛著狂暴／半血台詞
    b.on('boss:half', (e) => { const bt = bossToast(story, e.enemy, 'half', { classId: sim.classId }); if (bt) this.tq.push({ ...bt, tag: 'half', boss: e.id }); });   // 第 6 輪：魔王半血台詞
    // 狂暴：大字固定「魔王狂暴了！」（短、一眼看懂），劇情台詞 1.2 秒後走提示佇列（優先度 2.7、不丟）
    b.on('boss:enrage', (e) => { this.splash('魔王狂暴了！', '#ff4a4a'); const en = sim.enemies?.active?.find?.((x) => x.id === e.id); const bt = en && bossToast(story, en.type || en.def?.id, 'enrage', { classId: sim.classId }); if (bt) this.tq.push({ ...bt, delay: 1.2, tag: 'enrage', boss: e.id }); });
    b.on('boss:spawn', (e) => { this.el.toast.classList.remove('show'); this.toastT = 0; this.splash(`${e.name} 出現了！`, '#ff6a6a', 'boss'); this.root.classList.add('boss-intro'); setTimeout(() => this.root.classList.remove('boss-intro'), 2600); });
    b.on('elite:spawn', (e) => (/^treasure_imp/.test(e.enemy) ? this.tq.push({ text: `💰 ${e.name}！打倒它掉寶箱`, life: 15 }) : this.toast(`⚠️ 精英：${String(e.name).replace(/^精英[·・]/, '')}`, undefined, 3)));
    b.on('chest:open', (e) => {
      // 同一張卡連升多級合併成「Lv1→4」
      const byId = new Map(); for (const u of e.upgrades || []) { const o = byId.get(u.id); if (o) o.to = u.level; else byId.set(u.id, { u, from: u.level - 1, to: u.level }); }
      const ups = [...byId.values()].map(({ u, from, to }) => `${u.card?.icon || ''}${u.card?.name || u.id} Lv${from}→${to}`).join('、');
      const head = { bronze: '🟫 銅寶箱', silver: '⬜ 銀寶箱', gold: '🟨 金寶箱', boss: '👑 魔王大寶箱' }[e.quality] || '🎁 寶箱'; const headN = e.merged > 1 ? `${head} ×${e.merged}` : head;
      const body = [e.evolution ? `${e.evolution.icon} 進化！${e.evolution.name}` : '', ups ? `升級 ${ups}` : '', e.item ? `裝備：${e.item.name}` : '', `+${e.gold} 金幣`].filter(Boolean).join('　');
      if (e.quality === 'boss') { setTimeout(() => this.chestBanner(headN, body), 1800); return; }   // 先讓「擊敗 XXX！」大字出完
      if (!e.evolution && !ups && !e.item) { this.tq.push({ text: `${head}｜+${e.gold} 金幣`, sec: 1.2, priority: 1.5, life: 3, noResume: true }); return; }   // 只有金幣：一閃而過、不補播
      this.toast(`${headN}｜${body}`, e.quality === 'gold' ? 4 : 3, e.evolution ? 2.6 : 2, true);   // 有進化的排在魔王台詞前
    });
    b.on('event:cleared', (e) => this.tq.push({ text: `✅ ${e.name || '事件'}完成！掉落${{ bronze: '銅', silver: '銀', gold: '金' }[e.quality] || ''}寶箱`, sec: 3, life: 20 }));
    b.on('chest:upgraded', (e) => { if (e.reason === 'overflow') this.toast(`🎁 滿溢之力累積：寶箱升級成${{ silver: '銀', gold: '金' }[e.quality] || '金（+1 次升級）'}寶箱`, 2); });
    b.on('reward:overflow', (e) => { const now = performance.now(); if (now - (this._ovT || 0) < 4000) return; this._ovT = now; this.toast(`💪 ${e.toast || '滿溢之力'}（累計 +${Math.round(e.total * 100)}%）`, 1.6); });
    b.on('reward:guarantee', () => this.toast('✨ 升級球出現了！', 2));
    b.on('boss:fatigue', (ev) => ev.text && this.splash(ev.text, '#ffd84a'));
    b.on('boss:summon', () => this.tq.push({ text: '👑 魔王召喚了手下！', sec: 1.8, dedupe: 'summon', delay: this.root.classList.contains('boss-intro') ? 1.6 : 0 }));   // 第 17 輪：登場大字收掉後才出   // 30 秒內只提示一次
    b.on('event:spawn', (e) => {
      const st = eventToast(story, e.kind, { duration: e.duration ?? { altar: 40, merchant: 25 }[e.kind], classId: sim.classId });   // 劇情部的一句話取代「名稱：說明」，不出兩則
      if (st) this.tq.push({ ...st, text: `${st.priority >= 3 ? '❗' : '✨'} ${st.text}` });
      else if (e.kind === 'altar') this.toast('✨ 前方出現回復祭壇', undefined, 1);
      else if (e.name) this.toast(`❗ ${e.name}${e.desc && !e.fallback ? `：${e.desc}` : ''}`, 3.2);
    });
    b.on('reward:phase', (e) => {
      if (e.reward === 'boss_chest_bonus') { const ups = (e.upgrades || []).map((u) => `${u.card?.icon || ''}${u.card?.name || u.id} Lv${u.level}`).join('、'); this.toast(`👑 魔王寶箱 +${e.n}${ups ? `｜${ups}` : ''}`, 3, 2.4, true); return; }
      if (e.reward === 'level_orb') this.toast('✨ 魔王掉落升級球！', 2.5);
    });
    b.on('wave:surge', (e) => { this.surgeUntil = (sim.time || 0) + (e?.duration || (e?.mini ? 5 : 12)); });
    b.on('wave:surge', (e) => this.toast(e?.mini ? '⚠️ 一群怪物從前方衝過來！' : '⚠️ 怪物大舉湧來！', 2.5, 3));
    b.on('event:chest', (e) => e.reason === 'first' && this.toast('🎁 前方出現寶箱！', 2.5));
    b.on('event:chest', (e) => e.reason === 'pre_boss' && this.tq.push({ text: '🎁 前方出現寶箱——魔王就要來了', sec: 3, tag: 'preboss', noResume: true }));
    b.on('event:altar', (e) => this.tq.push({ text: `💚 祭壇回復 ${e.heal} 生命`, life: 12 }));
    b.on('skill:notready', (e) => { const s = this.skillEls.get(e.skill); if (s) { s.root.classList.remove('deny'); void s.root.offsetWidth; s.root.classList.add('deny'); } });
    b.on('skill:cast', (e) => { const k = this.ultKey; if (k && k.endsWith(`:${e.skill}`)) { this.tq.drop('tut_ult'); this.triggers = (this.triggers || []).filter((t) => t.key !== k); this.onStoryDone?.(k); this.ultKey = null; } });   // 自己放出大招了：大招教學不用再出（隕石、次元斷界、鼻屎流星雨、天弓貫日、天使降臨）
    b.on('game:resume', () => this.extendStory());   // 暫停回來：正在顯示的字幕補足 1.5 秒
    b.on('skill:cast', (e) => { const s = this.skillEls.get(e.skill); if (s) { s.root.classList.remove('fire'); void s.root.offsetWidth; s.root.classList.add('fire'); } });
    b.on('boss:defeated', (e) => this.splash(`擊敗 ${e.name || '魔王'}！`, '#ffd36b'));
    b.on('player:revive', () => this.splash('不死鳥！復活', '#ffb84a'));
    b.on('player:dodge', () => { const d = this.root.querySelector('.dodgev'); d.classList.remove('go'); void d.offsetWidth; d.classList.add('go'); });
  }
  // 魔王大寶箱：畫面中央的大橫幅（結算前最後一個高潮）
  chestBanner(head, body) {
    let el = this.root.querySelector('.chestbanner');
    if (!el) { el = document.createElement('div'); el.className = 'chestbanner'; this.root.appendChild(el); }
    el.innerHTML = `<div class="h">${head}</div><div class="b">${body.replace(/[&<>]/g, '')}</div>`;
    el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
  }
  setSelected(id) { for (const [k, v] of this.skillEls || []) v.root.classList.toggle('sel', k === id); }
  splash(text, color = '#fff', kind = '') { const s = this.el.splash; s.textContent = text; s.style.color = color; s.classList.remove('go', 'boss'); void s.offsetWidth; s.classList.add('go'); if (kind) s.classList.add(kind); }
  // 升級選卡時把戰鬥資訊收起來（魔王血條、提示、箭頭、雷達、準心），只留選卡畫面
  setChoosing(on) {
    this.choosing = !!on; this.root.classList.toggle('choosing', this.choosing);
    if (on) { this.el.toast.classList.remove('show'); this.toastT = 0; this.tq?.suspend(); }
    else this.extendStory();
  }
  // 選完卡的回饋：「已選：XXX Lv2」
  picked(card, level) {
    const el = this.root.querySelector('.picked'); if (!el) return;
    el.textContent = `已選：${card.icon || ''} ${card.name}${card.maxLevel > 1 ? ` Lv ${level}` : ''}`;
    el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
  }
  // 開場劇情：一句一句淡入（用遊戲時間計，選卡／暫停時會停住）
  // 行可以是字串或 {text, hold, key}（劇情部：教學句 hold 3.5 秒，帶 key 的句子完整播完才呼叫 onStoryDone(key)）
  storyLines(lines = [], gap = 1.6, start = 1.2) {
    this.storyQ = []; this.storyT = 0; this.el.story.innerHTML = ''; this.lastStory = '';
    this.appendStory(lines, gap, start);
  }
  appendStory(lines = [], gap = 2.4, start = null) {
    if (!lines.length) return;   // 空的不建佇列（否則 storyQ 永遠是 [] → onlyDanger 卡住整局）
    const q = this.storyQ || (this.storyQ = []);
    const last = q[q.length - 1];
    if (last) last.until -= last.tail || 0, last.tail = 0;               // 前一批的最後一句不用再多停
    let at = start ?? Math.max((this.storyT || 0) + 0.3, last ? last.until + 0.15 : 0);
    lines.forEach((l, i) => { const t = typeof l === 'string' ? l : l.text, g = typeof l === 'string' ? gap : l.hold ?? gap, tail = i === lines.length - 1 ? 1.2 : 0; q.push({ t, at, until: at + g - 0.15 + tail, tail, key: l?.key, onStart: l?.onStart }); at += g; });
  }
  tickStory(dt) {
    if (!this.storyQ) return;
    if (!this.storyQ.length) { this.storyQ = null; return; }
    this.storyT += dt;
    let html = '';
    for (const l of this.storyQ) {
      if (this.storyT >= l.at && this.storyT < l.until) html += `<div>${l.t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</div>`;
      if (!l.done && this.storyT >= l.until) { l.done = true; if (l.key) this.onStoryDone?.(l.key); }
      if (!l.started && this.storyT >= l.at) { l.started = true; if (l.onStart) l.onStart(); }
    }
    if (html !== this.lastStory) { this.lastStory = html; this.el.story.innerHTML = html; }
    if (this.storyT > this.storyQ[this.storyQ.length - 1].until) { this.storyQ = null; this.el.story.innerHTML = ''; this.lastStory = ''; }
  }
  // 選卡結束：正在顯示的那句剩不到 1.5 秒就補足，後面的句子一起往後推
  extendStory(min = 1.5) {
    const q = this.storyQ; if (!q) return;
    const i = q.findIndex((l) => this.storyT >= l.at && this.storyT < l.until);
    if (i < 0) return;
    const d = min - (q[i].until - this.storyT);
    if (d > 0) for (let j = i; j < q.length; j++) { if (j > i) q[j].at += d; q[j].until += d; }
  }
  /** 條件教學（例如第一次能量夠放隕石）：[{key, when, text}] */
  setTriggers(list = []) { this.triggers = list; this.ultKey = list.find((t) => t.when === 'energy_ready')?.key || null; }
  // 淡出淡入轉身：黑幕眨一下（0.18 秒）
  blink() { const b = this.root.querySelector('.blink'); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); }
  // 劇情部建議：所有 toast 進同一個佇列，一次一則、間隔 0.7 秒、選卡／開場字幕時延後、過時的丟掉
  toast(text, sec, priority = 2, keep = false) { this.tq?.push({ text, sec, priority, keep }); }
  /** 拿掉某個 tag 的提示；正在顯示的也一起收起來 */
  dropToast(tag) { if (this.tq?.drop(tag)) { this.el.toast.classList.remove('show'); this.toastT = 0; } }
  /** 一定要讓玩家看到的系統提示（攝影機失敗等）：存活警告等級、不丟 */
  notice(text, sec = 4) { this.tq?.push({ text, sec, priority: 3, keep: true }); }
  showToastItem(it) { const e = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); this.el.toast.innerHTML = (it.speaker ? `<small class="spk">${e(it.speaker)}</small>` : '') + e(it.text); this.el.toast.classList.add('show'); this.toastT = it.left; }

  update(dt, view, aim, gdt = dt) {
    const s = this.sim.snapshot(), L = this.last, el = this.el;
    const set = (k, v, fn) => { if (L[k] !== v) { L[k] = v; fn(v); } };
    set('xp', Math.round(s.xp / s.xpNext * 200), (v) => (el.xp.style.width = `${v / 2}%`));
    set('lv', s.level, (v) => (el.lv.textContent = `Lv ${v}`));
    set('time', Math.floor(s.time), () => (el.timer.textContent = fmt(s.time)));
    set('kills', s.kills, (v) => (el.kills.textContent = `💀 ${v}`));
    set('hp', Math.ceil(s.hp) * 1000 + Math.ceil(s.shield || 0), () => { const v = Math.ceil(s.hp), sh = Math.ceil(s.shield || 0); el.hp.style.width = `${Math.max(0, v / s.maxHp * 100)}%`; el.hpTxt.textContent = `${Math.max(0, v)} / ${s.maxHp}${sh > 0 ? `  🛡${sh}` : ''}`; el.hp.parentElement.classList.toggle('low', v < s.maxHp * 0.3); });
    set('energy', `${s.energy}|${this.getInput?.()}`, () => { const v = s.energy; { el.energyBar.style.width = `${v / s.energyMax * 100}%`; const ultSk = [...(this.sim?.skills?.values?.() || [])].find((k) => k.def?.ultimate || k.stats?.energy), uName = ultSk?.def?.name || ultSk?.name || '隕石', isMage = this.sim?.classDef?.id === 'mage'; const ne = this.root?.querySelector?.('.ultname'); if (ne) ne.textContent = `${ultSk?.def?.icon || '✨'} ${uName}`; el.energyTxt.textContent = v >= s.energyMax ? (this.getInput?.() === 'gesture' ? (isMage ? '✌️→✊ 握 2.5 秒＝隕石！' : `✊ 握拳 2.5 秒＝${uName}！`) : '空白鍵施放！') : `${Math.floor(v)}/${s.energyMax}`; el.energy.classList.toggle('full', v >= s.energyMax); } });
    for (const [id, c] of Object.entries(s.cooldowns)) {
      const e = this.skillEls.get(id); if (!e) continue;
      const k = c.max ? Math.min(1, c.cd / c.max) : 0;
      const q = Math.round(k * 20);
      if (e.q !== q) { e.q = q; e.cd.style.height = `${k * 100}%`; e.root.classList.toggle('ready', q === 0); }
    }
    el.boss.classList.toggle('hidden', !s.boss);
    if (s.boss) {
      const ea = s.boss.def.enrage_after, left = ea ? Math.ceil(ea - s.boss.age) : null;
      set('bossName', `${s.boss.def.name}|${s.boss.enraged ? 'E' : left}`, () => (el.bossName.textContent = `${s.boss.def.name}${s.boss.enraged ? '　🔥 狂暴中' : left != null && left <= 60 ? `　狂暴倒數 ${left} 秒` : ''}`));
      el.bossBar.style.width = `${Math.max(0, s.boss.hp / s.boss.maxHp * 100)}%`;
    }
    // 守護據點進度
    const dz = this.sim.zones.active.find((z) => z.kind === 'defend' && !z.done);
    set('defend', dz ? `${Math.floor(dz.prog)}|${dz.inside}` : '', (v) => {
      let d = this.root.querySelector('.defend'); if (!d) { d = document.createElement('div'); d.className = 'defend'; this.root.appendChild(d); }
      d.hidden = !v; if (v) d.innerHTML = `🔔 ${dz.name || '守護據點'}　<b>${Math.floor(dz.prog)} / ${dz.need} 秒</b>${dz.inside ? '' : '　<span>回到金色圈內！</span>'}<i style="width:${dz.prog / dz.need * 100}%"></i>`;
    });
    this.hurtA = Math.max(0, this.hurtA - dt * 1.6); el.hurt.style.opacity = this.hurtA.toFixed(2);
    const frozenNow = this.choosing || this.sim?.state !== 'playing';
    this.tickStory(frozenNow ? 0 : gdt);   // 劇情部：字幕用遊戲時間，選卡、暫停時停住
    if (this.triggers?.length && !frozenNow) {
      const need = this.sim.energyMax?.() ?? this.sim.skills?.get?.('meteor')?.stats?.energy;   // 各職業大招共用能量條
      this.triggers = this.triggers.filter((tr) => {
        if (tr.when === 'energy_ready' && need && this.sim.player.energy >= need) { this.tq.push({ text: tr.text, speaker: tr.speaker, sec: 4.5, priority: 2.5, keep: true, key: tr.key, tag: 'tut_ult' }); return false; }
        return true;
      });
    }
    set('shield', !!this.sim.player.shield, (v) => this.root.classList.toggle('shielded', v));
    if (this.toastT > 0) { this.toastT -= frozenNow ? 0 : gdt; if (this.toastT <= 0) el.toast.classList.remove('show'); }   // 暫停時提示和佇列一起停住
    const frozen = this.choosing || this.sim?.state !== 'playing';   // 選卡、暫停：佇列時間停住
    const it = this.tq?.update(frozen ? 0 : gdt, { blocked: frozen || this.sim?.introHold > this.sim?.time, surge: (this.sim?.time || 0) < this.surgeUntil, onlyDanger: !!this.storyQ });   // 開場字幕整段（含句間空檔）都只讓存活警告插進來
    if (it) this.showToastItem(it);
    if (aim) { el.cross.style.left = `${aim.x * 100}%`; el.cross.style.top = `${aim.y * 100}%`; }
    this.drawOverlay(view);
  }

  // 玩家所在的、還沒爆的預警圈（魔王跳砸、落石、自爆怪引信）；回傳最危險（最快爆）的那個
  dangerZone() {
    const sim = this.sim, p = sim.player; let best = null;
    for (const z of sim.zones.active) {
      if (z.kind === 'fire') { if (Math.hypot(p.x - z.x, p.z - z.z) < z.r + 0.3 && !best) best = { x: z.x, z: z.z, left: 99 }; continue; }   // 燃燒地面也提醒
      if (z.kind !== 'hazard' || z.fired || !(z.delay > z.t)) continue;
      if (Math.hypot(p.x - z.x, p.z - z.z) < z.r + 0.4 && (!best || z.delay - z.t < best.left)) best = { x: z.x, z: z.z, left: z.delay - z.t };
    }
    for (const e of sim.enemies.active) {
      if (e.state !== 'fuse') continue;
      const R = e.def.blast_radius ?? 2.5;
      if (Math.hypot(p.x - e.x, p.z - e.z) < R + 0.5 && (!best || e.timer < best.left)) best = { x: e.x, z: e.z, left: e.timer };
    }
    return best;
  }

  drawOverlay(view) {
    const g = this.ctx, W = innerWidth, H = innerHeight, sim = this.sim, p = sim.player;
    g.clearRect(0, 0, W, H);
    if (this.choosing) return;
    // 傷害數字
    g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.7)';
    const dts = view.damageTexts.length > 28 ? view.damageTexts.slice(-28) : view.damageTexts;   // 太多就只畫最新的，避免糊成一片
    // 第 17 輪：魔王登場 2.6 秒內和魔王蓄招時，傷害數字降到一半透明度，讓招式讀得出來
    const bossTell = this.root.classList.contains('boss-intro') || (this.sim?.enemies?.active || []).some((e) => e.boss && (e.state === 'windup' || e.state === 'aim'));
    for (const d of dts) {
      const s = view.worldToScreen(d.x, d.y, d.z); if (!s.front) continue;
      const a = (1 - d.t / 0.7) * (bossTell ? 0.5 : 1); g.globalAlpha = a;
      const pop = 1 + Math.max(0, (d.crit ? 0.9 : 0.4) - d.t * (d.crit ? 7 : 5));   // 美術部：數字跳出來時先放大再縮回
      g.font = `800 ${Math.round((d.crit ? 30 : 20) * pop)}px system-ui, sans-serif`; g.fillStyle = d.crit ? '#ffe066' : '#fff';
      g.strokeText(d.v, s.x, s.y); g.fillText(d.v, s.x, s.y);
    }
    g.globalAlpha = 1;
    // 畫面外來襲提示：只畫最危險的 3 個，形狀依威脅種類不同（色盲也分得出來）：
    //   一般＝小三角、正在蓄力衝撞＝大型雙箭頭（閃爍）、瞄準射擊＝帶準星的圓、引信自爆＝爆炸星形
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    const threats = [];
    let boss = null;
    for (const e of sim.enemies.active) {
      const dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz) || 0.01;
      const rel = Math.atan2(dx * -fz + dz * fx, dx * fx + dz * fz);    // 0 = 正前方，正值＝右邊
      const inView = Math.abs(rel) < 0.62 && d > 2.2;
      if (e.boss) { boss = { rel, d, inView }; continue; }
      if (inView || d > 14) continue;
      if (e.state === 'fuse' && Math.abs(rel) < 0.62) continue;   // 正前方貼身的自爆怪：地面圈已經看得到，不再重複畫星形
      const kind = e.state === 'windup' || e.state === 'dash' ? 'dash' : e.state === 'aim' ? 'shot' : e.state === 'fuse' ? 'fuse' : 'near';
      threats.push({ rel, d, kind, elite: e.elite, score: (14 - d) + (kind !== 'near' ? 10 : 0) + (e.elite ? 6 : 0) });
    }
    threats.sort((a, b) => b.score - a.score);
    const mL = 40, mT = 70, mR = 40, mB = 150;    // 安全區邊界
    const edge = (rel, inset = 0) => {
      const sx = Math.sin(rel), sy = -Math.cos(rel), cx = W / 2, cy = H / 2;
      const kx = sx > 0 ? (W - mR - inset - cx) / sx : sx < 0 ? (mL + inset - cx) / sx : Infinity;
      const ky = sy > 0 ? (H - mB - inset - cy) / sy : sy < 0 ? (mT + inset - cy) / sy : Infinity;
      const k = Math.min(kx, ky); return [cx + sx * k, cy + sy * k];
    };
    const edgeFull = (rel) => {   // 整個畫面邊緣內縮 12px（魔王弧用，不避開技能列）
      const sx = Math.sin(rel), sy = -Math.cos(rel), cx = W / 2, cy = H / 2, m = 12;
      const kx = sx > 0 ? (W - m - cx) / sx : sx < 0 ? (m - cx) / sx : Infinity;
      const ky = sy > 0 ? (H - m - cy) / sy : sy < 0 ? (m - cy) / sy : Infinity;
      const k = Math.min(kx, ky); return [cx + sx * k, cy + sy * k];
    };
    const now = performance.now() / 1000;
    for (const a of threats.slice(0, 3)) {
      const [x, y] = edge(a.rel, a.kind === 'near' ? 0 : 14);
      const big = a.kind !== 'near', blinkOn = big ? Math.sin(now * 16) > -0.3 : true;
      if (!blinkOn) continue;
      const s = big ? 30 : 11 + Math.max(0, 14 - a.d) * 0.9;   // 依距離縮放；有招式的放大 2 倍以上
      g.save(); g.translate(x, y); g.rotate(a.rel);
      g.globalAlpha = big ? 1 : Math.min(1, 0.4 + (14 - a.d) / 14 * 0.5);
      g.strokeStyle = 'rgba(0,0,0,.75)'; g.lineWidth = 3;
      g.fillStyle = a.kind === 'dash' ? '#ffe14a' : a.kind === 'shot' ? '#7fd8ff' : a.kind === 'fuse' ? '#ff7a2a' : a.elite ? '#ffa03a' : '#ff4a4a';
      g.beginPath();
      if (a.kind === 'dash') {          // 雙箭頭：衝撞
        for (const o of [0, s * 0.7]) { g.moveTo(0, -s + o); g.lineTo(s * 0.8, -s * 0.2 + o); g.lineTo(s * 0.4, -s * 0.2 + o); g.lineTo(0, -s * 0.55 + o); g.lineTo(-s * 0.4, -s * 0.2 + o); g.lineTo(-s * 0.8, -s * 0.2 + o); g.closePath(); }
      } else if (a.kind === 'shot') {   // 準星：射擊
        g.arc(0, 0, s * 0.6, 0, Math.PI * 2); g.fill(); g.stroke(); g.beginPath();
        g.moveTo(0, -s); g.lineTo(0, s); g.moveTo(-s, 0); g.lineTo(s, 0); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); g.restore(); continue;
      } else if (a.kind === 'fuse') {   // 星形：爆炸
        for (let i = 0; i < 16; i++) { const r = i % 2 ? s * 0.45 : s * 0.95, t = i / 16 * Math.PI * 2; i ? g.lineTo(Math.sin(t) * r, -Math.cos(t) * r) : g.moveTo(0, -r); } g.closePath();
      } else { g.moveTo(0, -s); g.lineTo(s * 0.75, s * 0.45); g.lineTo(0, s * 0.15); g.lineTo(-s * 0.75, s * 0.45); g.closePath(); }
      g.fill(); g.stroke(); g.restore();
    }
    g.globalAlpha = 1;
    // 魔王不在視野內：沿著畫面邊緣畫一段粗的粉紅色弧＋👑＋距離（放大、置中於邊緣，不擠在角落）
    if (boss && !boss.inView) {
      const [x, y] = edge(boss.rel, 30), k = 0.6 + 0.4 * Math.sin(now * 6);
      // 弧沿著畫面邊緣走（任何長寬比、任何方向都在畫面內）：在魔王方向 ±0.3 弧度內取點、投到邊緣上連成粗線
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = `rgba(255,50,150,${0.45 + 0.4 * k})`; g.lineWidth = 22; g.shadowColor = '#ff3aa0'; g.shadowBlur = 28;
      g.beginPath();
      for (let i = 0; i <= 16; i++) { const [ax, ay] = edgeFull(boss.rel + (i / 16 - 0.5) * 0.6); i ? g.lineTo(ax, ay) : g.moveTo(ax, ay); }
      g.stroke(); g.restore();
      g.fillStyle = 'rgba(30,0,20,.65)'; g.beginPath(); g.arc(x, y + 6, 40, 0, Math.PI * 2); g.fill();
      g.font = '800 36px system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff';
      g.fillText('👑', x, y + 10);
      g.font = '800 18px system-ui, sans-serif'; g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.8)';
      const label = boss.d < 3 + (sim.enemies.active.find((e) => e.boss)?.r || 0) ? '魔王就在身邊！' : `魔王 ${Math.round(boss.d)}m`;
      g.strokeText(label, x, y + 36); g.fillText(label, x, y + 36);
    }
    // 站在預警圈裡：畫面邊框閃紅＋指向最短逃出方向的大箭頭
    const hz = this.dangerZone();
    this.root.classList.toggle('in-danger', !!hz);
    if (hz) {
      const dx = p.x - hz.x, dz = p.z - hz.z, dd = Math.hypot(dx, dz);
      const ex = dd > 0.05 ? dx / dd : fx, ez = dd > 0.05 ? dz / dd : fz;   // 剛好在圓心：往前跑
      const rel = Math.atan2(ex * -fz + ez * fx, ex * fx + ez * fz);
      const cx = W / 2 + Math.sin(rel) * 120, cy = H / 2 - Math.cos(rel) * 120, s = 34;
      g.save(); g.translate(cx, cy); g.rotate(rel); g.globalAlpha = 0.6 + 0.4 * Math.sin(now * 18);
      g.fillStyle = '#ffb02a'; g.strokeStyle = 'rgba(0,0,0,.8)'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.9, s * 0.1); g.lineTo(s * 0.35, s * 0.1); g.lineTo(s * 0.35, s); g.lineTo(-s * 0.35, s); g.lineTo(-s * 0.35, s * 0.1); g.lineTo(-s * 0.9, s * 0.1); g.closePath(); g.fill(); g.stroke();
      g.restore(); g.globalAlpha = 1;
    }
    // 受擊方向紅光
    if (this.hurtA > 0 && this.hurtFrom) {
      const dx = this.hurtFrom.x - p.x, dz = this.hurtFrom.z - p.z, rel = Math.atan2(dx * -fz + dz * fx, dx * fx + dz * fz);
      const cx = W / 2 + Math.sin(rel) * W * 0.45, cy = H / 2 - Math.cos(rel) * H * 0.45;
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.4);
      gr.addColorStop(0, `rgba(255,30,30,${this.hurtA * 0.8})`); gr.addColorStop(1, 'rgba(255,30,30,0)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    }
    // 雷達（右上）
    if (this.settings.showRadar !== false) {
      const R = 70, cx = W - R - 16, cy = 16 + R + 40, range = 30;
      g.fillStyle = 'rgba(10,12,30,.55)'; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6); g.fill();
      for (const e of sim.enemies.active) {
        const dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz); if (d > range) continue;
        const rx = dx * -fz + dz * fx, ry = dx * fx + dz * fz;   // 右、前
        g.fillStyle = e.boss ? '#ff3aa0' : e.elite ? '#ffb84a' : '#ff5a5a';
        g.fillRect(cx + rx / range * R - 2, cy - ry / range * R - 2, e.boss || e.elite ? 6 : 3, e.boss || e.elite ? 6 : 3);
      }
      for (const z of sim.zones.active) if (z.kind === 'altar') { const dx = z.x - p.x, dz = z.z - p.z; g.fillStyle = '#9fffb0'; g.fillRect(cx + (dx * -fz + dz * fx) / range * R - 3, cy - (dx * fx + dz * fz) / range * R - 3, 6, 6); }
      for (const gm of sim.gems.active) if (gm.kind === 'chest') { const dx = gm.x - p.x, dz = gm.z - p.z; g.fillStyle = '#ffd36b'; g.fillRect(cx + (dx * -fz + dz * fx) / range * R - 3, cy - (dx * fx + dz * fz) / range * R - 3, 6, 6); }
      g.fillStyle = '#7fe3ff'; g.beginPath(); g.moveTo(cx, cy - 6); g.lineTo(cx + 4, cy + 4); g.lineTo(cx - 4, cy + 4); g.fill();
    }
    // 魔劍士畫線預覽 / 弓箭蓄力
    if (this.riftPreview?.length > 1) {
      g.strokeStyle = 'rgba(216,180,255,.9)'; g.lineWidth = 6; g.shadowColor = '#d8b4ff'; g.shadowBlur = 16; g.beginPath();
      this.riftPreview.forEach((q, i) => (i ? g.lineTo(q.x * W, q.y * H) : g.moveTo(q.x * W, q.y * H))); g.stroke(); g.shadowBlur = 0;
    }
    { const aim = !!this.riftPreview?.length; if (aim !== this._aimCls) { this._aimCls = aim; this.root.classList.toggle('aiming', aim); } }   // 第 17 輪：畫裂縫時字卡淡出，不蓋住落點
    if (!(this.ultCharge > 0)) this._ultT0 = 0;
    if (this.ultCharge > 0) {   // v3.20：握拳蓄大招
      const now = performance.now(); if (!this._ultT0) this._ultT0 = now;
      g.save(); g.globalAlpha = Math.min(1, (now - this._ultT0) / 250);   // 第 17 輪：環 0.25 秒淡入，不會突然跳出來
      const cx = W / 2, cy = H * 0.5, k = this.ultCharge, ready = (this.sim?.player.energy ?? 0) >= (this.sim?.energyMax?.() ?? 1);
      g.strokeStyle = ready ? '#ffb347' : 'rgba(180,180,180,.8)'; g.lineWidth = 6; g.shadowColor = '#ffb347'; g.shadowBlur = ready ? 18 : 0;
      g.beginPath(); g.arc(cx, cy, 60, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke(); g.shadowBlur = 0;
      g.fillStyle = '#fff'; g.font = 'bold 15px sans-serif'; g.textAlign = 'center'; g.fillText(ready ? `✊ 大招 ${Math.round(k * 100)}%` : '✊ 能量還沒滿', cx, cy - 78); g.textAlign = 'left';   // 第 13 輪：字放在環上方，不跟提示字幕疊
      g.restore();
    }
    // 第 11 輪：牧師合十／推掌的畫面中央回饋（金色光環＝聖光環蓄力；往上長的光矛＝推掌進度；藍色閃爍＝聖光矛冷卻中等待）
    const pc = this.prayCharge;
    if (pc && (pc.holy > 0 || pc.lance > 0 || pc.flash > 0)) {
      const cx = W / 2, cy = H * 0.62, now = performance.now() / 1000;
      if (pc.holy > 0 && !(pc.lance > 0)) { g.strokeStyle = 'rgba(255,224,130,.9)'; g.lineWidth = 4; g.shadowColor = '#ffe082'; g.shadowBlur = 14; g.beginPath(); g.arc(cx, cy, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pc.holy); g.stroke(); g.shadowBlur = 0; }
      if (pc.lance > 0) {
        const L = 20 + 70 * pc.lance, wait = pc.waiting, a = wait ? 0.5 + 0.5 * Math.sin(now * 14) : 1;
        g.strokeStyle = wait ? `rgba(140,200,255,${a})` : (pc.lance >= 1 ? '#fff6c0' : 'rgba(255,240,170,.95)'); g.lineWidth = 6; g.shadowColor = wait ? '#8cc8ff' : '#fff1a8'; g.shadowBlur = 18;
        g.beginPath(); g.moveTo(cx, cy + 30); g.lineTo(cx, cy + 30 - L); g.stroke();
        g.beginPath(); g.moveTo(cx - 10, cy + 42 - L); g.lineTo(cx, cy + 26 - L); g.lineTo(cx + 10, cy + 42 - L); g.stroke(); g.shadowBlur = 0;
        g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx - 14, cy - 40); g.lineTo(cx + 14, cy - 40); g.stroke();   // 推到這條線＝射出
      }
      if (pc.flash > 0) { g.strokeStyle = `rgba(255,250,210,${pc.flash})`; g.lineWidth = 8; g.beginPath(); g.moveTo(cx, cy + 30); g.lineTo(cx, cy - 120 * (1.2 - pc.flash)); g.stroke(); pc.flash = Math.max(0, pc.flash - 0.06); }
    }
    if (this.chargePower > 0 && this.aim) {
      const r = 40 - this.chargePower * 24; g.strokeStyle = this.chargePower >= 1 ? '#ffd75a' : 'rgba(255,255,255,.8)'; g.lineWidth = 3;
      g.beginPath(); g.arc(this.aim.x * W, this.aim.y * H, r, 0, Math.PI * 2 * this.chargePower); g.stroke();
    }
  }
}
