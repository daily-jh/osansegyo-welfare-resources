const assert = require('node:assert/strict');
const { chromium, firefox, webkit } = require('playwright');

async function verify(engine) {
  const browser = await engine.launch();
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const page = await browser.newPage({viewport: {width, height: 900}, reducedMotion: 'reduce'});
      for (const path of ['/', '/youth-risk/']) {
        await page.goto('http://127.0.0.1:8765' + path);
        await page.locator('.quick-open').click();
        const input = page.locator('.quick-navigation input');
        await input.fill('없는항목000');
        assert.match(await page.locator('#quick-results').innerText(), /없습니다/);
        await input.press('Escape');
        assert.ok(await page.locator('.quick-open').evaluate(el => el === document.activeElement));
        await page.keyboard.press('Control+k');
        await input.fill(path === '/' ? '오산세교종합사회복지관' : '선별평가');
        await input.press('ArrowDown');
        await page.keyboard.press('Enter');
        assert.equal(await input.isVisible(), false);
        if (path === '/') assert.match(await page.locator('#orgDialogTitle').innerText(), /오산세교종합사회복지관/);
        else assert.equal(await page.locator('[data-lu-step="1"]').getAttribute('aria-current'), 'step');
      }
      await page.close();
    }
  } finally { await browser.close(); }
}
(async () => { for (const engine of [chromium, firefox, webkit]) await verify(engine); })()
  .catch(error => { console.error(error); process.exitCode = 1; });
