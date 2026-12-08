// 進入點：把四層接起來 —— 輸入層（鍵盤／手勢／機器人 → 指令）→ 遊戲層（sim 邏輯 + view 畫面）→ UI；資料層由 loader 提供。
// 網址參數（測試與開發用）：
//   ?autostart=1 直接開局　?class=mage　?stage=p_1　?seed=123　?speed=4（時間倍速）
//   ?autoplay=1 機器人自動玩　?stress=150 維持 150 隻怪＋玩家無敵（效能測試）　?debug=1 效能面板　?unlockall=1 解鎖全部職業副本
import { sfx, unlockAudio } from './audio/sfx.js';
import './ui/style.css';
import { loadData } from './data/loader.js';
import { createCommandBus } from './input/commandBus.js';
import { createKeyboardInput } from './input/keyboard.js';
import { Sim } from './sim/sim.js';
import { clipPathCentered, angularSpan } from './sim/skills/active.js';
import { createBot } from './sim/bot.js';
import { GameView } from './render/view.js';
import { Hud } from './ui/hud.js';
import { Screens } from './ui/screens.js';
import { createSaveStore } from './meta/save.js';
import { metaMods, applyRunResult } from './meta/meta.js';
import { PerfMonitor } from './debug/perf.js';
import { introLines, outroLines, endingLines, townLines, defeatLine, pendingTutorial, tutorialLines, triggerTutorials, pickLine } from './story/storyRuntime.js';

const Q = new URLSearchParams(location.search);
const qn = (k, d) => (Q.has(k) ? Number(Q.get(k)) : d);
const STEP = 1 / 60;
const CHOOSE_LOCK_MS = 600;   // 選卡畫面出現後 0.6 秒內不接受選擇（卡片下方有進度條）
const gestureModules = import.meta.glob('./gesture/index.js');   // 手勢部的模組；不存在就是空物件

const game = {
  data: null, store: null, view: null, hud: null, screens: null, sim: null, bus: createCommandBus(),
  keyboard: null, gesture: null, bot: null, perf: new PerfMonitor(), timeScale: qn('speed', 1), acc: 0, inputMode: 'keyboard',
  aim: { x: 0.5, y: 0.5 }, lastMove: { forward: 0, strafe: 0, turn: 0 }, runConfig: null, choiceOpenedAt: 0,
};
window.__game = game;   // 測試部、除錯用

async function boot() {
  const ui = document.getElementById('ui');
  try {
    game.data = await loadData('./data/');
  } catch (e) { document.getElementById('ui').innerHTML = `<div class="screen"><div class="card"><h2>資料載入失敗</h2><pre>${e.message}</pre></div></div>`; throw e; }
  game.store = createSaveStore();
  game.view = new GameView(document.getElementById('three')); game.view.noBloom = Q.has('lowfx');   // 測試用：?lowfx=1 關泛光和 GPU 粒子（CI 的軟體渲染太慢）
  game.hud = new Hud(document.getElementById('hud'));
  game.hud.getInput = () => game.inputMode;
  game.screens = new Screens(ui, { data: game.data, store: game.store, onStart: startRun });
  addEventListener('keydown', () => game.gesture?.keyboardActivity?.());   // 手勢部：按鍵盤時停掉手勢的定速前進
  game.keyboard = createKeyboardInput({ bus: game.bus, getContext: () => ({
    state: game.sim?.state, classId: game.sim?.classId, skills: game.sim?.classDef.skills, chargeTime: game.sim?.skillStats('arrow')?.charge_time,
    turnSpeed: game.store.get().settings.turnSpeed, mouseSensitivity: game.store.get().settings.mouseSensitivity, turnMode: game.store.get().settings.turnMode,
  }) });
  wireCommands();
  document.addEventListener('visibilitychange', () => { if (document.hidden && game.sim?.state === 'playing') pauseGame('hidden'); });
  addEventListener('blur', () => { if (game.sim?.state === 'playing' && !Q.has('autoplay') && !Q.has('stress')) pauseGame('blur'); });   // 切到別的視窗自動暫停
  if (Q.has('debug')) document.getElementById('debug').hidden = false;
  if (Q.has('autostart') || Q.has('autoplay') || Q.has('stress')) {
    startRun({ classId: Q.get('class') || 'mage', stageId: Q.get('stage') || (Q.has('stress') ? 'sandbox' : 'p_1'), input: 'keyboard' });
  } else showTown();
  requestAnimationFrame(frame);
}

