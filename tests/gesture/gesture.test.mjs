// 手勢模組自動測試：node --test tests/gesture/
// 全部用合成手勢跑，不需要攝影機。
import { test } from "node:test";
import assert from "node:assert/strict";
import { createGestureInput, ReplaySource, Recorder } from "../../src/gesture/index.js";
import { classify } from "../../src/gesture/classify.js";
import { triangleCenter } from "../../src/gesture/shapes.js";
import { createCalibration } from "../../src/gesture/calibration.js";
import { hand, timeline, alongPolygon, rng } from "./synth.js";

const memStore = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k) }; };

function run(frames, opts = {}) {
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore(), ...opts });
  for (const f of frames) g.feed(f);
  const of = type => events.filter(e => e.type === type);
  return { g, events, of, casts: of("cast") };
}

// ---------------------------------------------------------------- 分類
test("每種手勢都分類正確（含加雜訊）", () => {
  const rand = rng(3);
  const expect = { open: "open", fist: "fist", fistLow: "fist", point: "point", two: "two", three: "three", thumbup: "thumbup", thumbdown: "thumbdown", pinch: "pinch" };
  for (const [pose, want] of Object.entries(expect)) {
    for (let i = 0; i < 40; i++) {
      const s = 0.12 + rand() * 0.16;
      const lm = hand(pose, { cx: 0.25 + rand() * 0.5, cy: 0.3 + rand() * 0.4, s, jitter: s * 0.04, rand });
      assert.equal(classify(lm).g, want, `${pose} 第 ${i} 次`);
    }
  }
});

test("握拳時拇指壓住食指尖不會被當成 👌", () => {
  assert.equal(classify(hand("fistLow")).g, "fist");
  assert.equal(classify(hand("fistLow"), true).g, "fist");
});

// ---------------------------------------------------------------- 法師
test("忍者：✌️ → ✊ → ✋ 施放火球", () => {
  const { casts } = run(timeline([
    { R: "open", secs: 0.3 }, { R: "two", secs: 0.5 }, { R: "fist", secs: 0.5 }, { R: "open", secs: 0.3 },
  ]));
  assert.equal(casts.length, 1);
  assert.equal(casts[0].skill, "fire");
  assert.ok(casts[0].aim && casts[0].aim.x >= 0 && casts[0].aim.x <= 1);
});

// 忍者（罐子 12/5）：👌 畫直線＝落雷、畫橫線＝風刃、✊ 握住 2.5 秒＝隕石
const HLINE = u => ({ cx: 0.3 + u * 0.4, cy: 0.5 }), VLINE = u => ({ cx: 0.5, cy: 0.3 + u * 0.4 });
test("忍者：畫直線＝落雷、畫橫線＝風刃、握拳 2.5 秒＝隕石", () => {
  for (const [pos, id] of [[VLINE, "lightning"], [HLINE, "wind"]]) {
    const { casts } = run(timeline([{ R: "two", secs: 0.5 }, { R: "pinch", secs: 0.7, Rpos: pos }, { R: "open", secs: 0.3 }]));
    assert.deepEqual(casts.map(c => c.skill), [id], id);
  }
  const m = run(timeline([{ R: "two", secs: 0.5 }, { R: "fist", secs: 2.8 }, { R: "open", secs: 0.3 }]));
  assert.deepEqual(m.casts.map(c => c.skill), ["meteor"]);
  // 握 1.5 秒就張手：還是火球
  const f = run(timeline([{ R: "two", secs: 0.5 }, { R: "fist", secs: 1.5 }, { R: "open", secs: 0.3 }]));
  assert.deepEqual(f.casts.map(c => c.skill), ["fire"]);
});

test("忍者：👌 在空中畫三角形 → 冰牆，落點在三角形中心", () => {
  const tri = [[0.5, 0.42], [0.65, 0.78], [0.35, 0.78]];
  const { casts } = run(timeline([
    { R: "two", secs: 0.5 },
    { R: "pinch", secs: 1.6, Rpos: alongPolygon(tri) },
    { R: "open", secs: 0.3 },
  ]));
  assert.equal(casts.length, 1);
  assert.equal(casts[0].skill, "ice");
  // 原始座標中心 x=0.5 → 鏡像後仍在中間附近
  // 游標在捏合的指尖上，比掌心偏一點
  assert.ok(Math.abs(casts[0].aim.x - 0.55) < 0.12, `x=${casts[0].aim.x}`);
});

test("忍者：斜線不是橫線、直線也不是三角形，會提示失敗且不施放", () => {
  const { casts, of } = run(timeline([
    { R: "two", secs: 0.5 },
    { R: "pinch", secs: 0.8, Rpos: u => ({ cx: 0.3 + u * 0.3, cy: 0.35 + u * 0.3 }) },
    { R: "open", secs: 0.4 },
  ]));
  assert.equal(casts.length, 0);
  assert.ok(of("hint").some(h => h.level === "fail"));
});

test("忍者：沒有 ✌️ 預備直接 ✊ → ✋ 不會施放；結印太慢會中斷", () => {
  assert.equal(run(timeline([{ R: "fist", secs: 0.6 }, { R: "open", secs: 0.5 }])).casts.length, 0);
  const slow = run(timeline([{ R: "two", secs: 0.5 }, { R: null, secs: 4.3 }, { R: "fist", secs: 0.5 }, { R: "open", secs: 0.4 }]));
  assert.equal(slow.casts.length, 0);
});

// ---------------------------------------------------------------- 流氓
test("流氓：扣住 → 彈出 = 鼻屎炸彈，延遲很低", () => {
  const { casts } = run(timeline([{ R: "flickLoad", secs: 0.3 }, { R: "flickRelease", secs: 0.2 }]), { classId: "rogue" });
  assert.equal(casts.length, 1);
  assert.equal(casts[0].skill, "booger");
});

test("流氓：握拳直接張開手不算彈指", () => {
  const { casts } = run(timeline([{ R: "fist", secs: 0.4 }, { R: "open", secs: 0.4 }, { R: "fistLow", secs: 0.4 }, { R: "open", secs: 0.4 }]), { classId: "rogue" });
  assert.equal(casts.length, 0);
});

// ---------------------------------------------------------------- 弓箭手
test("弓箭手：拉滿 1.2 秒放開 = 金箭 power 1；短按不射", () => {
  const full = run(timeline([{ R: "open", secs: 0.2 }, { R: "pinch", secs: 1.4 }, { R: "open", secs: 0.3 }]), { classId: "archer" });
  assert.equal(full.casts.length, 1);
  assert.equal(full.casts[0].power, 1);
  assert.ok(full.of("charge").some(c => c.power > 0.5));
  const half = run(timeline([{ R: "open", secs: 0.2 }, { R: "pinch", secs: 0.6 }, { R: "open", secs: 0.3 }]), { classId: "archer" });
  assert.ok(half.casts[0].power > 0.3 && half.casts[0].power < 0.7);
  const tap = run(timeline([{ R: "open", secs: 0.2 }, { R: "pinch", secs: 0.07 }, { R: "open", secs: 0.3 }]), { classId: "archer" });
  assert.equal(tap.casts.length, 0);
});

// ---------------------------------------------------------------- 魔劍士
test("魔劍士：👌 劃線 → ✋ 往前推 = 空間斬，帶裂縫路徑", () => {
  const { casts } = run(timeline([
    { R: "open", secs: 0.2 },
    { R: "pinch", secs: 0.6, Rpos: u => ({ cx: 0.25 + u * 0.4, cy: 0.4 + u * 0.15 }) },
    { R: "open", secs: 0.15, Rpos: () => ({ cx: 0.45, cy: 0.5, s: 0.18 }) },
    { R: "open", secs: 0.3, Rpos: u => ({ cx: 0.45, cy: 0.5, s: 0.18 + u * 0.06 }) },
  ]), { classId: "sword" });
  assert.equal(casts.length, 1);
  assert.equal(casts[0].skill, "rift");
  assert.ok(casts[0].path.length > 5);
});

test("魔劍士：線太短不會產生裂縫", () => {
  const { casts } = run(timeline([
    { R: "pinch", secs: 0.4, Rpos: u => ({ cx: 0.4 + u * 0.01, cy: 0.5 }) }, { R: "open", secs: 1.0 },
  ]), { classId: "sword" });
  assert.equal(casts.length, 0);
});

// ---------------------------------------------------------------- 延遲（企劃書完成標準：< 150ms）
test("四職業：手勢做出來到送出 cast 的延遲都 < 150ms（30Hz）", () => {
  const cases = {
    mage: [{ R: "two", secs: 0.5 }, { R: "fist", secs: 0.5 }, { R: "open", secs: 0.4 }],
    rogue: [{ R: "flickLoad", secs: 0.3 }, { R: "flickRelease", secs: 0.3 }],
    archer: [{ R: "pinch", secs: 0.8 }, { R: "open", secs: 0.4 }],
    sword: [{ R: "pinch", secs: 0.6, Rpos: u => ({ cx: 0.25 + u * 0.4, cy: 0.45 }) }, { R: "open", secs: 0.4, Rpos: u => ({ cx: 0.45, cy: 0.5, s: 0.18 + u * 0.08 }) }],
  };
  for (const [cls, steps] of Object.entries(cases)) {
    const frames = timeline(steps);
    // 找出「施放手勢」第一次出現的那一幀
    const lastStep = steps[steps.length - 1].R;
    const onset = frames.find((f, i) => i > 0 && f.hands.R && classify(f.hands.R).g === classify(hand(lastStep)).g && classify(frames[i - 1].hands.R).g !== classify(f.hands.R).g).t;
    const { casts } = run(frames, { classId: cls });
    assert.equal(casts.length, 1, cls);
    const real = casts[0].t - onset;
    assert.ok(real < 150, `${cls} 實際延遲 ${real}ms`);
    assert.ok(casts[0].latencyMs < 150, `${cls} 回報延遲 ${casts[0].latencyMs}ms`);
  }
});

