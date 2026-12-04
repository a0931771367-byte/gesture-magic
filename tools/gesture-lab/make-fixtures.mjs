// 產生示範手勢錄影檔（合成手），放在 tools/gesture-lab/fixtures/。
// 用途：沒有攝影機也能在手勢實驗室重播、測試部當回歸測試的輸入。
//   node tools/gesture-lab/make-fixtures.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { timeline, alongPolygon } from "../../tests/gesture/synth.js";
import { Recorder } from "../../src/gesture/sources.js";

const out = join(dirname(fileURLToPath(import.meta.url)), "fixtures");
mkdirSync(out, { recursive: true });
const tri = [[0.5, 0.42], [0.65, 0.78], [0.35, 0.78]];
const sweep = (x0, x1, y = 0.45) => u => ({ cx: x0 + (x1 - x0) * u, cy: y + u * 0.12 });
const push = u => ({ cx: 0.45, cy: 0.5, s: 0.18 + u * 0.08 });

const FIX = {
  "mage-all-spells": {
    classId: "mage", expect: ["fire", "lightning", "wind", "ice", "meteor"],
    steps: [
      { R: "open", secs: 0.5 },
      { R: "two", secs: 0.6 }, { R: "fist", secs: 0.6 }, { R: "open", secs: 0.6 },
      { R: "two", secs: 0.6 }, { R: "point", secs: 0.6 }, { R: "open", secs: 0.6 },
      { R: "two", secs: 0.6 }, { R: "thumbup", secs: 0.6 }, { R: "open", secs: 0.6 },
      { R: "two", secs: 0.6 }, { R: "pinch", secs: 1.6, Rpos: alongPolygon(tri) }, { R: "open", secs: 0.6 },
      { R: "two", secs: 0.6 }, { R: "fist", secs: 0.5 }, { R: "point", secs: 0.5 }, { R: "thumbup", secs: 0.5 }, { R: "open", secs: 0.8 },
    ],
  },
  "sword-rift": {
    classId: "sword", expect: ["rift", "rift"],
    steps: [
      { R: "open", secs: 0.5 }, { R: "pinch", secs: 0.7, Rpos: sweep(0.25, 0.65) }, { R: "open", secs: 0.6, Rpos: push },
      { R: "open", secs: 0.5 }, { R: "pinch", secs: 0.7, Rpos: sweep(0.6, 0.3, 0.35) }, { R: "open", secs: 1.0 },
    ],
  },
  "rogue-flicks": {
    classId: "rogue", expect: ["booger", "booger", "booger"],
    steps: [0, 1, 2].flatMap(() => [{ R: "fist", secs: 0.3 }, { R: "flickLoad", secs: 0.3 }, { R: "flickRelease", secs: 0.3 }]),
    blend: 0.04,
  },
  "archer-draws": {
    classId: "archer", expect: ["arrow", "arrow"],
    steps: [
      { R: "open", secs: 0.4 }, { R: "pinch", secs: 0.6 }, { R: "open", secs: 0.5 },
      { R: "pinch", secs: 1.5 }, { R: "open", secs: 0.6 },
    ],
  },
  "move-proto": {
    classId: "mage", expect: [], moveMode: "proto",
    steps: [
      { L: "open", secs: 0.4 }, { L: "point", secs: 1.5 }, { L: "two", secs: 1.0 },
      { L: "fist", secs: 0.5, Lpos: () => ({ cx: 0.7, cy: 0.55 }) }, { L: "fist", secs: 1.2, Lpos: u => ({ cx: 0.7 - u * 0.12, cy: 0.55 }) },
      { L: "open", secs: 0.4 }, { L: "thumbup", secs: 0.6 }, { L: "open", secs: 0.4 },
    ],
  },
  "move-and-cast": {
    classId: "mage", expect: ["fire", "lightning"],
    steps: [
      { L: "point", R: "open", secs: 0.5 }, { L: "point", R: "two", secs: 0.6 }, { L: "point", R: "fist", secs: 0.6 }, { L: "point", R: "open", secs: 0.5 },
      { L: "fist", R: "two", secs: 0.6, Lpos: u => ({ cx: 0.7 + u * 0.1, cy: 0.55 }) }, { L: "fist", R: "point", secs: 0.6, Lpos: () => ({ cx: 0.8, cy: 0.55 }) }, { L: "open", R: "open", secs: 0.6 },
    ],
  },
};

for (const [name, f] of Object.entries(FIX)) {
  const frames = timeline(f.steps, { jitter: 0.003, blend: f.blend ?? 0.1, seed: name.length });
  const rec = new Recorder();
  rec.start(frames[0].t);
  frames.forEach(fr => rec.push(fr));
  const json = rec.stop({ name, classId: f.classId, moveMode: f.moveMode || "proto", expect: f.expect, synthetic: true });
  writeFileSync(join(out, name + ".json"), JSON.stringify(json));
  console.log(name, json.frames.length, "frames");
}
writeFileSync(join(out, "index.json"), JSON.stringify(Object.keys(FIX)));
