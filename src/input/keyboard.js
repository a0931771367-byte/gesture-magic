// 鍵盤滑鼠輸入 → 指令。完全不碰遊戲狀態，只透過 bus.emit 丟出跟手勢同形狀的指令。
//   WASD 移動、Q/E 或 ←/→ 轉向、按住滑鼠右鍵拖曳轉向
//   法師：1–4 選招、左鍵往游標施放、空白鍵隕石
//   魔劍士：左鍵拖曳畫裂縫、放開或右鍵斬斷　流氓：左鍵投擲　弓箭手：按住左鍵蓄力、放開射擊
//   升級選卡時 1／2／3 選卡；Esc 暫停
export function createKeyboardInput({ bus, element = window, getContext }) {
  const keys = new Set();
  let selected = 0, dragTurn = null, mouse = { x: 0.5, y: 0.5 }, charge = null, riftPath = null;
  const ctx = () => getContext?.() || {};
  const norm = (e) => ({ x: e.clientX / innerWidth, y: e.clientY / innerHeight });

  function skillIds() { return ctx().skills || []; }
  function onKey(e, down) {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (down) {
      if (e.repeat) return;
      const c = ctx();
      if (/^[1-9]$/.test(k)) {
        if (c.state === 'levelup') bus.emit({ type: 'choose', index: Number(k), source: 'keyboard' });
        else if (c.classId === 'mage') {
          const ids = skillIds().filter((s) => !s.ultimate);
          if (ids[Number(k) - 1]) { selected = Number(k) - 1; bus.emit({ type: 'select', skill: ids[selected].id, source: 'keyboard' }); }
        }
        return;
      }
      if (k === 'Escape' || k === 'p') { bus.emit({ type: c.state === 'paused' ? 'resume' : 'pause', source: 'keyboard' }); return; }
      if (k === ' ') { e.preventDefault(); const ult = skillIds().find((s) => s.ultimate); if (ult) bus.emit({ type: 'cast', skill: ult.id, aim: { ...mouse }, source: 'keyboard', t: performance.now() }); return; }
      if (k === 'Shift') bus.emit({ type: 'dodge', source: 'keyboard' });
      if (k === 'f') bus.emit({ type: 'interact', source: 'keyboard' });
      keys.add(k);
    } else keys.delete(k);
  }
  const kd = (e) => onKey(e, true), ku = (e) => onKey(e, false);
  const blur = () => { keys.clear(); dragTurn = null; };

  function primary() { const ids = skillIds().filter((s) => !s.ultimate); return ids[Math.min(selected, ids.length - 1)]?.id; }
  function onDown(e) {
    if (e.target.closest?.('.ui-block')) return;
    mouse = norm(e);
    if (e.button === 2) { dragTurn = { x: e.clientX }; return; }
    if (e.button !== 0) return;
    const c = ctx(), id = primary();
    if (!id || c.state !== 'playing') return;
    if (c.classId === 'archer') { charge = { id, t0: performance.now() }; return; }
    if (c.classId === 'sword') { riftPath = [{ ...mouse }]; return; }
    bus.emit({ type: 'cast', skill: id, aim: { ...mouse }, source: 'keyboard', t: performance.now() });
  }
  function onMove(e) {
    mouse = norm(e);
    bus.emit({ type: 'aim', x: mouse.x, y: mouse.y, source: 'keyboard' });
    if (dragTurn) { const dx = e.clientX - dragTurn.x; dragTurn.x = e.clientX; dragTurnAcc += dx; }
    if (riftPath) { const l = riftPath[riftPath.length - 1]; if (Math.hypot(mouse.x - l.x, mouse.y - l.y) > 0.01) riftPath.push({ ...mouse }); bus.emit({ type: 'charge', skill: 'rift', path: riftPath, source: 'keyboard' }); }
  }
  function onUp(e) {
    if (e.button === 2) { dragTurn = null; if (riftPath) finishRift(); return; }
    if (e.button !== 0) return;
    if (charge) {
      const ct = ctx().chargeTime || 1.2, power = Math.min(1, (performance.now() - charge.t0) / 1000 / ct);
      bus.emit({ type: 'cast', skill: charge.id, aim: { ...mouse }, power, source: 'keyboard', t: performance.now() }); charge = null;
    }
    if (riftPath) finishRift();
  }
  function finishRift() {
    const path = riftPath; riftPath = null;
    bus.emit({ type: 'cast', skill: 'rift', aim: path.length > 1 ? path[Math.floor(path.length / 2)] : { ...mouse }, path: path.length > 2 ? path : null, source: 'keyboard', t: performance.now() });
  }
  let dragTurnAcc = 0;
  const ctxMenu = (e) => e.preventDefault();

  element.addEventListener('keydown', kd); element.addEventListener('keyup', ku); window.addEventListener('blur', blur);
  element.addEventListener('pointerdown', onDown); element.addEventListener('pointermove', onMove); element.addEventListener('pointerup', onUp);
  element.addEventListener('contextmenu', ctxMenu);

  return {
    // 每 frame 呼叫一次：送出 move（持續狀態）與蓄力進度
    update(dt) {
      const f = (keys.has('w') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('s') || keys.has('ArrowDown') ? 1 : 0);
      const s = (keys.has('d') ? 1 : 0) - (keys.has('a') ? 1 : 0);
      let turn = (keys.has('e') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('q') || keys.has('ArrowLeft') ? 1 : 0);
      if (dragTurnAcc) { turn += Math.max(-3, Math.min(3, dragTurnAcc * 0.06 / Math.max(dt, 0.001) / 60)); dragTurnAcc = 0; }
      bus.emit({ type: 'move', forward: f, strafe: s, turn: Math.max(-3, Math.min(3, turn)), source: 'keyboard' });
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
