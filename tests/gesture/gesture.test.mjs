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
test("法師：🤞 → ✊ → ✋ 施放火球", () => {
  const { casts } = run(timeline([
    { R: "open", secs: 0.3 }, { R: "two", secs: 0.5 }, { R: "fist", secs: 0.5 }, { R: "open", secs: 0.3 },
  ]));
  assert.equal(casts.length, 1);
  assert.equal(casts[0].skill, "fire");
  assert.ok(casts[0].aim && casts[0].aim.x >= 0 && casts[0].aim.x <= 1);
});

test("法師：落雷、風刃、隕石三連印", () => {
  for (const [seq, id] of [[["point"], "lightning"], [["thumbup"], "wind"], [["fist", "point", "thumbup"], "meteor"]]) {
    const { casts } = run(timeline([{ R: "two", secs: 0.5 }, ...seq.map(s => ({ R: s, secs: 0.45 })), { R: "open", secs: 0.3 }]));
    assert.deepEqual(casts.map(c => c.skill), [id], id);
  }
});

test("法師：👌 在空中畫三角形 → 冰牆，落點在三角形中心", () => {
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

test("法師：畫歪的線不是三角形，會提示失敗且不施放", () => {
  const { casts, of } = run(timeline([
    { R: "two", secs: 0.5 },
    { R: "pinch", secs: 0.8, Rpos: u => ({ cx: 0.3 + u * 0.4, cy: 0.5 }) },
    { R: "open", secs: 0.4 },
  ]));
  assert.equal(casts.length, 0);
  assert.ok(of("hint").some(h => h.level === "fail"));
});

test("法師：沒預備直接 ✊ → ✋ 不會施放；結印太慢會中斷", () => {
  assert.equal(run(timeline([{ R: "fist", secs: 0.6 }, { R: "open", secs: 0.5 }])).casts.length, 0);
  const slow = run(timeline([{ R: "two", secs: 0.5 }, { R: null, secs: 2.8 }, { R: "fist", secs: 0.5 }, { R: "open", secs: 0.4 }]));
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

test("選卡畫面：比 2 停 1 秒 = choose 2，只送一次", () => {
  const events = [];
  const g = createGestureInput({ onCommand: c => events.push(c), storage: memStore() });
  g.setMenu(true);
  for (const f of timeline([{ L: "two", secs: 1.6 }])) g.feed(f);
  const ch = events.filter(e => e.type === "choose");
  assert.deepEqual(ch.map(c => c.index), [2]);
  assert.ok(events.some(e => e.type === "choosing" && e.progress > 0.5));
  assert.equal(events.filter(e => e.type === "move").at(-1).forward, 0);
});

// ---------------------------------------------------------------- 錄製回放
test("錄下來的手勢重播，產生一樣的指令", () => {
  const frames = timeline([{ R: "two", secs: 0.5 }, { R: "point", secs: 0.5 }, { R: "open", secs: 0.3 }, { L: "point", secs: 0.6 }]);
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
