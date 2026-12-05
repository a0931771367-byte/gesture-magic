// 劇情部：用 waves.json 的排程時間，模擬 HUD 提示佇列（突襲、精英、事件、魔王前寶箱、魔王台詞）。
// node tools/story-toast-sim.mjs → 每關的丟失數、存活警告最大延遲
import fs from 'node:fs';
import { ToastQueue, eventToast, bossToast } from '../src/story/storyRuntime.js';
const R = (p) => JSON.parse(fs.readFileSync(new URL(`../public/data/${p}.json`, import.meta.url)));
const story = R('story'), waves = R('waves'), enemies = R('enemies');
const ename = (id) => (Array.isArray(enemies.enemies) ? enemies.enemies.find((e) => e.id === id) : enemies.enemies[id])?.name || id;
let totalLost = 0, worst = 0;
for (const [id, st] of Object.entries(waves.stages)) {
  const timeline = [];
  for (const e of st.events) {
    const t0 = Array.isArray(e.t) ? e.t[0] : e.t;
    if (e.surge) timeline.push({ t: t0, item: { text: '⚠️ 怪物大舉湧來！', priority: 3 }, surge: Array.isArray(e.t) ? e.t[1] - e.t[0] : 12 });
    else if (e.type === 'elite') timeline.push({ t: t0, item: { text: `⚠️ 精英：${ename(e.enemy)}`, priority: 3 } });
    else if (e.type === 'event') { const x = eventToast(story, e.kind, { duration: e.duration ?? { altar: 40, merchant: 25 }[e.kind] }); if (x) timeline.push({ t: t0, item: x }); }
    else if (e.type === 'chest') timeline.push({ t: t0, item: { text: '🎁 前方出現寶箱——魔王就要來了', sec: 3, priority: 2 } });
    else if (e.type === 'boss') timeline.push({ t: t0, boss: true, item: { ...bossToast(story, e.enemy, 'spawn'), delay: 2.7 } });
  }
  timeline.sort((a, b) => a.t - b.t);
  const q = new ToastQueue(); let surgeUntil = 0; const shown = new Map(); const pushedAt = new Map();
  let k = 0, n = 0;
  for (let t = 0; t <= 330; t = Math.round((t + 0.05) * 100) / 100) {
    while (k < timeline.length && timeline[k].t <= t) { const ev = timeline[k++]; if (ev.surge) surgeUntil = t + ev.surge; if (ev.boss) q.suspend(); const key = `${n++}`; const it = { ...ev.item, _k: key }; pushedAt.set(key, { t: t + (it.delay || 0), it }); q.push(it); }
    const s = q.update(0.05, { surge: t < surgeUntil });
    if (s && !shown.has(s._k)) shown.set(s._k, t);
    if (s?._k2 && !shown.has(s._k2)) shown.set(s._k2, t);
  }
  // 合併的提示：text 內含另一則的字也算出現
  const lost = [], delays = [];
  for (const [key, { t, it }] of pushedAt) {
    if (shown.has(key)) { if (it.priority >= 3) delays.push(shown.get(key) - t); continue; }
    lost.push(`${Math.round(t)}s ${it.text}`);
  }
  const mx = delays.length ? Math.max(...delays) : 0; worst = Math.max(worst, mx); totalLost += lost.length;
  console.log(`${id.padEnd(8)} 提示 ${pushedAt.size} 則｜丟失 ${lost.length}${lost.length ? '：' + lost.join('、') : ''}｜存活警告最大延遲 ${mx.toFixed(2)} 秒`);
}
console.log(`合計丟失 ${totalLost} 則，存活警告最大延遲 ${worst.toFixed(2)} 秒`);