// ---------------------------------------------------------------- 誤判
test("亂比 20 秒（不含預備手勢）法師不會誤放招", () => {
  const rand = rng(11);
  const poses = ["open", "fist", "point", "three", "thumbup", "thumbdown", "fistLow"];
  const steps = Array.from({ length: 60 }, () => ({ R: poses[Math.floor(rand() * poses.length)], secs: 0.1 + rand() * 0.4, Rpos: u => ({ cx: 0.3 + rand() * 0.3, cy: 0.4 + rand() * 0.2 }) }));
  for (const blend of [0, 0.15]) {
    const { casts } = run(timeline(steps, { jitter: 0.004, blend }));
    assert.equal(casts.length, 0, `blend ${blend}`);
  }
});

test("流氓：亂比 20 秒誤射次數 ≤ 1", () => {
  const rand = rng(5);
  const poses = ["open", "fist", "point", "two", "three", "thumbup", "fistLow", "pinch"];
  const steps = Array.from({ length: 60 }, () => ({ R: poses[Math.floor(rand() * poses.length)], secs: 0.1 + rand() * 0.4 }));
  // 真人換手勢約 0.15 秒（中間手指半彎），不是瞬間跳過去
  const { casts } = run(timeline(steps, { jitter: 0.004, blend: 0.15 }), { classId: "rogue" });
  assert.ok(casts.length <= 1, `誤射 ${casts.length} 次`);
});

test("單幀閃爍（雜訊）不會改變手勢", () => {
  const steps = [];
  for (let i = 0; i < 10; i++) steps.push({ R: "two", secs: 0.2 }, { R: "open", secs: 1 / 30 });
  const { casts } = run(timeline(steps));
  assert.equal(casts.length, 0);
});

test("短暫掉幀（< 0.15 秒）不會中斷拉弓", () => {
  const { casts } = run(timeline([{ R: "pinch", secs: 0.7 }, { R: null, secs: 0.1 }, { R: "pinch", secs: 0.7 }, { R: "open", secs: 0.3 }]), { classId: "archer" });
  assert.equal(casts.length, 1);
  assert.equal(casts[0].power, 1);
});

// ---------------------------------------------------------------- 移動
test("左手原型手勢：☝️ 前進、✌️ 後退、✋ 停，停 0.3 秒才生效", () => {
  const { g } = run([]);
  const moveAfter = steps => { const r = run(timeline(steps)); return r.of("move").at(-1); };
  assert.equal(moveAfter([{ L: "point", secs: 0.2 }]).forward, 0);
  assert.equal(moveAfter([{ L: "point", secs: 0.5 }]).forward, 1);
  assert.equal(moveAfter([{ L: "two", secs: 0.5 }]).forward, -0.7);
  assert.equal(moveAfter([{ L: "point", secs: 0.5 }, { L: "open", secs: 0.2 }]).forward, 0);
  assert.ok(g);
});

test("左手握拳往右移 = 往右轉（turn > 0），往左 = 往左轉", () => {
  const r = run(timeline([{ L: "fist", secs: 0.5, Lpos: () => ({ cx: 0.7, cy: 0.55 }) }, { L: "fist", secs: 0.4, Lpos: u => ({ cx: 0.7 - u * 0.12, cy: 0.55 }) }]));
  // 原始座標 x 變小 = 使用者看到的畫面往右
  assert.ok(r.of("move").at(-1).turn > 0.5);
  const l = run(timeline([{ L: "fist", secs: 0.5, Lpos: () => ({ cx: 0.7, cy: 0.55 }) }, { L: "fist", secs: 0.4, Lpos: u => ({ cx: 0.7 + u * 0.12, cy: 0.55 }) }]));
  assert.ok(l.of("move").at(-1).turn < -0.5);
});

test("虛擬搖桿：握拳往上推 = 前進、往右 = 右轉、張開 = 放開", () => {
  const up = run(timeline([{ L: "fist", secs: 0.3, Lpos: () => ({ cx: 0.7, cy: 0.6 }) }, { L: "fist", secs: 0.3, Lpos: u => ({ cx: 0.7, cy: 0.6 - u * 0.1 }) }]), { moveMode: "joystick" });
  assert.ok(up.of("move").at(-1).forward > 0.8);
  const right = run(timeline([{ L: "fist", secs: 0.3, Lpos: () => ({ cx: 0.7, cy: 0.6 }) }, { L: "fist", secs: 0.3, Lpos: u => ({ cx: 0.7 - u * 0.1, cy: 0.6 }) }]), { moveMode: "joystick" });
  assert.ok(right.of("move").at(-1).turn > 0.8);
  const rel = run(timeline([{ L: "fist", secs: 0.3 }, { L: "fist", secs: 0.3, Lpos: u => ({ cx: 0.7, cy: 0.55 - u * 0.1 }) }, { L: "open", secs: 0.3 }]), { moveMode: "joystick" });
  assert.equal(rel.of("move").at(-1).forward, 0);
});

test("👍 閃避、👎 互動各只觸發一次", () => {
  const { of } = run(timeline([{ L: "thumbup", secs: 1.5 }, { L: "open", secs: 0.3 }, { L: "thumbdown", secs: 1 }]));
  assert.equal(of("dodge").length, 1);
  assert.equal(of("interact").length, 1);
});

test("移動和出招可以同時：左手前進 + 右手放火球", () => {
  const { of, casts } = run(timeline([
    { L: "point", R: "two", secs: 0.5 }, { L: "point", R: "fist", secs: 0.5 }, { L: "point", R: "open", secs: 0.3 },
  ]));
  assert.equal(casts[0].skill, "fire");
  assert.equal(of("move").at(-1).forward, 1);
});

// ---------------------------------------------------------------- 暫停、選卡
test("雙手離開 2 秒自動暫停，手回來自動繼續", () => {
  const { of } = run(timeline([{ R: "open", secs: 0.3 }, { R: null, secs: 2.2 }, { R: "open", secs: 0.6 }]));
  assert.equal(of("pause").length, 1);
  assert.equal(of("resume").length, 1);
});

test("選卡畫面：先張開手，再比 2 停 1 秒 = choose 2，只送一次", () => {
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
  g.setMenu(true);
  for (const f of timeline([{ L: "open", secs: 0.3 }, { L: "two", secs: 1.6 }])) g.feed(f);
  const ch = events.filter(e => e.type === "choose");
  assert.deepEqual(ch.map(c => c.index), [2]);
  assert.ok(events.some(e => e.type === "choosing" && e.progress > 0.5));
  assert.equal(events.filter(e => e.type === "move").at(-1).forward, 0);
});

// ---------------------------------------------------------------- 錄製回放
test("錄下來的手勢重播，產生一樣的指令", () => {
  const frames = timeline([{ R: "two", secs: 0.5 }, { R: "pinch", secs: 0.7, Rpos: VLINE }, { R: "open", secs: 0.3 }, { L: "point", secs: 0.6 }]);
  const rec = new Recorder();
  rec.start(frames[0].t);
  for (const f of frames) rec.push(f);
  const json = JSON.parse(JSON.stringify(rec.stop({ classId: "mage" })));
  assert.equal(json.frames.length, frames.length);

  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
  g.useSource(new ReplaySource(json));
  for (let now = 0; now < 3000; now += 1000 / 60) g.update(now);
  assert.deepEqual(events.filter(e => e.type === "cast").map(e => e.skill), ["lightning"]);
  assert.ok(events.filter(e => e.type === "move").some(m => m.forward === 1));
});

// ---------------------------------------------------------------- 形狀、校準
test("三角形判斷：正三角、倒三角都過；直線、圓形、方形不過", () => {
  const poly = (c, n = 60) => { const f = alongPolygon(c); return Array.from({ length: n }, (_, i) => { const p = f(i / (n - 1)); return { x: p.cx, y: p.cy }; }); };
  assert.ok(triangleCenter(poly([[0.5, 0.2], [0.7, 0.6], [0.3, 0.6]])));
  assert.ok(triangleCenter(poly([[0.3, 0.3], [0.7, 0.3], [0.5, 0.7]])));
  assert.equal(triangleCenter(poly([[0.3, 0.5], [0.7, 0.5]])), null);
  assert.equal(triangleCenter(poly([[0.3, 0.3], [0.6, 0.3], [0.6, 0.7], [0.3, 0.7]])), null);
  const circle = Array.from({ length: 60 }, (_, i) => ({ x: 0.5 + 0.15 * Math.cos(i / 59 * Math.PI * 2), y: 0.5 + 0.2 * Math.sin(i / 59 * Math.PI * 2) }));
  assert.equal(triangleCenter(circle), null);
});

test("校準：偵測到左右手對調、算出可達範圍並存起來", () => {
  const cal = createCalibration();
  // 使用者舉右手，但偵測器說是 L（對調）
  const steps = [
    { L: "open", secs: 1.7 },
    { L: "open", secs: 4.2, Lpos: u => ({ cx: 0.5 + 0.25 * Math.cos(u * 6.28), cy: 0.5 + 0.22 * Math.sin(u * 6.28) }) },
    { R: "open", secs: 4.2, Rpos: u => ({ cx: 0.5 + 0.22 * Math.cos(u * 6.28), cy: 0.5 + 0.2 * Math.sin(u * 6.28) }) },
    { L: "open", R: "open", secs: 2.2 },
  ];
  for (const f of timeline(steps)) cal.feed(f, 1 / 30);
  assert.ok(cal.done);
  assert.equal(cal.result.swap, true);
  assert.ok(cal.result.rangeR && cal.result.rangeR.x1 - cal.result.rangeR.x0 > 0.3);

  const store = memStore();
  const g = createGestureInput({ storage: store });
  g.calibrate(cal.result);
  assert.equal(g.calibration.swap, true);
  assert.deepEqual(createGestureInput({ storage: store }).hands.R.range, cal.result.rangeR);
});