// 劇情部 v17：劇情上已經加入的夥伴＝打通過他在 classes.json 的 unlock 關（城鎮閒聊、魔王喊話共用）
const joinedParty = (sv) => [...game.data.classes.values()].filter((c) => c.unlock && c.unlock !== 'start' && (sv.clearedStages || []).includes(c.unlock)).map((c) => c.id);
function showTown() {
  game.hud.root.hidden = true;
  game.view.clearScene();
  const camp = game.view.showTownScene(game.store.get().clearedStages.length);   // 城鎮：村莊廢墟旁的營地，每通關一關多一樣東西
  // 舊存檔：已經通關某關，但那關解鎖的職業是後來才加的（例：v3.7 牧師＝p_1）→ 補解鎖
  { const s0 = game.store.get(), add = [...game.data.classes.values()].filter((c) => !s0.unlockedClasses.includes(c.id))   /* 罐子要求：所有職業一開始就開放 */.map((c) => c.id); if (add.length) game.store.update((s) => { s.unlockedClasses = [...s.unlockedClasses, ...add]; }); }
  const sv = game.store.get(), story = game.data.story;
  const lastCleared = [...(game.data.stageOrder || [])].reverse().find((id) => sv.clearedStages.includes(id));
  const tl = townLines(story, { lastCleared, newClass: game.pendingClassUnlock, seenTown: sv.storySeenTown || [], classId: game.runConfig?.classId || sv.selectedClass, joined: joinedParty(sv), greet: game.pendingPartyGreet });
  game.pendingClassUnlock = null; game.pendingPartyGreet = null;
  game.store.update((s) => { s.storySeenTown = [...new Set([...(s.storySeenTown || []), tl.markSeen])]; });
  const townLinesFor = (cid) => {   // 城鎮裡換職業：重算艾德那句（_start 依職業各一句）
    const s1 = game.store.get(), t = townLines(story, { lastCleared, seenTown: s1.storySeenTown || [], classId: cid, joined: joinedParty(s1) });
    game.store.update((s) => { s.storySeenTown = [...new Set([...(s.storySeenTown || []), t.markSeen])]; });
    return t.lines;
  };
  game.screens.showTown({ townLinesFor, townLines: tl.lines, campItems: camp?.unlocked || [], gestureAvailable: Object.keys(gestureModules).length > 0, devUnlock: Q.has('unlockall'), dev: Q.has('dev') || Q.has('unlockall') });
}

