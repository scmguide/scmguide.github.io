/* Hire-link tests: the quiet one-line note on the templates page and the RFQ/PO generator. BASE=http://127.0.0.1:8124/ node tests/hire.test.js */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8124/'; let fail = 0; const errs = [];
const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' -> ' + d)); if (!c) fail++; };
const URL_ = 'https://www.fiverr.com/akibur_supply/write-procurement-sops-and-purchase-order-process-docs';
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }); p.on('pageerror', e => errs.push(e.message));
  for (const route of ['#/templates', '#/rfqpo']) {
    await p.goto(BASE + route, { waitUntil: 'load' }); await p.waitForTimeout(1200);
    const link = p.locator('#content a[href="' + URL_ + '"]');
    const n = await link.count();
    ok(route + ' shows the hire link', n === 1, 'count=' + n);
    if (n) {
      ok(route + ' link opens in a new tab with noopener', (await link.getAttribute('target')) === '_blank' && /noopener/.test(await link.getAttribute('rel')), '');
      const t = await p.evaluate(() => document.getElementById('content').innerText);
      ok(route + ' copy present', /Need this done for your company\? The templates here are free\./.test(t), '');
      const box = await link.boundingBox(); const page = await p.evaluate(() => document.body.scrollWidth);
      ok(route + ' no horizontal overflow at 390px', page <= 391, 'scrollWidth=' + page);
    }
  }
  ok('no JS errors', errs.length === 0, errs.join(';'));
  await b.close(); console.log(fail ? fail + ' FAILED' : 'ALL PASSED'); process.exit(fail ? 1 : 0);
})();