test("真人速度換手勢（手指有過渡幀）四職業仍然都出得了招", () => {
  const cases = {
    mage: [[{ R: "open", secs: 0.3 }, { R: "two", secs: 0.6 }, { R: "fist", secs: 0.6 }, { R: "open", secs: 0.4 }], 0.15, "fire"],
    archer: [[{ R: "open", secs: 0.3 }, { R: "pinch", secs: 1.0 }, { R: "open", secs: 0.4 }], 0.15, "arrow"],
    sword: [[{ R: "open", secs: 0.3 }, { R: "pinch", secs: 0.7, Rpos: u => ({ cx: 0.25 + u * 0.4, cy: 0.45 }) }, { R: "open", secs: 0.5, Rpos: u => ({ cx: 0.45, cy: 0.5, s: 0.18 + u * 0.08 }) }], 0.15, "rift"],
    rogue: [[{ R: "fist", secs: 0.3 }, { R: "flickLoad", secs: 0.3 }, { R: "flickRelease", secs: 0.3 }], 0.04, "booger"],
  };
  for (const [cls, [steps, blend, skill]] of Object.entries(cases)) {
    const { casts } = run(timeline(steps, { blend, jitter: 0.003 }), { classId: cls });
    assert.deepEqual(casts.map(c => c.skill), [skill], cls);
  }
});

// ================================================================ 第 2 輪審查後新增
import { HandAssigner } from "../../src/gesture/sources.js";
import { countFingers } from "../../src/gesture/classify.js";

test("流氓：20 個亂數種子、各 20 秒亂比，誤射率每 4 分鐘 ≤ 2 次", () => {
  const poses = ["open", "fist", "point", "two", "three", "thumbup", "thumbdown", "fistLow", "pinch"];
  let shots = 0, secs = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const rand = rng(seed * 7919);
    const steps = Array.from({ length: 60 }, () => ({ R: poses[Math.floor(rand() * poses.length)], secs: 0.1 + rand() * 0.4 }));
    secs += steps.reduce((a, s) => a + s.secs, 0);
    shots += run(timeline(steps, { jitter: 0.004, blend: 0.15, seed }), { classId: "rogue" }).casts.length;
  }
  const per4min = shots / secs * 240;
  assert.ok(per4min <= 2, `誤射 ${shots} 次／${secs.toFixed(0)} 秒＝每 4 分鐘 ${per4min.toFixed(2)} 次`);
});

test("流氓：慢慢扣住、快速彈出在 30Hz 與 15Hz 都成功；彈出拖 2 幀也成功", () => {
  for (const hz of [30, 15]) {
    const fr = timeline([{ R: "fist", secs: 0.4 }, { R: "flickLoad", secs: 0.4 }], { hz, blend: 0.15 })
      .concat(timeline([{ R: "flickRelease", secs: 0.3 }], { hz, blend: 0, t0: 1000 + 0.8 * 1000 + 1000 / hz }));
    assert.equal(run(fr, { classId: "rogue" }).casts.length, 1, `${hz}Hz`);
  }
  // 彈出過程有 2 幀過渡（約 67ms）
  const a = timeline([{ R: "flickLoad", secs: 0.4 }]);
  const b = timeline([{ R: "flickRelease", secs: 0.3 }], { t0: a.at(-1).t + 33.3 });
  const mid = [1, 2].map(k => ({ t: a.at(-1).t + 33.3 * k, hands: { L: null, R: a.at(-1).hands.R.map((p, i) => ({ x: p.x + (b[0].hands.R[i].x - p.x) * k / 3, y: p.y + (b[0].hands.R[i].y - p.y) * k / 3, z: 0 })) } }));
  b.forEach(f => (f.t += 66.6));
  assert.equal(run([...a, ...mid, ...b], { classId: "rogue" }).casts.length, 1);
});

test("左右手標籤連續翻轉 5 幀（5% 機率）不會打斷火球和拉弓", () => {
  const rand = rng(99);
  const flipRun = (steps, cls) => {
    let ok = 0;
    for (let trial = 0; trial < 40; trial++) {
      const frames = timeline(steps, { jitter: 0.003, seed: trial + 1 });
      const asg = new HandAssigner();
      let flipLeft = 0;
      const fed = frames.map(f => {
        if (flipLeft <= 0 && rand() < 0.05) flipLeft = 5;
        const dets = [];
        for (const k of ["L", "R"]) if (f.hands[k]) dets.push({ lm: f.hands[k], label: flipLeft > 0 ? (k === "L" ? "R" : "L") : k });
        flipLeft--;
        return { t: f.t, hands: asg.assign(dets, f.t) };
      });
      const { casts } = run(fed, { classId: cls });
      if (casts.length === 1) ok++;
    }
    return ok;
  };
  const fire = flipRun([{ R: "two", secs: 0.5 }, { R: "fist", secs: 0.5 }, { R: "open", secs: 0.3 }], "mage");
  const bow = flipRun([{ R: "pinch", secs: 1.4 }, { R: "open", secs: 0.3 }], "archer");
  assert.ok(fire >= 37, `火球 ${fire}/40`);
  // 少數失敗是翻轉一段接一段、幾乎整段都標錯的極端情況
  assert.ok(bow >= 37, `拉弓 ${bow}/40`);
});

test("雙手交叉時標籤互換：用位置連續性維持左右手", () => {
  const asg = new HandAssigner();
  const L = hand("point", { cx: 0.7 }), R = hand("fist", { cx: 0.3 });
  asg.assign([{ lm: L, label: "L" }, { lm: R, label: "R" }], 0);
  const h = asg.assign([{ lm: L, label: "R" }, { lm: R, label: "L" }], 33);
  assert.equal(classify(h.L).g, "point");
  assert.equal(classify(h.R).g, "fist");
});

test("手追丟 0.1～0.45 秒，拉滿的弓回來後仍是 power 1；超過 0.5 秒才取消", () => {
  for (const gap of [0.1, 0.2, 0.3, 0.45]) {
    const { casts } = run(timeline([{ R: "pinch", secs: 1.3 }, { R: null, secs: gap }, { R: "pinch", secs: 0.2 }, { R: "open", secs: 0.3 }]), { classId: "archer" });
    assert.equal(casts.length, 1, `gap ${gap}`);
    assert.equal(casts[0].power, 1, `gap ${gap}`);
  }
  // 追丟中放手（回來已經張開）＝射出
  const rel = run(timeline([{ R: "pinch", secs: 1.3 }, { R: null, secs: 0.3 }, { R: "open", secs: 0.3 }]), { classId: "archer" });
  assert.equal(rel.casts.length, 1);
  const lost = run(timeline([{ R: "pinch", secs: 1.3 }, { R: null, secs: 0.8 }, { R: "open", secs: 0.3 }]), { classId: "archer" });
  assert.equal(lost.casts.length, 0);
  assert.ok(lost.of("fail").some(f => f.reason === "hand_lost"));
});

test("魔劍士：劃線途中追丟 0.3 秒，回來繼續劃，裂縫不中斷", () => {
  const { casts } = run(timeline([
    { R: "pinch", secs: 0.3, Rpos: u => ({ cx: 0.25 + u * 0.15, cy: 0.45 }) }, { R: null, secs: 0.3 },
    { R: "pinch", secs: 0.3, Rpos: u => ({ cx: 0.45 + u * 0.15, cy: 0.45 }) },
    { R: "open", secs: 0.4, Rpos: u => ({ cx: 0.45, cy: 0.5, s: 0.18 + u * 0.08 }) },
  ]), { classId: "sword" });
  assert.equal(casts.length, 1);
});

test("選卡：各種比法的 3 都算 3、拇指＋食指（台灣的 8）不算；換手勢就取消", () => {
  assert.equal(countFingers(hand("three")), 3);
  assert.equal(countFingers(hand("threeThumb")), 3);
  assert.equal(countFingers(hand("pinch")), 3);   // 👌 型的 3
  assert.equal(countFingers(hand("two")), 2);
  assert.equal(countFingers(hand("point")), 1);
  assert.equal(countFingers(hand("eight")), 0);
  assert.equal(countFingers(hand("open")), 0);
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
  g.setMenu(true);
  for (const f of timeline([{ R: "threeThumb", secs: 0.6 }, { R: "open", secs: 0.3 }, { R: "threeThumb", secs: 1.3 }])) g.feed(f);
  assert.deepEqual(events.filter(e => e.type === "choose").map(e => e.index), [3]);
});

test("忍者節奏：單印招式從比 ✌️ 到出招 ≤ 500ms；連發每招 ≤ 800ms（每分鐘 75 招以上）", () => {
  // 每個手勢只比到剛好被認出來的長度：✌️ 0.15 秒、✊ 0.25 秒
  const frames = timeline([{ R: "open", secs: 0.3 }, { R: "two", secs: 0.15 }, { R: "fist", secs: 0.25 }, { R: "open", secs: 0.2 }]);
  const start = frames.find(f => classify(f.hands.R).g === "two").t;
  const { casts } = run(frames);
  assert.equal(casts.length, 1);
  assert.ok(casts[0].t - start <= 500, `單發 ${casts[0].t - start}ms`);
  // 連發：每招都 ✌️ → 印 → ✋（真人速度換手勢）
  const steps = [];
  for (let i = 0; i < 5; i++) steps.push({ R: "two", secs: 0.2 }, { R: "fist", secs: 0.3 }, { R: "open", secs: 0.2 });
  const rep = run(timeline(steps, { blend: 0.1 }));
  assert.equal(rep.casts.length, 5, rep.casts.map(c => c.skill).join());
  const gaps = rep.casts.slice(1).map((c, i) => c.t - rep.casts[i].t);
  assert.ok(Math.max(...gaps) <= 800, `連發間隔 ${gaps}`);
});

test("忍者：橫線結成後可以等 5 秒再放；握拳中途張手是火球、握滿 2.5 秒才是隕石", () => {
  const hold = run(timeline([{ R: "two", secs: 0.4 }, { R: "pinch", secs: 0.7, Rpos: HLINE }, { R: "three", secs: 5 }, { R: "open", secs: 0.3 }]));
  assert.deepEqual(hold.casts.map(c => c.skill), ["wind"]);
  const f = run(timeline([{ R: "two", secs: 0.4 }, { R: "fist", secs: 2.0 }, { R: "open", secs: 0.3 }]));
  assert.deepEqual(f.casts.map(c => c.skill), ["fire"]);
  const m = run(timeline([{ R: "two", secs: 0.4 }, { R: "fist", secs: 2.7 }]));
  assert.deepEqual(m.casts.map(c => c.skill), ["meteor"]);
  // ☝️、👍 不再是印：比了也不會出招
  const none = run(timeline([{ R: "two", secs: 0.4 }, { R: "point", secs: 0.4 }, { R: "thumbup", secs: 0.4 }, { R: "open", secs: 0.3 }]));
  assert.equal(none.casts.length, 0);
});

