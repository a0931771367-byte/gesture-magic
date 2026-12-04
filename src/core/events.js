// 極簡事件匯流排。遊戲各層只透過事件溝通：
//   sim（遊戲邏輯）發出「發生了什麼」→ render / ui / audio 訂閱來演出。
export class EventBus {
  constructor() { this.map = new Map(); }
  on(type, fn) {
    if (!this.map.has(type)) this.map.set(type, new Set());
    this.map.get(type).add(fn);
    return () => this.off(type, fn);
  }
  once(type, fn) { const off = this.on(type, (e) => { off(); fn(e); }); return off; }
  off(type, fn) { this.map.get(type)?.delete(fn); }
  emit(type, payload) {
    const set = this.map.get(type);
    if (set) for (const fn of [...set]) fn(payload);
    const all = this.map.get('*');
    if (all) for (const fn of [...all]) fn(type, payload);
  }
  clear() { this.map.clear(); }
}
