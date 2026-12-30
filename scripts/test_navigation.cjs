/* Serve the repository at BASE_URL before running. Requires Playwright + Chromium. */
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:18319/';
const origin = new URL(base).origin;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    for (const viewport of [{ width: 390, height: 844 }, { width: 320, height: 720 }]) {
      const page = await browser.newPage({ viewport, reducedMotion: 'reduce', serviceWorkers: 'block' });
      await page.route('**/*', route => {
        const request = route.request();
        return new URL(request.url()).origin === origin && request.method() === 'GET'
          ? route.continue() : route.abort();
      });
      await page.goto(base);
      const burger = page.locator('#burger');
      const firstLink = page.locator('#nav a').first();
      const menuLink = page.locator('#nav a[href="#menu"]');
      const focused = locator => locator.evaluate(element => document.activeElement === element);
      await burger.focus();
      await burger.press('Enter');
      assert.equal(await burger.getAttribute('aria-expanded'), 'true');
      assert.equal(await focused(firstLink), true, 'opening the menu moves keyboard focus into it');
      await page.keyboard.press('Tab');
      assert.equal(await focused(menuLink), true, 'Tab moves through the visible menu links');
      await menuLink.press('Enter');
      assert.equal(await burger.getAttribute('aria-expanded'), 'false');
      assert.equal(new URL(page.url()).hash, '#menu');
      assert.equal(await focused(page.locator('#menu')), true, 'closing via a fragment link focuses its destination');
      await burger.focus();
      await burger.press('Enter');
      await page.keyboard.press('Escape');
      assert.equal(await burger.getAttribute('aria-expanded'), 'false');
      assert.equal(await focused(burger), true, 'Escape returns focus to the menu trigger');
      await page.close();
    }
    console.log('Navigation keyboard regressions passed at 320 and 390 px');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