async function startRun({ classId, stageId, input }) {
  const { data, store } = game;
  game.runConfig = { classId, stageId, input }; game.bossFocus = null; game.slowmo = 0; game.camWait = false; clearTimeout(game.camT);   // 上一局等攝影機的計時不帶到這局
  game.screens.clear();
  const save = store.get();
  const sim = new Sim({ data, classId, stageId, metaMods: metaMods(save, data, classId), seed: Q.has('seed') ? qn('seed') : undefined });
  game.sim = sim; game.acc = 0;
  await game.view.attach(sim, data);
  game.hud.root.hidden = false;
  game.hud.setup(sim, save.settings); game.hud.prayCharge = null; game.hud.ultCharge = 0;
  game.hud.setSelected(game.keyboard.selected());
  game.bot = Q.has('autoplay') || Q.has('stress') ? createBot(sim) : null;
  game.perf.reset();
  sim.bus.on('choice:open', (c) => {
    game.choiceOpenedAt = performance.now();   // 防誤觸：開啟後 450ms 內、或開啟前就按下的鍵不算
    game.hud.setChoosing(true); game.gesture?.setMenu?.(true); game.hud.prayCharge = null;
    game.screens.showLevelUp(c, (i) => game.bus.emit({ type: 'choose', index: i, source: 'mouse', at: performance.now() }), sim.cards.summary(), sim.pendingLevels, { lockMs: c.rerolled ? 250 : CHOOSE_LOCK_MS, input: game.inputMode, data, classId: sim.classId, rerolls: sim.rerolls, onReroll: () => game.bus.emit({ type: 'reroll', source: 'mouse', at: performance.now() }) });
  });
  sim.bus.on('choice:made', () => { if (sim.state === 'playing') { game.screens.clear(); game.hud.setChoosing(false); game.gesture?.setMenu?.(false); } });
  sim.bus.on('run:end', (r) => setTimeout(() => endRun(r), r.victory ? 1600 : 1100));
  // 牧師：卡片縮短合十時間 → 告訴手勢模組
  const tuneGesture = () => { const h = sim.skillStats('holy')?.seal_hold_time; if (h) game.gesture?.tune?.({ holdTime: h }); };
  sim.bus.on('player:stats', tuneGesture); tuneGesture();
  // 劇情部 v5：開場劇情先播（看過這關就只播 introShort）；教學等輸入方式確定（手勢＝攝影機好了）才接在後面，完整播完才記成教過
  const taught = save.taught || [], moveMode = save.settings?.moveMode || 'proto';
  const seen = (save.storySeenIntro || []).includes(stageId);
  const firstClear = !save.clearedStages.includes(stageId);
  game.hud.partyJoined = joinedParty(save);   // 劇情部 v16：劇情上已經加入的夥伴（打通過他的加入關），魔王登場時會喊話
  const tutFor = (inp) => pendingTutorial(data.story, { classId, input: inp, taught, moveMode });
  game.hud.onStoryDone = (key) => store.update((s) => { s.taught = [...new Set([...(s.taught || []), key])]; });
  // 第 6 輪：每章第一關先出章節卡（例如「第一章・會呼吸的霧」）
  const chap = data.story?.chapters?.[String(sim.stage.chapter ?? '')];
  const chapFirst = chap && [...data.stages.values()].find((s2) => s2.chapter === sim.stage.chapter)?.id === stageId;
  game.hud.splash(chapFirst ? `${chap.title}・${chap.subtitle}` : sim.stage.name || stageId, '#ffd36b');
  if (chapFirst && !seen && (sim.stage.name || stageId) !== chap.subtitle) setTimeout(() => game.sim === sim && game.hud.tq?.push({ text: `📍 ${sim.stage.name || stageId}`, sec: 2.5, life: 40 }), 1800);   // 第 9 輪：開場劇情＋教學約 14 秒，life 拉長才不會過期沒播   // 第一次來才提示關卡名；和章節副標一樣就不重複
  const fullIntro = introLines(data.story, stageId, { input, classId, seen });
  const tut0 = tutFor(input);
  const intro = tut0.length ? fullIntro.slice(0, 2).map((l) => ({ ...l, hold: 2.0 })) : fullIntro;   // 劇情部 v15：有教學時劇情先播完 2 句（每句 2 秒）再接教學，不把教學插在劇情中間；第 3 句省略
  if (intro[0]) intro[0] = { ...intro[0], onStart: () => store.update((s) => { s.storySeenIntro = [...new Set([...(s.storySeenIntro || []), stageId])]; }) };   // 第 1 句真的出現才算看過開場
  game.hud.storyLines(intro, 2.4, 1.7);
  const startTutorial = () => {
    if (game.sim !== sim) return;
    const inp = game.inputMode, tut = tutFor(inp);
    game.hud.appendStory(tutorialLines(tut));
    if (!tut.length) game.hud.appendStory(introLines(data.story, stageId, { input: inp, classId, seen }).slice(intro.length));   // 攝影機失敗改鍵盤、鍵盤版已教完：補回第 3 句
    game.hud.setTriggers(triggerTutorials(data.story, { classId, input: inp, taught }));
  };
  sim.bus.on('boss:defeated', (e) => {
    game.slowmo = 1.2;                                             // 魔王倒下：1.2 秒慢動作
    game.bossFocus = { x: e.x, z: e.z, t: 0 };                     // 鏡頭緩轉 0.45 秒對準倒下的魔王，保證看得到
    // 劇情部 v7：遊戲內不播 outro（「擊敗」大字＋魔王大寶箱橫幅已經夠滿），兩句都在結算畫面
  });
  if (input === 'gesture') { await startGesture(classId); startTutorial(); }   // 手勢失敗退回鍵盤時，inputMode 已是 keyboard → 教鍵盤版
  else { stopGesture(); startTutorial(); }
}

