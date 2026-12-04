// 效能監測：平均／最低 fps、frame time p95，給測試部的效能報告與 ?debug 疊加顯示。
export class PerfMonitor {
  constructor() { this.samples = []; this.secFrames = 0; this.secT = 0; this.fpsHistory = []; this.fps = 0; }
  frame(dtMs) {
    this.samples.push(dtMs); if (this.samples.length > 600) this.samples.shift();
    this.secFrames++; this.secT += dtMs;
    if (this.secT >= 1000) { this.fps = this.secFrames * 1000 / this.secT; this.fpsHistory.push(this.fps); if (this.fpsHistory.length > 600) this.fpsHistory.shift(); this.secFrames = 0; this.secT = 0; }
  }
  report() {
    const s = [...this.samples].sort((a, b) => a - b), h = this.fpsHistory;
    return {
      fps: Math.round(this.fps), avgFps: h.length ? Math.round(h.reduce((a, b) => a + b, 0) / h.length) : 0, minFps: h.length ? Math.round(Math.min(...h)) : 0,
      p95FrameMs: s.length ? +s[Math.floor(s.length * 0.95)].toFixed(1) : 0, memMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
    };
  }
  reset() { this.samples.length = 0; this.fpsHistory.length = 0; }
}
