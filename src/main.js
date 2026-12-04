// 進入點：把四層接起來 —— 輸入層（鍵盤／手勢／機器人 → 指令）→ 遊戲層（sim 邏輯 + view 畫面）→ UI；資料層由 loader 提供。
// 網址參數（測試與開發用）：
//   ?autostart=1 直接開局　?class=mage　?stage=prologue　?seed=123　?speed=4（時間倍速）
//   ?autoplay=1 機器人自動玩　?stress=150 維持 150 隻怪＋玩家無敵（效能測試）　?debug=1 效能面板　?unlockall=1 解鎖全部職業副本
import './ui/style.css';
import { loadData } from './data/loader.js';
import { createCommandBus } from './input/commandBus.js';
import { createKeyboardInput } from './input/keyboard.js';
import { Sim } from './sim/sim.js';
import { createBot } from './sim/bot.js';
import { GameView } from './render/view.js';
import { Hud } from './ui/hud.js';
import { Screens } from './ui/screens.js';
import { createSaveStore } from './meta/save.js';
import { metaMods, applyRunResult } from './meta/meta.js';
import { PerfMonitor } from './debug/perf.js';

const Q = new URLSearchParams(location.search);
const qn = (k, d) => (Q.has(k) ? Number(Q.get(k)) : d);
const STEP = 1 / 60;
const gestureModules = import.meta.glob('./gesture/index.js');   // 手勢部的模組；不存在就是空物件

const game = {
  data: null, store: null, view: null, hud: null, screens: null, sim: null, bus: createCommandBus(),
  keyboard: null, gesture: null, bot: null, perf: new PerfMonitor(), timeScale: qn('speed', 1), acc: 0, inputMode: 'keyboard',
  aim: { x: 0.5, y: 0.5 }, lastMove: { forward: 0, strafe: 0, turn: 0 }, runConfig: null,
};
window.__game = game;   // 測試部、除錯用

async function boot() {
  const ui = document.getElementById('ui');
  try {
    game.data = await loadData('./data/');
  } catch (e) { document.getElementById('ui').innerHTML = `<div class="screen"><div class="card"><h2>資料載入失敗</h2><pre>${e.message}</pre></div></div>`; throw e; }
  game.store = createSaveStore();
  game.view = new GameView(document.getElementById('three'));
  game.hud = new Hud(document.getElementById('hud'));
  game.screens = new Screens(ui, { data: game.data, store: game.store, onStart: startRun });
  game.keyboard = createKeyboardInput({ bus: game.bus, getContext: () => ({
    state: game.sim?.state, classId: game.sim?.classId, skills: game.sim?.classDef.skills, chargeTime: game.sim?.skillStats('arrow')?.charge_time,
  }) });
  wireCommands();
  document.addEventListener('visibilitychange', () => { if (document.hidden && game.sim?.state === 'playing') pauseGame('hidden'); });
  if (Q.has('debug')) document.getElementById('debug').hidden = false;
  if (Q.has('autostart') || Q.has('autoplay') || Q.has('stress')) {
    startRun({ classId: Q.get('class') || 'mage', stageId: Q.get('stage') || (Q.has('stress') ? 'sandbox' : 'prologue'), input: 'keyboard' });
  } else showTown();
  requestAnimationFrame(frame);
}

function showTown() {
  game.hud.root.hidden = true;
  game.screens.showTown({ gestureAvailable: Object.keys(gestureModules).length > 0, devUnlock: Q.has('unlockall') });
}

async function startRun({ classId, stageId, input }) {
  const { data, store } = game;
  game.runConfig = { classId, stageId, input };
  game.screens.clear();
  const save = store.get();
  const sim = new Sim({ data, classId, stageId, metaMods: metaMods(save, data, classId), seed: Q.has('seed') ? qn('seed') : undefined });
  game.sim = sim; game.acc = 0;
  await game.view.attach(sim, data);
  game.hud.root.hidden = false;
  game.hud.setup(sim, save.settings);
  game.hud.setSelected(game.keyboard.selected());
  game.bot = Q.has('autoplay') || Q.has('stress') ? createBot(sim) : null;
  game.perf.reset();
  sim.bus.on('choice:open', (c) => (game.hud.el.toast.classList.remove('show'), game.hud.toastT = 0, game.screens.showLevelUp(c, (i) => game.bus.emit({ type: 'choose', index: i, source: 'mouse' }), sim.cards.summary())));
  sim.bus.on('choice:made', () => { if (sim.state === 'playing') game.screens.clear(); });
  sim.bus.on('run:end', (r) => setTimeout(() => endRun(r), r.victory ? 1600 : 1100));
  const intro = data.story?.stages?.[stageId]?.intro;
  game.hud.splash(sim.stage.name || stageId, '#ffd36b');
  if (intro?.length) game.hud.toast(intro.join('　'), 4);
  if (input === 'gesture') await startGesture(classId);
  else stopGesture();
}

function endRun(result) {
  if (game.sim?.result !== result) return;
  let metaOut = { levelsGained: 0, newUnlocks: [] };
  if (!Q.has('stress')) game.store.update((s) => { metaOut = applyRunResult(s, result, game.data); });
  window.__lastResult = { ...result, perf: game.perf.report() };
  game.screens.showResult(result, metaOut, (again) => { if (again) startRun(game.runConfig); else { game.sim = null; game.view.detach(); showTown(); } });
}