function endRun(result) {
  if (game.sim?.result !== result) return;
  let metaOut = { levelsGained: 0, newUnlocks: [] };
  const firstClear = result.victory && !game.store.get().clearedStages.includes(result.stage);
  const bossAlive = game.sim?.enemies?.active?.find?.((e) => e.boss && !e.def?.guardian && e.hp > 0);
  const guardAlive = !bossAlive && game.sim?.enemies?.active?.find?.((e) => e.def?.guardian && !e.dying && e.hp > 0);   // 第 17 輪：死在守關者手上另外處理
  if (!Q.has('stress')) game.store.update((s) => { metaOut = applyRunResult(s, result, game.data); });
  game.pendingClassUnlock = metaOut.newUnlocks?.find((u) => game.data.classes.has(u)) || null;
  if (firstClear) game.pendingPartyGreet = [...game.data.classes.values()].find((c) => c.unlock === result.stage)?.id || game.pendingPartyGreet;   // 第 17 輪：這關讓夥伴加入→下次回城艾德先講他（所有職業一開始就開放，不能靠 newUnlocks）
  const rc = game.runConfig || {}, story = game.data.story, stInfo = game.data.stages.get(result.stage);
  window.__lastResult = { ...result, perf: game.perf.report() };
  game.hud.setChoosing(false); game.hud.prayCharge = null;
  // 劇情部：勝利＝outro（第一次打倒最終魔王再接結局字幕）；死亡＝打到魔王報剩餘血量，否則章節提示（不連續同一句）
  const defeat = result.victory ? '' : defeatLine(story, { classId: rc.classId, chapter: stInfo?.chapter ?? 0, vars: bossAlive ? { bossHp: Math.max(1, Math.round(bossAlive.hp / bossAlive.maxHp * 100)) } : guardAlive ? { guardianHp: Math.max(1, Math.round(guardAlive.hp / guardAlive.maxHp * 100)) } : {}, last: game.lastDefeat });
  if (defeat) game.lastDefeat = defeat;
  // 第 6 輪：按「下一關」直接走的人也看得到艾德的串場句與新夥伴加入句
  // 劇情部 v15：用夥伴本人打通他的加入關，不播「某某追上來」，改播艾德對他說的 self_clear
  const edLines = result.victory ? [...(firstClear ? [...game.data.classes.values()].filter((c) => c.unlock === result.stage).map((c) => (c.id === rc.classId ? story?.classes?.[c.id]?.self_clear : story?.classes?.[c.id]?.unlock)) : []).filter(Boolean), pickLine(story?.town?.[result.stage], 'keyboard', rc.classId)].filter(Boolean) : [];
  const ending = result.victory ? endingLines(story, { stageId: result.stage, firstClear, classId: rc.classId }) : [];
  if (edLines.length && !ending.length) { game.store.update((s) => { s.storySeenTown = [...new Set([...(s.storySeenTown || []), result.stage])]; }); game.pendingClassUnlock = null; }   // 結算真的顯示了艾德句（和夥伴加入句）才記看過，回城不再整段重讀
  const rcNow = { ...rc, input: game.inputMode || rc.input };   // 攝影機失敗退回鍵盤的人，看鍵盤版句子
  // 第 14 輪：結算畫面出現時收掉魔王大寶箱橫幅和提示
  const show = () => { game.hud.root.querySelector('.chestbanner')?.classList.remove('go'); game.hud.el?.toast?.classList.remove('show'); return game.screens.showResult({ ...result, edLines: ending.length ? [] : edLines, outro: ending.length ? [] : result.victory ? outroLines(story, result.stage, rc) : defeat.split('\n').filter(Boolean), foe: bossAlive ? 'boss' : guardAlive ? 'guardian' : null }, metaOut, (again) => {   // 播過全螢幕結局：結算只留數據，不再重讀
    if (again === 'next' && result.nextStage) startRun({ ...game.runConfig, stageId: result.nextStage });
    else if (again) startRun(game.runConfig);
    else { game.sim = null; game.view.detach(); showTown(); }
  }); };
  if (ending.length) game.screens.showEnding([...outroLines(story, result.stage, rcNow), ...ending], show);   // 劇情部 v8：第一次打倒最終魔王＝全螢幕逐句結局，任何鍵／點擊跳過，播完才進結算
  else show();
}

