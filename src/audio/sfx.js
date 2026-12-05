// 第 11 輪：最小音效（WebAudio 合成，不用素材）。只給手勢回饋用：合十完成、推掌開始、聖光矛射出、取消。
let ac = null, master = null, vol = 0.8;
function ctx() {
  if (ac) return ac;
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AC) return null;
  try { ac = new AC(); master = ac.createGain(); master.gain.value = Math.max(0, Math.min(1, vol)) * 0.1; master.connect(ac.destination); } catch { ac = null; }
  return ac;
}
export function unlockAudio() { const a = ctx(); if (a?.state === 'suspended') a.resume().catch(() => {}); }
function tone(f0, f1, dur, type = 'sine', amp = 1) {
  if (!ac || ac.state !== 'running' || vol <= 0) return;   // 使用者操作解鎖前不建立 AudioContext
  const a = ac;
  const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(amp, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  ready: () => tone(880, 1320, 0.12, 'sine', 0.7),          // 合十完成
  pushStart: () => tone(440, 660, 0.1, 'triangle', 0.5),   // 開始推
  fire: () => tone(520, 1560, 0.22, 'sawtooth', 0.45),      // 聖光矛射出（上揚）
  cancel: () => tone(220, 140, 0.16, 'square', 0.35),       // 取消（低沉）
  setVolume: (v) => { vol = v; if (master) master.gain.value = Math.max(0, Math.min(1, v)) * 0.1; },
};