test("結構化事件：ready、seal、fail、charge、charged 都會送，而且帶時間", () => {
  const m = run(timeline([{ R: "two", secs: 0.4 }, { R: "fist", secs: 0.4 }, { R: "open", secs: 0.3 }]));
  assert.ok(m.of("ready").length === 1 && m.of("seal")[0].armed === "fire");
  assert.ok(m.events.every(e => typeof e.t === "number"));
  const r = run(timeline([{ R: "flickLoad", secs: 0.3 }, { R: "flickRelease", secs: 0.2 }]), { classId: "rogue" });
  assert.ok(r.of("charge").some(c => c.skill === "booger" && c.power === 1));
  const s = run(timeline([{ R: "pinch", secs: 0.6, Rpos: u => ({ cx: 0.25 + u * 0.4, cy: 0.45 }) }, { R: "open", secs: 0.2 }]), { classId: "sword" });
  assert.ok(s.of("charged").some(c => c.skill === "rift" && c.path.length > 5));
});

test("鍵盤優先：按鍵後 2 秒內手勢不送移動、不自動暫停；move 帶 active", () => {
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
  const frames = timeline([{ L: "point", secs: 0.6 }, { L: null, secs: 2.3 }]);
  frames.forEach((f, i) => { if (i === 10) g.keyboardActivity(f.t); g.feed(f); });
  const mv = events.filter(e => e.type === "move");
  assert.equal(mv[15].forward, 0);
  // 用鍵盤時把手放下不會暫停
  assert.equal(events.filter(e => e.type === "pause").length, 0);
  assert.equal(mv.at(-1).active, false);
  const g2 = run(timeline([{ L: "point", secs: 0.6 }]));
  assert.equal(g2.of("move").at(-1).active, true);
});

test("定速前進：☝️ 一次就自動前進，手放下也繼續，✋ 停下", () => {
  const r = run(timeline([{ L: "point", secs: 0.5 }, { L: null, secs: 1 }, { L: "fist", secs: 0.5 }, { L: "open", secs: 0.5 }]), { cruise: true });
  const mv = r.of("move");
  assert.equal(mv[30].forward, 1);   // 手放下中
  assert.equal(mv[50].forward, 1);   // 握拳轉向中
  assert.equal(mv.at(-1).forward, 0);
  assert.deepEqual(r.of("cruise").map(c => c.on), [true, false]);
});

test("MediaPipe 太慢時自動降頻，保住畫面 fps", () => {
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
  for (const f of timeline([{ R: "open", secs: 2 }])) g.feed({ ...f, detectMs: 50 });
  assert.equal(events.filter(e => e.type === "gesture-rate").at(-1).hz, 15);
  assert.equal(g.state.hz, 15);
});

// 壓力測試：模擬真實鏡頭的各種不完美一起來
//   手歪 ±25°、手大小 0.12～0.26（遠近）、關鍵點抖動、幀間隔 ±20%、3% 掉幀、2% 機率左右手標籤連續翻轉 3 幀、
//   真人速度換手勢（0.12 秒過渡；彈指的彈出是快速的）
function noisy(steps, seed, { blend = 0.12 } = {}) {
  const rand = rng(seed * 104729);
  const frames = timeline(steps, { jitter: 0.005, blend, seed, rot: (rand() - 0.5) * 0.87, s: 0.12 + rand() * 0.14, timeJitter: 0.4 });
  const asg = new HandAssigner();
  let flip = 0;
  return frames.filter(() => rand() > 0.03).map(f => {
    if (flip <= 0 && rand() < 0.02) flip = 3;
    const dets = [];
    for (const k of ["L", "R"]) if (f.hands[k]) dets.push({ lm: f.hands[k], label: flip > 0 ? (k === "L" ? "R" : "L") : k });
    flip--;
    return { t: f.t, hands: asg.assign(dets, f.t) };
  });
}

test("壓力測試：四職業在鏡頭雜訊下各 30 次，成功率 ≥ 90%、不會多放", () => {
  const cases = {
    mage: [[{ L: "open", R: "open", secs: 0.3 }, { L: "open", R: "two", secs: 0.4 }, { L: "open", R: "fist", secs: 0.4 }, { L: "open", R: "open", secs: 0.4 }], "fire"],
    archer: [[{ L: "open", R: "open", secs: 0.3 }, { L: "open", R: "pinch", secs: 1.0 }, { L: "open", R: "open", secs: 0.4 }], "arrow"],
    sword: [[{ L: "open", R: "open", secs: 0.3 }, { L: "open", R: "pinch", secs: 0.7, Rpos: u => ({ cx: 0.2 + u * 0.3, cy: 0.45 }) }, { L: "open", R: "open", secs: 0.6, Rpos: u => ({ cx: 0.35, cy: 0.5, s: 0.18 + u * 0.08 }) }], "rift"],
  };
  for (const [cls, [steps, skill]] of Object.entries(cases)) {
    let ok = 0, extra = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const n = run(noisy(steps, seed), { classId: cls }).casts.filter(c => c.skill === skill).length;
      if (n >= 1) ok++; if (n > 1) extra++;
    }
    assert.ok(ok >= 27, `${cls} 成功 ${ok}/30`);
    assert.equal(extra, 0, `${cls} 多放 ${extra} 次`);
  }
  // 流氓：慢慢扣住（有過渡），快速彈出
  let ok = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const load = noisy([{ L: "open", R: "fist", secs: 0.3 }, { L: "open", R: "flickLoad", secs: 0.35 }], seed);
    const rel = noisy([{ L: "open", R: "flickRelease", secs: 0.3 }], seed, { blend: 0 }).map(f => ({ ...f, t: f.t - 1000 + load.at(-1).t + 33 }));
    if (run([...load, ...rel], { classId: "rogue" }).casts.length === 1) ok++;
  }
  assert.ok(ok >= 27, `rogue 成功 ${ok}/30`);
});

test("重播時畫面卡頓（每 300ms 才更新一次）也不會漏掉手勢", () => {
  const frames = timeline([{ R: "two", secs: 0.4 }, { R: "fist", secs: 0.4 }, { R: "open", secs: 0.3 }, { R: "two", secs: 0.4 }, { R: "fist", secs: 0.6 }, { R: "open", secs: 0.3 }]);
  const rec = new Recorder(); rec.start(frames[0].t); frames.forEach(f => rec.push(f));
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
  g.useSource(new ReplaySource(rec.stop()));
  for (let now = 0; now < 4000; now += 300) g.update(now);
  assert.deepEqual(events.filter(e => e.type === "cast").map(e => e.skill), ["fire", "fire"]);
});

// ================================================================ 第 3 輪審查前新增（第 2 輪意見）
test("忍者：放完招後手放鬆、亂比 3 秒（不比 ✌️），40 個種子都不會多放", () => {
  const poses = ["fist", "fistLow", "point", "thumbup", "open", "three", "pinch", "thumbdown"];
  let extra = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const rand = rng(seed * 31337);
    const steps = [{ R: "two", secs: 0.3 }, { R: "fist", secs: 0.3 }, { R: "open", secs: 0.25 }];
    let t = 0;
    while (t < 3) { const secs = 0.1 + rand() * 0.4; steps.push({ R: poses[Math.floor(rand() * poses.length)], secs }); t += secs; }
    const n = run(timeline(steps, { blend: 0.12, jitter: 0.004, seed })).casts.length;
    if (n > 1) extra += n - 1;
  }
  assert.equal(extra, 0, `多放 ${extra} 次`);
});

test("忍者：印結成後右手跟丟 0.7 秒就散掉；結成後擺著超過 8 秒也會散掉", () => {
  const lost = run(timeline([{ R: "two", secs: 0.3 }, { R: "fist", secs: 0.4 }, { L: "open", R: null, secs: 1.0 }, { L: "open", R: "open", secs: 0.3 }]));
  assert.equal(lost.casts.length, 0);
  assert.ok(lost.of("fail").some(f => f.reason === "hand_lost"));
  const old = run(timeline([{ R: "two", secs: 0.3 }, { R: "pinch", secs: 0.7, Rpos: HLINE }, { R: "three", secs: 8.5 }, { R: "open", secs: 0.3 }]));
  assert.equal(old.casts.length, 0);
});

test("忍者：一直比著 ✌️ 等時機不會一直送失敗", () => {
  const r = run(timeline([{ R: "two", secs: 13 }]));
  assert.equal(r.of("fail").length, 0);
  assert.equal(r.of("ready").length, 1);
});

test("忍者：握拳 2.5 秒的隕石，手抖（雜訊、漸變）也穩定放得出來", () => {
  let ok = 0;
  for (let seed = 1; seed <= 10; seed++) {
    const r = run(timeline([{ R: "two", secs: 0.25 }, { R: "fist", secs: 2.7 }, { R: "open", secs: 0.3 }], { blend: 0.1, jitter: 0.003, seed }));
    if (r.casts.length === 1 && r.casts[0].skill === "meteor") ok++;
  }
  assert.ok(ok >= 9, `隕石 ${ok}/10`);
});

test("選卡：選單跳出來時手上正比著 ☝️／✌️ 不會被自動選走；張開手再比才算", () => {
  for (const pose of ["point", "two"]) {
    for (const side of ["L", "R"]) {
      const events = [];
      const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
      const pre = timeline([{ [side]: pose, secs: 0.5 }]);
      pre.forEach(f => g.feed(f));
      g.setMenu(true);
      timeline([{ [side]: pose, secs: 2 }], { t0: pre.at(-1).t + 33 }).forEach(f => g.feed(f));
      assert.equal(events.filter(e => e.type === "choose").length, 0, `${side} ${pose}`);
    }
  }
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
  g.setMenu(true);
  timeline([{ L: "point", secs: 1.5 }, { L: "open", secs: 0.3 }, { L: "point", secs: 1.3 }]).forEach(f => g.feed(f));
  assert.deepEqual(events.filter(e => e.type === "choose").map(e => e.index), [1]);
});