// 罐子回饋：空間斬劃橫線「有時候近有時候遠」。
// 空間斬落點：畫面點先看有沒有劃過怪物身體（腳到頭之間、身體寬度內），有就落在那隻怪的距離；
// 沒有才投影到地面。距離限制 4–14 公尺（地平線以上＝14 公尺），再沿筆畫做 3 點中位數平滑，手抖不會讓落點跳。
function riftPathToWorld(sim, pts0, view = game.view) {
  const p = sim.player, W = innerWidth, H = innerHeight, hy = riftHorizonY(view);
  // 第 14 輪：先依固定間距（畫面寬 0.01）補點，快劃只有幾個點也不會漏掉怪
  const pts = [pts0[0]];
  for (let i = 1; i < pts0.length; i++) {
    const a = pts0[i - 1], b = pts0[i], n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 0.01));
    for (let k = 1; k <= n; k++) pts.push({ x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n });
  }
  const bodies = [];
  for (const e of sim.enemies.active) {
    if (e.dying) continue;
    const d = Math.hypot(e.x - p.x, e.z - p.z); if (d < 2 || d > 16) continue;
    const sz = e.def.size || 1.2, f = view.worldToScreen(e.x, e.y || 0, e.z), h = view.worldToScreen(e.x, (e.y || 0) + sz * 1.3, e.z);
    if (!f.front) continue;
    const half = Math.max(14, Math.abs(f.y - h.y) * 0.4);
    bodies.push({ x: f.x / W, top: h.y / H, bot: f.y / H, half: half / W, d });
  }
  const raw = pts.map((q) => {
    let best = null;
    for (const b of bodies) if (Math.abs(q.x - b.x) < b.half && q.y >= b.top && q.y <= b.bot + 0.025 && (!best || b.d < best.d)) best = b;
    const g = view.screenToWorld(q.x, q.y, { snapPx: 0 }) || { x: p.x, z: p.z - 14 };
    let dx = g.x - p.x, dz = g.z - p.z, d = Math.hypot(dx, dz);
    if (d < 1e-3) { dx = -Math.sin(p.yaw); dz = -Math.cos(p.yaw); d = 1; }
    return { ux: dx / d, uz: dz / d, hit: best ? best.d : null, ground: Math.max(4, Math.min(14, q.y < hy ? 14 : d)) };
  });
  // 有劃過怪物：沒碰到怪的點用前後打到的點內插距離（兩端延用最近的），裂縫不會變成凵形；完全沒碰到才用地面投影
  let idx = raw.map((q, i) => (q.hit != null ? i : -1)).filter((i) => i >= 0);
  // 第 15 輪：垂直或折線筆畫（打到的點橫向幾乎沒展開）不內插，沒碰到怪的點照地面投影，裂縫才不會縮成一點
  // 第 17 輪：以玩家朝向為基準算相對角度，yaw=0 時正前方剛好在 atan2 的 ±π 接縫，豎劈會被誤判成橫劃
  if (idx.length) { const span = angularSpan(raw, p.yaw) * 8; if (span < 1) { idx = []; raw.forEach((q) => { if (q.hit != null) q.ground = Math.max(4, Math.min(14, q.hit)); }); } }
  const r = raw.map((q, i) => {
    if (!idx.length) return q.ground;
    if (q.hit != null) return q.hit;
    let lo = -1, hi = -1; for (const k of idx) { if (k < i) lo = k; else { hi = k; break; } }
    if (lo < 0) return raw[hi].hit; if (hi < 0) return raw[lo].hit;
    return raw[lo].hit + (raw[hi].hit - raw[lo].hit) * (i - lo) / (hi - lo);
  }).map((v) => Math.max(4, Math.min(14, v)));
  return raw.map((q, i) => {
    const a = r[Math.max(0, i - 1)], b = r[i], c = r[Math.min(r.length - 1, i + 1)];
    const m = idx.length ? b : Math.max(Math.min(a, b), Math.min(Math.max(a, b), c));   // 沒打到怪才做中位數平滑
    return { x: p.x + q.ux * m, z: p.z + q.uz * m };
  });
}
function riftHorizonY(view) { const c = view.camera; if (!c) return 0; const h = view.worldToScreen(c.position.x - Math.sin(game.sim.player.yaw) * 1e4, 0, c.position.z - Math.cos(game.sim.player.yaw) * 1e4); return h.y / innerHeight; }
// 預覽：用跟施放一樣的落點與截斷，畫在地面上再投回畫面（看得出線落在怪物腳下還是後面）
function riftPreviewPath(sim, pts) {
  const w = clipPathCentered(riftPathToWorld(sim, pts), sim.skills.get('rift')?.stats?.max_length || 14, sim.player);
  return w.map((q) => { const s = game.view.worldToScreen(q.x, 0.05, q.z); return { x: s.x / innerWidth, y: s.y / innerHeight }; });
}
function pauseGame(reason) {
  const sim = game.sim; if (!sim || sim.state !== 'playing') return;
  sim.pause(reason); game.gesture?.setMenu?.(true); if (game.hud) game.hud.prayCharge = null;
  game.screens.showPause({ input: game.inputMode }, () => game.bus.emit({ type: 'resume', source: 'mouse' }), () => { sim.end(false); });
}

