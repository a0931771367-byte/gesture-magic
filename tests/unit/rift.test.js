import { describe, it, expect } from 'vitest';
import { angularSpan } from '../../src/sim/skills/active.js';

const dir = (yaw, off) => { const a = Math.atan2(-Math.sin(yaw), -Math.cos(yaw)) + off; return { ux: Math.sin(a), uz: Math.cos(a) }; };

describe('空間斬角度展開（第 17 輪接縫 bug）', () => {
  it('yaw=0 正前方的豎線：左右各偏一點點，展開要很小，不是接近 2π', () => {
    const pts = [dir(0, -0.01), dir(0, 0.005), dir(0, 0.01)];
    expect(angularSpan(pts, 0)).toBeLessThan(0.03);
  });
  it('任何朝向都一樣', () => {
    for (const yaw of [0, 1, Math.PI, -Math.PI, 2.5, -2]) expect(angularSpan([dir(yaw, -0.05), dir(yaw, 0.05)], yaw)).toBeCloseTo(0.1, 5);
  });
  it('橫劃展開正常', () => { expect(angularSpan([dir(0, -0.6), dir(0, 0.6)], 0)).toBeCloseTo(1.2, 5); });
});