test("循環重播 3 圈，出招數剛好 3 倍", () => {
  const frames = timeline([{ R: "two", secs: 0.4 }, { R: "fist", secs: 0.4 }, { R: "open", secs: 0.4 }, { R: null, secs: 0.3 }]);
  const rec = new Recorder(); rec.start(frames[0].t); frames.forEach(f => rec.push(f));
  const json = rec.stop();
  const span = json.frames.at(-1).t + 33;
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore(), autoPause: false });
  g.useSource(new ReplaySource(json, { loop: true }));
  for (let now = 0; now < span * 3 - 50; now += 16) g.update(now);
  assert.equal(events.filter(e => e.type === "cast").length, 3);
});

test("15Hz（慢電腦自動降頻）時，四職業手勢到出招也 < 150ms", () => {
  const cases = {
    mage: [{ R: "two", secs: 0.5 }, { R: "fist", secs: 0.5 }, { R: "open", secs: 0.5 }],
    archer: [{ R: "pinch", secs: 0.8 }, { R: "open", secs: 0.5 }],
    sword: [{ R: "pinch", secs: 0.6, Rpos: u => ({ cx: 0.25 + u * 0.4, cy: 0.45 }) }, { R: "open", secs: 0.5, Rpos: u => ({ cx: 0.45, cy: 0.5, s: 0.18 + u * 0.08 }) }],
  };
  for (const [cls, steps] of Object.entries(cases)) {
    const frames = timeline(steps, { hz: 15 });
    const lastG = classify(hand(steps.at(-1).R)).g;
    const onset = frames.find((f, i) => i > 0 && classify(f.hands.R).g === lastG && classify(frames[i - 1].hands.R).g !== lastG).t;
    const { casts } = run(frames, { classId: cls });
    assert.equal(casts.length, 1, cls);
    assert.ok(casts[0].t - onset < 150, `${cls} 15Hz 延遲 ${casts[0].t - onset}ms`);
  }
});

test("定速前進：按鍵盤會取消定速並送 cruise:false；自動暫停也會送", () => {
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore(), cruise: true });
  const fr = timeline([{ L: "point", secs: 0.5 }, { L: null, secs: 4 }]);
  fr.forEach((f, i) => { if (i === 20) g.keyboardActivity(f.t); g.feed(f); });
  assert.deepEqual(events.filter(e => e.type === "cruise").map(e => e.on), [true, false]);
  assert.equal(events.filter(e => e.type === "move").at(-1).forward, 0);
  const ev2 = [];
  const g2 = createGestureInput({ onCommand: c => ev2.push(c), storage: memStore(), cruise: true });
  timeline([{ L: "point", secs: 0.5 }, { L: null, secs: 2.5 }]).forEach(f => g2.feed(f));
  assert.deepEqual(ev2.filter(e => e.type === "cruise").map(e => e.on), [true, false]);
});

test("左右手分配：另一隻手漏偵、這隻被標錯邊時，照位置維持原本那邊", () => {
  const asg = new HandAssigner();
  const L = hand("open", { cx: 0.7 }), R = hand("thumbup", { cx: 0.3 });
  asg.assign([{ lm: L, label: "L" }, { lm: R, label: "R" }], 0);
  for (let i = 1; i <= 3; i++) {
    const h = asg.assign([{ lm: R, label: "L" }], i * 33);
    assert.equal(h.L, null, `第 ${i} 幀`);
    assert.equal(classify(h.R).g, "thumbup");
  }
});

test("左右手分配：左手放下、右手在同位置舉起，約 150ms 內換過來", () => {
  // 換手中間一定有一段沒偵測到手（手放下、另一隻舉起來）
  const asg = new HandAssigner();
  const pos = { cx: 0.5, cy: 0.5 };
  asg.assign([{ lm: hand("point", pos), label: "L" }], 0);
  asg.assign([], 100);
  let switched = null;
  for (let i = 6; i <= 18; i++) {
    const h = asg.assign([{ lm: hand("thumbup", pos), label: "R" }], i * 33.3);
    if (h.R && switched === null) switched = i * 33.3 - 200;
  }
  assert.ok(switched !== null && switched <= 200, `${switched}ms`);
});

test("左右手分配：單手連續追蹤時，標籤整段翻 300ms 也不換邊（右手 👍 不會變成閃避）", () => {
  for (const hz of [30, 15]) {
    const events = [];
    const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore(), autoPause: false });
    const asg = new HandAssigner();
    const frames = timeline([{ R: "open", secs: 0.5 }, { R: "thumbup", secs: 1.5 }, { R: "open", secs: 0.5 }], { hz, jitter: 0.003 });
    let wrong = 0;
    frames.forEach((f, i) => {
      // 0.8～1.1 秒：MediaPipe 把這隻右手標成左手
      const flip = f.t - 1000 >= 800 && f.t - 1000 < 1100;
      const hands = asg.assign([{ lm: f.hands.R, label: flip ? "L" : "R" }], f.t);
      if (hands.L) wrong++;
      g.feed({ t: f.t, hands });
    });
    assert.equal(wrong, 0, `${hz}Hz 分錯 ${wrong} 幀`);
    assert.equal(events.filter(e => e.type === "dodge").length, 0);
  }
});

test("弓箭手：捏一下就放（沒拉開）會送 too_short 失敗", () => {
  const r = run(timeline([{ R: "open", secs: 0.2 }, { R: "pinch", secs: 0.07 }, { R: "open", secs: 0.3 }]), { classId: "archer" });
  assert.equal(r.casts.length, 0);
  assert.ok(r.of("fail").some(f => f.reason === "too_short"));
});

test("錄製可以標記想出招的時間點", () => {
  const rec = new Recorder(); rec.start(1000);
  rec.push({ t: 1000, hands: { L: null, R: null } }); rec.mark(1500); rec.mark(2000, "fire");
  const j = rec.stop();
  assert.deepEqual(j.marks, [{ t: 500 }, { t: 1000, label: "fire" }]);
});

// ───── 第 3 輪審查補的測試 ─────

// 手指依序彎起來（小指先、食指最後）慢慢握拳：過程會經過半彎的 ✌️
function slowClose(hz, T, seed) {
  const FING = { idx: [5, 6, 7, 8], mid: [9, 10, 11, 12], ring: [13, 14, 15, 16], pky: [17, 18, 19, 20], th: [1, 2, 3, 4] };
  const rand = rng(seed);
  const order = { pky: rand() * 0.2, ring: 0.05 + rand() * 0.25, mid: 0.1 + rand() * 0.3, idx: 0.2 + rand() * 0.3, th: rand() * 0.4 };
  const cx = 0.3 + rand() * 0.2, s = 0.14 + rand() * 0.08, jitter = 0.003;
  const frames = []; let t = 1000; const dt = 1000 / hz;
  const push = lm => { frames.push({ t, hands: { L: null, R: lm } }); t += dt; };
  for (let i = 0; i < 0.4 * hz; i++) push(hand("open", { cx, s, jitter, rand }));
  const n = Math.round(T * hz);
  for (let i = 0; i <= n; i++) {
    const u = i / n, w = new Array(21).fill(0);
    for (const [f, st] of Object.entries(order)) { const k = Math.min(1, Math.max(0, (u - st) / 0.5)); for (const j of FING[f]) w[j] = k; }
    const A = hand("open", { cx, s, jitter, rand }), B = hand("fist", { cx, s, jitter, rand });
    push(A.map((p, j) => ({ x: p.x + (B[j].x - p.x) * w[j], y: p.y + (B[j].y - p.y) * w[j], z: 0 })));
  }
  for (let i = 0; i < 0.6 * hz; i++) push(hand("fist", { cx, s, jitter, rand }));
  for (let i = 0; i < 0.5 * hz; i++) push(hand("open", { cx, s, jitter, rand }));
  return frames;
}

test("忍者：慢慢握拳（手指依序彎下、經過半彎的 ✌️）再張開，不會誤放火球", () => {
  let casts = 0, total = 0;
  for (const hz of [30, 20, 15]) for (const T of [0.4, 0.6, 0.9]) for (let seed = 1; seed <= 40; seed++) {
    casts += run(slowClose(hz, T, seed * 7 + hz), { maxHz: hz, autoPause: false }).casts.length; total++;
  }
  assert.ok(casts / total <= 0.01, `誤放 ${casts}/${total}`);
});

test("忍者節奏：換手勢快（每個手勢 0.25 秒、漸變 0.15 秒）也 ≥95% 成功；20Hz 每個 0.2 秒也接得上", () => {
  const cases = [
    { hz: 30, blend: 0.15, h: 0.25 }, { hz: 30, blend: 0.12, h: 0.2 },
    { hz: 20, blend: 0.1, h: 0.2 }, { hz: 15, blend: 0.12, h: 0.25 },
  ];
  for (const { hz, blend, h } of cases) for (const [skill, seals] of [["fire", ["fist"]]]) {
    let ok = 0;
    for (let seed = 1; seed <= 20; seed++) {
      const steps = [{ R: "open", secs: 0.4 }, { R: "two", secs: h }, ...seals.map(x => ({ R: x, secs: h })), { R: "open", secs: 0.5 }];
      const { casts } = run(timeline(steps, { hz, blend, jitter: 0.004, seed: seed * 7 + 3 }), { maxHz: hz, autoPause: false });
      if (casts.length === 1 && casts[0].skill === skill) ok++;
    }
    assert.ok(ok >= 19, `${hz}Hz blend ${blend} 每個 ${h}s ${skill}：${ok}/20`);
  }
});

