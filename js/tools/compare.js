/* Compare supplier / forwarder offers by landed cost per unit, plus a weighted supplier scorecard. */
'use strict';
(function () {
registerTool({
  id: 'compare', icon: 'scale',
  title: ['Quote & Supplier Compare', 'কোটেশন ও সাপ্লায়ার তুলনা'],
  blurb: ['Put up to 4 offers side by side: total landed cost per unit, payment-term cost, and a weighted supplier score.', 'সর্বোচ্চ ৪টি অফার পাশাপাশি: প্রতি ইউনিট মোট ল্যান্ডেড খরচ, পেমেন্ট টার্মের খরচ ও ওজনযুক্ত সাপ্লায়ার স্কোর।'],
  async render(root) {
    const mkOffer = (n, p, f) => ({ name: n, price: p, freight: f, duty: 10, other: 200, days: 0, q: 4, d: 3, c: 4, fl: 3 });
    const S = Object.assign({ qty: 1000, rate: 8, w: { q: 40, d: 30, c: 15, fl: 15 }, offers: [mkOffer('Supplier A', 5.0, 1800), mkOffer('Supplier B', 4.7, 2600), mkOffer('Supplier C', 5.3, 1200), mkOffer('', 0, 0)] }, await store.get('compare_inputs', {}));
    const save = () => store.set('compare_inputs', S);
    const wrap = el('div');
    const top = el('div', 'card'); const fr = el('div', 'frow c2');
    [['qty', t('Quantity (units)', 'পরিমাণ (ইউনিট)')], ['rate', t('Your cost of money, % per year', 'আপনার টাকার খরচ, বছরে %')]].forEach(([k, lab]) => { const d = el('div'); d.append(el('label', '', lab)); const i = el('input'); i.inputMode = 'decimal'; i.value = S[k]; i.oninput = () => { S[k] = i.value; save(); calc(); }; d.append(i); fr.append(d); });
    top.append(el('h3', '', t('Same goods, different offers', 'একই পণ্য, ভিন্ন অফার')), fr); wrap.append(top);
    const cols = el('div', 'grid c2'); cols.style.marginTop = '12px'; wrap.append(cols);
    const F = [['name', t('Name', 'নাম'), 'text'], ['price', t('Unit price', 'ইউনিট দাম')], ['freight', t('Freight + insurance (total)', 'ফ্রেইট + বীমা (মোট)')], ['duty', t('Duty and taxes, % of goods + freight', 'শুল্ক ও কর, পণ্য + ফ্রেইটের %')], ['other', t('Other costs (total)', 'অন্যান্য খরচ (মোট)')], ['days', t('Payment terms, days after shipment (0 = pay upfront)', 'পেমেন্ট টার্ম, শিপমেন্টের কত দিন পরে (০ = আগে)')]];
    S.offers.forEach((o) => {
      const c = el('div', 'card');
      F.forEach(([k, lab, ty]) => { const d = el('div'); d.style.marginTop = '6px'; d.append(el('label', '', lab)); const i = el('input'); if (!ty) i.inputMode = 'decimal'; i.value = o[k]; i.oninput = () => { o[k] = ty ? i.value : i.value; save(); calc(); }; d.append(i); c.append(d); });
      cols.append(c);
    });
    const res = el('div'); res.style.marginTop = '12px'; wrap.append(res);
    const sc = el('div', 'card'); sc.style.marginTop = '12px'; wrap.append(sc);
    function calc() {
      res.replaceChildren(); const q = Math.max(num(S.qty), 1), r = num(S.rate) / 100;
      const rows = S.offers.filter((o) => num(o.price) > 0).map((o) => {
        const goods = num(o.price) * q, fr = num(o.freight), duty = (goods + fr) * num(o.duty) / 100, other = num(o.other);
        const upfrontBonus = goods * r * num(o.days) / 365; // value of credit time (financing benefit)
        const total = goods + fr + duty + other; const net = total - upfrontBonus;
        return { o, total, net, per: total / q, perNet: net / q, bonus: upfrontBonus };
      });
      if (!rows.length) return;
      const best = Math.min(...rows.map((x) => x.perNet));
      const card = el('div', 'card'); card.append(el('h3', '', t('Landed cost per unit', 'প্রতি ইউনিট ল্যান্ডেড খরচ')));
      rows.sort((a, b) => a.perNet - b.perNet).forEach((x, i) => {
        const k = el('div', 'kv'); k.append(el('span', '', (i + 1) + '. ' + (x.o.name || '-')), el('b', '', money(x.per, 3) + (x.bonus > 0 ? '  →  ' + money(x.perNet, 3) + ' ' + t('after credit-time value', 'ক্রেডিট সময়ের মূল্য বাদে') : '') + (x.perNet === best ? '  ✓' : '')));
        card.append(k);
        const m = el('div', 'm', t('Total ', 'মোট ') + money0(x.total) + (i ? '  (+' + ((x.perNet / best - 1) * 100).toFixed(1) + '%)' : '')); card.append(m);
      });
      card.append(el('div', 'notebox', t('Lowest landed cost is not always best: add quality, delivery reliability and risk (scorecard below). Credit time is valued at your cost of money; set the rate to 0 to ignore it.', 'সবচেয়ে কম ল্যান্ডেড খরচই সবসময় সেরা নয়: মান, সময়মতো ডেলিভারি ও ঝুঁকিও দেখুন (নিচে স্কোরকার্ড)। ক্রেডিট সময় আপনার টাকার খরচ ধরে মূল্যায়ন করা হয়; উপেক্ষা করতে রেট ০ দিন।')));
      res.append(card);
      // scorecard
      sc.replaceChildren(); sc.append(el('h3', '', t('Weighted supplier scorecard', 'ওজনযুক্ত সাপ্লায়ার স্কোরকার্ড')), el('div', 'm', t('Rate each supplier 1 (poor) to 5 (excellent). Weights are percentages.', 'প্রতিটি সাপ্লায়ারকে ১ (খারাপ) থেকে ৫ (চমৎকার) দিন। ওজন শতাংশে।')));
      const crit = [['q', t('Quality', 'মান')], ['d', t('On-time delivery', 'সময়মতো ডেলিভারি')], ['c', t('Communication', 'যোগাযোগ')], ['fl', t('Flexibility', 'নমনীয়তা')]];
      const wr = el('div', 'frow c3'); wr.style.marginTop = '8px';
      crit.forEach(([k, lab]) => { const d = el('div'); d.append(el('label', '', lab + ' %')); const i = el('input'); i.inputMode = 'decimal'; i.value = S.w[k]; i.oninput = () => { S.w[k] = i.value; save(); score(); }; d.append(i); wr.append(d); });
      sc.append(wr);
      S.offers.filter((o) => num(o.price) > 0).forEach((o) => {
        const row = el('div', 'frow c3'); row.style.marginTop = '8px'; const lab = el('div'); lab.append(el('label', '', o.name || '-'));
        row.append(lab);
        crit.forEach(([k, l]) => { const d = el('div'); d.append(el('label', '', l)); const i = el('input'); i.inputMode = 'decimal'; i.value = o[k]; i.oninput = () => { o[k] = i.value; save(); score(); }; d.append(i); row.append(d); });
        sc.append(row);
      });
      const so = el('div', 'result'); so.style.marginTop = '10px'; sc.append(so);
      function score() {
        so.replaceChildren(); const tw = crit.reduce((a, [k]) => a + num(S.w[k]), 0) || 1;
        S.offers.filter((o) => num(o.price) > 0).map((o) => ({ o, s: crit.reduce((a, [k]) => a + Math.min(5, Math.max(0, num(o[k]))) * num(S.w[k]), 0) / tw })).sort((a, b) => b.s - a.s).forEach((x) => { const k = el('div', 'kv'); k.append(el('span', '', x.o.name || '-'), el('b', '', x.s.toFixed(2) + ' / 5')); so.append(k); });
      }
      score();
    }
    root.append(wrap); calc();
  }
});
})();
