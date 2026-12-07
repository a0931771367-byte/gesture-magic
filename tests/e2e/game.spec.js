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
  await expect(page.locator('#hud')).toHaveClass(/choosing/);          // 選卡時戰鬥資訊收起來
  await page.keyboard.press('1');                                         // 剛出現就按：被防誤觸鎖擋下
  expect(await page.evaluate(() => window.__game.sim.cards.owned.size)).toBe(0);
  await expect(page.locator('.cardpick.locked').first()).toBeVisible();   // 鎖定期看得到
  await page.waitForTimeout(700);
  await page.keyboard.press('1');
  await expect.poll(() => page.evaluate(() => window.__game.sim.cards.owned.size)).toBeGreaterThan(0);
  while (await page.evaluate(() => window.__game.sim.state === 'levelup')) { await page.waitForTimeout(700); await page.keyboard.press('1'); }
  await page.evaluate(() => { window.__game.sim.player.xp = 0; });   // 排隊中的升級清掉，避免連發測試途中又跳選卡
  await page.waitForTimeout(1600);
  while (await page.evaluate(() => window.__game.sim.state === 'levelup')) { await page.waitForTimeout(700); await page.keyboard.press('1'); }
  // 按住左鍵連續施法
  const c0 = await page.evaluate(() => window.__game.sim.stats.casts);
  await page.mouse.move(640, 330); await page.mouse.down(); await page.waitForTimeout(2500); await page.mouse.up();
  expect(await page.evaluate(() => window.__game.sim.stats.casts)).toBeGreaterThan(c0 + 1);
  // 右鍵拖曳轉向
  const y0 = await page.evaluate(() => window.__game.sim.player.yaw);
  await page.mouse.move(640, 360); await page.mouse.down({ button: 'right' }); await page.mouse.move(840, 360, { steps: 8 }); await page.mouse.up({ button: 'right' });
  expect(Math.abs(await page.evaluate(() => window.__game.sim.player.yaw) - y0)).toBeGreaterThan(0.3);
  await page.keyboard.press('Escape');
  await expect(page.locator('.pause')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect.poll(() => page.evaluate(() => window.__game.sim.state)).toBe('playing');
});

// 自動玩家在瀏覽器裡的出招時機跟 node 模擬不同（指令經過輸入層），結果不一定通關；
// 通關率由單元測試的 5 種子模擬把關，這裡驗證「整局跑得完、結算寫進存檔」。
test('整局自動遊玩（6 倍速）：跑完一局 → 結算 → 金幣存進存檔', async ({ page }) => {
  await page.goto('./?autoplay=1&speed=6&seed=2&lowfx=1');   // CI 軟體渲染：關泛光和 GPU 粒子避免逾時
  await expect(page.locator('.result')).toBeVisible({ timeout: 150_000 });
  const r = await page.evaluate(() => window.__lastResult);
  console.log('結果', JSON.stringify({ victory: r.victory, time: Math.round(r.time), kills: r.kills, level: r.level, perf: r.perf }));
  expect(r.time).toBeGreaterThan(120);
  expect(r.level).toBeGreaterThanOrEqual(10);
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('okokok.save')));
  expect(save.gold).toBe(r.gold + (r.victory ? r.firstClearGold : 0));
});

test('打倒魔王 → 勝利演出 → 結算有「下一關」→ 進下一關', async ({ page }) => {
  await page.goto('./?autostart=1&seed=3');
  await page.waitForFunction(() => window.__game.sim?.state === 'playing');
  await page.evaluate(() => { const s = window.__game.sim; const b = s.spawnEnemy(s.stage.boss, { x: s.player.x, z: s.player.z - 10, force: true }); b.boss = true; s.damageEnemy(b, 1e9, { ignoreCap: true }); });
  await expect(page.locator('.result')).toBeVisible({ timeout: 15_000 });
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('okokok.save')));
  expect(save.unlockedStages).toContain('c1_s1');
  expect(save.clearedStages).toContain('p_1');
  await page.getByRole('button', { name: /下一關/ }).click();
  await page.waitForFunction(() => window.__game.sim?.stageId === 'c1_s1' && window.__game.sim.state === 'playing');
});

test('城鎮：沒通關前只看得到序章，所有職業一開始就開放，測試關與舊版連結不出現', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('[data-stage]')).toHaveCount(1);
  for (const c of ['mage', 'rogue', 'archer', 'sword', 'priest']) await expect(page.locator(`[data-class="${c}"]`)).toBeEnabled();   // 罐子要求：開放所有職業
  await expect(page.getByText('空白關卡')).toHaveCount(0);
  await expect(page.getByText('舊版原型')).toHaveCount(0);
  await expect(page.locator('.edline')).not.toBeEmpty();          // 老巫師艾德的對話框
  await page.locator('[data-tab="equip"]').click();
  await expect(page.getByText('飾品一')).toBeVisible();
  await page.locator('[data-tab="set"]').click();
  await page.locator('[data-set="viewBob"]').uncheck();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('okokok.save')).settings.viewBob)).toBe(false);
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

test('特效預算：大量爆炸、閃電、地面圈同時出現，繪製次數仍在 45 次內', async ({ page }) => {
  await page.goto('./?stress=150&seed=4');
  await page.waitForFunction(() => window.__game.sim?.enemies.count >= 140, null, { timeout: 30_000 });
  const calls = await page.evaluate(async () => {
    const g = window.__game, fx = g.view.fx, p = g.sim.player;
    let worst = 0;
    for (let f = 0; f < 30; f++) {
      for (let i = 0; i < 6; i++) { const a = Math.random() * 6.28, r = 4 + Math.random() * 12; fx.explode(p.x + Math.cos(a) * r, 1, p.z + Math.sin(a) * r, 3, 0xff8a3a, r); }
      fx.lightning([{ x: p.x + 5, z: p.z - 8 }, { x: p.x - 4, z: p.z - 6 }, { x: p.x, z: p.z - 12 }]);
      fx.hazard(p.x, p.z - 6, 4, 1);
      await new Promise((r) => requestAnimationFrame(r));
      worst = Math.max(worst, g.view.info().calls);
    }
    return worst;
  });
  console.log('特效最差繪製次數', calls);
  expect(calls).toBeLessThan(45);
});
