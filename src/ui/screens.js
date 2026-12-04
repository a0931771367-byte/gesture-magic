// 畫面：標題／城鎮（職業、副本、天賦、裝備）、升級選卡、暫停、結算。
// 全部是 .ui-block（滑鼠點擊不會被當成施法）。UI／UX 部要改版時，保持 show*/hide* 這組函式介面即可。
import { talentCanBuy, talentBuy, talentRespec, equip, unequip } from '../meta/meta.js';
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
  showTown({ gestureAvailable = false, devUnlock = false } = {}) {
    const s = this.store.get(), D = this.data;
    const classes = [...D.classes.values()];
    const stages = [...D.stages.values()].filter((st) => devUnlock || s.unlockedStages.includes(st.id));
    if (!s.unlockedClasses.includes(s.selectedClass) && !devUnlock) s.selectedClass = 'mage';
    const next = xpForLevel(D.progression.account_xp_curve || {}, s.accountLevel);
    const el = this.mount(h(`<div class="screen town ui-block">
      <div class="card wide">
        <h1>《👌👌👌》</h1>
        <div class="sub">用攝影機比手勢施法的第一人稱割草 Roguelite　·　帳號 Lv ${s.accountLevel}（${s.accountXp}/${next}）　·　💰 ${s.gold}</div>
        <div class="cols">
          <section>
            <h3>職業</h3>
            <div class="row classes">${classes.map((c) => {
              const ok = devUnlock || s.unlockedClasses.includes(c.id);
              return `<button class="pick ${s.selectedClass === c.id ? 'on' : ''}" data-class="${c.id}" ${ok ? '' : 'disabled'}>${c.icon || ''} ${esc(c.name)}${ok ? '' : ' 🔒'}</button>`;
            }).join('')}</div>
            <div class="desc">${esc(D.classes.get(s.selectedClass)?.desc)}</div>
            <h3>副本</h3>
            <div class="row stages">${stages.map((st, i) => `<button class="pick ${i === 0 ? 'on' : ''}" data-stage="${st.id}">${esc(st.name)}${s.clearedStages.includes(st.id) ? ' ✓' : ''}</button>`).join('')}</div>
            <div class="row go">
              <button class="primary" data-go="keyboard">⌨️ 開始（鍵盤滑鼠）</button>
              <button class="primary alt" data-go="gesture" ${gestureAvailable ? '' : 'disabled title="手勢模組整合中"'}>📷 開始（攝影機手勢）</button>
            </div>
            <div class="help">WASD 移動　Q/E 或右鍵拖曳轉向　左鍵往游標施法　1–4 選招　空白鍵大招　Esc 暫停　升級時按 1／2／3 選卡</div>
            <div class="help"><a href="./legacy/" target="_blank">開啟舊版原型（手勢魔法 v9）</a></div>
          </section>
          <section>
            <h3>天賦 <small>剩餘 ${s.talentPoints} 點</small> <button class="mini" data-respec>免費洗點</button></h3>
            <div class="talents">${[...D.talents.values()].map((t) => {
              const lv = s.talents[t.id] || 0;
              return `<div class="tal"><span>${esc(t.name)} <small>${lv}/${t.maxLevel ?? 10}</small><br><small class="dim">${esc(t.desc)}</small></span><button class="mini" data-talent="${t.id}" ${talentCanBuy(s, D, t.id) ? '' : 'disabled'}>＋</button></div>`;
            }).join('') || '<div class="dim">（天賦表待設計部交付）</div>'}</div>
            <h3>裝備</h3>
            <div class="equip">${(D.equipment.slots || []).map((slot) => {
              const inv = s.inventory.find((i) => i.uid === s.equipped[slot]); const it = inv && D.equipment.items.get(inv.id);
              return `<div class="slot"><small class="dim">${slot}</small> ${it ? `${esc(it.name)} <button class="mini" data-unequip="${slot}">卸下</button>` : '—'}</div>`;
            }).join('')}</div>
            <div class="inv">${s.inventory.map((i) => { const it = D.equipment.items.get(i.id); const r = (D.equipment.rarities || []).find((x) => x.id === it?.rarity); return it ? `<button class="item" style="border-color:${r?.color || '#888'}" data-equip="${i.uid}" title="${esc(it.slot)}">${esc(it.name)}</button>` : ''; }).join('') || '<span class="dim">打倒精英怪開寶箱拿裝備</span>'}</div>
          </section>
        </div>
      </div></div>`));
    let stage = stages[0]?.id;
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.class) { this.store.update((sv) => (sv.selectedClass = b.dataset.class)); this.showTown({ gestureAvailable, devUnlock }); }
      else if (b.dataset.stage) { stage = b.dataset.stage; el.querySelectorAll('[data-stage]').forEach((x) => x.classList.toggle('on', x === b)); }
      else if (b.dataset.go) this.onStart({ classId: this.store.get().selectedClass, stageId: stage, input: b.dataset.go });
      else if (b.dataset.talent) { this.store.update((sv) => talentBuy(sv, D, b.dataset.talent)); this.showTown({ gestureAvailable, devUnlock }); }
      else if (b.hasAttribute('data-respec')) { this.store.update((sv) => talentRespec(sv, D)); this.showTown({ gestureAvailable, devUnlock }); }
      else if (b.dataset.equip) { this.store.update((sv) => equip(sv, D, b.dataset.equip)); this.showTown({ gestureAvailable, devUnlock }); }
      else if (b.dataset.unequip) { this.store.update((sv) => unequip(sv, b.dataset.unequip)); this.showTown({ gestureAvailable, devUnlock }); }
    });
  }

  // ---------- 升級選卡 ----------
  showLevelUp(choice, onPick, owned) {
    const el = this.mount(h(`<div class="screen levelup ui-block">
      <div class="title">升級！選一張卡 <small>（按 1／2／3、點擊，或左手比 1／2／3 根手指停 1 秒）</small></div>
      <div class="cards">${choice.options.map((o, i) => `
        <button class="cardpick t-${o.card.type}" data-i="${i + 1}">
          <div class="num">${i + 1}</div><div class="ic">${o.card.icon || '✦'}</div>
          <div class="nm">${esc(o.card.name)}</div>
          <div class="ty">${TYPE_LABEL[o.card.type] || ''}${o.card.maxLevel > 1 ? `　Lv ${o.level}/${o.card.maxLevel}` : ''}${o.level === 1 && o.card.type !== 'fallback' ? '　<b class="new">NEW</b>' : ''}</div>
          <div class="ds">${esc(o.card.desc)}</div>
          <div class="hold"><i></i></div>
        </button>`).join('')}</div>
      <div class="owned">${(owned || []).map((c) => `<span title="${esc(c.card?.name)}">${c.card?.icon || '✦'}<sub>${c.level}</sub></span>`).join('')}</div>
    </div>`));
    // 短暫防誤觸：出現後 0.35 秒內不接受點擊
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
    const items = result.loot.map((id) => D.equipment.items.get(id)?.name).filter(Boolean);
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
      ${meta.levelsGained ? `<div class="gain">帳號升級 +${meta.levelsGained}！獲得天賦點</div>` : ''}
      ${items.length ? `<div class="gain">🎁 裝備：${items.map(esc).join('、')}</div>` : ''}
      ${unlockNames.length ? `<div class="gain">🔓 解鎖：${unlockNames.map(esc).join('、')}</div>` : ''}
      ${result.victory ? '' : '<div class="sub">死亡也保留全部金幣與已開寶箱的裝備</div>'}
      <div class="row"><button class="primary" data-c>回城（Enter）</button><button data-again>再來一局（R）</button></div>
    </div></div>`));
    el.querySelector('[data-c]').onclick = () => onContinue(false);
    el.querySelector('[data-again]').onclick = () => onContinue(true);
    const key = (e) => { if (e.key === 'Enter') { removeEventListener('keydown', key); onContinue(false); } if (e.key === 'r' || e.key === 'R') { removeEventListener('keydown', key); onContinue(true); } };
    setTimeout(() => addEventListener('keydown', key), 400);
  }

  showError(msg) { this.mount(h(`<div class="screen ui-block"><div class="card"><h2>載入失敗</h2><pre>${esc(msg)}</pre></div></div>`)); }
}
