/* Landed Cost route tests (theme independent). BASE=http://127.0.0.1:8124/ node tests/landed.test.js */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8124/'; let fail = 0; const errs = [];
const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' -> ' + d)); if (!c) fail++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1366, height: 900 } }); p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '#/landed'); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(1000);
  const text = () => p.evaluate(() => document.getElementById('content').innerText);
  const sel = async (k, v) => { await p.locator('select[data-k=' + k + ']').selectOption(v); await p.waitForTimeout(400); };
  let t = await text();
  ok('MY default total 9,538.49 (Malaysia is now the default)', /9,?538\.49/.test(t));
  ok('MY labelled sample defaults', /Malaysia: sample defaults, NOT official rates/.test(t));
  await sel('dest', 'SG'); t = await text();
  ok('SG sourced notice + 9%', /Official data for Singapore/.test(t) && (await p.locator('[data-k=vat]').inputValue()) === '9');
  ok('SG duty blank', (await p.locator('[data-k=duty]').inputValue()) === '');
  ok('SG total ~9,049.5', /9,?049\.5[23]/.test(t));
  ok('SG source link present', (await p.locator('#content a[href*="iras.gov.sg"]').count()) > 0);
  await sel('dest', 'GB'); t = await text(); ok('UK VAT 20', (await p.locator('[data-k=vat]').inputValue()) === '20');
  // UK: CV 7522.5 + inland 400 (incidental costs to first UK destination are in the VAT value, per gov.uk) = 7922.5 x 20% = 1584.50 ; total 5000+2500+22.5+1584.5+850 = 9957.00
  ok('UK total 9,957.00', /9,?957\.00/.test(t), t.slice(0, 0));
  await sel('dest', 'IN'); t = await text(); ok('India: official note, no single rate, blank VAT', /Official data for India/.test(t) && /no single import GST rate/.test(t) && (await p.locator('[data-k=vat]').inputValue()) === '');
  await sel('dest', 'BD'); t = await text(); ok('BD back to 10,742.09', /10,?742\.09/.test(t));
  await sel('dest', 'US'); t = await text();
  ok('US processing fees: FY2027 MPF with Federal Register source', /fiscal year 2027/.test(t) && /670\.86/.test(t) && (await p.locator('#content a[href*="federalregister.gov"]').count()) > 0);
  ok('US MPF line says FY2027', /FY2027/.test(t));
  ok('US de minimis suspension shown with CBP source', /De minimis suspended/.test(t) && /2,500 or less now pay/.test(t) && (await p.locator('#content a[href*="cbp.gov/newsroom"]').count()) > 0);
  await sel('dest', 'AUS'); t = await text();
  ok('AU processing fees: ABF IPC tiers with source', /AUD 152/.test(t) && /AUD 48 air/.test(t) && (await p.locator('#content a[href*="abf.gov.au"]').count()) > 0);
  await sel('dest', 'MY'); t = await text();
  ok('no fee block on Malaysia', !/Customs processing fees/.test(t));
  ok('result links to the broker directory', (await p.locator('#content a[href="#/brokers"]').count()) > 0);
  ok('origin is a country select', (await p.locator('select[data-k=originCountry] option').count()) > 150);
  ok('no JS errors', errs.length === 0, errs.join(';'));
  await b.close(); console.log(fail ? fail + ' FAILED' : 'ALL PASSED'); process.exit(fail ? 1 : 0);
})();
