/* UK duty lookup: real UI against the real UK Trade Tariff API (needs internet). */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8124/';
let fail = 0; const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : '  -> ' + d)); if (!c) fail++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const cx = await b.newContext({ bypassCSP: false, viewport: { width: 390, height: 844 } }); const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '#/ukduty'); await p.reload(); await p.waitForTimeout(1200);
  const t = () => p.evaluate(() => document.getElementById('content').innerText);
  ok('title', /UK import duty by commodity code/.test(await t()));
  ok('privacy + limits wording', /sent from your browser to the UK government/.test(await t()) && /does not include preferential rates/.test(await t()));
  await p.fill('#ukCode', '12ab'); await p.click('#ukGo'); await p.waitForTimeout(300); ok('rejects non-10-digit', /exactly 10 digits/.test(await t()));
  await p.fill('#ukCode', '6109100010'); await p.click('#ukGo'); await p.waitForTimeout(3500); let s = await t();
  ok('T-shirt code shows 12.00 % standard duty', /T-shirts/.test(s) && /Standard \(third country\) duty: 12\.00 %/.test(s), s.slice(-300));
  const links = await p.evaluate(() => [...document.querySelectorAll('#ukOut a')].map(a => a.href));
  ok('official page link', links.includes('https://www.trade-tariff.service.gov.uk/commodities/6109100010'));
  await p.screenshot({ path: '/downloads/ukduty-390.png' });
  await p.fill('#ukCode', '9999999999'); await p.click('#ukGo'); await p.waitForTimeout(2500); ok('invalid code message', /not a current UK commodity code/.test(await t()));
  const cx2 = await b.newContext({ bypassCSP: true, viewport: { width: 390, height: 844 } }); const q = await cx2.newPage(); await q.goto(BASE + '#/ukduty'); await q.waitForTimeout(1200);
  await q.addScriptTag({ path: '/tmp/pwtest/node_modules/axe-core/axe.min.js' });
  const v = await q.evaluate(async () => (await axe.run('#content')).violations.map(x => x.id)); ok('axe 0 violations', v.length === 0, JSON.stringify(v));
  ok('no JS errors', errs.length === 0, errs.join('|'));
  console.log(fail ? 'FAILED' : 'ALL PASSED'); await b.close(); process.exit(fail ? 1 : 0);
})();
