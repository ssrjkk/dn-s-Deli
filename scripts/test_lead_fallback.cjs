/* Local lead validation: mailto is disabled and clipboard replaced by a fake. */
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:18319/';
const origin = new URL(base).origin;
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    await page.route('**/*', route => new URL(route.request().url()).origin === origin && route.request().method() === 'GET' ? route.continue() : route.abort());
    await page.addInitScript(() => {
      window.copyCalls = 0;
      window.rejectClipboard = false;
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => {
        window.copyCalls++;
        return window.rejectClipboard ? Promise.reject(Error('synthetic clipboard refusal')) : Promise.resolve();
      } } });
    });
    await page.goto(base);
    await page.evaluate(() => { window.DIKMAN.email = ''; }); // disable any mailto path in the fixture
    const name = page.locator('#f-name'), phone = page.locator('#f-phone');
    const form = page.locator('#zayavka'), message = page.locator('#lead-msg');
    await name.fill('Synthetic fixture');
    await phone.fill('letters 1234567890');
    await form.evaluate(element => element.requestSubmit());
    assert.equal(await message.getAttribute('data-ok'), 'false', 'phone letters cannot pass validation');
    assert.equal(await page.evaluate(() => window.copyCalls), 0);
    await phone.fill('+7 (900) 000-00-00');
    await page.evaluate(() => { window.rejectClipboard = true; });
    await form.evaluate(element => element.requestSubmit());
    await message.filter({ hasText: '\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c' }).waitFor({ timeout: 3000 });
    assert.equal(await message.getAttribute('data-ok'), 'false');
    await page.evaluate(() => { window.rejectClipboard = false; });
    await form.evaluate(element => element.requestSubmit());
    await message.filter({ hasText: '\u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0430' }).waitFor({ timeout: 3000 });
    assert.equal(await message.getAttribute('data-ok'), 'true');
    assert.equal(await page.evaluate(() => window.copyCalls), 2);
    console.log('Local lead validation and clipboard fallback passed');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
