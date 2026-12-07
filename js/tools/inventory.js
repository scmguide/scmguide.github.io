/* Inventory and forecasting: ABC analysis, demand forecast with error, full safety stock. */
'use strict';
(function () {
const parseLines = (s) => String(s).split(/\n/).map((x) => x.trim()).filter(Boolean);
const Z = (sl) => { // inverse normal CDF (Acklam approximation) for service level in percent
  const p = Math.min(Math.max(sl / 100, 0.5001), 0.99999);
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425;
  if (p < 1 - pl) { const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
  const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
};
registerTool({
  id: 'inventory', icon: 'layers',
  title: ['Inventory & Forecast Lab', 'ইনভেন্টরি ও ফোরকাস্ট ল্যাব'],
  blurb: ['ABC analysis, demand forecast with error, and safety stock with demand and lead-time variation.', 'ABC বিশ্লেষণ, চাহিদার ফোরকাস্ট ও ভুলের মাপ, চাহিদা ও লিড টাইম পরিবর্তনসহ সেফটি স্টক।'],
  async render(root) {
    const S = Object.assign({
      abc: 'Rice 5200000\nOil 3100000\nSugar 1800000\nSalt 400000\nTea 350000\nSpice 250000\nBags 120000\nLabels 60000\nTape 40000\nPens 20000',
      series: '120, 135, 128, 150, 142, 160, 155, 170, 165, 180, 172, 190', alpha: 0.3, n: 3,
      d: 40, sd: 8, L: 14, sL: 3, sl: 95
    }, await store.get('inventory_inputs', {}));
    const save = () => store.set('inventory_inputs', S);
    const wrap = el('div'); const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(tabs, body);
    const panes = [['abc', () => t('ABC analysis', 'ABC বিশ্লেষণ'), abc], ['fc', () => t('Demand forecast', 'চাহিদা ফোরকাস্ট'), fc], ['ss', () => t('Safety stock (full)', 'সেফটি স্টক (পূর্ণ)'), ss]];
    let cur = 'abc';
    const paintTabs = () => { tabs.replaceChildren(); panes.forEach(([k, lf]) => { const b = el('button', k === cur ? 'on' : '', lf()); b.onclick = () => { cur = k; paintTabs(); show(); }; tabs.append(b); }); };
    const show = () => { body.replaceChildren(); panes.find((p) => p[0] === cur)[2](body); };
    function abc(r) {
      const card = el('div', 'card'); card.append(el('h3', '', t('ABC analysis (Pareto)', 'ABC বিশ্লেষণ (প্যারেটো)')), el('div', 'm', t('One item per line: name, then annual usage value (quantity x cost). Class A = first 80% of value, B = next 15%, C = last 5%.', 'প্রতি লাইনে একটি আইটেম: নাম, তারপর বার্ষিক ব্যবহারের মূল্য (পরিমাণ x খরচ)। A = প্রথম ৮০% মূল্য, B = পরের ১৫%, C = শেষ ৫%।')));
      const ta = el('textarea'); ta.rows = 9; ta.value = S.abc; ta.style.width = '100%'; card.append(ta);
      const out = el('div'); card.append(out); r.append(card);
      const run = () => {
        S.abc = ta.value; save(); out.replaceChildren();
        const items = parseLines(ta.value).map((l) => { const m = l.match(/^(.*?)[\s,;:\t]+([\d.,]+)$/); return m ? { n: m[1].replace(/[,;:]$/, ''), v: num(m[2]) } : null; }).filter((x) => x && x.v > 0).sort((a, b) => b.v - a.v);
        const tot = items.reduce((a, x) => a + x.v, 0); if (!tot) { out.append(el('div', 'm', t('No valid lines yet.', 'এখনো সঠিক লাইন নেই।'))); return; }
        let cum = 0; const rows = items.map((x) => { const before = cum / tot; cum += x.v; const cls = before < 0.8 ? 'A' : before < 0.95 ? 'B' : 'C'; return Object.assign(x, { cum: cum / tot * 100, cls }); });
        const sum = ['A', 'B', 'C'].map((c) => { const g = rows.filter((x) => x.cls === c); return [c, g.length, g.reduce((a, x) => a + x.v, 0) / tot * 100]; });
        const res = el('div', 'result'); res.style.marginTop = '12px';
        sum.forEach(([c, n, p]) => { const k = el('div', 'kv'); k.append(el('span', '', t('Class ', 'ক্লাস ') + c + ' - ' + n + t(' items', ' আইটেম')), el('b', '', p.toFixed(1) + '% ' + t('of value', 'মূল্যের'))); res.append(k); });
        out.append(res);
        const tbl = el('table'); tbl.style.cssText = 'width:100%;margin-top:10px;border-collapse:collapse;font-size:13.5px';
        const hr = el('tr'); [t('Item', 'আইটেম'), t('Value', 'মূল্য'), t('Cumulative %', 'ক্রমযোজিত %'), t('Class', 'ক্লাস')].forEach((h) => { const th = el('th', '', h); th.style.cssText = 'text-align:left;padding:6px;border-bottom:1px solid var(--line)'; hr.append(th); }); tbl.append(hr);
        rows.forEach((x) => { const tr = el('tr'); [x.n, money0(x.v), x.cum.toFixed(1), x.cls].forEach((c) => { const td = el('td', '', c); td.style.cssText = 'padding:6px;border-bottom:1px solid var(--line)'; tr.append(td); }); tbl.append(tr); });
        out.append(tbl);
        const adv = el('div', 'notebox', t('A items: tight control, frequent review, accurate forecasts. B: normal control. C: simple rules, bigger order lots.', 'A আইটেম: কড়া নিয়ন্ত্রণ, ঘন ঘন পর্যালোচনা। B: স্বাভাবিক। C: সহজ নিয়ম, বড় লটে অর্ডার।')); adv.style.marginTop = '10px'; out.append(adv);
      };
      ta.oninput = run; run();
    }
    function fc(r) {
      const card = el('div', 'card'); card.append(el('h3', '', t('Forecast from past demand', 'আগের চাহিদা থেকে ফোরকাস্ট')), el('div', 'm', t('Enter past demand per period, oldest first, separated by commas or new lines. Shows moving average, exponential smoothing and the average error of each (MAD, MAPE, bias).', 'প্রতি সময়ের আগের চাহিদা দিন, পুরোনো আগে, কমা বা নতুন লাইনে। মুভিং অ্যাভারেজ, এক্সপোনেনশিয়াল স্মুথিং এবং প্রতিটির গড় ভুল (MAD, MAPE, বায়াস) দেখাবে।')));
      const ta = el('textarea'); ta.rows = 3; ta.value = S.series; ta.style.width = '100%'; card.append(ta);
      const fr = el('div', 'frow c2'); const mk = (k, lab, step) => { const d = el('div'); d.append(el('label', '', lab)); const i = el('input'); i.inputMode = 'decimal'; i.value = S[k]; i.oninput = () => { S[k] = i.value; run(); }; d.append(i); fr.append(d); };
      mk('n', t('Moving average periods (n)', 'মুভিং অ্যাভারেজ পিরিয়ড (n)')); mk('alpha', t('Smoothing alpha (0 to 1)', 'স্মুথিং আলফা (০ থেকে ১)'));
      card.append(fr); const out = el('div'); card.append(out); r.append(card);
      function run() {
        S.series = ta.value; save(); out.replaceChildren();
        const x = ta.value.split(/[\s,;]+/).map((v) => parseFloat(v)).filter((v) => Number.isFinite(v));
        const n = Math.max(1, Math.round(num(S.n))), al = Math.min(Math.max(num(S.alpha), 0.01), 1);
        if (x.length < n + 2) { out.append(el('div', 'm', t('Need more periods than n.', 'n এর চেয়ে বেশি পিরিয়ড লাগবে।'))); return; }
        const ma = []; for (let i = n; i < x.length; i++) ma.push([i, x.slice(i - n, i).reduce((a, b) => a + b, 0) / n]);
        let f = x[0]; const es = [[1, f]]; for (let i = 1; i < x.length; i++) { f = al * x[i - 1] + (1 - al) * f; es.push([i, f]); }
        const nextMA = x.slice(-n).reduce((a, b) => a + b, 0) / n, nextES = al * x[x.length - 1] + (1 - al) * f;
        const err = (pairs) => { const e = pairs.map(([i, fv]) => x[i] - fv); const mad = e.reduce((a, b) => a + Math.abs(b), 0) / e.length; const mape = pairs.reduce((a, [i, fv]) => a + (x[i] ? Math.abs(x[i] - fv) / Math.abs(x[i]) : 0), 0) / pairs.length * 100; const bias = e.reduce((a, b) => a + b, 0) / e.length; return { mad, mape, bias }; };
        const em = err(ma), ee = err(es.slice(1));
        const res = el('div', 'result'); res.style.marginTop = '12px';
        const kv = (a, b) => { const k = el('div', 'kv'); k.append(el('span', '', a), el('b', '', b)); res.append(k); };
        kv(t('Next period, moving average', 'পরের পিরিয়ড, মুভিং অ্যাভারেজ'), nextMA.toFixed(1) + '  (MAD ' + em.mad.toFixed(1) + ', MAPE ' + em.mape.toFixed(1) + '%, bias ' + em.bias.toFixed(1) + ')');
        kv(t('Next period, exponential smoothing', 'পরের পিরিয়ড, এক্সপোনেনশিয়াল স্মুথিং'), nextES.toFixed(1) + '  (MAD ' + ee.mad.toFixed(1) + ', MAPE ' + ee.mape.toFixed(1) + '%, bias ' + ee.bias.toFixed(1) + ')');
        kv(t('Lower error wins on this history', 'এই ইতিহাসে কম ভুল যেটার সেটা ভালো'), em.mad <= ee.mad ? t('moving average', 'মুভিং অ্যাভারেজ') : t('exponential smoothing', 'এক্সপোনেনশিয়াল স্মুথিং'));
        out.append(res);
        out.append(chart(x, ma, es));
        const nb = el('div', 'notebox', t('Both methods lag a steady trend (they under-forecast when demand rises). Use them as a starting point and add what you know about promotions and seasons. Bias above zero means actual demand was higher than forecast.', 'দুটি পদ্ধতিই ধারাবাহিক বৃদ্ধির সময় পিছিয়ে থাকে। এটাকে শুরুর হিসাব ধরুন, প্রমোশন ও মৌসুমের তথ্য যোগ করুন। বায়াস শূন্যের বেশি মানে আসল চাহিদা ফোরকাস্টের চেয়ে বেশি ছিল।')); nb.style.marginTop = '10px'; out.append(nb);
      }
      ta.oninput = run; run();
    }
    function chart(x, ma, es) {
      const NS = 'http://www.w3.org/2000/svg'; const W = 640, H = 170, p = 18;
      const mx = Math.max(...x) * 1.1, mn = Math.min(...x) * 0.8; const X = (i) => p + i * (W - 2 * p) / (x.length - 1), Y = (v) => H - p - (v - mn) / (mx - mn || 1) * (H - 2 * p);
      const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.cssText = 'width:100%;max-width:720px;margin-top:10px';
      const line = (pts, color, dash) => { const pl = document.createElementNS(NS, 'polyline'); pl.setAttribute('points', pts.map(([i, v]) => X(i) + ',' + Y(v)).join(' ')); pl.setAttribute('fill', 'none'); pl.setAttribute('stroke', color); pl.setAttribute('stroke-width', 2); if (dash) pl.setAttribute('stroke-dasharray', dash); svg.append(pl); };
      line(x.map((v, i) => [i, v]), 'var(--ink)'); line(ma, '#f97316', '5 3'); line(es, '#14b8a6');
      return svg;
    }
    function ss(r) {
      const card = el('div', 'card'); card.append(el('h3', '', t('Safety stock with demand and lead-time variation', 'চাহিদা ও লিড টাইম পরিবর্তনসহ সেফটি স্টক')), el('div', 'm', 'SS = Z × √(L × σd² + d² × σL²)   |   ROP = d × L + SS'));
      const fr = el('div', 'frow c3');
      const out = el('div', 'result'); out.style.marginTop = '12px';
      [['d', t('Average daily demand d', 'গড় দৈনিক চাহিদা d')], ['sd', t('Std deviation of daily demand σd', 'দৈনিক চাহিদার σd')], ['L', t('Average lead time L (days)', 'গড় লিড টাইম L (দিন)')], ['sL', t('Std deviation of lead time σL (days)', 'লিড টাইমের σL (দিন)')], ['sl', t('Service level % (50 to 99.9)', 'সার্ভিস লেভেল % (৫০ থেকে ৯৯.৯)')]].forEach(([k, lab]) => { const d = el('div'); d.append(el('label', '', lab)); const i = el('input'); i.inputMode = 'decimal'; i.value = S[k]; i.oninput = () => { S[k] = i.value; run(); }; d.append(i); fr.append(d); });
      card.append(fr, out); r.append(card);
      function run() {
        save(); out.replaceChildren(); const d = num(S.d), sd = num(S.sd), L = num(S.L), sL = num(S.sL), z = Z(num(S.sl));
        const sS = z * Math.sqrt(L * sd * sd + d * d * sL * sL), rop = d * L + sS;
        const kv = (a, b) => { const k = el('div', 'kv'); k.append(el('span', '', a), el('b', '', b)); out.append(k); };
        kv('Z', z.toFixed(2)); kv(t('Safety stock', 'সেফটি স্টক'), Math.ceil(sS) + t(' units', ' ইউনিট')); kv(t('Reorder point', 'রিঅর্ডার পয়েন্ট'), Math.ceil(rop) + t(' units', ' ইউনিট')); kv(t('Safety stock if lead time were fixed', 'লিড টাইম স্থির হলে সেফটি স্টক'), Math.ceil(z * sd * Math.sqrt(L)) + t(' units', ' ইউনিট'));
      }
      run();
    }
    paintTabs(); show(); onLangChange(() => { if (tabs.isConnected) paintTabs(); });
    root.append(wrap);
  }
});
})();