test("忍者：✌️ 預備後右手放下休息，不送失敗；印比太短就張手會提示「再停一下下」", () => {
  const rest = run(timeline([{ R: "two", secs: 0.4, L: "open" }, { R: null, L: "open", secs: 5 }]), { autoPause: false });
  assert.equal(rest.of("fail").length, 0);
  const short = run(timeline([{ R: "two", secs: 0.4 }, { R: "fist", secs: 0.07 }, { R: "open", secs: 0.4 }]), { autoPause: false });
  assert.equal(short.casts.length, 0);
  assert.ok(short.of("fail").some(f => f.reason === "seal_too_short"), JSON.stringify(short.of("fail")));
});

test("忍者：預備後比 👍（移動的閃避手勢）不會變成任何招", () => {
  const r = run(timeline([{ R: "two", secs: 0.4 }, { R: "thumbup", secs: 0.6 }, { R: "open", secs: 0.4 }]), { autoPause: false });
  assert.equal(r.casts.length, 0);
});

test("選卡：左手一直比著 ☝️ 時，右手張開再比 ✌️ 可以選；左手的 ☝️ 不會自己選走第 1 張", () => {
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore(), autoPause: false });
  g.setMenu(true);
  const fr = timeline([{ L: "point", R: "two", secs: 0.5 }, { L: "point", R: "open", secs: 0.4 }, { L: "point", R: "two", secs: 1.0 }]);
  let shownBeforeArm = null;
  fr.forEach((f, i) => { g.feed(f); if (i === 10) shownBeforeArm = g.state.choose; });
  // 解鎖前：HUD 不能叫玩家「停住」
  assert.equal(shownBeforeArm.armed, false);
  assert.equal(shownBeforeArm.index, 0);
  assert.deepEqual(events.filter(e => e.type === "choose").map(e => e.index), [2]);
  // 只有左手 ☝️、右手張開：永遠不會選
  const ev2 = [];
  const g2 = createGestureInput({ onCommand: c => ev2.push(c), storage: memStore(), autoPause: false });
  g2.setMenu(true);
  timeline([{ L: "point", R: "open", secs: 2 }]).forEach(f => g2.feed(f));
  assert.equal(ev2.filter(e => e.type === "choose").length, 0);
});

test("選單：選單前結好的印，選完卡不會放出去；選卡比的 ☝️ 不會接成隕石的印", () => {
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore(), autoPause: false });
  timeline([{ R: "two", secs: 0.3 }, { R: "fist", secs: 0.3 }]).forEach(f => g.feed(f));
  assert.equal(g.state.cls.armed, "fire");
  g.setMenu(true);
  const t0 = 3000;
  timeline([{ R: "open", secs: 0.3 }, { R: "point", secs: 1.0 }], { t0 }).forEach(f => g.feed(f));
  assert.deepEqual(events.filter(e => e.type === "choose").map(e => e.index), [1]);
  g.setMenu(false);
  timeline([{ R: "point", secs: 0.3 }, { R: "open", secs: 0.5 }], { t0: 5000 }).forEach(f => g.feed(f));
  assert.equal(events.filter(e => e.type === "cast").length, 0);
  assert.equal(events.filter(e => e.type === "fail").length, 0);
});

test("疲勞提醒：手舉 90 秒會送 fatigue 和一句 rest 等級的提示；雙手一起到時合併成一句，左手的建議也看得到", () => {
  const r = run(timeline([{ R: "open", L: "open", secs: 92 }], { hz: 15 }), { autoPause: false, maxHz: 15 });
  assert.equal(r.of("fatigue").length, 2);
  const h = r.of("hint").filter(e => e.level === "rest");
  assert.equal(h.length, 1);
  assert.ok(/兩隻手/.test(h[0].text) && /WASD/.test(h[0].text), h[0].text);
});

test("冰牆：中小三角形、倒三角形都畫得出來（放開捏合那一幀不會把尾巴甩開）", () => {
  const tris = { mid: [[0.5, 0.45], [0.6, 0.65], [0.4, 0.65]], small: [[0.5, 0.5], [0.56, 0.62], [0.44, 0.62]], inv: [[0.4, 0.4], [0.6, 0.4], [0.5, 0.62]] };
  for (const [name, tri] of Object.entries(tris)) for (const blend of [0, 0.12]) {
    let ok = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const r = run(timeline([{ R: "two", secs: 0.4, Rpos: () => ({ cx: tri[0][0], cy: tri[0][1] }) }, { R: "pinch", secs: 1.0, Rpos: alongPolygon(tri) }, { R: "open", secs: 0.4, Rpos: () => ({ cx: tri[0][0], cy: tri[0][1] }) }], { jitter: 0.004, seed: seed * 5 + 1, blend }), { autoPause: false });
      if (r.casts.some(c => c.skill === "ice")) ok++;
    }
    assert.ok(ok >= 10, `${name} blend ${blend}：${ok}/10`);
  }
});

// ───── 第 4 輪審查補的測試 ─────

test("延遲：20Hz、幀間隔有抖動時，冰牆和火球辨識到出招仍 < 150ms", () => {
  const tri = [[0.5, 0.35], [0.65, 0.65], [0.35, 0.65]];
  for (const timeJitter of [0.04, 0.3]) for (let seed = 1; seed <= 20; seed++) {
    const ice = run(timeline([{ R: "two", secs: 0.4, Rpos: () => ({ cx: 0.5, cy: 0.35 }) }, { R: "pinch", secs: 1.2, Rpos: alongPolygon(tri) }, { R: "open", secs: 0.4, Rpos: () => ({ cx: 0.5, cy: 0.35 }) }], { hz: 20, seed, timeJitter, jitter: 0.003 }), { maxHz: 20, autoPause: false });
    const fire = run(timeline([{ R: "two", secs: 0.4 }, { R: "fist", secs: 0.4 }, { R: "open", secs: 0.4 }], { hz: 20, seed, timeJitter, jitter: 0.003 }), { maxHz: 20, autoPause: false });
    for (const c of [...ice.casts, ...fire.casts]) assert.ok(c.latencyMs < 150, `${c.skill} ${c.latencyMs}ms`);
    assert.equal(ice.casts.length, 1); assert.equal(fire.casts.length, 1);
  }
});

test("忍者：15Hz 比太快、隕石的 ✊☝️ 都被吃掉時，提示漏印，不會默默放成風刃", () => {
  for (let seed = 1; seed <= 20; seed++) {
    const r = run(timeline([{ R: "open", secs: 0.4 }, { R: "two", secs: 0.22 }, { R: "fist", secs: 0.22 }, { R: "point", secs: 0.22 }, { R: "thumbup", secs: 0.22 }, { R: "open", secs: 0.5 }], { hz: 15, blend: 0.12, jitter: 0.004, seed: seed * 7 + 3, timeJitter: 0.2 }), { maxHz: 15, autoPause: false });
    assert.ok(!r.casts.some(c => c.skill === "wind"), `seed ${seed} 放成風刃`);
  }
});

test("忍者：沒比得很標準的 ✌️（無名指沒收好）穩穩停 0.2 秒也能預備；預備後張手超過 0.4 秒就安靜取消", () => {
  const lazy = (o = {}) => { const a = hand("two", o), b = hand("three", o); return a.map((p, i) => ({ x: (p.x + b[i].x) / 2, y: (p.y + b[i].y) / 2, z: 0 })); };
  assert.equal(classify(lazy()).g, "two");
  const frames = [];
  for (let i = 0; i < 12; i++) frames.push({ t: 1000 + i * 33.3, hands: { L: null, R: lazy() } });
  const rest = timeline([{ R: "fist", secs: 0.3 }, { R: "open", secs: 0.3 }], { t0: 1000 + 12 * 33.3 });
  const r = run([...frames, ...rest], { autoPause: false });
  assert.equal(r.of("ready").length, 1);
  assert.deepEqual(r.casts.map(c => c.skill), ["fire"]);
  // ✌️ 預備 → 張手 0.6 秒 → 握拳 → 張手：預備已經取消，不放火球
  const c = run(timeline([{ R: "two", secs: 0.3 }, { R: "open", secs: 0.6 }, { R: "fist", secs: 0.3 }, { R: "open", secs: 0.3 }]), { autoPause: false });
  assert.equal(c.casts.length, 0);
});

test("選單：用 ✌️ 選完卡後手還比著 ✌️，要先換手勢才會預備；選 ☝️ 後直接比 ✌️ 結印馬上可以出招", () => {
  const mk = () => { const ev = []; const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), autoPause: false }); return { g, ev }; };
  const a = mk(); a.g.setMenu(true);
  timeline([{ R: "open", secs: 0.3 }, { R: "two", secs: 0.9 }]).forEach(f => a.g.feed(f));
  assert.deepEqual(a.ev.filter(e => e.type === "choose").map(e => e.index), [2]);
  a.g.setMenu(false);
  timeline([{ R: "two", secs: 0.5 }, { R: "fist", secs: 0.3 }, { R: "open", secs: 0.4 }], { t0: 4000 }).forEach(f => a.g.feed(f));
  assert.equal(a.ev.filter(e => e.type === "cast").length, 0);
  const b = mk(); b.g.setMenu(true);
  timeline([{ R: "open", secs: 0.3 }, { R: "point", secs: 0.9 }]).forEach(f => b.g.feed(f));
  b.g.setMenu(false);
  timeline([{ R: "two", secs: 0.25 }, { R: "fist", secs: 0.3 }, { R: "open", secs: 0.4 }], { t0: 4000 }).forEach(f => b.g.feed(f));
  assert.deepEqual(b.ev.filter(e => e.type === "cast").map(c => c.skill), ["fire"]);
});

test("忍者：印結成後換手勢途中閃過 1～2 幀別的手形，不會把印打掉", () => {
  // 風刃（橫線）結成 → 張手途中閃過 2 幀握拳
  const frames = timeline([{ R: "two", secs: 0.3 }, { R: "pinch", secs: 0.7, Rpos: HLINE }, { R: "fist", secs: 0.067 }, { R: "open", secs: 0.4 }]);
  const r = run(frames, { autoPause: false });
  assert.deepEqual(r.casts.map(c => c.skill), ["wind"]);
  // 火球結成 → 張手時食指先伸出 3 幀（看起來像 ☝️）
  const f2 = timeline([{ R: "two", secs: 0.3 }, { R: "fist", secs: 0.3 }, { R: "point", secs: 0.1 }, { R: "open", secs: 0.4 }]);
  assert.deepEqual(run(f2, { autoPause: false }).casts.map(c => c.skill), ["fire"]);
});

