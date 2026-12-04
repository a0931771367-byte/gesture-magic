// 指令匯流排：所有輸入（鍵盤、手勢、自動測試機器人）都轉成同一種「指令」丟進來，
// 遊戲層只吃指令，不直接讀鍵盤或攝影機。指令格式見 docs/ARCHITECTURE.md。
import { EventBus } from '../core/events.js';

export const COMMAND_TYPES = ['move', 'look', 'aim', 'cast', 'charge', 'choose', 'pause', 'resume', 'dodge', 'interact'];
// move 多久沒更新視為放開（手勢來源停止送指令時，角色不會繼續滑行）
export const MOVE_TIMEOUT_MS = 150;

export function createCommandBus() {
  const bus = new EventBus();
  // move 是「持續狀態」：每個來源最後一筆會被保留，遊戲每 frame 合併。
  const moveBySource = new Map();
  let lastAim = null;
  return {
    emit(cmd) {
      if (!cmd || !cmd.type) return;
      if (cmd.type === 'move') { moveBySource.set(cmd.source || 'unknown', { ...cmd, at: performance.now() }); }
      else if (cmd.type === 'aim') lastAim = cmd;
      bus.emit(cmd.type, cmd);
      bus.emit('*cmd', cmd);
    },
    on: (type, fn) => bus.on(type, fn),
    // 合併所有來源的移動（例：WASD 走位 + 左手轉向可以同時用）。超過 MOVE_TIMEOUT_MS 沒更新的來源視為放開。
    move() {
      const now = performance.now();
      let forward = 0, strafe = 0, turn = 0;
      for (const [src, m] of moveBySource) {
        if (now - m.at > MOVE_TIMEOUT_MS) { moveBySource.delete(src); continue; }
        forward += m.forward || 0; strafe += m.strafe || 0; turn += m.turn || 0;
      }
      const c = (v) => Math.max(-1, Math.min(1, v));
      return { forward: c(forward), strafe: c(strafe), turn: Math.max(-2, Math.min(2, turn)) };
    },
    aim: () => lastAim,
    clearMove: () => moveBySource.clear(),
  };
}
