// 畫面：標題／城鎮（職業、副本、天賦、裝備）、升級選卡、暫停、結算。
// 全部是 .ui-block（滑鼠點擊不會被當成施法）。UI／UX 部要改版時，保持 show*/hide* 這組函式介面即可。
import { talentCanBuy, talentBuy, talentRespec, equip, unequip, itemOf, branchPoints } from '../meta/meta.js';
import { describeMods, describeLevelChange } from '../data/loader.js';
import { xpForLevel } from '../sim/cards.js';

const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TYPE_LABEL = { skill_mod: '招式強化', auto: '自動技能', stat: '屬性', evolution: '進化', fallback: '補給' };

export class Screens {
  constructor(root, { data, store, onStart }) {
    this.root = root; this.data = data; this.store = store; this.onStart = onStart;
    this.layer = null;
  }
  clear() { this.layer?.remove(); this.layer = null; }
  mount(el) { this.clear(); this.layer = el; this.root.appendChild(el); return el; }

  // 劇情部 v8：結局全螢幕逐句淡入（每句 2.2 秒），任何鍵／點擊跳過；播完自動進結算
  showEnding(lines, done) {
    const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    const el = this.mount(h(`<div class="screen ending ui-block"><div class="lines">${lines.map((l, i) => `<p style="animation-delay:${(i * 1.8).toFixed(1)}s">${esc(l)}</p>`).join('')}</div><div class="skip">按任意鍵或點一下顯示全部（也會自動繼續）</div></div>`));
    let over = false, all = false;
    const finish = () => { if (over) return; over = true; clearTimeout(t); removeEventListener('keydown', onKey); el.removeEventListener('pointerdown', skip); done(); };
    // 第一下：所有句子立刻顯示；第二下才進結算。按住不放的自動連發（e.repeat）不算，打完魔王還按著 W 也不會跳掉
    const skip = () => { if (over) return; if (!all) { all = true; el.classList.add('all'); clearTimeout(t); t = setTimeout(finish, 6000); el.querySelector('.skip').textContent = '再按一下繼續'; } else finish(); };
    const onKey = (e) => { if (!e.repeat) skip(); };
    let t = setTimeout(finish, lines.length * 1800 + 2500);
    setTimeout(() => { if (!over) { addEventListener('keydown', onKey); el.addEventListener('pointerdown', skip); } }, 800);
  }

