/* Currency rates panel and converter. Rates are a static file refreshed daily on our site; the visitor's browser calls nothing external. */
'use strict';
const FX = { data: null,
  async load() { if (FX.data) return FX.data; let d = null; try { const r = await fetch('rates.json', { cache: 'no-store' }); if (r.ok) d = await r.json(); } catch (e) { d = null; } if (!d || !d.rates) d = FX_SNAPSHOT; FX.data = d; return d; },
  name(c) { try { return new Intl.DisplayNames([LANG === 'bn' ? 'bn' : 'en'], { type: 'currency' }).of(c); } catch (e) { return c; } },
  conv(v, from, to) { const r = FX.data.rates; return v / r[from] * r[to]; } };
(function () {
const MAIN = ['MYR', 'USD', 'SGD', 'CNY', 'EUR', 'GBP', 'BDT', 'INR', 'PKR', 'AED', 'SAR', 'JPY', 'CAD', 'AUD', 'TRY', 'RUB', 'BRL', 'ZAR'];
registerTool({
  id: 'fx', icon: 'calculator',
  title: ['Currency Rates and Converter', 'মুদ্রার রেট ও কনভার্টার'],
  blurb: ['Indicative rates for about 150 world currencies, updated daily from a free source. Prices in your own currency.', 'প্রায় ১৫০টি বিশ্ব মুদ্রার ইঙ্গিতমূলক রেট, বিনামূল্যের উৎস থেকে প্রতিদিন হালনাগাদ।'],
  async render(root) {
    const D = await FX.load(); const codes = Object.keys(D.rates).sort();
    const S = Object.assign({ amt: 100, from: 'USD', to: 'MYR' }, await store.get('fx_inputs', {})); const save = () => store.set('fx_inputs', S);
    const wrap = el('div'); const card = el('div', 'card'); card.style.marginBottom = '12px';
    card.append(el('div', '', t('Rates as of ' + D.date + '. Indicative market-style rates, NOT bank or card rates and not for payments. Banks and money transfer services add their own margin and fees. Use for rough pricing only.', 'রেট ' + D.date + ' তারিখের। ইঙ্গিতমূলক বাজার-ধরনের রেট, ব্যাংক বা কার্ড রেট নয়, পেমেন্টের জন্য নয়। ব্যাংক ও মানি ট্রান্সফার সেবা নিজস্ব মার্জিন ও ফি যোগ করে। শুধু মোটামুটি দামের জন্য।')));
    wrap.append(card);
    const g = el('div', 'frow c3'); const out = el('div', 'card'); out.style.marginTop = '12px';
    const mkSel = (key, label) => { const d = el('div'); d.append(el('label', '', label)); const s = el('select'); codes.forEach(c => { const o = el('option', '', c + ' - ' + FX.name(c)); o.value = c; if (c === S[key]) o.selected = true; s.append(o); }); s.onchange = () => { S[key] = s.value; save(); draw(); }; d.append(s); g.append(d); };
    const da = el('div'); da.append(el('label', '', t('Amount', 'পরিমাণ'))); const ia = el('input'); ia.type = 'number'; ia.min = '0'; ia.step = 'any'; ia.value = S.amt; ia.oninput = () => { S.amt = Number(ia.value) || 0; save(); draw(); }; da.append(ia); g.append(da);
    mkSel('from', t('From', 'থেকে')); mkSel('to', t('To', 'এতে')); wrap.append(g, out);
    const tab = el('div', 'card'); tab.style.marginTop = '12px'; wrap.append(tab);
    function draw() {
      out.replaceChildren(); const v = FX.conv(S.amt, S.from, S.to); out.append(el('h3', '', S.amt.toLocaleString('en-US') + ' ' + S.from + ' = ' + v.toLocaleString('en-US', { maximumFractionDigits: v < 1 ? 6 : 2 }) + ' ' + S.to), el('div', 'm', '1 ' + S.from + ' = ' + FX.conv(1, S.from, S.to).toPrecision(6) + ' ' + S.to));
      tab.replaceChildren(); tab.append(el('h3', '', t('1 ' + S.from + ' in main currencies', '১ ' + S.from + ' প্রধান মুদ্রায়')));
      const tb = el('table', 'tbl'); MAIN.filter(c => D.rates[c] && c !== S.from).forEach(c => { const tr = el('tr'); tr.append(el('th', '', c + ' ' + FX.name(c)), el('td', '', FX.conv(1, S.from, c).toPrecision(6))); tb.append(tr); }); const w = el('div'); w.style.overflowX = 'auto'; w.append(tb); tab.append(w);
    }
    const src = el('div', 'm', t('Source: exchange-api by fawazahmed0 (Creative Commons Zero, https://github.com/fawazahmed0/exchange-api). Our site fetches the file once a day and stores it, so your browser contacts no outside service. Currency names come from your browser. We do not guarantee accuracy or timeliness.', 'উৎস: fawazahmed0-এর exchange-api (Creative Commons Zero, https://github.com/fawazahmed0/exchange-api)। আমাদের সাইট দিনে একবার ফাইলটি এনে সংরক্ষণ করে, তাই আপনার ব্রাউজার বাইরের কোনো সেবায় যায় না। মুদ্রার নাম আপনার ব্রাউজার থেকে। নির্ভুলতা বা সময়োপযোগিতার নিশ্চয়তা নেই।')); src.style.marginTop = '10px';
    wrap.append(src); onLangChange(draw); draw(); root.append(wrap);
  }
});
})();
