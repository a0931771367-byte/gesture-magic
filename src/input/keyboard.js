// 鍵盤滑鼠輸入 → 指令。完全不碰遊戲狀態，只透過 bus.emit 丟出跟手勢同形狀的指令。
//   WASD 移動、Q/E 或 ←/→ 轉向（速率型 move.turn）、按住滑鼠右鍵拖曳轉向（位移型 look，1:1 依拖曳距離）
//   忍者（原法師）：1–4 直接往游標施放該招（並設為左鍵的招）、按住左鍵自動連發、空白鍵隕石
//   魔劍士：左鍵拖曳畫裂縫、放開斬斷　流氓：按住左鍵連發　弓箭手：按住左鍵蓄力、放開射擊
//   升級選卡時 1／2／3 選卡（畫面出現後才按下的鍵才算）；Esc 暫停；Shift 閃避
export function createKeyboardInput({ bus, element = window, getContext }) {
  const keys = new Set();
  let turnLeft = 0, selected = 0, dragging = null, mouse = { x: 0.5, y: 0.5 }, charge = null, riftPath = null, holdFire = false, repeatT = 0;
  const ctx = () => getContext?.() || {};
  const norm = (e) => ({ x: e.clientX / innerWidth, y: e.clientY / innerHeight });
  const skillIds = () => ctx().skills || [];
  const normalSkills = () => skillIds().filter((s) => !s.ultimate);
  const cast = (id, extra = {}) => bus.emit({ type: 'cast', skill: id, aim: { ...mouse }, source: 'keyboard', t: performance.now(), ...extra });

  function onKey(e, down) {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (!down) { keys.delete(k); return; }
    if (e.repeat) return;
    const c = ctx();
    if (/^[1-9]$/.test(k)) {
      if (c.state === 'levelup') { bus.emit({ type: 'choose', index: Number(k), source: 'keyboard', at: performance.now() }); return; }
      const ids = normalSkills();
      if (ids[Number(k) - 1]) {
        selected = Number(k) - 1;
        bus.emit({ type: 'select', skill: ids[selected].id, source: 'keyboard' });
        if (c.state === 'playing' && c.classId === 'mage') cast(ids[selected].id);   // 快速施放：按數字直接放
      }
      return;
    }
    if (k === 'Escape' || k === 'p') { bus.emit({ type: c.state === 'paused' ? 'resume' : 'pause', source: 'keyboard' }); return; }
    if (k === ' ') { e.preventDefault(); const ult = skillIds().find((s) => s.ultimate); if (ult) cast(ult.id); return; }
    if (k === 'Shift') bus.emit({ type: 'dodge', source: 'keyboard' });
    if (k === 'f') bus.emit({ type: 'interact', source: 'keyboard' });
    if (k === 'r' && c.state === 'levelup') { bus.emit({ type: 'reroll', source: 'keyboard', at: performance.now() }); return; }
    if (k === 'x') {   // 第 6 輪：R 只用來重抽，戰鬥中誤按不會甩鏡頭
      // 快速轉身 180°：設定可選 平滑（0.25 秒）／瞬間／淡出淡入（瞬間轉＋黑幕眨一下，最不暈）
      const mode = c.turnMode || 'smooth';
      if (mode === 'smooth') turnLeft = Math.PI;
      else bus.emit({ type: 'look', dyaw: Math.PI, fade: mode === 'fade', source: 'keyboard' });
    }
    keys.add(k);
  }
  const kd = (e) => onKey(e, true), ku = (e) => onKey(e, false);
  const blur = () => { keys.clear(); dragging = null; holdFire = false; };

  function primary() { const ids = normalSkills(); return ids[Math.min(selected, ids.length - 1)]?.id; }
  function onDown(e) {
    if (e.target.closest?.('.ui-block')) return;
    mouse = norm(e);
    if (e.button === 2) { dragging = { x: e.clientX, x0: e.clientX, t0: performance.now() }; return; }
    if (e.button !== 0) return;
    const c = ctx(), id = primary();
    if (!id || c.state !== 'playing') return;
    if (c.classId === 'archer') { charge = { id, t0: performance.now() }; return; }
    if (c.classId === 'sword') { riftPath = [{ ...mouse }]; return; }
    cast(id); holdFire = true; repeatT = 0;
  }
  function onMove(e) {
    mouse = norm(e);
    bus.emit({ type: 'aim', x: mouse.x, y: mouse.y, source: 'keyboard' });
    if (dragging) {
      const dx = e.clientX - dragging.x; dragging.x = e.clientX;
      const sens = ctx().mouseSensitivity ?? 1;
      bus.emit({ type: 'look', dyaw: dx * 0.0042 * sens, source: 'keyboard' });   // 拖曳 600px ≈ 145°
    }
    if (riftPath) { const l = riftPath[riftPath.length - 1]; if (Math.hypot(mouse.x - l.x, mouse.y - l.y) > 0.01) riftPath.push({ ...mouse }); bus.emit({ type: 'charge', skill: 'rift', path: riftPath, source: 'keyboard' }); }
  }
  function onUp(e) {
    if (e.button === 2) {
      // 牧師：右鍵「點一下」（沒拖曳）＝聖光矛；拖曳仍是轉向
      const d = dragging; dragging = null;
      if (d && Math.abs(e.clientX - d.x0) < 8 && performance.now() - d.t0 < 350 && ctx().state === 'playing' && skillIds().some((s) => s.id === 'lance')) cast('lance');
      return;
    }
    if (e.button !== 0) return;
    holdFire = false;
    if (charge) {
      const ct = ctx().chargeTime || 1.2, power = Math.min(1, (performance.now() - charge.t0) / 1000 / ct);
      cast(charge.id, { power }); charge = null;
    }
    if (riftPath) { const path = riftPath; riftPath = null; cast('rift', { aim: path.length > 1 ? path[Math.floor(path.length / 2)] : { ...mouse }, path: path.length > 2 ? path : null }); }
  }
  const ctxMenu = (e) => e.preventDefault();
  element.addEventListener('keydown', kd); element.addEventListener('keyup', ku); window.addEventListener('blur', blur);
  element.addEventListener('pointerdown', onDown); element.addEventListener('pointermove', onMove); element.addEventListener('pointerup', onUp);
  element.addEventListener('contextmenu', ctxMenu);

  return {
    // 每 frame 呼叫：送出 move（持續狀態）、按住左鍵連發、蓄力進度
    update(dt) {
      const f = (keys.has('w') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('s') || keys.has('ArrowDown') ? 1 : 0);
      const s = (keys.has('d') ? 1 : 0) - (keys.has('a') ? 1 : 0);
      const turn = (keys.has('e') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('q') || keys.has('ArrowLeft') ? 1 : 0);
      bus.emit({ type: 'move', forward: f, strafe: s, turn: turn * (ctx().turnSpeed ?? 1), source: 'keyboard' });
      if (turnLeft > 0) { const d = Math.min(turnLeft, dt * Math.PI / 0.25); turnLeft -= d; bus.emit({ type: 'look', dyaw: d, source: 'keyboard' }); }
      if (holdFire && ctx().state === 'playing') { repeatT += dt; if (repeatT >= 0.1) { repeatT = 0; cast(primary(), { repeat: true }); } }
      if (charge) { const ct = ctx().chargeTime || 1.2; bus.emit({ type: 'charge', skill: charge.id, power: Math.min(1, (performance.now() - charge.t0) / 1000 / ct), source: 'keyboard' }); }
    },
    selected: () => primary(),
    mouse: () => mouse,
    destroy() {
      element.removeEventListener('keydown', kd); element.removeEventListener('keyup', ku); window.removeEventListener('blur', blur);
      element.removeEventListener('pointerdown', onDown); element.removeEventListener('pointermove', onMove); element.removeEventListener('pointerup', onUp);
      element.removeEventListener('contextmenu', ctxMenu);
    },
  };
}