test("左右手分配：標籤錯很久（750ms）換到錯邊後，標籤一恢復就很快換回來", () => {
  const asg = new HandAssigner();
  let wrong = 0;
  for (let i = 0; i < 90; i++) {
    const t = i * 33.3, flip = t >= 500 && t < 1250;
    const h = asg.assign([{ lm: hand("open", { cx: 0.4, cy: 0.5 }), label: flip ? "L" : "R" }], t);
    if (h.L) wrong++;
  }
  assert.ok(wrong * 33.3 <= 300, `錯邊 ${Math.round(wrong * 33.3)}ms`);
});

// ---------------------------------------------------------------- 牧師（設計 v3.7）
const PR = () => ({ cx: 0.5, cy: 0.5 }), PL = () => ({ cx: 0.515, cy: 0.5 });
test("牧師：雙手合十 0.4 秒＝聖光環；一直合著不連發，分開再合才再放", () => {
  const one = run(timeline([{ R: "open", L: "open", secs: 0.3 }, { R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 1.5 }, { R: "open", L: "open", secs: 0.3 }]), { classId: "priest" });
  assert.deepEqual(one.casts.map(c => c.skill), ["holy"]);
  const two = run(timeline([
    { R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.6 }, { R: "open", L: "open", secs: 0.3 },
    { R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.6 },
  ]), { classId: "priest" });
  assert.equal(two.casts.length, 2);
  // 合十太短（0.25 秒）不放
  const short = run(timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.25 }, { R: "open", L: "open", secs: 0.5 }]), { classId: "priest" });
  assert.equal(short.casts.length, 0);
});

test("牧師：雙手張開但分開、雙手握拳貼在一起、單手捏住畫三角形，都不會放聖光環", () => {
  const apart = run(timeline([{ R: "open", L: "open", secs: 1.5 }]), { classId: "priest" });
  assert.equal(apart.casts.length, 0);
  const fists = run(timeline([{ R: "fist", L: "fist", Rpos: PR, Lpos: PL, secs: 1.5 }]), { classId: "priest" });
  assert.equal(fists.casts.length, 0);
  const tri = run(timeline([{ R: "pinch", L: "open", secs: 1.2, Rpos: u => ({ cx: 0.3 + 0.2 * Math.sin(u * 6.28), cy: 0.5 + 0.2 * Math.cos(u * 6.28) }) }]), { classId: "priest" });
  assert.equal(tri.casts.length, 0);
});

test("牧師：卡片縮短合十時間（tune holdTime）", () => {
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest" });
  g.tune({ holdTime: 0.2 });
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.3 }])) g.feed(f);
  assert.equal(ev.filter(e => e.type === "cast").length, 1);
});

test("牧師：開定速前進後合十 1.5 秒，定速不會被關掉", () => {
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest", cruise: true });
  for (const f of timeline([{ L: "point", R: "open", secs: 0.6 }, { L: "fist", R: "open", secs: 0.3 }, { R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 1.5 }])) g.feed(f);
  const cr = ev.filter(e => e.type === "cruise");
  assert.ok(cr.some(e => e.on), "有開定速");
  assert.equal(cr.at(-1).on, true, "合十後定速還開著");
  assert.equal(ev.filter(e => e.type === "cast").length, 1);
});

test("牧師：冷卻中合十會保持住，冷卻好才放（不吃掉這次合十）", () => {
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest" });
  g.tune({ cdLeft: 0.8 });
  const fr = timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.6 }]);
  for (const f of fr) g.feed(f);
  assert.equal(ev.filter(e => e.type === "cast").length, 0, "冷卻中不放");
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.6 }], { t0: fr.at(-1).t + 33 })) g.feed(f);
  assert.equal(ev.filter(e => e.type === "cast").length, 1, "冷卻好自動放");
});

test("牧師：合十後雙手往前推（手變大）＝聖光矛，沒推＝聖光環", () => {
  const push = u => ({ cx: 0.5, cy: 0.5, s: 0.18 * (1 + 0.5 * u) }), pushL = u => ({ cx: 0.515, cy: 0.5, s: 0.18 * (1 + 0.5 * u) });
  const a = run(timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "open", L: "open", Rpos: push, Lpos: pushL, secs: 0.3 }, { R: "open", L: "open", secs: 0.4 }]), { classId: "priest" });
  assert.deepEqual(a.casts.map(c => c.skill), ["lance"]);
  const b = run(timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.7 }, { R: "open", L: "open", secs: 0.3 }]), { classId: "priest" });
  assert.deepEqual(b.casts.map(c => c.skill), ["holy"]);
});

test("牧師：合十中斷後身體往前靠（手變大）不會誤放聖光矛；冷卻中推著會等冷卻好再放聖光矛", () => {
  const big = (cx) => () => ({ cx, cy: 0.5, s: 0.18 * 1.5 });
  const apart = run(timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "open", L: "open", secs: 1 }, { R: "open", L: "open", Rpos: big(0.35), Lpos: big(0.7), secs: 0.6 }]), { classId: "priest" });
  assert.equal(apart.casts.length, 0, "分開後往前靠");
  const fists = run(timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "fist", L: "fist", Rpos: PR, Lpos: PL, secs: 0.4 }, { R: "fist", L: "fist", Rpos: big(0.5), Lpos: big(0.515), secs: 0.6 }]), { classId: "priest" });
  assert.equal(fists.casts.length, 0, "握拳後往前靠");
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest" });
  g.tune({ lanceCd: 0.6 });
  const push = u => ({ cx: 0.5, cy: 0.5, s: 0.18 * (1 + 0.5 * Math.min(1, u * 2)) }), pushL = u => ({ cx: 0.515, cy: 0.5, s: 0.18 * (1 + 0.5 * Math.min(1, u * 2)) });
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "open", L: "open", Rpos: push, Lpos: pushL, secs: 1.0 }])) g.feed(f);
  assert.deepEqual(ev.filter(e => e.type === "cast").map(c => c.skill), ["lance"], "冷卻中推著：等冷卻好放聖光矛，不改放聖光環");
});

test("牧師（第10輪）：聖光矛等太久自動取消；推掌後握拳或縮回不放任何技能", () => {
  const push = u => ({ cx: 0.5, cy: 0.5, s: 0.18 * (1 + 0.5 * Math.min(1, u * 3)) }), pushL = u => ({ cx: 0.515, cy: 0.5, s: 0.18 * (1 + 0.5 * Math.min(1, u * 3)) });
  // 冷卻很長：推著等 > LANCE_WAIT 應取消，不放聖光矛也不放聖光環
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest" });
  g.tune({ lanceCd: 9 });
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "open", L: "open", Rpos: push, Lpos: pushL, secs: 1.5 }, { R: "open", L: "open", secs: 0.4 }])) g.feed(f);
  assert.equal(ev.filter(e => e.type === "cast").length, 0, "等太久取消");
  // 推掌等待中改握拳：不放
  const ev2 = [];
  const g2 = createGestureInput({ onCommand: c => ev2.push(c), storage: memStore(), classId: "priest" });
  g2.tune({ lanceCd: 9 });
  const big = () => ({ cx: 0.5, cy: 0.5, s: 0.27 }), bigL = () => ({ cx: 0.515, cy: 0.5, s: 0.27 });
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "open", L: "open", Rpos: push, Lpos: pushL, secs: 0.3 }, { R: "fist", L: "fist", Rpos: big, Lpos: bigL, secs: 0.3 }])) g2.feed(f);
  g2.tune({ lanceCd: 0 });
  for (const f of timeline([{ R: "fist", L: "fist", Rpos: big, Lpos: bigL, secs: 0.5 }], { t0: 2000 })) g2.feed(f);
  assert.equal(ev2.filter(e => e.type === "cast").length, 0, "握拳取消");
  // 推掌等待中縮回：不放聖光環
  const ev3 = [];
  const g3 = createGestureInput({ onCommand: c => ev3.push(c), storage: memStore(), classId: "priest" });
  g3.tune({ lanceCd: 9 });
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "open", L: "open", Rpos: push, Lpos: pushL, secs: 0.3 }, { R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 1.0 }])) g3.feed(f);
  assert.equal(ev3.filter(e => e.type === "cast" && e.skill === "lance").length, 0, "縮回不放聖光矛");
});

test("牧師（第10輪）：握拳／指人往前推不算聖光矛；慢推 0.6 秒仍算", () => {
  const push = u => ({ cx: 0.5, cy: 0.5, s: 0.18 * (1 + 0.5 * u) }), pushL = u => ({ cx: 0.515, cy: 0.5, s: 0.18 * (1 + 0.5 * u) });
  const fist = run(timeline([{ R: "fist", L: "fist", Rpos: PR, Lpos: PL, secs: 0.1 }, { R: "fist", L: "fist", Rpos: push, Lpos: pushL, secs: 0.3 }, { R: "open", L: "open", secs: 0.4 }]), { classId: "priest" });
  assert.equal(fist.casts.filter(c => c.skill === "lance").length, 0, "握拳推");
  const point = run(timeline([{ R: "point", L: "point", Rpos: PR, Lpos: PL, secs: 0.1 }, { R: "point", L: "point", Rpos: push, Lpos: pushL, secs: 0.3 }, { R: "open", L: "open", secs: 0.4 }]), { classId: "priest" });
  assert.equal(point.casts.filter(c => c.skill === "lance").length, 0, "指人推");
  const slow = run(timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "open", L: "open", Rpos: push, Lpos: pushL, secs: 0.6 }, { R: "open", L: "open", secs: 0.4 }]), { classId: "priest" });
  assert.deepEqual(slow.casts.map(c => c.skill), ["lance"], "慢推");
});

