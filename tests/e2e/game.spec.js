import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => { throw e; });
  await page.addInitScript(() => localStorage.clear());
});

test('城鎮 → 鍵盤開局：WASD 移動、左鍵施法、升級用數字鍵選卡、Esc 暫停', async ({ page }) => {
  await page.goto('./?seed=7');
  await page.getByRole('button', { name: /開始（鍵盤滑鼠）/ }).click();
  await page.waitForFunction(() => window.__game.sim?.state === 'playing');
  const z0 = await page.evaluate(() => window.__game.sim.player.z);
  await page.keyboard.down('w'); await page.waitForTimeout(800); await page.keyboard.up('w');
  expect(await page.evaluate(() => window.__game.sim.player.z)).toBeLessThan(z0 - 1);
  await page.keyboard.press('2');
  await page.mouse.click(640, 330);
  await expect.poll(() => page.evaluate(() => window.__game.sim.stats.casts)).toBeGreaterThan(0);
  await page.evaluate(() => { const s = window.__game.sim; s.dropGem(s.player.x, s.player.z, 50); });
  await expect(page.locator('.levelup')).toBeVisible();
  await page.waitForTimeout(400);
  await page.keyboard.press('1');
  await expect.poll(() => page.evaluate(() => window.__game.sim.cards.owned.size)).toBeGreaterThan(0);
  while (await page.evaluate(() => window.__game.sim.state === 'levelup')) { await page.waitForTimeout(400); await page.keyboard.press('1'); }
  await page.keyboard.press('Escape');
  await expect(page.locator('.pause')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect.poll(() => page.evaluate(() => window.__game.sim.state)).toBe('playing');
});

test('整局自動遊玩（6 倍速）：打倒魔王 → 結算 → 金幣存進存檔', async ({ page }) => {
  await page.goto('./?autoplay=1&speed=6&seed=2');
  await expect(page.locator('.result')).toBeVisible({ timeout: 150_000 });
  const r = await page.evaluate(() => window.__lastResult);
  console.log('結果', JSON.stringify({ victory: r.victory, time: Math.round(r.time), kills: r.kills, level: r.level, perf: r.perf }));
  expect(r.victory).toBe(true);
  expect(r.time).toBeGreaterThan(200);
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('okokok.save')));
  expect(save.gold).toBe(r.gold);
});

test('效能：150 隻怪同時在場', async ({ page }) => {
  await page.goto('./?stress=150&seed=4');
  await page.waitForFunction(() => window.__game.sim?.enemies.count >= 140, null, { timeout: 30_000 });
  await page.waitForTimeout(5000);
  const info = await page.evaluate(() => ({ perf: window.__game.perf.report(), view: window.__game.view.info(), enemies: window.__game.sim.enemies.count }));
  console.log('效能', JSON.stringify(info));
  expect(info.enemies).toBeGreaterThanOrEqual(140);
  expect(info.view.calls).toBeLessThan(60);          // 怪物用實例化繪製，draw call 不隨怪物數量增加
  expect(info.view.triangles).toBeLessThan(40_000);
});
