// 均勻格子空間雜湊：每步重建一次，讓「範圍內的怪」查詢從 O(n) 變成只看附近格子。
export class SpatialGrid {
  constructor(halfSize = 60, cell = 4, capacity = 512) {
    this.half = halfSize; this.cell = cell;
    this.n = Math.ceil((halfSize * 2) / cell);
    this.head = new Int32Array(this.n * this.n);
    this.next = new Int32Array(capacity);
    this.items = new Array(capacity);
    this.count = 0;
    this.head.fill(-1);   // 第一次 rebuild 前查詢也安全（審查發現開局第 0 步施法會讀到空格子）
  }
  key(x, z) {
    const cx = Math.max(0, Math.min(this.n - 1, Math.floor((x + this.half) / this.cell)));
    const cz = Math.max(0, Math.min(this.n - 1, Math.floor((z + this.half) / this.cell)));
    return cz * this.n + cx;
  }
  rebuild(list) {
    this.head.fill(-1);
    if (list.length > this.next.length) { this.next = new Int32Array(list.length * 2); this.items = new Array(list.length * 2); }
    this.count = 0;
    for (const o of list) {
      const i = this.count++;
      this.items[i] = o;
      const k = this.key(o.x, o.z);
      this.next[i] = this.head[k]; this.head[k] = i;
    }
  }
  // 對半徑 r 內（以格子粗略篩選）的每個物件呼叫 fn；fn 回傳 true 可提前結束
  query(x, z, r, fn) {
    const c = this.cell, n = this.n;
    const x0 = Math.max(0, Math.floor((x - r + this.half) / c)), x1 = Math.min(n - 1, Math.floor((x + r + this.half) / c));
    const z0 = Math.max(0, Math.floor((z - r + this.half) / c)), z1 = Math.min(n - 1, Math.floor((z + r + this.half) / c));
    for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
      for (let i = this.head[cz * n + cx]; i !== -1; i = this.next[i]) if (fn(this.items[i])) return;
    }
  }
}