  // ---------- 標題／城鎮 ----------
  showTown(opts = {}) {
    this.townOpts = opts;
    const { gestureAvailable = false, devUnlock = false, dev = false } = opts;
    const s = this.store.get(), D = this.data;
    const classes = [...D.classes.values()];
    const stageOk = (st) => devUnlock || s.unlockedStages.includes(st.id) || (st.id === 'p_1');
    const stages = [...D.stages.values()].filter((st) => (st.id !== 'sandbox' || dev) && stageOk(st));
    const lockedNext = [...D.stages.values()].find((st) => st.id !== 'sandbox' && !stageOk(st));
    if (!s.unlockedClasses.includes(s.selectedClass) && !devUnlock) s.selectedClass = 'mage';
    const next = xpForLevel(D.progression.account_xp_curve || {}, s.accountLevel);
    if (!this.stage || !stages.some((st) => st.id === this.stage)) {
      // 預設選「最前面還沒通關的副本」
      this.stage = (stages.find((st) => !s.clearedStages.includes(st.id)) || stages[stages.length - 1])?.id;
    }
    const sel = D.classes.get(s.selectedClass);
    const lastCleared = [...(D.stageOrder || [])].reverse().find((id) => s.clearedStages.includes(id));
    // 第 7 輪：本身帶「」的句子（例如新夥伴加入句）是第三人稱旁白，另起一行、不包進艾德的引號
    const isObj = (t) => t && typeof t === 'object';   // {speaker, text}：另起一行顯示名牌
    const tls = opts.townLines || [], said = tls.filter((t) => !isObj(t) && !/「/.test(t)), told = tls.filter((t) => isObj(t) || /「/.test(t));
    const tv = D.story?.town?.[lastCleared || '_start'], narr = tls.length ? said.join('　') : typeof tv === 'string' ? tv : (tv?.byClass?.[s.selectedClass] || tv?.keyboard || '');   // town 句可能是 {keyboard, byClass}
    const branches = D.branches?.length ? D.branches : [{ id: '_', name: '天賦', nodes: [...D.talents.values()] }];
    const capNeed = D.talentRules?.capstone_requires_points_in_branch ?? 15;
    const rarity = (id) => (D.equipment.rarities || []).find((x) => x.id === id);
    const equippedUids = new Set(Object.values(s.equipped).filter(Boolean));
    const tab = this.townTab || 'go';
    const stageInfo = D.stages.get(this.stage);
    const campNew = opts.campItems?.length > 1 ? opts.campItems[opts.campItems.length - 1] : null;
    const el = this.mount(h(`<div class="screen town ui-block">
      <div class="edbox">
        <div class="edname">🥷 ${esc(D.story?.narrator || '老忍者・艾德')}</div>
        ${narr || !told.length ? `<div class="edline">「${esc(narr || '孩子，先暖暖身子吧。')}」</div>` : ''}${told.map((t) => isObj(t) ? `<div class="edline told"><b class="spk">${esc(t.speaker)}</b> ${esc(t.text)}</div>` : `<div class="edline told">${esc(t)}</div>`).join('')}
        ${campNew ? `<div class="campnew">🏕️ 營地多了：${esc(campNew)}</div>` : ''}
      </div>
      <div class="townpanel">
        <div class="tp-head"><h1>《👌👌👌》</h1>
          <div class="sub">冒險者等級 ${s.accountLevel}（${s.accountXp}/${next}）　💰 ${s.gold} <small class="dim">（村裡的商人還在路上）</small></div></div>
        <div class="tabs">${[['go', '⚔️ 出發'], ['talent', `✨ 天賦${s.talentPoints ? `<b class="dot">${s.talentPoints}</b>` : ''}`], ['equip', `🎒 裝備${s.inventory.some((i) => i.new) ? '<b class="dot">!</b>' : ''}`], ['set', '⚙️ 設定']].map(([k, n]) => `<button class="tab ${tab === k ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</div>
        <div class="tp-body">
          <section class="pane ${tab === 'go' ? '' : 'hide'}" data-pane="go">
            <h3>職業</h3>
            <div class="row classes">${classes.map((c) => {
              const ok = devUnlock || s.unlockedClasses.includes(c.id);
              const us = !ok && D.stages.get(c.unlock);
              const need = us ? `通關第${['序', '一', '二', '三', '終'][us.chapter ?? 0] || us.chapter}章「${us.name}」` : '';
              return `<button class="pick ${s.selectedClass === c.id ? 'on' : ''}" data-class="${c.id}" ${ok ? '' : 'disabled'} title="${ok ? '' : `${esc(need)}解鎖`}"><img class="portrait" src="assets/classes/${c.id}.webp" alt="" onerror="this.remove()">${c.icon || ''} ${esc(c.name)}${ok ? '' : `<small class="lock">🔒 ${esc(need)}</small>`}</button>`;
            }).join('')}</div>
            <div class="desc">${esc(sel?.desc || D.story?.classes?.[sel?.id]?.bio || '')}</div>
            <h3>副本</h3>
            <div class="row stages">${stages.map((st) => `<button class="pick ${this.stage === st.id ? 'on' : ''}" data-stage="${st.id}">${esc(st.name)}${s.clearedStages.includes(st.id) ? ' ✓' : ''}</button>`).join('')}${lockedNext ? `<button class="pick" disabled>🔒 ${esc(lockedNext.name)}</button>` : ''}</div>
            ${stageInfo?.profile ? `<div class="profile">🌊 本關節奏：${esc(stageInfo.profile)}</div>` : ''}
            <div class="row go">
              <button class="primary" data-go="keyboard">⌨️ 開始（鍵盤滑鼠）</button>
              <button class="primary alt" data-go="gesture" ${gestureAvailable ? '' : 'disabled title="手勢模組整合中"'}>📷 開始（攝影機手勢）</button>
            </div>
            <div class="help">WASD 移動　右鍵拖曳轉向（Q/E 也可）　按住左鍵往準心連續施法　1–4 切換並施放招式　空白鍵大招　Shift 閃避　Esc 暫停　升級時按 1／2／3 選卡${({ priest: '　牧師：左鍵聖光環、右鍵點一下聖光矛', sword: '　魔劍士：按住左鍵拖曳劃出裂縫，放開就斬', archer: '　弓箭手：按住左鍵蓄力，放開射箭', rogue: '　飛賊：左鍵彈鼻屎炸彈' })[s.selectedClass] || ''}</div>
            ${dev ? '<div class="help"><a href="./legacy/" target="_blank">開啟舊版原型（手勢魔法 v9）</a></div>' : ''}
          </section>
          <section class="pane ${tab === 'equip' ? '' : 'hide'}" data-pane="equip">
            <h3>裝備</h3>
            <div class="equip">${(D.equipment.slotList || []).map((slot) => {
              const it = itemOf(s.inventory.find((i) => i.uid === s.equipped[slot.id]), D);
              const r = it && rarity(it.rarity);
              return `<div class="slot"><small class="dim">${esc(slot.name)}</small> ${it ? `<span style="color:${r?.color || '#ddd'}">${esc(it.name)}</span> <small class="dim">${esc(describeMods(it.mods || []))}</small> <button class="mini" data-unequip="${slot.id}">卸下</button>` : '<span class="dim">—</span>'}</div>`;
            }).join('')}</div>
            ${(() => {   // 罐子回饋：背包分武器／防具／飾品，點一下先看能力值，再按「裝備」
              const groups = [['weapon', '⚔️ 武器'], ['armor', '🛡️ 防具'], ['accessory', '💍 飾品']];
              const inv = s.inventory.filter((i) => !equippedUids.has(i.uid)).map((i) => ({ i, it: itemOf(i, D) })).filter((x) => x.it);
              if (!inv.length) return '<div class="inv"><span class="dim">打倒精英怪、開寶箱就有機會拿到裝備</span></div>';
              const sel = inv.find((x) => x.i.uid === this.equipSel);
              const btn = ({ i, it }) => { const r = rarity(it.rarity), wrong = it.class && it.class !== s.selectedClass; return `<button class="item ${wrong ? 'wrong' : ''} ${sel?.i.uid === i.uid ? 'sel' : ''}" style="border-color:${r?.color || '#888'};color:${r?.color || '#ddd'}" data-pick="${i.uid}">${i.new ? '<b class="newtag">NEW</b> ' : ''}${esc(it.name)}</button>`; };
              const lists = groups.map(([k, n]) => { const g = inv.filter((x) => (x.it.slot === 'accessory' || x.it.slot === 'ring' ? 'accessory' : x.it.slot) === k); return `<div class="invgroup"><small class="dim">${n}（${g.length}）</small><div class="inv">${g.map(btn).join('') || '<span class="dim">—</span>'}</div></div>`; }).join('');
              let detail = '<div class="itemdetail dim">點一件裝備，先看能力值再決定要不要裝上</div>';
              if (sel) {
                const it = sel.it, r = rarity(it.rarity), wrong = it.class && it.class !== s.selectedClass;
                const slotId = (D.equipment.slotList || []).find((sl) => sl.base === it.slot)?.id;
                const cur = itemOf(s.inventory.find((i) => i.uid === s.equipped[slotId]), D);
                detail = `<div class="itemdetail"><b style="color:${r?.color || '#ddd'}">${esc(it.name)}</b> <small class="dim">${esc(r?.name || '')}・${esc(it.slot_name || it.slot)}${it.class ? `・${esc(D.classes.get(it.class)?.name || it.class)}專用` : ''}</small>
                  ${it.desc ? `<div class="dim">${esc(it.desc)}</div>` : ''}
                  <div class="mods">${esc(describeMods(it.mods || []) || '（無額外能力）')}</div>
                  ${cur ? `<div class="dim">目前裝備：${esc(cur.name)}（${esc(describeMods(cur.mods || []) || '無')}）</div>` : '<div class="dim">這個欄位目前是空的</div>'}
                  ${wrong ? '<div class="warn">⚠️ 不是目前職業的專用武器，裝上不會生效</div>' : ''}
                  <button class="mini go" data-equip="${sel.i.uid}">裝備</button></div>`;
              }
              return lists + detail;
            })()}
          </section>
          <section class="pane ${tab === 'talent' ? '' : 'hide'}" data-pane="talent">
            <h3>天賦 <small>剩餘 ${s.talentPoints} 點</small> <button class="mini" data-respec>免費洗點</button></h3>
            <div class="talents">${branches.map((br) => {
              const pts = branchPoints(s, D, br.id);
              return `<div class="branch"><div class="bname">${esc(br.name)} <small class="dim">已投入 ${pts}</small></div>${(br.nodes || []).map((n) => {
                const t = D.talents.get(n.id) || n; const lv = s.talents[t.id] || 0;
                const capHint = t.capstone && pts < capNeed ? `<small class="lock">需此分支 ${capNeed} 點</small>` : '';
                return `<div class="tal ${t.capstone ? 'cap' : ''}"><span>${esc(t.name)} <small>${lv}/${t.maxLevel ?? 10}</small> ${capHint}<br><small class="dim">${esc(t.desc)}</small></span><button class="mini" data-talent="${t.id}" ${talentCanBuy(s, D, t.id) ? '' : 'disabled'}>＋</button></div>`;
              }).join('')}</div>`;
            }).join('') || '<div class="dim">（尚無天賦）</div>'}</div>
          </section>
          <section class="pane ${tab === 'set' ? '' : 'hide'}" data-pane="set"><h3>舒適度設定</h3>${this.settingsHtml()}</section>
        </div>
      </div></div>`));
    this.bindSettings(el);
    const again = () => this.showTown(this.townOpts);
    if (s.inventory.some((i) => i.new)) this.store.update((sv) => sv.inventory.forEach((i) => { i.new = false; }));   // NEW 只標一次
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.tab) { this.townTab = b.dataset.tab; again(); return; }
      if (b.dataset.class) { this.store.update((sv) => (sv.selectedClass = b.dataset.class)); if (this.townOpts?.townLinesFor) this.townOpts = { ...this.townOpts, townLines: this.townOpts.townLinesFor(b.dataset.class) }; again(); }   // 第 13 輪：換職業時艾德那句跟著換
      else if (b.dataset.stage) { this.stage = b.dataset.stage; again(); }
      else if (b.dataset.go) this.onStart({ classId: this.store.get().selectedClass, stageId: this.stage, input: b.dataset.go });
      else if (b.dataset.talent) { this.store.update((sv) => talentBuy(sv, D, b.dataset.talent)); again(); }
      else if (b.hasAttribute('data-respec')) { this.store.update((sv) => talentRespec(sv, D)); again(); }
      else if (b.dataset.pick) { this.equipSel = b.dataset.pick; this.store.update((sv) => { const it = sv.inventory.find((i) => i.uid === b.dataset.pick); if (it) it.new = false; }); again(); }
      else if (b.dataset.equip) { this.store.update((sv) => equip(sv, D, b.dataset.equip)); this.equipSel = null; again(); }
      else if (b.dataset.unequip) { this.store.update((sv) => unequip(sv, b.dataset.unequip)); again(); }
    });
  }

  // ---------- 升級選卡 ----------
  // pending：這次升級後還有幾次升級排隊（一次撿到大經驗球會連升）
  showLevelUp(choice, onPick, owned, pending = 0, { lockMs = 600, input = 'keyboard', data = this.data, rerolls = 0, onReroll, classId } = {}) {
    const ownedLv = new Map((owned || []).map((c) => [c.id, c.level]));
    const evos = [...data.cards.values()].filter((c) => c.type === 'evolution' && (!c.class || c.class === classId));
    const from = (o) => o.from ?? o.level - (o.steps || 1);
    const levelDesc = (o) => {
      if (o.card.type === 'fallback' || o.card.type === 'evolution') return o.card.desc || '';
      if (from(o) > 0) return describeLevelChange(o.card, from(o), o.level) || o.card.desc || '';
      return o.card.desc || describeLevelChange(o.card, 0, o.level);
    };
    const numbers = (o) => (from(o) === 0 && o.card.desc && o.card.levels?.length ? describeLevelChange(o.card, 0, o.level) : '');
    const RAR = { rare: '稀有・直升 2 級', epic: '史詩・直升 3 級' };
    // 進化路線提示：這張卡是哪個進化的素材、還差什麼
    const evoHint = (o) => {
      const ev = evos.find((e) => (e.requires || []).some((r) => r.id === o.card.id));
      if (!ev) return '';
      const need = ev.requires.map((r) => { const c = data.cards.get(r.id); const have = r.id === o.card.id ? o.level : ownedLv.get(r.id) || 0; return `${c?.name || r.id} ${Math.min(have, r.level)}/${r.level}`; }).join('＋');
      return `<div class="evo">🔮 進化素材 → ${esc(ev.name)}<br><small>${esc(need)}，再開寶箱即可進化</small></div>`;
    };
    const how = input === 'gesture' ? '按 1／2／3、點擊，或左手比 1／2／3 根手指停 1 秒' : '按 1／2／3 或點擊卡片';
    const el = this.mount(h(`<div class="screen levelup ui-block">
      <div class="title">升級！選一張卡${pending > 0 ? `<span class="pending">還有 ${pending} 次升級</span>` : ''} <small>${how}</small></div>
      <div class="cards">${choice.options.map((o, i) => `
        <button class="cardpick t-${o.card.type} r-${o.rarity || 'common'} locked" data-i="${i + 1}">
          ${RAR[o.rarity] ? `<div class="rar">${RAR[o.rarity]}</div>` : ''}
          <div class="num">${i + 1}</div><div class="ic">${o.card.icon || '✦'}</div>
          <div class="nm">${esc(o.card.name)}</div>
          <div class="ty">${TYPE_LABEL[o.card.type] || ''}${o.card.maxLevel > 1 ? `　Lv ${from(o) > 0 ? `${from(o)} → ` : ''}${o.level}/${o.card.maxLevel}` : ''}${from(o) === 0 && o.card.type !== 'fallback' ? '　<b class="new">NEW</b>' : ''}</div>
          <div class="ds">${esc(levelDesc(o))}</div>
          ${numbers(o) ? `<div class="nums">${esc(numbers(o))}</div>` : ''}
          ${evoHint(o)}
          <div class="hold"><i style="animation-duration:${lockMs}ms"></i></div>
        </button>`).join('')}</div>
      <div class="lvfoot">
        <div class="owned"><small>目前構築</small>${(owned || []).map((c) => `<span title="${esc(c.card?.name)} Lv ${c.level}">${c.card?.icon || '✦'}<sub>${c.level}</sub></span>`).join('') || '<small class="dim">（還沒有）</small>'}</div>
        ${onReroll ? `<button class="reroll" data-reroll ${rerolls > 0 ? '' : 'disabled'}>🎲 重抽（R）<b>${rerolls}</b></button>` : ''}
      </div>
    </div>`));
    // 防誤觸：出現後 lockMs 內不接受選擇；卡片底部的條跑滿才能選（看得到鎖定期）
    const t0 = performance.now();
    setTimeout(() => el.querySelectorAll('.cardpick').forEach((b) => b.classList.remove('locked')), lockMs);
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-reroll]')) { if (performance.now() - t0 > lockMs) onReroll?.(); return; }
      const b = e.target.closest('[data-i]'); if (b && performance.now() - t0 > lockMs) onPick(Number(b.dataset.i));
    });
    return el;
  }
  // 手勢「停 1 秒」的進度條（手勢部呼叫 / 由 charge 指令驅動）
  setChooseProgress(index, k) { this.layer?.querySelectorAll('.cardpick').forEach((b) => { const on = Number(b.dataset.i) === index; b.classList.toggle('hover', on); b.querySelector('.hold i').style.width = on ? `${k * 100}%` : '0'; }); }

  // 舒適度設定（暫停畫面與城鎮共用）：改了立即存檔、下一幀生效
  settingsHtml() {
    const st = this.store.get().settings;
    const rng = (k, label, min, max, step, fmt = (v) => v) => `<label class="set"><span>${label}</span><input type="range" data-set="${k}" min="${min}" max="${max}" step="${step}" value="${st[k]}"><b>${fmt(st[k])}</b></label>`;
    const chk = (k, label) => `<label class="set"><span>${label}</span><input type="checkbox" data-set="${k}" ${st[k] !== false ? 'checked' : ''}></label>`;
    return `<div class="settings">${chk('viewBob', '走路晃動')}${chk('screenShake', '畫面震動')}${chk('showRadar', '小地圖')}${chk('bloom', '泛光特效（舊電腦卡頓可關）')}${chk('cruise', '手勢定速前進（左手 ☝️ 停一下就自動往前走，手可以放下休息）')}
      ${rng('turnSpeed', 'Q/E 轉向速度', 0.5, 2, 0.1, (v) => `×${v}`)}${rng('mouseSensitivity', '右鍵拖曳靈敏度', 0.5, 2.5, 0.1, (v) => `×${v}`)}${rng('fov', '視野（FOV）', 60, 90, 1, (v) => `${v}°`)}
      ${rng('volume', '手勢音效音量（0＝靜音）', 0, 1, 0.1, (v) => `${Math.round(v * 100)}%`)}${rng('fxIntensity', '特效與閃光強度', 0.3, 1, 0.1, (v) => `${Math.round(v * 100)}%`)}${rng('hurtVignette', '受傷紅色暈影', 0, 1, 0.1, (v) => `${Math.round(v * 100)}%`)}
      <label class="set"><span>快速轉身（X）</span><select data-set="turnMode">${[['smooth', '平滑轉 0.25 秒'], ['fade', '淡出淡入（最不暈）'], ['instant', '瞬間']].map(([v, n]) => `<option value="${v}" ${st.turnMode === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`;
  }
  bindSettings(el) {
    el.querySelectorAll('[data-set]').forEach((inp) => inp.addEventListener('input', () => {
      const k = inp.dataset.set, v = inp.type === 'checkbox' ? inp.checked : inp.tagName === 'SELECT' ? inp.value : Number(inp.value);
      this.store.update((sv) => { sv.settings[k] = v; });
      const b = inp.parentElement.querySelector('b'); if (b) b.textContent = k === 'fov' ? `${v}°` : ['fxIntensity', 'hurtVignette', 'volume'].includes(k) ? `${Math.round(v * 100)}%` : `×${v}`;
    }));
  }
  showPause({ input = 'keyboard' } = {}, onResume, onQuit) {
    const el = this.mount(h(`<div class="screen pause ui-block"><div class="card"><h2>暫停</h2>
      ${input === 'gesture' ? '<div class="sub">雙手離開畫面 2 秒也會自動暫停</div>' : '<div class="sub">X 或 R：快速轉身 180°　Shift：閃避</div>'}
      ${this.settingsHtml()}
      <div class="row"><button class="primary" data-r>繼續（Esc）</button><button data-q>放棄這局回城</button></div></div></div>`));
    this.bindSettings(el);
    el.querySelector('[data-r]').onclick = onResume; el.querySelector('[data-q]').onclick = onQuit;
  }

  showResult(result, meta, onContinue) {
    const D = this.data;
    const items = result.loot.map((it) => (typeof it === 'string' ? D.equipment.items.get(it)?.name : it?.name)).filter(Boolean);
    const nextSt = result.victory && result.nextStage && D.stages.get(result.nextStage);
    const unlockNames = (meta.newUnlocks || []).map((u) => D.classes.get(u)?.name || D.stages.get(u)?.name || u);
    const el = this.mount(h(`<div class="screen result ui-block"><div class="card">
      <h2 class="${result.victory ? 'win' : 'lose'}">${result.victory ? '🏆 通關！' : '💀 倒下了…'}</h2>
      ${result.outro?.length ? `<div class="outro">${result.outro.map((l) => (l && typeof l === 'object' ? `<b class="spk">${esc(l.speaker)}</b>：「${esc(l.text)}」` : esc(l))).join('<br>')}</div>` : ''}
      ${!result.victory && result.bossTime ? (() => {
        const k = Math.min(1, result.time / result.bossTime), left = Math.max(0, Math.round(result.bossTime - result.time));
        return `<div class="prog"><div class="bar"><i style="width:${k * 100}%"></i><span class="boss" title="魔王">👑</span></div>
          <div class="sub">${result.foe === 'guardian' ? '已經打到守關者了！' : left > 0 ? `再撐 <b>${left}</b> 秒魔王就出現了` : '已經打到魔王了！'}${meta.best ? `　·　這關最佳：${Math.floor(meta.best / 60)}:${String(Math.floor(meta.best % 60)).padStart(2, '0')}` : ''}</div></div>`;
      })() : ''}
      <div class="grid">
        <div><b>${Math.floor(result.time / 60)}:${String(Math.floor(result.time % 60)).padStart(2, '0')}</b><small>時間</small></div>
        <div><b>${result.kills}</b><small>擊倒</small></div>
        <div><b>Lv ${result.level}</b><small>局內等級</small></div>
        <div><b>+${result.gold}</b><small>金幣</small></div>
        <div><b>+${result.accountXp}</b><small>帳號經驗</small></div>
      </div>
      ${meta.firstClearGold ? `<div class="gain">⭐ 首次通關獎勵 +${meta.firstClearGold} 金幣</div>` : ''}
      ${meta.levelsGained ? `<div class="gain">冒險者等級 +${meta.levelsGained}！獲得天賦點</div>` : ''}
      ${items.length ? `<div class="gain">🎁 裝備：${items.map(esc).join('、')}${meta.autoEquipped?.length ? `（已自動裝上：${meta.autoEquipped.map(esc).join('、')}）` : ''}</div>` : ''}
      ${unlockNames.length ? `<div class="gain">🔓 解鎖：${unlockNames.map(esc).join('、')}</div>` : ''}
      ${result.edLines?.length ? `<div class="edres">${result.edLines.map((l) => l && typeof l === 'object' ? `<p><b class="spk">${esc(l.speaker)}</b>：「${esc(l.text)}」</p>` : `<p>${esc(/^艾德|：/.test(l) ? l : `艾德：「${l}」`)}</p>`).join('')}</div>` : ''}
      ${result.victory ? '' : '<div class="sub">死亡也保留全部金幣與已開寶箱的裝備</div>'}
      <div class="row">${nextSt ? `<button class="primary" data-next>下一關：${esc(nextSt.name)}（N）</button>` : ''}<button class="${nextSt ? '' : 'primary'}" data-c>回城（Enter）</button><button data-again>再來一局（R）</button></div>
    </div></div>`));
    el.querySelector('[data-c]').onclick = () => onContinue(false);
    el.querySelector('[data-again]').onclick = () => onContinue(true);
    if (nextSt) el.querySelector('[data-next]').onclick = () => onContinue('next');
    const key = (e) => {
      const k = e.key.toLowerCase();
      const v = k === 'enter' ? false : k === 'r' ? true : k === 'n' && nextSt ? 'next' : undefined;
      if (v === undefined) return;
      removeEventListener('keydown', key); onContinue(v);
    };
    setTimeout(() => addEventListener('keydown', key), 400);
  }

  showError(msg) { this.mount(h(`<div class="screen ui-block"><div class="card"><h2>載入失敗</h2><pre>${esc(msg)}</pre></div></div>`)); }
}
