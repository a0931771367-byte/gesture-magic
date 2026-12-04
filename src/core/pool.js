// 固定容量物件池：預先配置，取用 / 歸還不產生垃圾，避免割草時 GC 卡頓。
export class Pool {
  constructor(capacity, factory) {
    this.capacity = capacity;
    this.items = Array.from({ length: capacity }, (_, i) => { const o = factory(i); o.alive = false; o.index = i; return o; });
    this.free = Array.from({ length: capacity }, (_, i) => capacity - 1 - i);
    this.active = [];          // 依序存活中的物件（迭代用）
  }
  get count() { return this.active.length; }
  get full() { return this.free.length === 0; }
  acquire() {
    if (!this.free.length) return null;
    const o = this.items[this.free.pop()];
    o.alive = true; o._slot = this.active.length; this.active.push(o);
    return o;
  }
  release(o) {
    if (!o.alive) return;
    o.alive = false;
    const last = this.active.pop();
    if (last !== o) { this.active[o._slot] = last; last._slot = o._slot; }
    this.free.push(o.index);
  }
  // 安全迭代：回呼裡可以 release 目前物件
  forEach(fn) { for (let i = this.active.length - 1; i >= 0; i--) { const o = this.active[i]; if (o) fn(o); } }
  clear() { for (let i = this.active.length - 1; i >= 0; i--) this.release(this.active[i]); }
}