function pauseGame(reason) {
  const sim = game.sim; if (!sim || sim.state !== 'playing') return;
  sim.pause(reason);
  game.screens.showPause(() => game.bus.emit({ type: 'resume', source: 'mouse' }), () => { sim.end(false); });
}

// ---------- 指令處理（輸入層 → 遊戲層的唯一入口） ----------
function wireCommands() {
  const b = game.bus;
  b.on('cast', (c) => {
    const sim = game.sim; if (!sim) return;
    const v = game.view;
    const aimed = c.target ? c.target : c.aim ? v.screenToWorld(c.aim.x, c.aim.y) : null;
    const path = c.path ? c.path.map((q) => v.screenToWorld(q.x, q.y, { snapPx: 0 })) : null;
    sim.cast(c.skill, { target: aimed && { x: aimed.x, z: aimed.z }, enemyId: c.enemyId ?? aimed?.enemyId, power: c.power, path });
    if (c.skill === 'rift') game.hud.riftPreview = null;
    if (c.skill === 'arrow') game.hud.chargePower = 0;
  });
  b.on('aim', (c) => { game.aim = { x: c.x, y: c.y }; game.hud.aim = game.aim; });
  b.on('charge', (c) => {
    if (c.skill === 'rift') game.hud.riftPreview = c.path || null;
    else if (c.skill === 'arrow') game.hud.chargePower = c.power ?? 0;
    else if (c.skill === 'choose' && game.sim?.state === 'levelup') game.screens.setChooseProgress(c.index, c.power ?? 0);
  });
  b.on('select', (c) => game.hud.setSelected(c.skill));
  b.on('choose', (c) => { if (game.sim?.state === 'levelup') game.sim.choose(c.index); });
  b.on('pause', (c) => pauseGame(c.reason || c.source));
  b.on('resume', () => { if (game.sim?.state === 'paused') { game.sim.resume(); game.screens.clear(); } });
  b.on('dodge', () => game.sim?.dodge(game.lastMove));
}

// ---------- 手勢（手勢互動部的模組） ----------
async function startGesture(classId) {
  const loader = gestureModules['./gesture/index.js'];
  if (!loader) { game.hud.toast('手勢模組還沒整合，先用鍵盤滑鼠玩'); return; }
  try {
    const mod = await loader();
    const video = document.getElementById('video');
    game.gesture = game.gesture || mod.createGestureInput({ onCommand: (cmd) => game.bus.emit(cmd), screen: () => ({ w: innerWidth, h: innerHeight }) });
    game.gesture.setClass?.(classId);
    game.gesture.setMoveMode?.(game.store.get().settings.moveMode);
    await game.gesture.start(video);
    document.getElementById('pip').hidden = false;
    game.inputMode = 'gesture';
  } catch (e) {
    console.warn('[gesture] 啟動失敗，改用鍵盤', e);
    game.hud.toast('攝影機無法啟動，已切換成鍵盤滑鼠');
    game.inputMode = 'keyboard';
  }
}
function stopGesture() { game.gesture?.stop?.(); document.getElementById('pip').hidden = true; game.inputMode = 'keyboard'; }

// ---------- 主迴圈：邏輯固定 60 步／秒（可倍速），畫面跟著螢幕更新 ----------
let lastT = performance.now(), debugT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dtMs = Math.min(100, now - lastT); lastT = now;
  const dt = dtMs / 1000;
  game.perf.frame(dtMs);
  game.keyboard.update(dt);
  game.gesture?.update?.(now);
  const sim = game.sim;
  if (sim) {
    game.acc += dt * game.timeScale;
    const maxSteps = Math.ceil(game.timeScale) * 2 + 3;
    let steps = 0;
    while (game.acc >= STEP && steps < maxSteps) {
      game.acc -= STEP; steps++;
      let move = game.bus.move();
      if (game.bot) {
        const { move: bm, cmds } = game.bot.think(STEP);
        move = bm;
        for (const c of cmds) game.bus.emit(c);
      }
      game.lastMove = move;
      if (Q.has('stress')) stressTopUp(sim);
      sim.update(STEP, move);
    }
    if (steps >= maxSteps) game.acc = 0;
    const m = game.lastMove, moving = sim.state === 'playing' ? Math.min(1, Math.hypot(m.forward, m.strafe)) : 0;
    game.view.render(dt, moving);
    game.hud.update(dt, game.view, game.aim);
  }
  if (Q.has('debug') && (debugT += dt) > 0.25) {
    debugT = 0;
    const r = game.perf.report(), i = game.view?.info() || {};
    document.getElementById('debug').textContent = `FPS ${r.fps}（平均 ${r.avgFps}／最低 ${r.minFps}）p95 ${r.p95FrameMs}ms\n怪物 ${sim?.enemies.count ?? 0}　投射物 ${sim?.projectiles.count ?? 0}　寶石 ${sim?.gems.count ?? 0}　粒子 ${i.particles ?? 0}\ndraw calls ${i.calls ?? 0}　三角形 ${i.triangles ?? 0}${r.memMB ? `　記憶體 ${r.memMB}MB` : ''}`;
  }
}

function stressTopUp(sim) {
  const n = qn('stress', 150);
  sim.player.invuln = 99; sim.player.hp = sim.player.maxHp;
  while (sim.enemies.count < Math.min(n, sim.maxEnemies)) if (!sim.spawnEnemy(sim.rng.pick(['slime', 'bat', 'goblin_archer', 'boar']), { pattern: 'ring' })) break;
}

boot();