// ---------- 指令處理（輸入層 → 遊戲層的唯一入口） ----------
function wireCommands() {
  const b = game.bus;
  b.on('cast', (c) => {
    const sim = game.sim; if (!sim) return;
    const v = game.view;
    if (c.repeat && game.sim.canCast(c.skill, c.source) !== true) return;   // 按住連發：還不能放就安靜跳過
    if (c.skill === 'meteor' && c.source === 'gesture' && sim.canCast('meteor') === 'energy' && sim.skills.get('fire')) {   // 劇情部 v9：能量沒滿卻握滿 2.5 秒＝改放火球，不讓印白白散掉
      game.hud.tq?.push({ text: '☄️ 能量還沒滿，先放火球！', sec: 2, priority: 2, dedupe: 'meteor_energy', dedupeWindow: 20 });
      c = { ...c, skill: 'fire' };
    }
    const aimed = c.target ? c.target : c.aim ? v.screenToWorld(c.aim.x, c.aim.y) : null;
    const path = c.path ? (c.skill === 'rift' ? riftPathToWorld(sim, c.path) : c.path.map((q) => v.screenToWorld(q.x, q.y, { snapPx: 0 }))) : null;
    sim.cast(c.skill, { target: aimed && { x: aimed.x, z: aimed.z }, enemyId: c.enemyId ?? aimed?.enemyId, power: c.power, path, source: c.source });
    if (c.skill === 'rift') { game.hud.riftPreview = null; game.riftPts = null; }
    if (c.skill === 'arrow') game.hud.chargePower = 0;
  });
  b.on('charged', (c) => { if (c.skill === 'rift' && game.sim && c.path?.length > 1) { game.riftPts = c.path; game.hud.riftPreview = riftPreviewPath(game.sim, c.path); } });   // 劃好裂縫：存畫面路徑，每幀用當下鏡頭重算預覽（跟施放同一套）   // 手勢劃好裂縫也顯示預覽
  b.on('fail', (c) => { if (c.skill === 'rift' && c.reason === 'timeout') { game.hud.riftPreview = null; game.riftPts = null; } });
  b.on('reset', (c) => { if (c.skill === 'sword') { game.hud.riftPreview = null; game.riftPts = null; } });   // 第 13 輪：大招或選單清掉裂縫時，預覽線也收掉
  b.on('ultnotready', () => { const p = game.sim?.player; if (!p) return; const need = game.sim.energyMax(); game.hud.tq?.push({ text: `✊ 能量 ${Math.floor(p.energy)}/${need}，還差 ${Math.max(0, Math.ceil(need - p.energy))}`, sec: 2.5, priority: 2, dedupe: 'ult_energy', dedupeWindow: 4 }); });
  b.on('aim', (c) => { game.aim = { x: c.x, y: c.y }; game.hud.aim = game.aim; });
  for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, unlockAudio, { passive: true });   // 瀏覽器要求使用者操作後才能出聲
  b.on('charge', (c) => {
    if (c.skill === 'rift') { game.riftPts = c.path && c.path.length > 1 ? c.path : null; game.hud.riftPreview = game.riftPts && game.sim ? riftPreviewPath(game.sim, game.riftPts) : null; }
    else if (c.skill === 'arrow') game.hud.chargePower = c.power ?? 0;
    else if (c.skill === 'ult') {   // v3.20：握拳 2.5 秒放大招的進度；第 13 輪：環出現、蓄滿各一聲
      const prev = game.hud.ultCharge || 0, k = c.power ?? 0; game.hud.ultCharge = k;
      if (game.sim?.state === 'playing' && c.ready !== false) { if (prev < 0.3 && k >= 0.3) sfx.pushStart?.(); else if (prev < 1 && k >= 1) sfx.ready?.(); }
    }
    else if (c.skill === 'holy' || c.skill === 'lance') {   // 第 11 輪：牧師合十／推掌畫面回饋
      const pc = game.hud.prayCharge || (game.hud.prayCharge = { holy: 0, lance: 0, waiting: false, flash: 0 });
      const prevH = pc.holy, prevL = pc.lance;
      if (c.skill === 'holy') pc.holy = c.power ?? 0; else { pc.lance = c.power ?? 0; pc.waiting = !!c.waiting; if (c.fired) pc.flash = 1; }
      // 第 11 輪第三次複審：聲音只跟「確定」的事件走——真的放出聖光環、推掌確定（不會再回到合十）、射出、取消
      const live = game.sim?.state === 'playing';   // 結算畫面、城鎮裡不出聲
      if (c.skill === 'holy' && c.cast && live) sfx.ready();
      if (c.skill === 'lance') {
        if (c.fired) { pc.committed = false; if (live) sfx.fire(); }
        else if (c.cancelled) { if (pc.committed && live) sfx.cancel(); pc.committed = false; }   // 只有推掌確定過（或進了冷卻等待）才有取消音
        else if (c.committed || (c.waiting && !pc.committed)) { pc.committed = true; if (live) sfx.pushStart(); }   // 冷卻中快推直接進等待：也補一個開始推
      }
    }
    else if (c.skill === 'choose' && game.sim?.state === 'levelup') game.screens.setChooseProgress(c.index, c.power ?? 0);
  });
  b.on('select', (c) => game.hud.setSelected(c.skill));
  b.on('choose', (c) => {
    if (game.sim?.state !== 'levelup') return;
    const at = c.at ?? performance.now();
    if (at - game.choiceOpenedAt < CHOOSE_LOCK_MS) return;          // 所有來源（鍵盤、滑鼠、手勢）都受保護
    const picked = game.sim.choice?.options?.[c.index - 1];
    game.sim.choose(c.index);
    if (picked) game.hud.picked(picked.card, picked.level);
  });
  b.on('reroll', (c) => {
    if (game.sim?.state !== 'levelup' || (c.at ?? performance.now()) - game.choiceOpenedAt < CHOOSE_LOCK_MS) return;
    game.sim.reroll();
  });
  b.on('look', (c) => { game.sim?.look(c.dyaw || 0); if (c.fade) game.hud.blink?.(); });
  b.on('pause', (c) => pauseGame(c.reason || c.source));
  b.on('resume', () => { if (game.sim?.state === 'paused') { game.sim.resume(); game.screens.clear(); game.gesture?.setMenu?.(false); } });
  b.on('hint', (c) => { if (game.inputMode === 'gesture' && c.text && c.level === 'rest') game.hud.toast(c.text, 4); });
  b.on('dodge', () => game.sim?.dodge(game.lastMove));
}

