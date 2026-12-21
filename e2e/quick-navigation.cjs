const assert = require('node:assert/strict');
const { chromium, firefox, webkit } = require('playwright');

async function verify(engine) {
  const browser = await engine.launch();
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const page = await browser.newPage({viewport: {width, height: 900}, reducedMotion: 'reduce'});
      for (const path of ['/', '/youth-risk/classic.html']) {
        await page.goto('http://127.0.0.1:8765' + path);
        const startGuide=page.locator('[data-screen-guide]');
        await startGuide.click();
        const guide=page.locator('dialog.wf-guide');
        assert.equal(await guide.locator('small').innerText(),'1 / 3');
        await guide.locator('[data-next]').click();
        await guide.locator('[data-back]').click();
        await guide.locator('[data-next]').press('Escape');
        await guide.waitFor({state:'hidden'});
        assert.equal(await guide.isVisible(),false);
        assert.ok(await startGuide.evaluate(el=>el===document.activeElement));
        if(path==='/'){
          const ids=()=>page.locator('#resultGrid article').evaluateAll(rows=>rows.map(row=>row.id));
          const before=await ids();
          await page.locator('[data-result-layout=list]').click();
          assert.ok(before.length);
          assert.deepEqual(await ids(),before);
          assert.equal(await page.locator('[data-result-layout=list]').getAttribute('aria-pressed'),'true');
          await page.locator('[data-result-layout=cards]').click();
          const picks=page.locator('#resultGrid [data-action=select]');
          await picks.nth(0).check();
          await picks.nth(1).check();
          await page.locator('#printSheet').click();
          const table=page.locator('#agencyComparison');
          assert.equal(await table.locator('thead th').count(),3);
          assert.equal(await table.locator('tbody tr').count(),6);
          await page.locator('#printDialogList [data-unpick]').first().click();
          assert.equal(await table.isVisible(),false);
          await page.locator('#printDialog [data-close]').first().click();
        }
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
        if (path === '/') {
          assert.match(await page.locator('#orgDialogTitle').innerText(), /오산세교종합사회복지관/);
          const checklist = page.locator('#orgDialog referral-review');
          await checklist.locator('summary').click();
          await checklist.locator('input').first().check();
          const picker = page.locator('#orgResults');
          const first = await picker.inputValue();
          await picker.selectOption({index: 1});
          assert.equal(await checklist.locator('summary span').innerText(), '0 / 3');
          await picker.selectOption(first);
          assert.equal(await checklist.locator('summary span').innerText(), '1 / 3');
          const divider = page.locator('.org-divider');
          assert.equal(await divider.isVisible(), width >= 768);
          if (width >= 768) {
            await divider.press('ArrowRight');
            assert.equal(await divider.getAttribute('aria-valuenow'), '34');
            await divider.press('Escape');
            assert.equal(await divider.getAttribute('aria-valuenow'), '32');
          }
        }
        else assert.equal(await page.locator('[data-lu-step="1"]').getAttribute('aria-current'), 'step');
      }
      await page.close();
    }
  } finally { await browser.close(); }
}
(async () => { for (const engine of [chromium, firefox, webkit]) await verify(engine); })()
  .catch(error => { console.error(error); process.exitCode = 1; });
