// Read-only check of the production build's Why We're Different page, phone to desktop:
// WHY_TEST_ORIGIN=http://127.0.0.1:3192 node scripts/verify-why-different.cjs
// Set WHY_SCREENSHOT_DIR to keep pictures of the page.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const origin = process.env.WHY_TEST_ORIGIN || 'http://127.0.0.1:3192';
assert(['127.0.0.1', 'localhost'].includes(new URL(origin).hostname), 'Use a local fixture server');
const shots = process.env.WHY_SCREENSHOT_DIR;
const url = `${origin}/why-we-re-different/`;
// With screenshots on, the real fonts and staff photos load; analytics never do.
const allowed = shots ? ['i.imgur.com', 'fonts.googleapis.com', 'fonts.gstatic.com'] : [];

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: ['--no-sandbox'] } : {});
  try {
    if (shots) fs.mkdirSync(shots, { recursive: true });
    for (const width of [360, 390, 768, 1024, 1280, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: width < 700 ? 844 : 900 }, deviceScaleFactor: 2 });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.route('**/*', (route) => {
        const target = new URL(route.request().url());
        // The photo host refuses pages on a local address, so leave the address out.
        if (shots && target.hostname === 'i.imgur.com') { const { referer, ...headers } = route.request().headers(); return route.fetch({ headers }).then((response) => route.fulfill({ response })); }
        if (route.request().method() === 'GET' && (target.origin === origin || allowed.includes(target.hostname))) return route.continue();
        if (target.hostname === 'i.imgur.com') return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><rect width="240" height="240" fill="#547298"/></svg>' });
        return route.abort();
      });
      await page.goto(url);
      assert.equal(await page.locator('h1').count(), 1, 'one main heading');
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `page wider than the screen at ${width}`);
      // Nothing inside a picture is cut off, and no picture leaves the screen.
      const clipped = await page.locator('[data-picture]').evaluateAll((pictures) => pictures.flatMap((picture) => {
        const box = picture.getBoundingClientRect();
        const out = box.left < 0 || box.right > innerWidth ? [`${picture.dataset.picture} leaves the screen`] : [];
        for (const el of picture.querySelectorAll('p, span, div')) if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== 'inline') out.push(`${picture.dataset.picture}: ${el.textContent.slice(0, 40)}`);
        return out;
      }));
      assert.deepEqual(clipped, [], `clipped at ${width}`);
      // "On this page" links land on their section, clear of the sticky header.
      for (const link of await page.locator('nav[aria-label="On this page"] a').all()) {
        const id = (await link.getAttribute('href')).slice(1);
        const box = await link.boundingBox();
        assert(box.height >= 44, `${id} link is big enough to tap at ${width}`);
        await link.click();
        const heading = await page.locator(`#${id}-title`).boundingBox();
        const header = await page.locator('header:visible').boundingBox();
        assert(heading.y >= header.y + header.height - 1 && heading.y < 900, `${id} heading in view at ${width}: ${heading.y}`);
      }
      if (shots) {
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); document.activeElement.blur(); });
        await page.mouse.move(0, 0);
        await page.waitForTimeout(800);
        await page.addStyleTag({ content: 'header{position:static!important}elevenlabs-convai{display:none!important}' });
        await page.screenshot({ path: path.join(shots, `page-${width}.jpg`), type: 'jpeg', quality: 82, fullPage: true });
        if (width === 390 || width === 1280) for (const id of ['client-portal', 'your-documents', 'text-updates', 'your-team', 'clear-prices', 'from-home']) await page.locator(`#${id}`).screenshot({ path: path.join(shots, `${id}-${width}.jpg`), type: 'jpeg', quality: 88 });
      }
      assert.deepEqual(errors, [], `page errors at ${width}`);
      if (width === 1280) {
        // Every link to our own site opens a page that exists.
        const own = [...new Set(await page.locator('section a').evaluateAll((els) => els.map((el) => el.getAttribute('href')).filter((href) => href && href.startsWith('/'))))];
        assert(own.length >= 12, `own links found: ${own.length}`);
        for (const href of own) assert.equal((await page.request.get(origin + href)).status(), 200, href);
      }
      await page.close();
    }
    console.log("Why We're Different passes 360 to 1440: no overflow, no clipped picture, section links and own links work.");
  } finally { await browser.close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
