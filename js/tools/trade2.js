/* Reorder point/min-max/turnover, customs value build-up, LC cost, RFQ and PO generators. All inputs user-entered; no rates bundled. */
'use strict';
(function () {
const form = (S, key, defs, onChange) => { const c = el('div'); defs.forEach(([k, lab, txt]) => { const w = el('div'); w.append(el('label', '', lab)); const i = el('input'); if (!txt) i.inputMode = 'decimal'; i.value = S[k]; i.oninput = () => { S[k] = i.value; store.set(key, S); onChange(); }; w.append(i); c.append(w); }); return c; };
const kvs = (rows) => { const r = el('div', 'result'); rows.forEach(([a, b, big]) => { if (big) { r.append(el('div', 'm', a), el('div', 'big', b)); } else { const k = el('div', 'kv'); k.append(el('span', '', a), el('b', '', b)); r.append(k); } }); return r; };
const warn = (en, bn) => el('div', 'warnbox', t(en, bn));
const card = (title, ...kids) => { const c = el('div', 'card'); c.append(el('h3', '', title), ...kids); return c; };

registerTool({ id: 'reorder', icon: 'scale',
  title: ['Reorder Point, Min-Max & Turnover', 'রিঅর্ডার পয়েন্ট, মিন-ম্যাক্স ও টার্নওভার'],
  blurb: ['Reorder point, min-max levels, inventory turnover and days of stock from your own numbers.', 'আপনার সংখ্যা থেকে রিঅর্ডার পয়েন্ট, মিন-ম্যাক্স, ইনভেন্টরি টার্নওভার ও স্টকের দিন।'],
  async render(root) {
    const S = Object.assign({ d: 40, lt: 14, ss: 200, review: 7, cogs: 1200000, avg: 150000, days: 365, price: '' }, await store.get('reorder_inputs', {}));
    const out = el('div'); const wrap = el('div');
    const calc = () => { out.replaceChildren();
      const d = num(S.d), lt = num(S.lt), ss = num(S.ss), rv = num(S.review);
      const rop = d * lt + ss, mx = rop + d * rv, mn = ss;
      const g = el('div', 'grid c2');
      g.append(card(t('Reorder point and min-max', 'রিঅর্ডার পয়েন্ট ও মিন-ম্যাক্স'), kvs([[t('Reorder point (units)', 'রিঅর্ডার পয়েন্ট (ইউনিট)'), money(Math.ceil(rop), 0), 1], [t('Min level (= safety stock)', 'মিন লেভেল (= সেফটি স্টক)'), money(mn, 0)], [t('Max level (ROP + demand over review period)', 'ম্যাক্স লেভেল'), money(Math.ceil(mx), 0)], [t('Formula', 'ফর্মুলা'), 'ROP = daily demand x lead time + safety stock']])));
      const turns = num(S.avg) ? num(S.cogs) / num(S.avg) : 0, dio = turns ? num(S.days) / turns : 0;
      g.append(card(t('Turnover and days of stock', 'টার্নওভার ও স্টকের দিন'), kvs([[t('Inventory turnover (times per period)', 'ইনভেন্টরি টার্নওভার'), turns ? turns.toFixed(2) : '-', 1], [t('Days of inventory', 'ইনভেন্টরির দিন'), dio ? dio.toFixed(1) : '-'], [t('Formula', 'ফর্মুলা'), 'Turns = COGS / average inventory; Days = period days / turns']])));
      out.append(g, warn('Use daily demand and lead time in the same unit (days). Safety stock comes from the Safety stock tab in the Inventory Lab or your own policy. Results are only as good as your inputs.', 'দৈনিক চাহিদা ও লিড টাইম একই এককে (দিন) দিন। সেফটি স্টক ইনভেন্টরি ল্যাব থেকে বা আপনার নীতি থেকে নিন। ফলাফল আপনার ইনপুটের মতোই ভালো।')); };
    const g1 = el('div', 'grid c2');
    g1.append(card(t('Reorder inputs', 'রিঅর্ডার ইনপুট'), form(S, 'reorder_inputs', [['d', t('Average daily demand (units)', 'গড় দৈনিক চাহিদা')], ['lt', t('Lead time (days)', 'লিড টাইম (দিন)')], ['ss', t('Safety stock (units)', 'সেফটি স্টক')], ['review', t('Review period (days)', 'রিভিউ পিরিয়ড (দিন)')]], calc)),
      card(t('Turnover inputs', 'টার্নওভার ইনপুট'), form(S, 'reorder_inputs', [['cogs', t('Cost of goods sold in the period', 'পিরিয়ডে বিক্রিত পণ্যের খরচ (COGS)')], ['avg', t('Average inventory value', 'গড় ইনভেন্টরি মূল্য')], ['days', t('Days in the period', 'পিরিয়ডের দিন')]], calc)));
    wrap.append(g1, out); root.append(wrap); calc(); } });

registerTool({ id: 'valuation', icon: 'scale',
  title: ['Customs Value Build-up (CIF)', 'কাস্টমস মূল্য বিল্ড-আপ (CIF)'],
  blurb: ['Build the value customs duty is charged on from invoice, freight, insurance and other items you enter.', 'ইনভয়েস, ফ্রেইট, বীমা ও অন্যান্য আইটেম থেকে শুল্কের ভিত্তি মূল্য তৈরি।'],
  async render(root) {
    const S = Object.assign({ inv: 5000, fx: '', frt: 600, ins: '', insp: 0.3, comm: 0, assist: 0, royal: 0, disc: 0, other: 0 }, await store.get('valuation_inputs', {}));
    const out = el('div'); const wrap = el('div');
    const calc = () => { out.replaceChildren(); const inv = num(S.inv), ins = S.ins !== '' ? num(S.ins) : inv * num(S.insp) / 100;
      const cif = inv + num(S.frt) + ins + num(S.comm) + num(S.assist) + num(S.royal) - num(S.disc) + num(S.other), fx = num(S.fx);
      out.append(kvs([[t('Value for duty (CIF-style)', 'শুল্কের ভিত্তি মূল্য (CIF)'), money(cif), 1], [t('Invoice', 'ইনভয়েস'), money(inv)], [t('Freight', 'ফ্রেইট'), money(num(S.frt))], [t('Insurance', 'বীমা'), money(ins)], [t('Other additions less deductions', 'অন্যান্য যোগ-বিয়োগ'), money(num(S.comm) + num(S.assist) + num(S.royal) - num(S.disc) + num(S.other))]].concat(fx ? [[t('In local currency (x FX)', 'স্থানীয় মুদ্রায়'), money(cif * fx)]] : [])), warn('Which items must be added or may be deducted, and which exchange rate customs uses, is decided by the customs law and officer of your country (for Malaysia: Royal Malaysian Customs / JKDM). This tool only adds what you type. Confirm with your customs agent.', 'কোন আইটেম যোগ বা বাদ যাবে এবং কোন বিনিময় হার ধরা হবে তা আপনার দেশের কাস্টমস আইন ও কর্মকর্তা ঠিক করেন (মালয়েশিয়ায়: রয়েল মালয়েশিয়ান কাস্টমস / JKDM)। এই টুল শুধু আপনার দেওয়া সংখ্যা যোগ করে। আপনার কাস্টমস এজেন্টের সাথে নিশ্চিত করুন।')); };
    wrap.append(card(t('Inputs (one currency)', 'ইনপুট (এক মুদ্রায়)'), form(S, 'valuation_inputs', [['inv', t('Invoice value of goods', 'ইনভয়েস মূল্য')], ['frt', t('International freight', 'আন্তর্জাতিক ফ্রেইট')], ['ins', t('Insurance amount (leave empty to use %)', 'বীমার পরিমাণ (খালি রাখলে %)')], ['insp', t('Insurance % of invoice', 'বীমা % (ইনভয়েসের)')], ['comm', t('Buying commission / brokerage added', 'কমিশন/ব্রোকারেজ (যোগ)')], ['assist', t('Assists / tooling supplied by buyer', 'ক্রেতার সরবরাহ করা সহায়তা/টুলিং')], ['royal', t('Royalties / licence fees added', 'রয়্যালটি/লাইসেন্স ফি (যোগ)')], ['disc', t('Discounts deducted', 'ছাড় (বাদ)')], ['other', t('Other additions', 'অন্যান্য যোগ')], ['fx', t('FX: local per 1 unit (optional)', 'FX (ঐচ্ছিক)')]], calc)), out); root.append(wrap); calc(); } });

registerTool({ id: 'lccost', icon: 'scale',
  title: ['Letter of Credit (LC) Cost', 'এলসি (LC) খরচ'],
  blurb: ['Estimate bank cost of an LC from the percentages and fees on your bank quote.', 'আপনার ব্যাংকের কোটেশনের শতাংশ ও ফি থেকে এলসির ব্যাংক খরচের অনুমান।'],
  async render(root) {
    const S = Object.assign({ amt: 20000, margin: '', comm: '', commMin: '', swift: '', amend: '', acc: '', rate: '', days: '', other: '', fx: '' }, await store.get('lc_inputs', {}));
    const out = el('div'); const wrap = el('div');
    const calc = () => { out.replaceChildren(); const a = num(S.amt), margin = a * num(S.margin) / 100, comm = Math.max(a * num(S.comm) / 100, num(S.commMin)), acc = a * num(S.acc) / 100,
        funded = a - margin, interest = funded * num(S.rate) / 100 * num(S.days) / 365, tot = comm + num(S.swift) + num(S.amend) + acc + interest + num(S.other);
      const rows = [[t('Total bank cost', 'মোট ব্যাংক খরচ'), money(tot), 1], [t('As % of LC amount', 'এলসির %'), a ? (tot / a * 100).toFixed(2) + '%' : '-'], [t('Margin to deposit (cash tied up)', 'মার্জিন (আটকে থাকা টাকা)'), money(margin)], [t('Opening commission', 'ওপেনিং কমিশন'), money(comm)], [t('Acceptance commission', 'একসেপ্টেন্স কমিশন'), money(acc)], [t('Interest on funded part', 'ফান্ডেড অংশের সুদ'), money(interest)], [t('SWIFT + amendments + other', 'SWIFT + সংশোধন + অন্যান্য'), money(num(S.swift) + num(S.amend) + num(S.other))]];
      if (num(S.fx)) rows.push([t('Total in local currency', 'স্থানীয় মুদ্রায় মোট'), money(tot * num(S.fx))]);
      out.append(kvs(rows), warn('Every percentage and fee here is yours to type from the bank quote or tariff sheet. We do not hold any bank rates. Charges, margin rules and tenor differ by bank and by the central bank rules in force: confirm with your bank.', 'প্রতিটি শতাংশ ও ফি আপনি ব্যাংকের কোটেশন থেকে দেবেন। আমরা কোনো ব্যাংকের হার রাখি না। চার্জ, মার্জিন ও মেয়াদ ব্যাংকভেদে ও কেন্দ্রীয় ব্যাংকের নিয়মে বদলায়: ব্যাংকের সাথে নিশ্চিত করুন।')); };
    wrap.append(card(t('Inputs', 'ইনপুট'), form(S, 'lc_inputs', [['amt', t('LC amount', 'এলসির পরিমাণ')], ['margin', t('Margin % (cash deposit)', 'মার্জিন %')], ['comm', t('Opening commission %', 'ওপেনিং কমিশন %')], ['commMin', t('Commission minimum (amount)', 'কমিশন সর্বনিম্ন')], ['acc', t('Acceptance commission %', 'একসেপ্টেন্স কমিশন %')], ['swift', t('SWIFT / courier fees', 'SWIFT/কুরিয়ার ফি')], ['amend', t('Amendment fees', 'সংশোধন ফি')], ['rate', t('Interest rate % per year (funded part)', 'সুদের হার % বছরে')], ['days', t('Days funded', 'ফান্ডেড দিন')], ['other', t('Other bank charges', 'অন্যান্য চার্জ')], ['fx', t('FX: local per 1 unit (optional)', 'FX (ঐচ্ছিক)')]], calc)), out); root.append(wrap); calc(); } });

/* Quiet one-line note about the paid service, for pages that give the same work away free. */
function hireBlock(){
  const d = el('div', 'footer-note');
  d.append(document.createTextNode(t('Need this done for your company? The templates here are free. I write procurement SOPs, purchase order processes and supplier evaluation formats for small businesses: ', 'আপনার কোম্পানির জন্য এটা করে দিতে হবে? এখানের টেমপ্লেটগুলো ফ্রি। ছোট ব্যবসার জন্য আমি প্রকিউরমেন্ট SOP, পারচেজ অর্ডার প্রক্রিয়া ও সরবরাহকারী মূল্যায়নের ফরম্যাট লিখে দিই: ')));
  const a = el('a', '', 'fiverr.com/akibur_supply');
  a.href = 'https://www.fiverr.com/akibur_supply/write-procurement-sops-and-purchase-order-process-docs';
  a.target = '_blank'; a.rel = 'noopener noreferrer';
  d.append(a);
  return d;
}
registerTool({ id: 'rfqpo', icon: 'download',
  title: ['RFQ and Purchase Order Generator', 'RFQ ও পারচেজ অর্ডার জেনারেটর'],
  blurb: ['Fill a form, print or save a clean RFQ or purchase order as PDF. Nothing leaves your browser.', 'ফর্ম পূরণ করে RFQ বা পারচেজ অর্ডার প্রিন্ট/PDF করুন। কিছুই আপনার ব্রাউজার ছাড়ে না।'],
  async render(root) {
    const S = Object.assign({ kind: 'RFQ', buyer: '', supplier: '', ref: '', date: new Date().toISOString().slice(0, 10), incoterm: 'FOB', port: '', pay: '', deliver: '', cur: 'USD', notes: '', items: 'Item A | 100 | pcs | 5.00\nItem B | 50 | pcs | 12.50' }, await store.get('rfqpo_inputs', {}));
    const prev = el('div', 'card rfqprint'); const wrap = el('div', 'rfqwrap'); const save = () => store.set('rfqpo_inputs', S);
    const sel = el('select'); [['RFQ', 'RFQ - Request for Quotation'], ['PO', 'PO - Purchase Order']].forEach(([v, n]) => { const o = el('option', '', n); o.value = v; sel.append(o); }); sel.value = S.kind; sel.onchange = () => { S.kind = sel.value; save(); draw(); };
    const draw = () => { prev.replaceChildren(); const po = S.kind === 'PO'; const rows = S.items.split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r[0]);
      prev.append(el('h3', '', po ? t('PURCHASE ORDER', 'পারচেজ অর্ডার') : t('REQUEST FOR QUOTATION', 'কোটেশনের অনুরোধ')));
      [['Ref', S.ref], [t('Date', 'তারিখ'), S.date], [t('Buyer', 'ক্রেতা'), S.buyer], [t('Supplier', 'সরবরাহকারী'), S.supplier], ['Incoterm', S.incoterm + (S.port ? ' ' + S.port : '')], [t('Payment terms', 'পেমেন্ট শর্ত'), S.pay], [t('Delivery required by', 'ডেলিভারি তারিখ'), S.deliver]].forEach(([a, b]) => { const k = el('div', 'kv'); k.append(el('span', '', a), el('b', '', b || '-')); prev.append(k); });
      const tb = el('table', 'tbl'); const h = el('tr'); ['#', t('Description', 'বিবরণ'), t('Qty', 'পরিমাণ'), t('Unit', 'একক')].concat(po ? [t('Unit price', 'দর') + ' ' + S.cur, t('Amount', 'মোট')] : [t('Your unit price', 'আপনার দর')]).forEach(x => h.append(el('th', '', x))); tb.append(h);
      let tot = 0; rows.forEach((r, i) => { const q = num(r[1]), p = num(r[3]), a = q * p; tot += a; const tr = el('tr'); [i + 1, r[0], r[1] || '', r[2] || ''].forEach(x => tr.append(el('td', '', String(x)))); if (po) { tr.append(el('td', '', money(p)), el('td', '', money(a))); } else tr.append(el('td', '', '')); tb.append(tr); });
      prev.append(tb); if (po) prev.append(kvs([[t('Total', 'মোট') + ' ' + S.cur, money(tot), 1]]));
      if (!po) prev.append(el('div', 'm', t('Please quote unit price, MOQ, lead time, validity, packing, Incoterm and payment terms.', 'অনুগ্রহ করে দর, MOQ, লিড টাইম, মেয়াদ, প্যাকিং, Incoterm ও পেমেন্ট শর্ত জানান।')));
      if (S.notes) prev.append(el('div', 'm', S.notes)); };
    const inp = (k, lab, ta) => { const w = el('div'); w.append(el('label', '', lab)); const i = el(ta ? 'textarea' : 'input'); if (ta) i.rows = 5; i.value = S[k]; i.oninput = () => { S[k] = i.value; save(); draw(); }; w.append(i); return w; };
    const f = card(t('Details', 'বিবরণ'), el('label', '', t('Document type', 'ডকুমেন্টের ধরন')), sel, inp('buyer', t('Buyer (name, address)', 'ক্রেতা (নাম, ঠিকানা)')), inp('supplier', t('Supplier', 'সরবরাহকারী')), inp('ref', t('Reference no.', 'রেফারেন্স নং')), inp('date', t('Date (YYYY-MM-DD)', 'তারিখ')), inp('incoterm', 'Incoterm'), inp('port', t('Named place / port', 'স্থান / বন্দর')), inp('pay', t('Payment terms', 'পেমেন্ট শর্ত')), inp('deliver', t('Delivery required by', 'ডেলিভারি তারিখ')), inp('cur', t('Currency', 'মুদ্রা')), inp('items', t('Items, one per line: description | qty | unit | unit price', 'আইটেম, প্রতি লাইনে একটি: বিবরণ | পরিমাণ | একক | দর'), 1), inp('notes', t('Notes', 'নোট'), 1));
    const pb = el('button', 'btn p', t('Print / save PDF', 'প্রিন্ট / PDF সেভ')); pb.onclick = () => window.print();
    wrap.append(el('div', 'notebox', t('Template only, not legal advice. Add your own terms and have a contract reviewed where it matters. Stored only in this browser.', 'শুধু টেমপ্লেট, আইনি পরামর্শ নয়। নিজের শর্ত যোগ করুন, গুরুত্বপূর্ণ ক্ষেত্রে চুক্তি যাচাই করান। শুধু এই ব্রাউজারে থাকে।')), f, pb, prev); wrap.append(hireBlock()); root.append(wrap); draw(); } });
})();
