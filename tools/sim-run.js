// 無畫面跑完整局：node tools/sim-run.js [classId] [stageId] [seed]
// 印出結果、升級時間點、最長「沒事做」間隔，給設計部調數值、測試部做回歸。
import { readFileSync } from 'node:fs';
import { loadData } from '../src/data/loader.js';
import { Sim } from '../src/sim/sim.js';
import { createBot } from '../src/sim/bot.js';

const [classId = 'mage', stageId = 'prologue', seed = '1'] = process.argv.slice(2);
const dir = new URL('../public/data/', import.meta.url);
const data = await loadData('', async (n) => JSON.parse(readFileSync(new URL(`${n}.json`, dir), 'utf8')));
export function runOnce(data, { classId, stageId, seed, maxTime = 600 }) {
  const sim = new Sim({ data, classId, stageId, seed });
  const bot = createBot(sim);
  const dt = 1 / 60;
  let steps = 0;
  while (sim.state !== 'ended' && sim.time < maxTime && steps < maxTime * 60 * 2) {
    steps++;
    const { move, cmds } = bot.think(dt);
    for (const c of cmds) {
      if (c.type === 'choose') sim.choose(c.index);
      else if (c.type === 'cast') sim.cast(c.skill, c);
    }
    sim.update(dt, move);
  }
  return sim;
}
const t0 = performance.now();
const sim = runOnce(data, { classId, stageId, seed: Number(seed) });
const r = sim.result || { victory: false, time: sim.time, note: 'timeout' };
console.log(JSON.stringify({ ...r, levelTimes: r.levelTimes?.map((t) => Math.round(t)), cpuMs: Math.round(performance.now() - t0), hpLeft: Math.round(sim.player.hp) }, null, 1));
