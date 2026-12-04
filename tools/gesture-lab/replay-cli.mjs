// 手勢回放（命令列）：把錄影檔跑一遍，列出產生的指令與延遲。給測試部做回歸測試。
//   node tools/gesture-lab/replay-cli.mjs <錄影檔.json> [--class mage] [--move proto] [--json]
// 錄影檔有 expect 欄位時會比對，不符就 exit 1。
import { readFileSync } from "node:fs";
import { createGestureInput } from "../../src/gesture/index.js";

const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith("--") && !args[args.indexOf(a) - 1]?.startsWith("--"));
const opt = k => { const i = args.indexOf("--" + k); return i >= 0 ? args[i + 1] : null; };
if (!file) { console.error("用法：node tools/gesture-lab/replay-cli.mjs <錄影檔.json> [--class mage] [--move proto] [--json]"); process.exit(2); }

const rec = JSON.parse(readFileSync(file, "utf8"));
const classId = opt("class") || rec.classId || "mage";
const events = [];
const g = createGestureInput({ onCommand: c => events.push(c), classId, moveMode: opt("move") || rec.moveMode || "proto", storage: null });
const t0 = performance.now();
for (const f of rec.frames) g.feed({ t: f.t, hands: f.hands });
const ms = performance.now() - t0;

const casts = events.filter(e => e.type === "cast");
const lat = casts.map(c => c.latencyMs).filter(v => v != null).sort((a, b) => a - b);
const moves = events.filter(e => e.type === "move");
const summary = {
  file, classId, frames: rec.frames.length, durationSec: +(rec.frames.at(-1).t / 1000).toFixed(2),
  processMsPerFrame: +(ms / rec.frames.length).toFixed(3),
  casts: casts.map(c => ({ t: c.t, skill: c.skill, power: c.power, latencyMs: c.latencyMs })),
  latency: lat.length ? { avg: Math.round(lat.reduce((a, b) => a + b, 0) / lat.length), max: lat.at(-1) } : null,
  others: events.filter(e => ["dodge", "interact", "pause", "resume", "choose"].includes(e.type)).map(e => e.type),
  moveForwardFrames: moves.filter(m => m.forward > 0).length, moveTurnFrames: moves.filter(m => m.turn !== 0).length,
};
let ok = true;
if (Array.isArray(rec.expect)) {
  const got = casts.map(c => c.skill);
  ok = JSON.stringify(got) === JSON.stringify(rec.expect);
  summary.expect = rec.expect; summary.pass = ok;
}
if (args.includes("--json")) console.log(JSON.stringify(summary, null, 2));
else {
  console.log(`${file}  職業 ${classId}  ${summary.frames} 幀 / ${summary.durationSec} 秒  處理 ${summary.processMsPerFrame} ms/幀`);
  for (const c of summary.casts) console.log(`  ${String(c.t).padStart(6)}ms  ${c.skill}${c.power != null ? ` power=${c.power.toFixed(2)}` : ""}  延遲 ${c.latencyMs}ms`);
  if (summary.others.length) console.log("  其他：" + summary.others.join("、"));
  if (summary.latency) console.log(`  延遲 平均 ${summary.latency.avg}ms、最大 ${summary.latency.max}ms`);
  if ("pass" in summary) console.log(ok ? "  ✓ 符合預期" : `  ✗ 預期 ${rec.expect.join(",")}，實際 ${casts.map(c => c.skill).join(",")}`);
}
process.exit(ok ? 0 : 1);
