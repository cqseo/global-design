// Optional offline smoke test. Requires an existing Playwright installation and Chromium.
// No external site, login or submission. Browser access is offline for the entire fixture.
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {compare} from '../scripts/compare.mjs';

const {chromium} = createRequire(import.meta.url)('playwright');
const source = readFileSync(new URL('../scripts/snapshot.js', import.meta.url), 'utf8');
const path = process.env.GD_CHROME_PATH;
const browser = await chromium.launch(path ? {executablePath: path} : {});
try {
  for (const width of [320, 390, 768, 1024, 1440]) {
    const page = await browser.newPage({viewport: {width, height: 844}, offline: true});
    await page.setContent(`
      <!doctype html><html lang="en"><title>Samples</title>
      <base href="https://example.invalid/">
      <a href="/samples?product=demo">Sample guide</a>
      <form action="/requests" method="post">
        <input name="sku" type="hidden" value="private">
        <label>Quantity <input type="number" min="1" name="quantity" required></label>
        <button type="button">Review</button>
      </form>`);
    const before = await page.evaluate(source);
    assert.equal(before.width, width);
    assert.equal(compare(before, before).needs_review, false);
    assert.doesNotMatch(JSON.stringify(before), /private|product=demo/);
    await page.locator('[name=sku]').evaluate(el => el.remove());
    await page.locator('a').evaluate(el => el.remove());
    await page.locator('button').evaluate(el => { el.textContent = ''; });
    const after = await page.evaluate(source);
    const result = compare(before, after);
    assert.deepEqual(result.changes.map(item => item.key), ['links', 'forms', 'check-accessible-names']);
    assert.match(result.changes[1].missing[0], /sku/);
    console.log('PASS', browser.version(), width + 'px', 'link, form and button regressions');
    await page.close();
  }
} finally {
  await browser.close();
}
