import { describe, it, expect } from 'vitest';
import { computeStat, computeStats } from '../../src/core/modifiers.js';
import { Pool } from '../../src/core/pool.js';
import { EventBus } from '../../src/core/events.js';
import { createRng } from '../../src/core/rng.js';
import { createCommandBus } from '../../src/input/commandBus.js';

describe('修正器', () => {
  const mods = [
    { stat: 'damage', op: 'add', value: 4 },
    { stat: 'damage', op: 'mul', value: 0.5, target: 'fire' },
    { stat: 'damage', op: 'mul', value: 0.1 },
    { stat: 'cooldown', op: 'mul', value: -0.2 },
    { stat: 'split_count', op: 'set', value: 3, target: 'fire' },
  ];
  it('base → +add → ×(1+Σmul)', () => {
    expect(computeStat(10, mods, 'damage', 'fire')).toBeCloseTo((10 + 4) * 1.6);
    expect(computeStat(10, mods, 'damage', 'lightning')).toBeCloseTo(14 * 1.1);
    expect(computeStat(10, mods, 'damage')).toBeCloseTo(14 * 1.1);
  });
  it('set 最後覆蓋、只有 target 相符才套用', () => {
    expect(computeStat(1, mods, 'split_count', 'fire')).toBe(3);
    expect(computeStat(1, mods, 'split_count', 'wind')).toBe(1);
  });
  it('computeStats 會帶出只在修正器裡出現的數值', () => {
    const s = computeStats({ damage: 10, cooldown: 1 }, mods, 'fire');
    expect(s.split_count).toBe(3); expect(s.cooldown).toBeCloseTo(0.8);
  });
});

describe('物件池', () => {
  it('取用、歸還、迭代中歸還都安全', () => {
    const p = new Pool(5, () => ({}));
    const a = [p.acquire(), p.acquire(), p.acquire()];
    expect(p.count).toBe(3);
    p.forEach((o) => { if (o === a[1]) p.release(o); });
    expect(p.count).toBe(2);
    p.acquire(); p.acquire(); p.acquire();
    expect(p.full).toBe(true); expect(p.acquire()).toBe(null);
    p.clear(); expect(p.count).toBe(0);
  });
});

describe('事件與亂數', () => {
  it('EventBus on/off/once', () => {
    const b = new EventBus(); let n = 0;
    const off = b.on('x', () => n++); b.once('x', () => (n += 10));
    b.emit('x'); b.emit('x'); off(); b.emit('x');
    expect(n).toBe(12);
  });
  it('同種子產生同序列', () => {
    const a = createRng(42), b = createRng(42);
    expect([a.next(), a.next(), a.next()]).toEqual([b.next(), b.next(), b.next()]);
  });
});

describe('指令匯流排', () => {
  it('合併多個來源的 move（WASD + 手勢轉向）', () => {
    const bus = createCommandBus();
    bus.emit({ type: 'move', forward: 1, strafe: 0, turn: 0, source: 'keyboard' });
    bus.emit({ type: 'move', forward: 0, strafe: 0, turn: -0.5, source: 'gesture' });
    expect(bus.move()).toEqual({ forward: 1, strafe: 0, turn: -0.5 });
  });
  it('依 type 派送', () => {
    const bus = createCommandBus(); const got = [];
    bus.on('cast', (c) => got.push(c.skill));
    bus.emit({ type: 'cast', skill: 'fire' }); bus.emit({ type: 'choose', index: 1 });
    expect(got).toEqual(['fire']);
  });
});
