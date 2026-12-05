// 劇情部：用 waves.json 的排程時間，模擬 HUD 提示佇列。
// 除了排程（突襲、精英、事件、魔王前寶箱、魔王台詞），也加入實際流程：魔王登場 2.2 秒擋提示、
// 開寶箱內容（keep）、每 6–18 秒一次 1.5–4 秒的選卡（佇列時間停住並打斷顯示中的提示）、事件完成、祭壇回血。
// node tools/story-toast-sim.mjs [種子數=4]
import fs from 'node:fs';
import { ToastQueue, eventToast, bossToast } from '../src/story/storyRuntime.js';
const R = (p) => JSON.parse(fs.readFileSync(new URL(`../public/data/${p}.json`, import.meta.url)));
const story = R('story'), waves = R('waves'), enemies = R('enemies');
const ename = (id) => (Array.isArray(enemies.enemies) ? enemies.enemies.find((e) => e.id === id) : enemies.enemies[id])?.name || id;
const SEEDS = Number(process.argv[2] || 4);
let rs = 1; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const tot = { lost: 0, lostReward: 0, worst: 0, preboss: 0, pushed: 0 };
for (const [id, st] of Object.entries(waves.stages)) {
  const row = { lost: 0, lostReward: 0, worst: 0, preboss: 0, n: 0 };
  for (let seed = 1; seed <= SEEDS; seed++) {
    rs = seed * 7919;
    const tl = [];
    let bossT = Infinity;
    for (const e of st.events) {
      const t0 = Array.isArray(e.t) ? e.t[0] : e.t;
      if (e.surge) tl.push({ t: t0, item: { text: '⚠️ 怪物大舉湧來！', priority: 3 }, surge: Array.isArray(e.t) ? e.t[1] - e.t[0] : 12 });
      else if (e.type === 'elite') tl.push({ t: t0, item: /^treasure_imp/.test(e.enemy) ? { text: `💰 ${ename(e.enemy)}！打倒它掉寶箱`, priority: 2, life: 15 } : { text: `⚠️ 精英：${ename(e.enemy)}`, priority: 3 } });
      else if (e.type === 'event') {
        const x = eventToast(story, e.kind, { duration: e.duration ?? { altar: 40, merchant: 25 }[e.kind] }); if (x) tl.push({ t: t0, item: x });
        if (e.kind === 'altar') tl.push({ t: t0 + 6 + rnd() * 10, item: { text: '💚 祭壇回復 20 生命', life: 12, reward: true } });
        else if (e.kind !== 'merchant') tl.push({ t: t0 + 15 + rnd() * 8, item: { text: '✅ 事件完成！掉落金寶箱', sec: 3, life: 12, reward: true } });
      } else if (e.type === 'chest') tl.push({ t: t0, item: { text: '🎁 前方出現寶箱——魔王就要來了', sec: 3, tag: 'preboss', noResume: true } });
      else if (e.type === 'boss') { bossT = t0; tl.push({ t: t0, boss: true, item: { ...bossToast(story, e.enemy, 'spawn'), delay: 2.7 } }); }
    }
    for (let t = 30 + rnd() * 10; t < 320; t += 22 + rnd() * 20) tl.push({ t, item: { text: '🟨 金寶箱｜升級 光球 Lv2→3　+15 金幣', sec: 4, priority: rnd() < 0.3 ? 2.6 : 2, keep: true, reward: true } });
    const choices = []; for (let t = 5 + rnd() * 6; t < 320; t += 6 + rnd() * 12) choices.push([t, t + 1.5 + rnd() * 2.5]);
    tl.sort((a, b) => a.t - b.t);
    const q = new ToastQueue(); let surgeUntil = 0, hold = 0, k = 0, n = 0, ci = 0, wasChoosing = false;
    const shown = new Map(), pushed = new Map();
    for (let t = 0; t <= 330; t = Math.round((t + 0.05) * 100) / 100) {
      while (ci < choices.length && choices[ci][1] < t) ci++;
      const choosing = ci < choices.length && t >= choices[ci][0] && t <= choices[ci][1];
      if (choosing && !wasChoosing) q.suspend();
      wasChoosing = choosing;
      while (k < tl.length && tl[k].t <= t) {
        const ev = tl[k++]; if (ev.surge) surgeUntil = t + ev.surge;
        if (ev.boss) { q.drop('preboss'); q.suspend(); hold = t + 2.2; }
        const key = `${n++}`; const it = { ...ev.item, _k: key }; pushed.set(key, { t: t + (it.delay || 0), qt: q.t + (it.delay || 0), it }); q.push(it);
      }
      const frozen = choosing;
      const s = q.update(frozen ? 0 : 0.05, { blocked: frozen || t < hold, surge: t < surgeUntil });
      if (s) { for (const kk of [s._k, s._k2]) if (kk && !shown.has(kk)) shown.set(kk, q.t); if (t > bossT && s.text.includes('魔王就要來了')) row.preboss++; }
    }
    for (const [key, { qt: t, t: wall, it }] of pushed) {
      row.n++;
      if (shown.has(key)) { if (it.priority >= 3) row.worst = Math.max(row.worst, shown.get(key) - t); continue; }
      if (it.tag === 'preboss') continue;            // 魔王出場後故意丟掉
      if (it.reward) row.lostReward++; else if ((it.priority ?? 2) > 1) { row.lost++; if (process.env.V) console.log('  丟失', seed, Math.round(wall), it.text); }
    }
  }
  tot.lost += row.lost; tot.lostReward += row.lostReward; tot.worst = Math.max(tot.worst, row.worst); tot.preboss += row.preboss; tot.pushed += row.n;
  console.log(`${id.padEnd(8)} ${SEEDS} 局 ${row.n} 則｜警告／事件丟失 ${row.lost}｜獎勵回饋丟失 ${row.lostReward}｜魔王出場後還出「魔王就要來了」${row.preboss}｜存活警告最慢 ${row.worst.toFixed(2)} 秒（遊戲時間）`);
}
console.log(`合計 ${tot.pushed} 則：警告／事件丟失 ${tot.lost}、獎勵回饋丟失 ${tot.lostReward}、魔王就要來了誤出 ${tot.preboss}、存活警告最慢 ${tot.worst.toFixed(2)} 秒`);
