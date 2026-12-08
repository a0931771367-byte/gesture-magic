// 手勢模組入口。輸出「指令事件」，不 import three，不知道怪物在哪。
//
//   const g = createGestureInput({ onCommand: cmd => bus.emit(cmd) });
//   await g.start(videoEl);     // 或 g.useSource(new ReplaySource(json))
//   g.update(performance.now()) // 每個遊戲 frame 呼叫一次
//
// 指令形狀見 README.md。
import { Hand } from "./hand.js";
import { createMovement } from "./movement.js";
import { createMage, MAGE_SPELLS } from "./classes/mage.js";
import { createSword } from "./classes/sword.js";
import { createRogue } from "./classes/rogue.js";
import { createArcher } from "./classes/archer.js";
import { createPriest } from "./classes/priest.js";
import { CameraSource, ReplaySource, Recorder, HandAssigner } from "./sources.js";
import { countFingers, dist, handSize } from "./classify.js";
import { loadCalibration, saveCalibration } from "./calibration.js";

export { CameraSource, ReplaySource, Recorder, HandAssigner, MAGE_SPELLS };
export { LABEL, ICON } from "./classify.js";

const FACTORIES = { mage: createMage, sword: createSword, rogue: createRogue, archer: createArcher, priest: createPriest };
export const CLASS_IDS = Object.keys(FACTORIES);

const PAUSE_AFTER = 2.0;     // 雙手離開幾秒自動暫停
const RESUME_AFTER = 0.4;    // 手回來幾秒自動繼續
const CHOOSE_HOLD = 0.7;     // 選卡：比 1／2／3 停多久
const CHOOSE_STABLE_MS = 80; // 選卡數手指的去抖動（用時間算，15Hz 也一樣快）
const KB_QUIET = 2000;       // 最近 2 秒有鍵盤輸入：手勢不送移動、不自動暫停（鍵盤優先）
const FATIGUE_SEC = 90;      // 同一隻手連續舉超過幾秒，送 fatigue 提醒（局間升級畫面就是休息時間）
export const FATIGUE_TEXT = {
  L: "左手撐好久了！打開定速前進，或改按 WASD，讓手喘口氣",
  R: "右手撐好久了！趁空檔放下來甩一甩，再繼續轟",
  LR: "兩隻手都撐好久了！打開定速前進或改按 WASD，右手趁空檔甩一甩",
};

