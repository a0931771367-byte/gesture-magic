// 截圖／錄影小工具（測試部、審查部用）：
//   node tools/capture.mjs "<網址參數>" <輸出.png> [等待毫秒] [--video 資料夾] [--eval "JS"]
// 先 npm run build 並在另一個終端機跑 npx vite preview --port 4173
import { chromium } from '@playwright/test';
const [q = '', out = 'shot.png', wait = '4000', ...rest] = process.argv.slice(2);
const opt = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : null; };
const b = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, ...(opt('--video') ? { recordVideo: { dir: opt('--video'), size: { width: 1280, height: 720 } } } : {}) });
const p = await ctx.newPage();
const logs = [];
p.on('console', (m) => m.type() === 'error' && logs.push('console.error: ' + m.text()));
p.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
await p.goto('http://localhost:4173/' + q);
if (opt('--eval')) { await p.waitForTimeout(1500); console.log('eval →', JSON.stringify(await p.evaluate(opt('--eval')))); }
await p.waitForTimeout(Number(wait));
await p.screenshot({ path: out });
const info = await p.evaluate(() => { const g = window.__game; return g?.sim ? { time: +g.sim.time.toFixed(1), state: g.sim.state, enemies: g.sim.enemies.count, level: g.sim.player.level, hp: Math.round(g.sim.player.hp), kills: g.sim.player.kills, perf: g.perf.report(), view: g.view.info(), result: window.__lastResult || null } : null; });
console.log(JSON.stringify(info));
if (logs.length) console.log(logs.join('\n'));
await ctx.close(); await b.close();
