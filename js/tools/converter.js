/* Unit converter for shipping and trade: weight, length, volume, area, temperature, container units. */
'use strict';
(function () {
const U = {
  weight: { n: ['Weight', 'ওজন'], base: 'kg', u: [['kg', 1], ['g', 0.001], ['tonne (metric)', 1000], ['lb', 0.45359237], ['oz', 0.028349523125], ['short ton (US)', 907.18474], ['long ton (UK)', 1016.0469088], ['maund (মণ)', 37.3242]] },
  length: { n: ['Length', 'দৈর্ঘ্য'], base: 'm', u: [['m', 1], ['cm', 0.01], ['mm', 0.001], ['km', 1000], ['inch', 0.0254], ['foot', 0.3048], ['yard', 0.9144], ['mile', 1609.344], ['nautical mile', 1852]] },
  volume: { n: ['Volume', 'আয়তন'], base: 'm3', u: [['m³ (CBM)', 1], ['litre', 0.001], ['cm³', 1e-6], ['cubic foot', 0.028316846592], ['cubic inch', 1.6387064e-5], ['US gallon', 0.003785411784], ['UK gallon', 0.00454609], ['barrel (oil, 42 US gal)', 0.158987294928]] },
  area: { n: ['Area', 'ক্ষেত্রফল'], base: 'm2', u: [['m²', 1], ['cm²', 1e-4], ['square foot', 0.09290304], ['square yard', 0.83612736], ['acre', 4046.8564224], ['hectare', 10000], ['katha (কাঠা, BD approx.)', 66.89], ['bigha (বিঘা, BD approx.)', 1337.8]] },
  temp: { n: ['Temperature', 'তাপমাত্রা'], u: [['°C'], ['°F'], ['K']] }
};
const toC = (v, u) => u === '°C' ? v : u === '°F' ? (v - 32) * 5 / 9 : v - 273.15;
const fromC = (c, u) => u === '°C' ? c : u === '°F' ? c * 9 / 5 + 32 : c + 273.15;
const fmt = (n) => !Number.isFinite(n) ? '-' : (Math.abs(n) >= 1e6 || (Math.abs(n) < 1e-3 && n !== 0)) ? n.toExponential(4) : (+n.toPrecision(8)).toLocaleString('en-US', { maximumFractionDigits: 8 });
registerTool({
  id: 'units', icon: 'scale',
  title: ['Unit Converter', 'ইউনিট কনভার্টার'],
  blurb: ['Weight, length, volume, area and temperature, plus container and CBM quick facts.', 'ওজন, দৈর্ঘ্য, আয়তন, ক্ষেত্রফল, তাপমাত্রা এবং কন্টেইনার/CBM তথ্য।'],
  async render(root) {
    const S = Object.assign({ cat: 'weight', v: 1, from: 0 }, await store.get('units_inputs', {}));
    const wrap = el('div'); const tabs = el('div', 'tabs'); const body = el('div');
    Object.entries(U).forEach(([k, d]) => { const b = el('button', k === S.cat ? 'on' : '', t(d.n[0], d.n[1])); b.onclick = () => { S.cat = k; S.from = 0; store.set('units_inputs', S); $$('button', tabs).forEach((x) => x.classList.remove('on')); b.classList.add('on'); draw(); }; tabs.append(b); });
    wrap.append(tabs, body);
    function draw() {
      body.replaceChildren();
      const d = U[S.cat]; const card = el('div', 'card');
      const row = el('div', 'frow c2');
      const a = el('div'); a.append(el('label', '', t('Value', 'মান'))); const inp = el('input'); inp.inputMode = 'decimal'; inp.value = S.v; a.append(inp);
      const b = el('div'); b.append(el('label', '', t('From', 'থেকে'))); const sel = el('select');
      d.u.forEach((u, i) => { const o = el('option', '', u[0]); o.value = i; if (i === +S.from) o.selected = true; sel.append(o); }); b.append(sel);
      row.append(a, b); card.append(row);
      const out = el('div', 'result'); out.style.marginTop = '12px'; card.append(out);
      const run = () => {
        out.replaceChildren(); const v = num(inp.value); const fi = +sel.value;
        S.v = inp.value; S.from = fi; store.set('units_inputs', S);
        d.u.forEach((u, i) => {
          if (i === fi) return; let r;
          if (S.cat === 'temp') r = fromC(toC(v, d.u[fi][0]), u[0]); else r = v * d.u[fi][1] / u[1];
          const k = el('div', 'kv'); k.append(el('span', '', u[0]), el('b', '', fmt(r))); out.append(k);
        });
      };
      inp.oninput = run; sel.onchange = run; run(); body.append(card);
      if (S.cat === 'volume' || S.cat === 'weight') {
        const f = el('div', 'card'); f.style.marginTop = '12px'; f.append(el('h3', '', t('Shipping quick facts', 'শিপিংয়ের দ্রুত তথ্য')));
        [[t('1 CBM = 35.315 cubic feet', '১ CBM = ৩৫.৩১৫ ঘনফুট')], [t('Air volumetric: 1 CBM = 167 kg (L x W x H cm / 6000)', 'এয়ার ভলুমেট্রিক: ১ CBM = ১৬৭ কেজি (দৈর্ঘ্য x প্রস্থ x উচ্চতা সেমি / ৬০০০)')], [t('Sea LCL freight uses 1 CBM = 1 tonne (W/M, whichever is greater)', 'সি LCL: ১ CBM = ১ টন (W/M, যেটা বেশি)')], [t('1 TEU = one 20 ft container; 1 FEU = one 40 ft = 2 TEU', '১ TEU = একটি ২০ ফুট কন্টেইনার; ১ FEU = একটি ৪০ ফুট = ২ TEU')]].forEach((x) => f.append(el('div', 'm', x[0])));
        body.append(f);
      }
    }
    root.append(wrap); draw();
  }
});
})();