test("牧師（第11輪）：聖光矛等待中跳出選單，回來合十不會直接放聖光矛", () => {
  const push = u => ({ cx: 0.5, cy: 0.5, s: 0.18 * (1 + 0.5 * Math.min(1, u * 3)) }), pushL = u => ({ cx: 0.515, cy: 0.5, s: 0.18 * (1 + 0.5 * Math.min(1, u * 3)) });
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest" });
  g.tune({ lanceCd: 9 });
  const fr = timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.15 }, { R: "open", L: "open", Rpos: push, Lpos: pushL, secs: 0.3 }]);
  for (const f of fr) g.feed(f);
  g.setMenu(true); g.setMenu(false); g.tune({ lanceCd: 0 });
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.2 }], { t0: fr.at(-1).t + 33 })) g.feed(f);
  assert.equal(ev.filter(e => e.type === "cast" && e.skill === "lance").length, 0);
});

test("牧師（第11輪）：合十 0.35 秒才開始推仍是聖光矛；推不夠遠取消，不改放聖光環", () => {
  const ramp = (d, k) => u => ({ cx: 0.5 + d, cy: 0.5, s: 0.18 * (1 + k * u) });
  const late = run(timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.35 }, { R: "open", L: "open", Rpos: ramp(0, 0.5), Lpos: ramp(0.015, 0.5), secs: 0.45 }, { R: "open", L: "open", secs: 0.4 }]), { classId: "priest" });
  assert.deepEqual(late.casts.map(c => c.skill), ["lance"], "晚推");
  const short = run(timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.2 }, { R: "open", L: "open", Rpos: ramp(0, 0.2), Lpos: ramp(0.015, 0.2), secs: 0.3 }, { R: "open", L: "open", Rpos: ramp(0, 0.2).bind(null, 1), Lpos: () => ({ cx: 0.515, cy: 0.5, s: 0.18 * 1.2 }), secs: 1.0 }, { R: "open", L: "open", secs: 0.4 }]), { classId: "priest" });
  assert.equal(short.casts.length, 0, "推到 1.2 倍不放任何招");
});

test("牧師（第11輪）：卡片把合十時間縮到 0.12 秒時，合十 0.2 秒後推仍是聖光矛", () => {
  const ramp = (d) => u => ({ cx: 0.5 + d, cy: 0.5, s: 0.18 * (1 + 0.5 * u) });
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest" });
  g.tune({ holdTime: 0.12 });
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.2 }, { R: "open", L: "open", Rpos: ramp(0), Lpos: ramp(0.015), secs: 0.4 }, { R: "open", L: "open", secs: 0.4 }])) g.feed(f);
  assert.deepEqual(ev.filter(e => e.type === "cast").map(e => e.skill), ["lance"]);
});

test("牧師（第11輪複審）：每手 2% 大小雜訊下，站著合十＝聖光環、慢推＝聖光矛、推到 1.2 倍不放；手勢調正 7% 不會被當成推", () => {
  const gauss = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  const trial = (seed, sizeAt, secs) => {
    const r = rng(seed * 31 + 5), ev = [], n = Math.round(secs * 30); let iR = 0, iL = 0;
    const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest" });
    const Rp = () => ({ cx: 0.5, cy: 0.5, s: 0.18 * sizeAt(iR++ / 30) * (1 + 0.02 * gauss(r)) }), Lp = () => ({ cx: 0.515, cy: 0.5, s: 0.18 * sizeAt(iL++ / 30) * (1 + 0.02 * gauss(r)) });
    for (const f of timeline([{ R: "open", L: "open", Rpos: Rp, Lpos: Lp, secs }, { R: "open", L: "open", secs: 0.4 }], { seed })) g.feed(f);
    return ev.filter(e => e.type === "cast").map(e => e.skill)[0] || "none";
  };
  const count = (fn, secs) => { const c = {}; for (let s = 1; s <= 40; s++) { const k = trial(s, fn, secs); c[k] = (c[k] || 0) + 1; } return c; };
  assert.equal(count(() => 1, 1.2).holy, 40, "站著");
  assert.ok((count(t => 1 + 0.3 * Math.min(1, Math.max(0, (t - 0.2) / 0.6)), 1.2).lance || 0) >= 39, "慢推 1.3 倍");
  assert.ok((count(t => 1 + 0.2 * Math.min(1, Math.max(0, (t - 0.2) / 0.3)), 1.2).lance || 0) <= 1, "推到 1.2 倍停住");
  assert.equal(count(t => 1 - 0.07 * Math.max(0, 1 - t / 0.2), 1.2).holy, 40, "手勢調正");
});

test("牧師（第11輪）：暫停恢復時雙手正合十，恢復後繼續合十仍會放聖光環（不被選單保留手勢擋住）", () => {
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "priest" });
  const a = timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.2 }]);
  for (const f of a) g.feed(f);
  g.setMenu(true);
  const b = timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 0.3 }], { t0: a.at(-1).t + 33 });
  for (const f of b) g.feed(f);
  g.setMenu(false);
  for (const f of timeline([{ R: "open", L: "open", Rpos: PR, Lpos: PL, secs: 1.0 }], { t0: b.at(-1).t + 33 })) g.feed(f);
  assert.deepEqual(ev.filter(e => e.type === "cast").map(e => e.skill), ["holy"]);
});

// ---------------------------------------------------------------- 第 12 輪：大招握拳
test("大招：魔劍士握拳 2.8 秒放次元斷界；中間掉 0.2 秒手不會歸零", () => {
  const a = run(timeline([{ R: "open", secs: 0.3 }, { R: "fist", secs: 2.8 }, { R: "open", secs: 0.3 }]), { classId: "sword" });
  assert.equal(a.casts.filter(c => c.skill === "dimension_sever").length, 1);
  const b = run(timeline([{ R: "open", secs: 0.3 }, { R: "fist", secs: 1.4 }, { R: null, secs: 0.2 }, { R: "fist", secs: 1.3 }, { R: "open", secs: 0.3 }]), { classId: "sword" });
  assert.equal(b.casts.filter(c => c.skill === "dimension_sever").length, 1);
});

test("大招：能量不夠時握滿不送施放，改發 ultnotready；握 1.6 秒就放開會提示", () => {
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "archer" });
  g.tune({ ultReady: false });
  for (const f of timeline([{ R: "open", secs: 0.3 }, { R: "fist", secs: 2.8 }, { R: "open", secs: 0.3 }])) g.feed(f);
  assert.equal(ev.filter(e => e.type === "cast" && e.skill === "sun_arrow").length, 0);
  assert.equal(ev.filter(e => e.type === "ultnotready").length, 1);
  const s = run(timeline([{ R: "open", secs: 0.3 }, { R: "fist", secs: 1.6 }, { R: "open", secs: 0.5 }]), { classId: "archer" });
  assert.ok(s.of("hint").some(h => /握拳中斷/.test(h.text)));
});

test("大招：短暫握拳 0.3 秒不顯示大招進度", () => {
  const s = run(timeline([{ R: "open", secs: 0.3 }, { R: "fist", secs: 0.3 }, { R: "open", secs: 0.3 }]), { classId: "sword" });
  assert.equal(s.of("charge").filter(c => c.skill === "ult" && c.power > 0).length, 0);
});

test("大招（第 13 輪）：飛賊拇指壓食指的握拳也能放大招；追丟 0.3 秒、閃 3 幀比讚不中斷", () => {
  const a = run(timeline([{ R: "open", secs: 0.3 }, { R: "fistLow", secs: 3.8 }, { R: "open", secs: 0.3 }]), { classId: "rogue" });
  assert.equal(a.casts.filter(c => c.skill === "booger_barrage").length, 1);
  const b = run(timeline([{ R: "open", secs: 0.3 }, { R: "fist", secs: 1.2 }, { R: null, secs: 0.3 }, { R: "fist", secs: 1.5 }, { R: "open", secs: 0.3 }]), { classId: "sword" });
  assert.equal(b.casts.filter(c => c.skill === "dimension_sever").length, 1);
  const c = run(timeline([{ R: "open", secs: 0.3 }, { R: "fist", secs: 1.2 }, { R: "thumbup", secs: 0.1 }, { R: "fist", secs: 1.5 }, { R: "open", secs: 0.3 }]), { classId: "sword" });
  assert.equal(c.casts.filter(x => x.skill === "dimension_sever").length, 1);
});

test("大招（第 13 輪）：握拳到一半進選單，進度環歸零", () => {
  const ev = [];
  const g = createGestureInput({ onCommand: c => ev.push(c), storage: memStore(), classId: "sword" });
  const fr = timeline([{ R: "open", secs: 0.3 }, { R: "fist", secs: 1.2 }]);
  for (const f of fr) g.feed(f);
  g.setMenu(true);
  const last = ev.filter(e => e.type === "charge" && e.skill === "ult").at(-1);
  assert.equal(last.power, 0);
});

test("大招（第 14 輪）：飛賊上膛等 2.9 秒再放開，不會誤放鼻屎流星雨", () => {
  const a = run(timeline([{ R: "open", secs: 0.3 }, { R: "fistLow", secs: 2.9 }, { R: "open", secs: 0.3 }]), { classId: "rogue" });
  assert.equal(a.casts.filter(c => c.skill === "booger_barrage").length, 0);
});

test("大招（第 17 輪）：飛賊快速握拳時拇指擦過食指 0.1 秒，不算上膛，環照常 0.4 秒出現", () => {
  const a = run(timeline([{ R: "open", secs: 0.3 }, { R: "fistLow", secs: 0.1 }, { R: "fist", secs: 1.0 }]), { classId: "rogue" });
  assert.ok(a.of("charge").some(c => c.skill === "ult" && c.power > 0));
});

test("大招（第 17 輪）：飛賊上膛 1.8 秒後彈失敗，環不會閃出來", () => {
  const a = run(timeline([{ R: "open", secs: 0.3 }, { R: "fistLow", secs: 1.8 }, { R: "open", secs: 0.5 }]), { classId: "rogue" });
  assert.equal(a.of("charge").filter(c => c.skill === "ult" && c.power > 0).length, 0);
});
