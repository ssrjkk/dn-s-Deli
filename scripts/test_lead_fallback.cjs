/* Local lead validation: mailto is disabled and clipboard replaced by a fake. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:18319/';
const origin = new URL(base).origin;
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const source = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const fixture = source.replace("metrikaId: ''", "metrikaId: '123'");
    assert.notEqual(fixture, source);
    await page.route('**/*', route => {
      if (new URL(route.request().url()).origin !== origin || route.request().method() !== 'GET') return route.abort();
      if (route.request().isNavigationRequest()) return route.fulfill({ contentType: 'text/html; charset=utf-8', body: fixture });
      return route.continue();
    });
    await page.addInitScript(() => {
      window.copyCalls = 0;
      window.goals = [];
      window.ym = (_id, method, name) => { if (method === 'reachGoal') window.goals.push(name); };
      window.deferClipboard = false;
      window.rejectClipboard = false;
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => {
        window.copyCalls++;
        if (window.deferClipboard) return new Promise(resolve => { window.finishCopy = resolve; });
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
    assert.deepEqual(await page.evaluate(() => window.goals), []);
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
    assert.deepEqual(await page.evaluate(() => window.goals), ['lead_handoff_attempt', 'lead_handoff_attempt']);
    await page.evaluate(() => { window.deferClipboard = true; });
    await form.evaluate(element => element.requestSubmit());
    await phone.fill('invalid');
    await form.evaluate(element => element.requestSubmit());
    const latestError = await message.textContent();
    await page.evaluate(() => { window.finishCopy(); });
    await page.waitForFunction(() => document.querySelector('#lead-msg').getAttribute('data-ok') === 'false');
    assert.equal(await message.textContent(), latestError, 'an old clipboard result cannot overwrite newer validation feedback');
    assert.deepEqual(await page.evaluate(() => window.goals), ['lead_handoff_attempt', 'lead_handoff_attempt', 'lead_handoff_attempt']);
    // An optional analytics adapter must never prevent the validated local handoff.
    await page.evaluate(() => {
      window.deferClipboard = false;
      window.ym = () => { throw new Error('synthetic blocked analytics adapter'); };
    });
    await phone.fill('+7 (900) 000-00-00');
    await form.evaluate(element => element.requestSubmit());
    await message.filter({ hasText: '\u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0430' }).waitFor({ timeout: 3000 });
    assert.equal(await message.getAttribute('data-ok'), 'true', 'optional analytics failure cannot interrupt the clipboard handoff');
    const broken = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    await broken.route('**/*', route => {
      if (new URL(route.request().url()).origin !== origin || route.request().method() !== 'GET') return route.abort();
      if (route.request().isNavigationRequest()) return route.fulfill({ contentType: 'text/html; charset=utf-8', body: fixture });
      return route.continue();
    });
    await broken.addInitScript(() => { window.ym = () => { throw Error('synthetic failed analytics initialization'); }; });
    await broken.goto(base);
    assert.equal(await broken.locator('#f-name').isEnabled(), true, 'optional analytics initialization cannot disable the lead form');
    await broken.locator('#burger').click();
    assert.equal(await broken.locator('#burger').getAttribute('aria-expanded'), 'true');
    await broken.close();
    console.log('Local lead validation and clipboard fallback passed');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
