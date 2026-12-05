// 劇情部：用 waves.json 的排程時間，模擬 HUD 提示佇列。
// 除了排程（突襲、精英、事件、魔王前寶箱、魔王台詞），也加入實際流程：魔王登場 2.2 秒擋提示、
// 開寶箱內容（keep）、每 6–18 秒一次 1.5–4 秒的選卡（佇列時間停住並打斷顯示中的提示）、事件完成、祭壇回血、
// 魔王戰（出場前 0–2 秒開寶箱、每 8.5 秒召喚、30% 血狂暴大字、掉升級球）、隨機暫停（手勢雙手離開畫面）。
// 指標：警告／事件丟失、獎勵丟失、魔王台詞延遲（p95）、同一句 40 秒內重複。
// node tools/story-toast-sim.mjs [種子數=4]
import fs from 'node:fs';
import { ToastQueue, eventToast, bossToast } from '../src/story/storyRuntime.js';
const R = (p) => JSON.parse(fs.readFileSync(new URL(`../public/data/${p}.json`, import.meta.url)));
const story = R('story'), waves = R('waves'), enemies = R('enemies');
const ename = (id) => (Array.isArray(enemies.enemies) ? enemies.enemies.find((e) => e.id === id) : enemies.enemies[id])?.name || id;
const SEEDS = Number(process.argv[2] || 4);
let rs = 1; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const tot = { lost: 0, lostReward: 0, worst: 0, preboss: 0, pushed: 0, bossDelays: [], dup: 0, dangerDelays: [] };
for (const [id, st] of Object.entries(waves.stages)) {
  const row = { lost: 0, lostReward: 0, worst: 0, preboss: 0, n: 0, bossDelays: [], dup: 0 };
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
        else if (e.kind !== 'merchant') tl.push({ t: t0 + 15 + rnd() * 8, item: { text: '✅ 事件完成！掉落金寶箱', sec: 3, life: 20, reward: true } });
      } else if (e.type === 'chest') tl.push({ t: t0, item: { text: '🎁 前方出現寶箱——魔王就要來了', sec: 3, tag: 'preboss', noResume: true } });
      else if (e.type === 'boss') {
        bossT = t0; tl.push({ t: t0, boss: true, item: { ...bossToast(story, e.enemy, 'spawn'), delay: 2.2, bossLine: true } });
        tl.push({ t: t0 - rnd() * 2, item: { text: '🟨 金寶箱｜升級 光球 Lv3→4　+15 金幣', sec: 4, priority: 2, keep: true, reward: true } });
        for (let u = t0 + 6; u < t0 + 70; u += 8.5) tl.push({ t: u, item: { text: '👑 魔王召喚了手下！', sec: 1.8, dedupe: 'summon', chatty: true } });
        const en = bossToast(story, e.enemy, 'enrage'); if (en) tl.push({ t: t0 + 50 + rnd() * 30, item: { ...en, delay: 1.2, tag: 'enrage', bossLine: true } });   // 狂暴台詞（大字之後 1.2 秒）
        tl.push({ t: t0 + 25 + rnd() * 20, item: { text: '✨ 魔王掉落升級球！', sec: 2.5, life: 12, reward: true } });
      }
    }
    for (let t = 30 + rnd() * 10; t < 320; t += 22 + rnd() * 20) tl.push({ t, item: { text: '🟨 金寶箱｜升級 光球 Lv2→3　+15 金幣', sec: 4, priority: rnd() < 0.3 ? 2.6 : 2, keep: true, reward: true } });
    const choices = []; for (let t = 5 + rnd() * 6; t < 320; t += 6 + rnd() * 12) choices.push([t, t + 1.5 + rnd() * (rnd() < 0.15 ? 6 : 2.5)]);   // 偶爾 2 秒以上的暫停
    tl.sort((a, b) => a.t - b.t);
    const q = new ToastQueue(); let surgeUntil = 0, hold = 0, k = 0, n = 0, ci = 0, wasChoosing = false, gameT = 0;
    const shown = new Map(), pushed = new Map(), lastText = new Map();
    for (let t = 0; t <= 420; t = Math.round((t + 0.05) * 100) / 100) {
      while (ci < choices.length && choices[ci][1] < t) ci++;
      if (ci < choices.length && t >= choices[ci][0] && choices[ci][0] > t - 0.06 && gameT < hold) choices[ci] = [hold, hold + (choices[ci][1] - choices[ci][0])];   // 魔王登場 2.2 秒內不開選卡（sim.introHold）
      const choosing = ci < choices.length && t >= choices[ci][0] && t <= choices[ci][1];
      if (choosing && !wasChoosing) q.suspend();
      wasChoosing = choosing;
      if (!choosing) gameT += 0.05;   // 選卡時遊戲時間停住，排程事件不會發生
      while (k < tl.length && tl[k].t <= gameT) {
        const ev = tl[k++]; if (ev.surge) surgeUntil = gameT + ev.surge;
        if (ev.boss) { q.drop('preboss'); q.suspend(); hold = gameT + 2.2; }
        const key = `${n++}`; const it = { ...ev.item, _k: key }; pushed.set(key, { t: t + (it.delay || 0), qt: q.t + (it.delay || 0), it }); q.push(it);
      }
      const frozen = choosing;
      const s = q.update(frozen ? 0 : 0.05, { blocked: frozen || gameT < hold, surge: gameT < surgeUntil, onlyDanger: gameT < 14.7 });   // 第一次玩的開場字幕最長約 14.7 秒（1 句＋2 步教學＋補 1 句）：只出存活警告
      if (s && process.env.D && id === process.env.D && seed === Number(process.env.S || 1) && t > bossT - 3 && t < bossT + 20) console.log('   ', t.toFixed(2), 'qt', q.t.toFixed(2), s.priority, s.text, s.resumed ? '(補)' : '');
      if (s) { if (!s.resumed && !s.reward && s.priority < 3) { const lt = lastText.get(s.text); if (lt != null && q.t - lt < 40) { row.dup++; if (process.env.U) console.log('  重複', id, s.text); } lastText.set(s.text, q.t); } for (const kk of [s._k, s._k2]) if (kk && !shown.has(kk)) shown.set(kk, q.t); if (gameT > bossT && s.text.includes('魔王就要來了')) row.preboss++; }
    }
    for (const [key, { qt: t, t: wall, it }] of pushed) {
      row.n++;
      if (shown.has(key)) { if (it.priority >= 3) { row.worst = Math.max(row.worst, shown.get(key) - t); tot.dangerDelays.push(shown.get(key) - t); } if (it.bossLine) { row.bossDelays.push(shown.get(key) - t); if (process.env.B && shown.get(key) - t > 1) console.log('  魔王台詞晚', id, seed, (shown.get(key) - t).toFixed(2)); } continue; }
      if (it.chatty) continue;                       // 召喚提示 40 秒內只出一次，其餘故意不出
      if (it.tag === 'preboss') continue;            // 魔王出場後故意丟掉
      if (it.reward) { row.lostReward++; if (process.env.V) console.log('  獎勵丟失', seed, Math.round(wall), it.text); } else if ((it.priority ?? 2) > 1) { row.lost++; if (process.env.V) console.log('  丟失', seed, Math.round(wall), it.text); }
    }
  }
  const p95 = (a) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, Math.floor(b.length * 0.95))] : 0; };
  tot.bossDelays.push(...row.bossDelays); tot.dup += row.dup;
  tot.lost += row.lost; tot.lostReward += row.lostReward; tot.worst = Math.max(tot.worst, row.worst); tot.preboss += row.preboss; tot.pushed += row.n;
  console.log(`${id.padEnd(8)} ${SEEDS} 局 ${row.n} 則｜警告／事件丟失 ${row.lost}｜獎勵回饋丟失 ${row.lostReward}｜魔王出場後還出「魔王就要來了」${row.preboss}｜存活警告最慢 ${row.worst.toFixed(2)} 秒｜魔王台詞延遲 p95 ${p95(row.bossDelays).toFixed(2)} 秒｜40 秒內重複 ${row.dup}`);
}
console.log(`合計 ${tot.pushed} 則：警告／事件丟失 ${tot.lost}、獎勵回饋丟失 ${tot.lostReward}、魔王就要來了誤出 ${tot.preboss}、存活警告 p95 ${(() => { const b = [...tot.dangerDelays].sort((x, y) => x - y); return (b[Math.floor(b.length * 0.95)] || 0).toFixed(2); })()} 秒／最慢 ${tot.worst.toFixed(2)} 秒、魔王台詞延遲 p95 ${(() => { const b = [...tot.bossDelays].sort((x, y) => x - y); return (b[Math.floor(b.length * 0.95)] || 0).toFixed(2); })()} 秒（遊戲時間，從大字結束起算）、40 秒內重複 ${tot.dup}`);
