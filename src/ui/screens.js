// 畫面：標題／城鎮（職業、副本、天賦、裝備）、升級選卡、暫停、結算。
// 全部是 .ui-block（滑鼠點擊不會被當成施法）。UI／UX 部要改版時，保持 show*/hide* 這組函式介面即可。
import { talentCanBuy, talentBuy, talentRespec, equip, unequip, itemOf, branchPoints } from '../meta/meta.js';
import { describeMods } from '../data/loader.js';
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
    const branches = D.branches?.length ? D.branches : [{ id: '_', name: '天賦', nodes: [...D.talents.values()] }];
    const capNeed = D.talentRules?.capstone_requires_points_in_branch ?? 15;
    const rarity = (id) => (D.equipment.rarities || []).find((x) => x.id === id);
    const equippedUids = new Set(Object.values(s.equipped).filter(Boolean));
    const el = this.mount(h(`<div class="screen town ui-block">
      <div class="card wide">
        <h1>《👌👌👌》</h1>
        <div class="sub">比手勢施法的第一人稱割草冒險　·　冒險者等級 ${s.accountLevel}（${s.accountXp}/${next}）　·　💰 ${s.gold} <small class="dim">（商店準備中，金幣先存著）</small></div>
        <div class="cols">
          <section>
            <h3>職業</h3>
            <div class="row classes">${classes.map((c) => {
              const ok = devUnlock || s.unlockedClasses.includes(c.id);
              const need = !ok && D.stages.get(c.unlock)?.name;
              return `<button class="pick ${s.selectedClass === c.id ? 'on' : ''}" data-class="${c.id}" ${ok ? '' : 'disabled'} title="${ok ? '' : `通關「${esc(need || '？')}」解鎖`}">${c.icon || ''} ${esc(c.name)}${ok ? '' : `<small class="lock">🔒 通關「${esc(need || '？')}」</small>`}</button>`;
            }).join('')}</div>
            <div class="desc">${esc(sel?.desc)}</div>
            <h3>副本</h3>
            <div class="row stages">${stages.map((st) => `<button class="pick ${this.stage === st.id ? 'on' : ''}" data-stage="${st.id}">${esc(st.name)}${s.clearedStages.includes(st.id) ? ' ✓' : ''}</button>`).join('')}${lockedNext ? `<button class="pick" disabled>🔒 ${esc(lockedNext.name)}</button>` : ''}</div>
            <div class="row go">
              <button class="primary" data-go="keyboard">⌨️ 開始（鍵盤滑鼠）</button>
              <button class="primary alt" data-go="gesture" ${gestureAvailable ? '' : 'disabled title="手勢模組整合中"'}>📷 開始（攝影機手勢）</button>
            </div>
            <div class="help">WASD 移動　右鍵拖曳轉向（Q/E 也可）　按住左鍵往準心連續施法　1–4 切換並施放招式　空白鍵大招　Shift 閃避　Esc 暫停　升級時按 1／2／3 選卡</div>
            ${dev ? '<div class="help"><a href="./legacy/" target="_blank">開啟舊版原型（手勢魔法 v9）</a></div>' : ''}
            <h3>裝備</h3>
            <div class="equip">${(D.equipment.slotList || []).map((slot) => {
              const it = itemOf(s.inventory.find((i) => i.uid === s.equipped[slot.id]), D);
              const r = it && rarity(it.rarity);
              return `<div class="slot"><small class="dim">${esc(slot.name)}</small> ${it ? `<span style="color:${r?.color || '#ddd'}" title="${esc(describeMods(it.mods || []))}">${esc(it.name)}</span> <button class="mini" data-unequip="${slot.id}">卸下</button>` : '<span class="dim">—</span>'}</div>`;
            }).join('')}</div>
            <div class="inv">${s.inventory.filter((i) => !equippedUids.has(i.uid)).map((i) => {
              const it = itemOf(i, D); if (!it) return '';
              const r = rarity(it.rarity); const wrong = it.class && it.class !== s.selectedClass;
              return `<button class="item ${wrong ? 'wrong' : ''}" style="border-color:${r?.color || '#888'};color:${r?.color || '#ddd'}" data-equip="${i.uid}" title="${esc(`${r?.name || ''}　${describeMods(it.mods || [])}${wrong ? `　（${D.classes.get(it.class)?.name || it.class}專用）` : ''}`)}">${esc(it.name)}</button>`;
            }).join('') || '<span class="dim">打倒精英怪、開寶箱就有機會拿到裝備</span>'}</div>
          </section>
          <section>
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
        </div>
      </div></div>`));
    const again = () => this.showTown(this.townOpts);
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.class) { this.store.update((sv) => (sv.selectedClass = b.dataset.class)); again(); }
      else if (b.dataset.stage) { this.stage = b.dataset.stage; el.querySelectorAll('[data-stage]').forEach((x) => x.classList.toggle('on', x === b)); }
      else if (b.dataset.go) this.onStart({ classId: this.store.get().selectedClass, stageId: this.stage, input: b.dataset.go });
      else if (b.dataset.talent) { this.store.update((sv) => talentBuy(sv, D, b.dataset.talent)); again(); }
      else if (b.hasAttribute('data-respec')) { this.store.update((sv) => talentRespec(sv, D)); again(); }
      else if (b.dataset.equip) { this.store.update((sv) => equip(sv, D, b.dataset.equip)); again(); }
      else if (b.dataset.unequip) { this.store.update((sv) => unequip(sv, b.dataset.unequip)); again(); }
    });
  }

  // ---------- 升級選卡 ----------
  // pending：這次升級後還有幾次升級排隊（一次撿到大經驗球會連升）
  showLevelUp(choice, onPick, owned, pending = 0) {
    const levelDesc = (o) => {
      const raw = o.card.levelsRaw?.[o.level - 1];
      if (o.level > 1 && raw?.length) return `下一級：${describeMods(raw)}`;
      return o.card.desc || (raw ? describeMods(raw) : '');
    };
    const el = this.mount(h(`<div class="screen levelup ui-block">
      <div class="title">升級！選一張卡${pending > 0 ? `<span class="pending">還有 ${pending} 次升級</span>` : ''} <small>（按 1／2／3、點擊，或左手比 1／2／3 根手指停 1 秒）</small></div>
      <div class="cards">${choice.options.map((o, i) => `
        <button class="cardpick t-${o.card.type}" data-i="${i + 1}">
          <div class="num">${i + 1}</div><div class="ic">${o.card.icon || '✦'}</div>
          <div class="nm">${esc(o.card.name)}</div>
          <div class="ty">${TYPE_LABEL[o.card.type] || ''}${o.card.maxLevel > 1 ? `　Lv ${o.level}/${o.card.maxLevel}` : ''}${o.level === 1 && o.card.type !== 'fallback' ? '　<b class="new">NEW</b>' : ''}</div>
          <div class="ds">${esc(levelDesc(o))}</div>
          <div class="hold"><i></i></div>
        </button>`).join('')}</div>
      <div class="owned">${(owned || []).map((c) => `<span title="${esc(c.card?.name)} Lv ${c.level}">${c.card?.icon || '✦'}<sub>${c.level}</sub></span>`).join('')}</div>
    </div>`));
    // 短暫防誤觸：出現後 0.35 秒內不接受點擊（指令層另有 0.45 秒鎖）
    const t0 = performance.now();
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b && performance.now() - t0 > 350) onPick(Number(b.dataset.i)); });
    return el;
  }
  // 手勢「停 1 秒」的進度條（手勢部呼叫 / 由 charge 指令驅動）
  setChooseProgress(index, k) { this.layer?.querySelectorAll('.cardpick').forEach((b) => { const on = Number(b.dataset.i) === index; b.classList.toggle('hover', on); b.querySelector('.hold i').style.width = on ? `${k * 100}%` : '0'; }); }

  showPause(onResume, onQuit) {
    const el = this.mount(h(`<div class="screen pause ui-block"><div class="card"><h2>暫停</h2>
      <div class="sub">雙手離開畫面 2 秒也會自動暫停</div>
      <div class="row"><button class="primary" data-r>繼續（Esc）</button><button data-q>放棄這局回城</button></div></div></div>`));
    el.querySelector('[data-r]').onclick = onResume; el.querySelector('[data-q]').onclick = onQuit;
  }

  showResult(result, meta, onContinue) {
    const D = this.data;
    const items = result.loot.map((it) => (typeof it === 'string' ? D.equipment.items.get(it)?.name : it?.name)).filter(Boolean);
    const nextSt = result.victory && result.nextStage && D.stages.get(result.nextStage);
    const unlockNames = (meta.newUnlocks || []).map((u) => D.classes.get(u)?.name || D.stages.get(u)?.name || u);
    const el = this.mount(h(`<div class="screen result ui-block"><div class="card">
      <h2 class="${result.victory ? 'win' : 'lose'}">${result.victory ? '🏆 通關！' : '💀 倒下了…'}</h2>
      <div class="grid">
        <div><b>${Math.floor(result.time / 60)}:${String(Math.floor(result.time % 60)).padStart(2, '0')}</b><small>時間</small></div>
        <div><b>${result.kills}</b><small>擊倒</small></div>
        <div><b>Lv ${result.level}</b><small>局內等級</small></div>
        <div><b>+${result.gold}</b><small>金幣</small></div>
        <div><b>+${result.accountXp}</b><small>帳號經驗</small></div>
      </div>
      ${meta.firstClearGold ? `<div class="gain">⭐ 首次通關獎勵 +${meta.firstClearGold} 金幣</div>` : ''}
      ${meta.levelsGained ? `<div class="gain">冒險者等級 +${meta.levelsGained}！獲得天賦點</div>` : ''}
      ${items.length ? `<div class="gain">🎁 裝備：${items.map(esc).join('、')}</div>` : ''}
      ${unlockNames.length ? `<div class="gain">🔓 解鎖：${unlockNames.map(esc).join('、')}</div>` : ''}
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
