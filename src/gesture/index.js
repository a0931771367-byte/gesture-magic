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
import { CameraSource, ReplaySource, Recorder } from "./sources.js";
import { loadCalibration, saveCalibration } from "./calibration.js";

export { CameraSource, ReplaySource, Recorder, MAGE_SPELLS };
export { LABEL, ICON } from "./classify.js";

const FACTORIES = { mage: createMage, sword: createSword, rogue: createRogue, archer: createArcher };
export const CLASS_IDS = Object.keys(FACTORIES);

const PAUSE_AFTER = 2.0;     // 雙手離開幾秒自動暫停
const RESUME_AFTER = 0.4;    // 手回來幾秒自動繼續
const CHOOSE_HOLD = 1.0;     // 選卡：比 1／2／3 停多久
const CHOOSE_G = { point: 1, two: 2, three: 3 };

export function createGestureInput({
  onCommand = () => {},
  classId = "mage",
  moveMode = "proto",
  autoPause = true,
  maxHz = 30,
  storage = typeof localStorage !== "undefined" ? localStorage : null,
} = {}) {
  const H = { L: new Hand("L"), R: new Hand("R") };
  const movement = createMovement();
  movement.mode = moveMode;
  let recog = (FACTORIES[classId] || createMage)();
  let source = null, lastFrameT = null, lastPoll = -1e9;
  let menu = false, paused = false, goneT = 0, backT = 0, choose = { g: null, t: 0 };
  let move = { forward: 0, strafe: 0, turn: 0 };
  let hint = { text: "", level: "info", t: 0 };
  const recorder = new Recorder();
  const stats = { frames: 0, detectMs: 0, casts: 0, latency: [] };
  const listeners = new Set([onCommand]);
  const frameListeners = new Set();
  let suspended = false;

  const cal = loadCalibration(storage);
  if (cal) applyCalibration(cal, false);

  const emit = cmd => { for (const fn of listeners) fn(cmd); };
  const toAim = p => (p ? { x: p.x, y: p.y } : null);

  function applyCalibration(c, persist = true) {
    if (c.rangeR) H.R.range = { ...c.rangeR };
    if (c.rangeL) H.L.range = { ...c.rangeL };
    if (source && "swap" in source && typeof c.swap === "boolean") source.swap = c.swap;
    if (persist) saveCalibration(storage, c);
  }

  function process(frame) {
    const now = frame.t;
    const dt = lastFrameT === null ? 1 / maxHz : Math.min(0.1, (now - lastFrameT) / 1000);
    lastFrameT = now;
    stats.frames++;
    if (frame.detectMs != null) stats.detectMs = stats.detectMs * 0.9 + frame.detectMs * 0.1;
    recorder.push(frame);
    for (const fn of frameListeners) fn(frame, dt);
    if (suspended) { move = { forward: 0, strafe: 0, turn: 0 }; return; }

    const fast = recog.fast?.() || null;
    H.L.update(frame.hands.L, dt, now);
    H.R.update(frame.hands.R, dt, now, fast);

    const ctx = {
      L: H.L, R: H.R, dt, now, menu, emit,
      hint: (text, level = "info") => { hint = { text, level, t: now }; emit({ type: "hint", text, level }); },
      cast: (skill, { aim = null, power, path, latencyMs } = {}) => {
        const cmd = { type: "cast", skill, aim: toAim(aim), source: "gesture", t: now };
        if (power != null) cmd.power = power;
        if (path) cmd.path = path.map(toAim);
        if (latencyMs != null) { cmd.latencyMs = Math.round(latencyMs); stats.latency.push(cmd.latencyMs); if (stats.latency.length > 200) stats.latency.shift(); }
        stats.casts++;
        hint = { text: "", level: "info", t: now }; // 出招後清掉「解印完成」之類的舊提示
        emit(cmd);
      },
    };

    // 自動暫停：雙手都不見 2 秒
    const anyHand = H.L.present || H.R.present;
    if (autoPause) {
      if (!anyHand) { goneT += dt; backT = 0; if (!paused && goneT >= PAUSE_AFTER) { paused = true; emit({ type: "pause", source: "gesture" }); } }
      else { goneT = 0; if (paused) { backT += dt; if (backT >= RESUME_AFTER) { paused = false; emit({ type: "resume", source: "gesture" }); } } }
    }

    if (menu) {
      // 選卡：任一隻手比 1／2／3 停 1 秒
      const h = [H.L, H.R].find(x => x.present && CHOOSE_G[x.stable]);
      const g = h ? h.stable : null;
      if (g !== choose.g) choose = { g, t: 0 };
      else if (g) {
        choose.t += dt;
        emit({ type: "choosing", index: CHOOSE_G[g], progress: Math.min(1, choose.t / CHOOSE_HOLD) });
        if (choose.t >= CHOOSE_HOLD) { emit({ type: "choose", index: CHOOSE_G[g], source: "gesture" }); choose = { g: "__done", t: 0 }; }
      }
      move = { forward: 0, strafe: 0, turn: 0 };
      return;
    }
    if (paused) { move = { forward: 0, strafe: 0, turn: 0 }; return; }

    move = { ...movement.update(ctx) };
    recog.update(ctx);
    emit({ type: "aim", x: H.R.palm?.x ?? null, y: H.R.palm?.y ?? null, visible: !!H.R.palm });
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
      if (source && now - lastPoll >= 1000 / maxHz - 2) {
        const frame = source.poll(now);
        if (frame) { lastPoll = now; process(frame); }
      }
      emit({ type: "move", ...move, source: "gesture" });
    },
    /** 直接餵一幀（測試、回放工具用）。 */
    feed(frame) { process(frame); emit({ type: "move", ...move, source: "gesture" }); },

    setClass(id) { if (!FACTORIES[id]) return false; recog = FACTORIES[id](); return true; },
    get classId() { return recog.id; },
    setMoveMode(m) { movement.mode = m; },
    get moveMode() { return movement.mode; },
    setMenu(on) { menu = !!on; choose = { g: null, t: 0 }; },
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
        t: lastFrameT, classId: recog.id, moveMode: movement.mode, menu, paused,
        L: side(H.L), R: side(H.R), move: { ...move },
        stickAnchor: movement.mode === "joystick" ? movement.anchor : null,
        cls: recog.state(), hint, choose: choose.g && CHOOSE_G[choose.g] ? { index: CHOOSE_G[choose.g], progress: Math.min(1, choose.t / CHOOSE_HOLD) } : null,
      };
    },
  };
  return api;
}