// ---------- 手勢（手勢互動部的模組） ----------
async function startGesture(classId) {
  const loader = gestureModules['./gesture/index.js'];
  if (!loader) { game.hud.notice('手勢模組還沒整合，先用鍵盤滑鼠玩'); return; }
  // 等攝影機權限／模型：遊戲先停住（最多 15 秒），提示一直掛著，不讓站在遠處的手勢玩家白白挨打
  clearTimeout(game.camT); game.camWait = true; const camT = game.camT = setTimeout(() => { if (game.camT === camT) { game.camWait = false; game.hud.notice('攝影機還在準備，先用鍵盤也可以'); } }, 15000);
  game.hud.tq?.push({ text: '📷 正在開啟攝影機，請按「允許」…', sec: 4.5, priority: 3, keep: true, tag: 'cam' });
  const camDone = () => { if (game.camT !== camT) return; clearTimeout(camT); game.camT = null; game.camWait = false; game.hud.dropToast('cam'); };   // 已經換局就不動新局的狀態
  try {
    const mod = await loader();
    const video = document.getElementById('video');
    game.gesture = game.gesture || mod.createGestureInput({ onCommand: (cmd) => game.bus.emit(cmd), screen: () => ({ w: innerWidth, h: innerHeight }) });
    game.gesture.setClass?.(classId);
    game.gesture.setMoveMode?.(game.store.get().settings.moveMode);
    await game.gesture.start(video);
    // 手勢部的 UI：右下角骨架預覽、畫面下方左右手提示（只在手勢模式掛上）
    if (!game.gestureUi) {
      const [{ createHandPreview }, { mountGestureHint }] = await Promise.all([import('./gesture/ui/hand-preview.js'), import('./gesture/ui/gesture-hint.js')]);
      const host = document.createElement('div'); host.id = 'gesture-hint'; document.body.appendChild(host);
      game.gestureUi = { preview: createHandPreview(document.getElementById('pipc'), { video }), hint: mountGestureHint(host), host };
    }
    game.gestureUi.host.hidden = false;
    document.getElementById('pip').hidden = false;
    game.inputMode = 'gesture';
    // 第 8 輪：牧師第一次用手勢玩，手勢提示上方顯示合十示意圖，第一次放出聖光環才收起來（沒有圖就不顯示）
    if (classId === 'priest' && !(game.store.get().taught || []).includes('priest:pray_img')) {
      const img = document.createElement('img'); img.className = 'pray-tip'; img.src = 'assets/tutorial/pray.webp'; img.alt = '雙手合十、指尖朝上'; img.onerror = () => img.remove();
      game.gestureUi.host.appendChild(img);
      const off = game.sim?.bus.on('skill:cast', (e) => { if (e.skill !== 'holy' || e.source !== 'gesture') return; img.remove(); off?.(); game.store.update((sv) => { sv.taught = [...new Set([...(sv.taught || []), 'priest:pray_img'])]; }); });
    }
    camDone();
  } catch (e) {
    console.warn('[gesture] 啟動失敗，改用鍵盤', e);
    camDone();
    game.hud.notice('攝影機無法啟動，已切換成鍵盤滑鼠');
    game.inputMode = 'keyboard';
  }
}
function stopGesture() { game.gesture?.stop?.(); document.getElementById('pip').hidden = true; if (game.gestureUi) game.gestureUi.host.hidden = true; game.inputMode = 'keyboard'; }

