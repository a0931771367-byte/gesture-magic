// 手勢回放（命令列）：把錄影檔跑一遍，列出產生的指令與延遲。給測試部做回歸測試。
//   node tools/gesture-lab/replay-cli.mjs <錄影檔.json> [--class mage] [--move proto] [--json]
// 錄影檔有 expect 欄位時會比對，不符就 exit 1。
// 錄影檔有 marks（實驗室錄製時按空白鍵標記「這裡我想出招」）時，算命中率與誤放次數：
//   標記前 0.3 秒到後 1.5 秒內有出招＝命中；沒對到任何標記的出招＝誤放。命中率 < 90% 或有誤放就 exit 1。
// --reassign：用錄到的 MediaPipe 原始偵測（dets）重新跑左右手分配，測 HandAssigner。
import { readFileSync } from "node:fs";
import { createGestureInput, HandAssigner } from "../../src/gesture/index.js";

const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith("--") && !args[args.indexOf(a) - 1]?.startsWith("--"));
const opt = k => { const i = args.indexOf("--" + k); return i >= 0 ? args[i + 1] : null; };
if (!file) { console.error("用法：node tools/gesture-lab/replay-cli.mjs <錄影檔.json> [--class mage] [--move proto] [--json]"); process.exit(2); }

const rec = JSON.parse(readFileSync(file, "utf8"));
// 用 glob 一次跑整個 fixtures 資料夾時會連 index.json 一起傳進來：不是錄影檔就跳過
if (!Array.isArray(rec?.frames)) { console.log(`略過 ${file}：不是錄影檔（沒有 frames）`); process.exit(0); }
const classId = opt("class") || rec.classId || "mage";
const events = [];
const g = createGestureInput({ onCommand: c => events.push(c), classId, moveMode: opt("move") || rec.moveMode || "proto", storage: null });
const t0 = performance.now();
const asg = args.includes("--reassign") ? new HandAssigner() : null;
for (const f of rec.frames) g.feed({ t: f.t, detectMs: f.detectMs, hands: asg && f.dets ? asg.assign(f.dets, f.t) : f.hands });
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
if (Array.isArray(rec.marks) && rec.marks.length) {
  const used = new Set();
  let hit = 0;
  for (const m of rec.marks) {
    const i = casts.findIndex((c, k) => !used.has(k) && c.t - rec.frames[0].t >= m.t - 300 && c.t - rec.frames[0].t <= m.t + 1500);
    if (i >= 0) { used.add(i); hit++; }
  }
  summary.marks = { total: rec.marks.length, hit, rate: +(hit / rec.marks.length).toFixed(2), extra: casts.length - used.size };
  ok = ok && summary.marks.rate >= 0.9 && summary.marks.extra === 0;
  summary.pass = ok;
}
if (args.includes("--json")) console.log(JSON.stringify(summary, null, 2));
else {
  console.log(`${file}  職業 ${classId}  ${summary.frames} 幀 / ${summary.durationSec} 秒  處理 ${summary.processMsPerFrame} ms/幀`);
  for (const c of summary.casts) console.log(`  ${String(c.t).padStart(6)}ms  ${c.skill}${c.power != null ? ` power=${c.power.toFixed(2)}` : ""}  延遲 ${c.latencyMs}ms`);
  if (summary.others.length) console.log("  其他：" + summary.others.join("、"));
  if (summary.latency) console.log(`  延遲 平均 ${summary.latency.avg}ms、最大 ${summary.latency.max}ms`);
  if (summary.marks) console.log(`  標記 ${summary.marks.total} 次，命中 ${summary.marks.hit}（${Math.round(summary.marks.rate * 100)}%），誤放 ${summary.marks.extra} 次`);
  if ("pass" in summary) console.log(ok ? "  ✓ 符合預期" : rec.expect ? `  ✗ 預期 ${rec.expect.join(",")}，實際 ${casts.map(c => c.skill).join(",")}` : "  ✗ 命中率不到 90% 或有誤放");
}
process.exit(ok ? 0 : 1);
