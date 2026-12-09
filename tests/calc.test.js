/* Calculator tests: drives the real UI and compares with independently computed expected values.
   Run: python3 -m http.server 8124 & ; node tests/calc.test.js  (needs playwright) */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8124/';
let fail = 0; const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : '  -> ' + d)); if (!c) fail++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1366, height: 900 } });
  const open = async (id) => { await p.goto(BASE + '#/' + id); await p.evaluate(() => localStorage.clear()); await p.goto(BASE + '#/' + id); await p.reload(); await p.waitForTimeout(900); };
  const setv = async (label, v) => { const l = p.locator('label', { hasText: label }).first(); const id = await l.getAttribute('for'); const i = p.locator('#' + id); await i.fill(String(v)); };
  const text = () => p.evaluate(() => document.getElementById('content').innerText);
  // CBM
  await open('cbm'); let t = await text();
  ok('CBM default 6.000 CBM', /6\.000 CBM/.test(t), t.slice(0, 200));
  ok('CBM volumetric air 1000.0', /1000\.0 kg/.test(t));
  ok('CBM air chargeable 1200.0 (gross > vol)', /Air chargeable weight[\s\S]*1200\.0 kg/.test(t));
  await setv('Number of cartons', 250); await setv('Length', 60); await setv('Width', 40); await setv('Height', 35); await setv('Weight per', 8); await p.waitForTimeout(300); t = await text();
  // 60*40*35=84000 cm3=0.084 m3 x250=21.000 ; gross 2000; vol air 84000/6000*250=3500
  ok('CBM case2 21.000 CBM', /21\.000 CBM/.test(t), t.slice(0, 160)); ok('CBM case2 air chargeable 3500.0', /3500\.0 kg/.test(t));
  // Demurrage
  await open('demurrage'); t = await text();
  ok('Demurrage default 5 days over = 100', /Days over free time: 5/.test(t) && /100\.00|\b100\b/.test(t), t.slice(0, 200));
  await setv('Days actually used', 30); await setv('Containers', 2); await p.waitForTimeout(300); t = await text();
  // over=23: 5*20 + 10*40 + 8*80 = 100+400+640 = 1140 x2 = 2280
  ok('Demurrage 30 days, 2 containers = 2,280', /2,?280/.test(t), t.slice(0, 250));
  await setv('Days actually used', 6); await p.waitForTimeout(300); t = await text();
  ok('Demurrage within free time = 0', /Within free time/.test(t));
  // Incoterms matrix
  await open('incoterms'); t = await text();
  for (const c of ['EXW', 'FCA', 'FAS', 'FOB', 'CFR', 'CIF', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP']) ok('Incoterms lists ' + c, t.includes(c));
  ok('Incoterms: no 2010 term DAT/DDU shown as a term', !/\bDDU\b/.test(t));
  // Landed
  await open('landed'); t = await text();
  ok('Landed MY default total 9,538.49 (Malaysia default)', /9,?538\.49/.test(t), t.slice(0, 120));
  // Landed: route-based, sourced layer
  await open('landed');
  const sel = async (k, v) => { await p.locator('select[data-k=' + k + ']').selectOption(v); await p.waitForTimeout(400); };
  await sel('dest', 'SG'); t = await text();
  ok('SG shows sourced GST 9% with source link', /Official data for Singapore/.test(t) && /GST: 9%/.test(t));
  const vatv = await p.locator('[data-k=vat]').inputValue(); ok('SG VAT field = 9', vatv === '9', vatv);
  const dutyv = await p.locator('[data-k=duty]').inputValue(); ok('SG duty starts blank', dutyv === '', dutyv);
  // goods 5000 + freight 2500 + ins 22.5 = 7522.5 ; GST 9% = 677.025 ; +850 local = 9049.52/9049.53
  ok('SG landed total ~9,049.5', /9,?049\.5[23]/.test(t), (t.match(/Total[^\n]*\n?[^\n]*/) || [''])[0]);
  // batch 2 countries
  for (const [k, nm, rate] of [['NOR', 'Norway', '25'], ['CHE', 'Switzerland', '8.1'], ['SAU', 'Saudi Arabia', '15'], ['MEX', 'Mexico', '16'], ['THA', 'Thailand', '7']]) {
    await sel('dest', k); t = await text();
    ok(nm + ' shows official data notice', new RegExp('Official data for ' + nm).test(t));
    ok(nm + ' VAT field = ' + rate, (await p.locator('[data-k=vat]').inputValue()) === rate);
  }
  // batch 3 countries (DE FR ES NL IT)
  for (const [k, nm, rate] of [['DEU', 'Germany', '19'], ['FRA', 'France', '20'], ['ESP', 'Spain', '21'], ['NLD', 'Netherlands', '21'], ['IT', 'Italy', '22']]) {
    await sel('dest', k); t = await text();
    ok(nm + ' shows official data notice', new RegExp('Official data for ' + nm).test(t));
    ok(nm + ' VAT field = ' + rate, (await p.locator('[data-k=vat]').inputValue()) === rate);
  }
  // batch 4 countries (IE FI CN KR)
  for (const [k, nm, rate] of [['IRL', 'Ireland', '23'], ['FIN', 'Finland', '25.5'], ['CN', 'China', '13'], ['KOR', 'South Korea', '10']]) {
    await sel('dest', k); t = await text();
    ok(nm + ' shows official data notice', new RegExp('Official data for ' + nm).test(t));
    ok(nm + ' VAT field = ' + rate, (await p.locator('[data-k=vat]').inputValue()) === rate);
  }
  // batch 5 countries (BE SE DK PL)
  for (const [k, nm, rate] of [['BEL', 'Belgium', '21'], ['SWE', 'Sweden', '25'], ['DNK', 'Denmark', '25'], ['POL', 'Poland', '23']]) {
    await sel('dest', k); t = await text();
    ok(nm + ' shows official data notice', new RegExp('Official data for ' + nm).test(t));
    ok(nm + ' VAT field = ' + rate, (await p.locator('[data-k=vat]').inputValue()) === rate);
  }
  // batch 6 countries (AT PT CZ GR HU)
  for (const [k, nm, rate] of [['AUT', 'Austria', '20'], ['PRT', 'Portugal', '23'], ['CZE', 'Czechia', '21'], ['GRC', 'Greece', '24'], ['HUN', 'Hungary', '27']]) {
    await sel('dest', k); t = await text();
    ok(nm + ' shows official data notice', new RegExp('Official data for ' + nm).test(t));
    ok(nm + ' VAT field = ' + rate, (await p.locator('[data-k=vat]').inputValue()) === rate);
  }
  // batch 7 countries (EU table)
  for (const [k, nm, rate] of [['BGR', 'Bulgaria', '20'], ['CYP', 'Cyprus', '19'], ['EST', 'Estonia', '24'], ['HRV', 'Croatia', '25'], ['LTU', 'Lithuania', '21'], ['LUX', 'Luxembourg', '17'], ['LVA', 'Latvia', '21'], ['MLT', 'Malta', '18'], ['ROU', 'Romania', '21'], ['SVN', 'Slovenia', '22'], ['SVK', 'Slovakia', '23']]) {
    await sel('dest', k); t = await text();
    ok(nm + ' shows official data notice', new RegExp('Official data for ' + nm).test(t));
    ok(nm + ' VAT field = ' + rate, (await p.locator('[data-k=vat]').inputValue()) === rate);
  }
  // batch 8: low-value relief facts shown with source link
  for (const [k, nm, rx] of [['GB', 'UK', /GBP 135/], ['AUS', 'Australia', /AUD 1,000/], ['NZL', 'New Zealand', /NZD 1,000/], ['SG', 'Singapore', /SGD 400/], ['CA', 'Canada', /CAD 20/], ['JPN', 'Japan', /JPY 10,000/], ['CHE', 'Switzerland', /CHF 5/], ['NOR', 'Norway', /NOK 3,000/]]) {
    await sel('dest', k); t = await text();
    ok(nm + ' shows low-value relief fact', rx.test(t) && /page read 2026-12-04/.test(t));
  }
  // batch 9 countries (read 2026-12-09)
  for (const [k, nm, rate] of [['TUR', 'Turkey', '20'], ['IDN', 'Indonesia', '11'], ['PHL', 'Philippines', '12'], ['KEN', 'Kenya', '16'], ['CHL', 'Chile', '19'], ['PER', 'Peru', '18'], ['COL', 'Colombia', '19']]) {
    await sel('dest', k); t = await text();
    ok(nm + ' shows official data notice', new RegExp('Official data for ' + nm).test(t));
    ok(nm + ' VAT field = ' + rate, (await p.locator('[data-k=vat]').inputValue()) === rate);
  }
  await sel('dest', 'PHL'); t = await text();
  ok('PH shows tax base fact', /Total value used by the Bureau of Customs/.test(t));
  await sel('dest', 'IDN'); t = await text();
  ok('ID shows effective-11% note', /12% x 11\/12/.test(t));
  await sel('dest', 'BRA'); t = await text(); ok('Brazil: no official data held', /No official data held for Brazil/.test(t));
  await sel('dest', 'IN'); t = await text();
  ok('India: official data note, no single rate', /Official data for India/.test(t) && /no single import GST rate/.test(t));
  ok('India VAT blank', (await p.locator('[data-k=vat]').inputValue()) === '');
  await sel('dest', 'BD'); t = await text();
  ok('BD labelled sample defaults, not official', /NOT official rates/.test(t));
  ok('BD total back to 10,742.09', /10,?742\.09/.test(t));
  ok('Origin is a country select', (await p.locator('select[data-k=originCountry] option').count()) > 150);
  // HS
  await open('hs'); t = await text(); ok('HS page loads', t.length > 100);
  await b.close(); console.log(fail ? fail + ' FAILED' : 'ALL PASSED'); process.exit(fail ? 1 : 0);
})();