// ---------- 主迴圈：邏輯固定 60 步／秒（可倍速），畫面跟著螢幕更新 ----------
let lastT = performance.now(), debugT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dtMs = Math.min(100, now - lastT); lastT = now;
  const dt = dtMs / 1000;
  game.perf.frame(dtMs);
  game.keyboard.update(dt);
  if (game.inputMode === 'gesture' && game.gesture) {
    const vol = game.store.get().settings.volume ?? 0.8; if (game._vol !== vol) { game._vol = vol; sfx.setVolume(vol); }   // 設定裡的音量
    const cr = !!game.store.get().settings.cruise; if (game.gesture.setCruise && game._cruise !== cr) { game._cruise = cr; game.gesture.setCruise(cr); }   // 第 8 輪：設定裡的定速前進開關
    // 牧師：把聖光環剩餘冷卻告訴手勢模組（冷卻中合十會保持住，冷卻一好就放）
    if (game.sim?.skills?.has('holy')) game.gesture.tune?.({ cdLeft: game.sim.skills.get('holy').cd, lanceCd: game.sim.skills.get('lance')?.cd ?? 0 });
    { const ul = game.sim && [...game.sim.skills.values()].find((k) => k.def?.ultimate); if (ul) game.gesture.tune?.({ ultReady: game.sim.canCast(ul.id) === true || game.sim.canCast(ul.id) === 'lock' }); }   // 第 12 輪：能量不夠就不送大招、不打斷職業手勢
    game.gesture.update(now);
    const gs = game.gesture.state; if (gs && game.gestureUi) { game.gestureUi.preview.draw(gs); game.gestureUi.hint.update(gs); }
  }
  const sim = game.sim;
  if (!sim) game.view.renderIdle(dt);
  if (sim && game.view.ready && game.hud.sim === sim) {   // 等場景與 HUD 都接上這一局才開始跑
    if (game.slowmo > 0) game.slowmo -= dt;
    const bf = game.bossFocus, ps = game.sim?.player;
    if (bf && ps && bf.t < 0.6 && (game.store.get().settings.turnMode || 'smooth') !== 'smooth') {   // 設定為瞬間／淡出淡入：直接轉過去
      ps.yaw = Math.atan2(-(bf.x - ps.x), -(bf.z - ps.z)); game.bossFocus = null; if (game.store.get().settings.turnMode === 'fade') game.hud.blink();
    } else if (bf && ps && bf.t < 0.6) {
      bf.t += dt;
      const want = Math.atan2(-(bf.x - ps.x), -(bf.z - ps.z));   // 前方向量 (-sin yaw, -cos yaw) 對準魔王
      let d = want - ps.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      ps.yaw += d * Math.min(1, dt / Math.max(0.05, 0.45 - bf.t + dt) );
      if (bf.t >= 0.6) game.bossFocus = null;
    }
    const hitStop = game.view.hitStop > 0; if (hitStop) game.view.hitStop -= dt;   // 美術部：大招命中／精英倒下的頓幀（最長 0.15 秒）
    game.acc += game.camWait ? 0 : dt * game.timeScale * (game.slowmo > 0 ? 0.3 : 1) * (hitStop ? 0.08 : 1);   // 等攝影機時遊戲停住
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
    game.view.render(dt, moving, game.store.get().settings);
    if (game.riftPts && sim.state === 'playing') game.hud.riftPreview = riftPreviewPath(sim, game.riftPts);   // 第 15 輪：畫面更新後用同一幀的鏡頭重算預覽（滑鼠、手勢都一樣）
    game.hud.update(dt, game.view, game.aim, steps * STEP);   // 劇情部：字幕與提示用 sim 真正前進的時間（倍速、慢動作、掉幀都對得上）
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