export function createGestureInput({
  onCommand = () => {},
  classId = "mage",
  moveMode = "proto",
  autoPause = true,
  maxHz = 30,
  cruise = false,
  storage = typeof localStorage !== "undefined" ? localStorage : null,
} = {}) {
  const H = { L: new Hand("L"), R: new Hand("R") };
  const movement = createMovement();
  movement.mode = moveMode;
  movement.cruise = cruise;
  let hz = maxHz;              // 實際辨識頻率：MediaPipe 太慢時自動降到 20／15Hz，保住遊戲畫面 fps
  let kbT = -1e9, armT = { L: 0, R: 0 };
  let recog = (FACTORIES[classId] || createMage)();
  let source = null, lastFrameT = null, lastPoll = -1e9;
  let menu = false, paused = false, goneT = 0, backT = 0;
  // 選卡：armed=false 時要先看到任一隻手「不是 1～3」（例如 ✋）才開始計時，避免選單一跳出來就被正在比的 ☝️／✌️ 選走。
  // 每隻手要自己先張開（數到 0）過，它比的數字才算：左手一直比著 ☝️（前進）不會擋住右手選卡，也不會自己選走第 1 張。
  const newHandCount = () => ({ cand: -1, frames: 0, ms: 0, n: -1, zero: false });
  const newChoose = () => ({ n: 0, t: 0, done: false, armed: false, L: newHandCount(), R: newHandCount() });
  // 關掉選單時右手正比著的手勢（例如選第 2 張的 ✌️）：要先換成別的手勢，職業才開始辨識，免得選卡的手勢被當成預備或結印
  let menuHeld = null;
  const ULT = { sword: "dimension_sever", rogue: "booger_barrage", archer: "sun_arrow", priest: "angel_descent" }, ULT_HOLD = 2.5;
  let ultT = 0, ultFrac = 0, wasLoad = false, ultFired = false, ultOff = 0, ultOdd = 0, ultNone = 0, fistPure = 0, ultShown = false, lastCastSkill = null, loadT = 0;
  let choose = newChoose();
  let fatigueSent = { L: false, R: false }, fatigueHint = null;
  let move = { forward: 0, strafe: 0, turn: 0 };
  let hint = { text: "", level: "info", t: 0 };
  const recorder = new Recorder();
  const stats = { frames: 0, detectMs: 0, casts: 0, latency: [] };
  const listeners = new Set([onCommand]);
  const frameListeners = new Set();
  let suspended = false;
  let tuned = null;

  const cal = loadCalibration(storage);
  if (cal) applyCalibration(cal, false);

  let nowT = 0;
  const emit = cmd => { if (cmd.t == null) cmd.t = nowT; for (const fn of listeners) fn(cmd); };
  const toAim = p => (p ? { x: p.x, y: p.y } : null);

  function applyCalibration(c, persist = true) {
    if (c.rangeR) H.R.range = { ...c.rangeR };
    if (c.rangeL) H.L.range = { ...c.rangeL };
    if (source && "swap" in source && typeof c.swap === "boolean") source.swap = c.swap;
    if (persist) saveCalibration(storage, c);
  }

  function process(frame) {
    const now = frame.t;
    nowT = now;
    const dt = lastFrameT === null ? 1 / maxHz : Math.min(0.1, (now - lastFrameT) / 1000);
    lastFrameT = now;
    stats.frames++;
    if (frame.detectMs != null) {
      stats.detectMs = stats.detectMs ? stats.detectMs * 0.9 + frame.detectMs * 0.1 : frame.detectMs;
      // 自動降頻：辨識太花時間就少做幾次，避免拖垮渲染
      const want = stats.detectMs > 45 ? 15 : stats.detectMs > 25 ? 20 : maxHz;
      if (want !== hz && stats.frames > 30) { hz = want; emit({ type: "gesture-rate", hz }); }
    }
    recorder.push(frame);
    for (const fn of frameListeners) fn(frame, dt);
    if (suspended) { move = { forward: 0, strafe: 0, turn: 0 }; return; }

    const fast = recog.fast?.() || null;
    H.L.update(frame.hands.L, dt, now);
    H.R.update(frame.hands.R, dt, now, fast);
    for (const k of ["L", "R"]) {
      armT[k] = H[k].present ? armT[k] + dt : Math.max(0, armT[k] - dt * 3);
      if (armT[k] >= FATIGUE_SEC && !fatigueSent[k]) {
        fatigueSent[k] = true;
        emit({ type: "fatigue", side: k, seconds: Math.round(armT[k]) });
        fatigueHint = fatigueHint && fatigueHint !== k ? "LR" : k;
      }
      if (armT[k] < FATIGUE_SEC * 0.5) fatigueSent[k] = false;
    }
    const kbActive = now - kbT < KB_QUIET;
    if (fatigueHint) { const k = fatigueHint; fatigueHint = null; hint = { text: FATIGUE_TEXT[k], level: "rest", t: now }; emit({ type: "hint", text: FATIGUE_TEXT[k], level: "rest" }); }

    const ctx = {
      L: H.L, R: H.R, dt, now, menu, emit, twoHand: !!recog.state?.()?.joined,
      hint: (text, level = "info") => { hint = { text, level, t: now }; emit({ type: "hint", text, level }); },
      cast: (skill, { aim = null, power, path, latencyMs } = {}) => {
        const cmd = { type: "cast", skill, aim: toAim(aim), source: "gesture", t: now };
        if (power != null) cmd.power = power;
        if (path) cmd.path = path.map(toAim);
        // 端到端估計：手勢判定 + MediaPipe 辨識耗時 + 鏡頭半幀（平均等待）+ 畫面一幀
        if (latencyMs != null) cmd.e2eMs = Math.round(latencyMs + (frame.detectMs ?? stats.detectMs ?? 0) + 500 / hz + 1000 / 60);
        if (frame.detectMs != null) cmd.detectMs = Math.round(frame.detectMs);
        if (latencyMs != null) { cmd.latencyMs = Math.round(latencyMs); stats.latency.push(cmd.latencyMs); if (stats.latency.length > 200) stats.latency.shift(); }
        stats.casts++; lastCastSkill = skill;
        hint = { text: "", level: "info", t: now }; // 出招後清掉「印結成了」之類的舊提示
        emit(cmd);
      },
    };

    // 自動暫停：雙手都不見 2 秒
    const anyHand = H.L.present || H.R.present;
    if (autoPause && !kbActive) {
      if (!anyHand) { goneT += dt; backT = 0; if (!paused && goneT >= PAUSE_AFTER) { paused = true; recog.reset(); stopCruise(); movement.reset(); emit({ type: "pause", source: "gesture" }); } }
      else { goneT = 0; if (paused) { backT += dt; if (backT >= RESUME_AFTER) { paused = false; emit({ type: "resume", source: "gesture" }); } } }
    }

    if (menu) {
      // 選卡：比 1／2／3 根手指停 CHOOSE_HOLD 秒。比法見 classify.countFingers
      for (const k of ["L", "R"]) {
        const c = choose[k], h = H[k];
        const n = h.present ? countFingers(h.pts) : -1;
        // 每隻手自己去抖動：同一個數字連續 3 幀才算
        if (n === c.cand) { c.frames++; c.ms += dt * 1000; } else { c.cand = n; c.frames = 1; c.ms = dt * 500; }
        if (c.frames >= 2 && c.ms >= CHOOSE_STABLE_MS) { c.n = n; if (n === 0) c.zero = true; }
      }
      choose.armed = choose.L.zero || choose.R.zero;
      let n = 0; choose.side = null;
      for (const k of ["R", "L"]) { const c = choose[k]; if (c.zero && c.n > 0) { n = c.n; choose.side = k; break; } }
      if (n !== choose.n) { choose.n = n; choose.t = 0; choose.done = false; }
      else if (n && !choose.done) {
        choose.t += dt;
        emit({ type: "choosing", index: n, progress: Math.min(1, choose.t / CHOOSE_HOLD) });
        if (choose.t >= CHOOSE_HOLD) { emit({ type: "choose", index: n, source: "gesture" }); choose.done = true; }
      }
      move = { forward: 0, strafe: 0, turn: 0 };
      return;
    }
    if (menuHeld && H.R.stable !== menuHeld) menuHeld = null;
    if (paused) { move = { forward: 0, strafe: 0, turn: 0 }; return; }

    move = { ...movement.update(ctx) };
    if (kbActive) move = { forward: 0, strafe: 0, turn: 0 };
    if (!menuHeld) recog.update(ctx);
    // v3.20：忍者以外的職業也有大招——右手握拳 ULT_HOLD 秒（跟忍者隕石同一個手勢）
    const ult = ULT[recog.id];
    if (ult) {
      // 第 13 輪：飛賊上膛（拇指壓食指）也是拳頭，照樣在背後累積，只是進度環延到 1 秒才顯示；彈出鼻屎時才歸零。
      const rogueLoad = recog.id === "rogue" && !!recog.state?.().loaded;
      if (lastCastSkill === "booger") { lastCastSkill = null; ultT = 0; ultFrac = 0; wasLoad = false; loadT = 0; ultOff = 0; ultOdd = 0; fistPure = 0; if (ultShown) emit({ type: "charge", skill: "ult", ult, power: 0 }); ultShown = false; }
      const fistNow = H.R.present && !menuHeld && (H.R.stable === "fist" || (ultT > 0 && H.R.raw === "fist"));
      // 寬限：手追丟最多 0.35 秒（只算看不到的時間）；握超過 0.6 秒後短暫被認成比讚等其他手勢 0.2 秒內也只凍結
      let grace = false;
      if (!fistNow && ultT > 0 && !ultFired) {
        if (!H.R.present) { ultOff += dt; grace = ultOff < 0.35; }
        else if (H.R.stable === "none") { ultNone += dt; grace = ultNone < 0.5; }   // 第 14 輪：認不出手勢最多凍結 0.5 秒
        else if (ultT > 0.6 && !["open", "pinch", "point", "two", "three"].includes(H.R.stable)) { ultOdd += dt; grace = ultOdd < 0.2; }
      }
      // 第 17 輪：快速握拳時拇指剛好擦過食指不算上膛——要連續上膛 0.25 秒才算；之後真的握拳 0.3 秒就清掉
      loadT = rogueLoad ? loadT + dt : 0;
      if (loadT >= 0.25) wasLoad = true;
      if (wasLoad && fistPure > 0.3) wasLoad = false;
      // 第 17 輪：上膛等時機時環延到 2.2 秒才出現（彈失敗通常在 2 秒內，不會閃一下）；拇指離開食指、真的握拳 0.3 秒就清掉上膛狀態，環照常出現；進度用累積比例，門檻從 3.5 換到 2.5 秒時不跳格
      const showAt = wasLoad ? 2.2 : 0.4, need = recog.id === "rogue" && fistPure < 0.3 ? 3.5 : ULT_HOLD;   // 飛賊上膛中（拇指壓食指）要握 3.5 秒，等時機的 2–3 秒不會誤放
      if (fistNow) {
        ultOff = 0; ultOdd = 0; ultNone = 0; ultT += dt; ultFrac += dt / need;
        fistPure = rogueLoad ? 0 : fistPure + dt;   // 飛賊：上膛等時機不算，拇指離開食指、真的握拳 0.3 秒才放大招
        // 第 17 輪複審：正在上膛（拇指壓食指）時不出環；已經出了就主動收掉，不會停在 12% 不動
        if (ultShown && !ultFired && (rogueLoad || ultT <= showAt)) { emit({ type: "charge", skill: "ult", ult, power: 0 }); ultShown = false; }
        else if (ultT > showAt && !ultFired && !rogueLoad) { ultShown = true; emit({ type: "charge", skill: "ult", ult, power: Math.min(1, ultFrac), ready: tuned?.ultReady !== false }); }
        if (ultFrac >= 1 && !ultFired) {
          ultFired = true;
          if (tuned?.ultReady === false) emit({ type: "ultnotready", skill: ult });   // 能量不夠：不送施放、不打斷職業手勢，只提示
          else { ctx.cast(ult, { aim: H.R.palm, latencyMs: 0 }); recog.reset(); emit({ type: "reset", skill: recog.id }); }
          if (ultShown) emit({ type: "charge", skill: "ult", ult, power: 0 }); ultShown = false;
        }
      } else if (!grace && (ultT > 0 || ultFired)) {
        if (ultShown) emit({ type: "charge", skill: "ult", ult, power: 0 });
        // 只有能量夠、明顯在蓄大招（>1.2 秒）時才提示；職業手勢 3 秒內剛給過提示就不蓋掉
        if (ultT > 1.2 && !ultFired && tuned?.ultReady !== false && !wasLoad && !(hint.text && now - hint.t < 3000)) ctx.hint("握拳中斷了，大招要握滿 2.5 秒");   // 飛賊這次有上膛過＝多半是彈指，交給 rogue.js 自己提示
        ultT = 0; ultFrac = 0; wasLoad = false; ultFired = false; ultOff = 0; ultOdd = 0; ultNone = 0; fistPure = 0; ultShown = false; loadT = 0;
      }
    }
    emit({ type: "aim", x: H.R.palm?.x ?? null, y: H.R.palm?.y ?? null, visible: !!H.R.palm });
  }

  // active：手勢這一幀有沒有在控制移動（看得到左手、沒選卡、沒暫停、最近沒按鍵盤）。
  // 遊戲層用它決定要聽手勢還是鍵盤；active=false 的 0 不代表「✋ 停」。
  function stopCruise() { if (movement.cruising) { movement.reset(); emit({ type: "cruise", on: false }); } }
  function emitMove() {
    const active = lastFrameT !== null && H.L.present && !menu && !paused && !suspended && nowT - kbT >= KB_QUIET;
    emit({ type: "move", ...move, active: active || move.forward !== 0, source: "gesture" });
  }

  const api = {
    /** 開攝影機。失敗會 throw。 */
    async start(video, onStatus) {
      const cam = new CameraSource(video, { swap: !!cal?.swap });
      await cam.start(onStatus);
      api.useSource(cam);
      return cam;
    },
    useSource(src) { source?.stop?.(); source = src; lastFrameT = null; },
    get source() { return source; },
    stop() { source?.stop?.(); source = null; },

    /** 每個遊戲 frame 呼叫。辨識自己節流到 maxHz。 */
    update(now = performance.now()) {
      if (source?.pollMany) {
        // 重播：把該播的幀全部處理，時間戳照錄影檔
        for (const f of source.pollMany(now)) process(f);
      } else if (source && now - lastPoll >= 1000 / hz - 2) {
        const frame = source.poll(now);
        if (frame) { lastPoll = now; process(frame); }
      }
      emitMove();
    },
    /** 直接餵一幀（測試、回放工具用）。 */
    feed(frame) { process(frame); emitMove(); },
    /** 鍵盤層每次有按鍵就呼叫：2 秒內手勢不送移動、不自動暫停，避免和鍵盤打架 */
    keyboardActivity(now = performance.now()) { kbT = now; stopCruise(); },
    setAutoPause(on) { autoPause = !!on; if (!on && paused) { paused = false; emit({ type: "resume", source: "gesture" }); } },
    setCruise(on) { if (!on) stopCruise(); movement.cruise = on; },

    setClass(id) { if (!FACTORIES[id]) return false; recog = FACTORIES[id](); if (tuned) recog.tune?.(tuned); return true; },
    /** 職業參數（例：牧師合十時間會被卡片縮短） */
    tune(p) { tuned = { ...tuned, ...p }; recog.tune?.(tuned); },
    get classId() { return recog.id; },
    setMoveMode(m) { movement.mode = m; },
    get moveMode() { return movement.mode; },
    // 開關選單都把職業狀態清掉：選單前結好的印不會在選完卡後放出去，選卡比的 ☝️ 也不會接成隕石的印
    setMenu(on) { if (ultShown) emit({ type: "charge", skill: "ult", ult: ULT[recog.id], power: 0 }); ultT = 0; ultFrac = 0; wasLoad = false; loadT = 0; ultFired = false; ultShown = false; if (recog.id === "sword") emit({ type: "reset", skill: "sword" }); const was = menu; menu = !!on; choose = newChoose(); recog.reset(); menuHeld = was && !menu && H.R.present && H.R.stable !== "none" && recog.id !== "priest" ? H.R.stable : null; },   // 第 11 輪：牧師合十（右手 open）不擋，否則恢復後合十會被凍住
    setSwapHands(on) { if (source && "swap" in source) source.swap = !!on; },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    /** 每一幀原始手部資料（校準、除錯畫面用）。 */
    onFrame(fn) { frameListeners.add(fn); return () => frameListeners.delete(fn); },
    /** 暫停辨識（校準時用），不送任何指令，只送 move 0。 */
    suspend(on) { suspended = !!on; recog.reset(); movement.reset(); },
    calibrate: applyCalibration,
    get calibration() { return loadCalibration(storage); },
    recorder,
    hands: H,
    stats,

    /** 給 HUD／教學讀的狀態快照。 */
    get state() {
      const side = h => ({
        present: h.present, gesture: h.stable, raw: h.raw, since: h.since,
        cursor: h.cursor, palm: h.palm, pts: h.pts,
      });
      return {
        t: lastFrameT, classId: recog.id, moveMode: movement.mode, menu, paused, hz,
        cruise: movement.cruise, cruising: movement.cruising,
        armSeconds: { L: armT.L, R: armT.R },
        // 剛追丟（0.6 秒內）：職業狀態還保留著，HUD 可以顯示「追丟中」
        lost: { L: !H.L.present && H.L.lostT < 0.6, R: !H.R.present && H.R.lostT < 0.6 },
        L: side(H.L), R: side(H.R), move: { ...move },
        stickAnchor: movement.mode === "joystick" ? movement.anchor : null,
        cls: recog.state(), hint,
        // 選卡：armed＝已經看到張手、可以比數字了；index 0＝還沒比（或比著的數字是解鎖前就在比的）
        // side＝正在選的那隻手；needOpen＝比著數字、但還沒張開過的手（HUD 對那隻手說「先張開 ✋」）
        choose: menu ? {
          armed: choose.armed, index: choose.n, side: choose.side, progress: choose.n ? Math.min(1, choose.t / CHOOSE_HOLD) : 0,
          needOpen: ["R", "L"].filter(k => choose[k].n > 0 && !choose[k].zero),
        } : null,
        menuHeld,
      };
    },
  };
  return api;
}
