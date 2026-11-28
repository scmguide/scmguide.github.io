/* Roles and concepts comparisons, Spreadsheet Formula Cookbook, Warehouse Cutoff Analysis. Original wording. */
'use strict';
(function () {
const tbl = (head, rows) => {
  const tb = el('table', 'tbl'); const th = el('tr'); head.forEach(h => th.append(el('th', '', h))); tb.append(th);
  rows.forEach(r => { const tr = el('tr'); r.forEach((c, i) => tr.append(el(i ? 'td' : 'th', '', c))); tb.append(tr); });
  const w = el('div'); w.style.overflowX = 'auto'; w.append(tb); return w;
};
const card = (title, ...kids) => { const c = el('div', 'card'); c.style.marginBottom = '14px'; c.append(el('h3', '', title)); kids.forEach(k => c.append(k)); return c; };
const note = (txt) => { const d = el('div', 'm', txt); d.style.marginTop = '8px'; return d; };
const P = (en, bn) => t(en, bn);

registerTool({
  id: 'concepts', icon: 'layers',
  title: ['Roles and concepts (side by side)', 'পদ ও ধারণা (পাশাপাশি তুলনা)'],
  blurb: ['Supply chain vs logistics manager, purchasing vs procurement, demand vs supply vs capacity vs inventory planning.', 'সাপ্লাই চেইন বনাম লজিস্টিকস ম্যানেজার, পারচেজিং বনাম প্রকিউরমেন্ট, ডিমান্ড/সাপ্লাই/ক্যাপাসিটি/ইনভেন্টরি প্ল্যানিং।'],
  async render(root) {
    const wrap = el('div');
    wrap.append(note(P('Our own plain summaries. Job titles differ between companies, so read a real job advert before you decide. These are general descriptions, not rules.', 'আমাদের নিজস্ব সহজ সারসংক্ষেপ। কোম্পানিভেদে পদের নাম আলাদা, তাই সিদ্ধান্তের আগে আসল চাকরির বিজ্ঞপ্তি পড়ুন। এগুলো সাধারণ বর্ণনা, নিয়ম নয়।')));
    wrap.append(card(P('Supply chain manager vs logistics manager', 'সাপ্লাই চেইন ম্যানেজার বনাম লজিস্টিকস ম্যানেজার'),
      tbl([P('Topic', 'বিষয়'), P('Supply chain manager', 'সাপ্লাই চেইন ম্যানেজার'), P('Logistics manager', 'লজিস্টিকস ম্যানেজার')], [
        [P('Scope', 'পরিধি'), P('Whole flow: planning, sourcing, making, delivering, returns.', 'পুরো প্রবাহ: পরিকল্পনা, সংগ্রহ, উৎপাদন, ডেলিভারি, রিটার্ন।'), P('Moving and storing goods: transport, warehouse, delivery.', 'পণ্য সরানো ও রাখা: পরিবহন, গুদাম, ডেলিভারি।')],
        [P('Main question', 'মূল প্রশ্ন'), P('Are we buying, making and holding the right amount?', 'আমরা সঠিক পরিমাণ কিনছি, বানাচ্ছি ও রাখছি কি?'), P('Is it in the right place, on time, at fair cost?', 'সঠিক জায়গায়, সময়মতো, ন্যায্য খরচে পৌঁছাচ্ছে কি?')],
        [P('Works with', 'কাজ করেন'), P('Sales, finance, production, suppliers.', 'সেলস, ফাইন্যান্স, প্রোডাকশন, সরবরাহকারী।'), P('Carriers, freight forwarders, warehouse teams, customs agents.', 'ক্যারিয়ার, ফ্রেইট ফরওয়ার্ডার, গুদাম টিম, কাস্টমস এজেন্ট।')],
        [P('Typical numbers', 'সাধারণ সূচক'), P('Forecast accuracy, inventory turns, cash-to-cash cycle, OTIF.', 'ফোরকাস্ট নির্ভুলতা, ইনভেন্টরি টার্ন, ক্যাশ-টু-ক্যাশ, OTIF।'), P('Freight cost per unit, on-time delivery, dock-to-stock time, damage rate.', 'প্রতি ইউনিটে ফ্রেইট খরচ, সময়মতো ডেলিভারি, ডক-টু-স্টক সময়, ক্ষতির হার।')],
        [P('Relationship', 'সম্পর্ক'), P('Logistics is usually one part of supply chain management.', 'লজিস্টিকস সাধারণত সাপ্লাই চেইনের একটি অংশ।'), P('Often reports into, or sits beside, the supply chain function.', 'প্রায়ই সাপ্লাই চেইন বিভাগের অধীনে বা পাশে থাকে।')],
      ])));
    wrap.append(card(P('Purchasing vs procurement', 'পারচেজিং বনাম প্রকিউরমেন্ট'),
      tbl([P('Topic', 'বিষয়'), P('Purchasing', 'পারচেজিং'), P('Procurement', 'প্রকিউরমেন্ট')], [
        [P('Focus', 'ফোকাস'), P('The buying transaction: order, confirm, receive, pay.', 'কেনার লেনদেন: অর্ডার, নিশ্চিত, গ্রহণ, পেমেন্ট।'), P('The whole sourcing cycle: need, supplier search, negotiation, contract, supplier review.', 'পুরো সোর্সিং চক্র: চাহিদা, সরবরাহকারী খোঁজা, দরদাম, চুক্তি, মূল্যায়ন।')],
        [P('Time view', 'সময়ের দৃষ্টি'), P('Short term, day to day.', 'স্বল্পমেয়াদি, দৈনন্দিন।'), P('Medium to long term, strategic.', 'মাঝারি থেকে দীর্ঘমেয়াদি, কৌশলগত।')],
        [P('Typical tools', 'সাধারণ টুল'), P('PO, GRN, 3-way match.', 'PO, GRN, 3-way match।'), P('RFQ/RFP, supplier scorecards, contracts, total cost of ownership.', 'RFQ/RFP, সরবরাহকারী স্কোরকার্ড, চুক্তি, মোট মালিকানা খরচ।')],
        [P('Goal', 'লক্ষ্য'), P('Get the right item when needed, correctly paid.', 'দরকারমতো সঠিক পণ্য, সঠিক পেমেন্টসহ।'), P('Best total value and low supplier risk over time.', 'সময়ের সাথে সর্বোত্তম মোট মূল্য ও কম সরবরাহকারী ঝুঁকি।')],
      ]), note(P('Many companies use the two words as the same thing. The split above is a common way to teach it.', 'অনেক কোম্পানি দুটি শব্দ একই অর্থে ব্যবহার করে। উপরের ভাগটি শেখানোর একটি প্রচলিত উপায়।'))));
    wrap.append(card(P('Demand vs supply vs capacity vs inventory planning', 'ডিমান্ড বনাম সাপ্লাই বনাম ক্যাপাসিটি বনাম ইনভেন্টরি প্ল্যানিং'),
      tbl([P('Plan', 'প্ল্যান'), P('Question it answers', 'যে প্রশ্নের উত্তর'), P('Example output', 'উদাহরণ ফল'), P('Typical risk if weak', 'দুর্বল হলে ঝুঁকি')], [
        [P('Demand', 'ডিমান্ড'), P('How much will customers want, and when?', 'গ্রাহক কখন কত চাইবে?'), P('Forecast by item and week', 'আইটেম ও সপ্তাহ ধরে ফোরকাস্ট'), P('Stockouts or excess stock', 'স্টক শেষ বা বাড়তি স্টক')],
        [P('Supply', 'সাপ্লাই'), P('What can we buy or make, and when will it arrive?', 'কী কিনতে বা বানাতে পারব, কবে আসবে?'), P('Purchase and production plan', 'ক্রয় ও উৎপাদন পরিকল্পনা'), P('Late orders, rush freight', 'দেরির অর্ডার, জরুরি ফ্রেইট')],
        [P('Capacity', 'ক্যাপাসিটি'), P('Can our machines, people, dock doors and trucks handle the plan?', 'আমাদের মেশিন, লোক, ডক ও ট্রাক কি পরিকল্পনা সামলাতে পারবে?'), P('Hours or pallets per day vs plan', 'দিনে ঘণ্টা বা প্যালেট বনাম পরিকল্পনা'), P('Bottlenecks, overtime, missed cutoffs', 'বটলনেক, ওভারটাইম, কাটঅফ মিস')],
        [P('Inventory', 'ইনভেন্টরি'), P('How much stock, where, to cover the gap safely?', 'ফাঁক সুরক্ষিতভাবে ঢাকতে কোথায় কত স্টক?'), P('Safety stock, reorder points', 'সেফটি স্টক, রিঅর্ডার পয়েন্ট'), P('Cash tied up or lost sales', 'আটকে থাকা টাকা বা হারানো বিক্রি')],
      ]), note(P('They work as a loop: a demand change moves supply, capacity and inventory. Our Inventory tool and the S&OP glossary entry cover the numbers.', 'এগুলো একটি চক্র: ডিমান্ড বদলালে সাপ্লাই, ক্যাপাসিটি ও ইনভেন্টরি বদলায়। সংখ্যার জন্য ইনভেন্টরি টুল ও S&OP শব্দকোষ দেখুন।'))));
    root.append(wrap);
  }
});

/* ---------- Formula cookbook ---------- */
const SHEET = 'A: Order  B: Supplier  C: Status  D: Qty  E: Unit cost  F: Due  G: Delivered (rows 2-7)';
const FX = [
  ['=COUNTIF(C2:C7,"Delayed")', 'Count delayed orders', 'দেরির অর্ডার গণনা', 'ok'],
  ['=SUMIFS(D2:D7,B2:B7,"Acme",C2:C7,"Delivered")', 'Units delivered by one supplier', 'এক সরবরাহকারীর ডেলিভারি করা ইউনিট', 'ok'],
  ['=SUMPRODUCT(D2:D7,E2:E7)', 'Total order value', 'মোট অর্ডার মূল্য', 'ok'],
  ['=SUMPRODUCT((B2:B7="Acme")*D2:D7*E2:E7)', 'Order value for one supplier', 'এক সরবরাহকারীর অর্ডার মূল্য', 'ok'],
  ['=SUMPRODUCT(D2:D7,E2:E7)/SUM(D2:D7)', 'Weighted average unit cost', 'ওজনযুক্ত গড় ইউনিট খরচ', 'ok'],
  ['=SUMPRODUCT((G2:G7<>"")*(G2:G7<=F2:F7))/COUNT(G2:G7)', 'On-time delivery rate (format as %)', 'সময়মতো ডেলিভারির হার (% ফরম্যাট)', 'ok'],
  ['=MAX(0,G3-F3)', 'Days late (never negative)', 'কত দিন দেরি (ঋণাত্মক নয়)', 'ok'],
  ['=COUNTBLANK(G2:G7)', 'Orders not yet delivered', 'এখনও ডেলিভারি হয়নি এমন অর্ডার', 'ok'],
  ['=INDEX(E2:E7,MATCH("PO-103",A2:A7,0))', 'Look up a unit cost by order number', 'অর্ডার নম্বর দিয়ে ইউনিট খরচ খোঁজা', 'ok'],
  ['=IFERROR(INDEX(E2:E7,MATCH("PO-999",A2:A7,0)),"Not found")', 'Lookup with a friendly message', 'বন্ধুত্বপূর্ণ বার্তাসহ খোঁজা', 'ok'],
  ['=WORKDAY.INTL(F2,5,1)', 'Date 5 working days after due date (Sat+Sun off)', 'নির্ধারিত তারিখের ৫ কর্মদিবস পর (শনি+রবি ছুটি)', 'ok'],
  ['=NETWORKDAYS.INTL(F2,F7,1)', 'Working days between two dates', 'দুই তারিখের মধ্যে কর্মদিবস', 'ok'],
  ['=EOMONTH(F2,0)', 'Month end of a date (format as date)', 'তারিখের মাসের শেষ দিন (তারিখ ফরম্যাট)', 'ok'],
  ['=EDATE(F2,1)', 'Same day next month, e.g. payment terms', 'পরের মাসের একই দিন, যেমন পেমেন্টের শর্ত', 'ok'],
  ['=ROUNDUP(130/48,0)', 'Pallets needed: 130 cartons, 48 per pallet', 'প্যালেট লাগবে: ১৩০ কার্টন, প্রতি প্যালেটে ৪৮', 'ok'],
  ['=50*40*30/1000000', 'CBM of a 50x40x30 cm carton', '৫০x৪০x৩০ সেমি কার্টনের CBM', 'ok'],
  ['=MAX(180,1.2*167)', 'Chargeable weight: higher of actual kg and volume kg (example numbers)', 'চার্জেবল ওজন: প্রকৃত কেজি ও ভলিউম কেজির বড়টি (উদাহরণ)', 'ok'],
  ['=ROUND(SQRT(2*12000*50/2.4),0)', 'EOQ: demand 12000/yr, order cost 50, holding 2.4', 'EOQ: বার্ষিক চাহিদা ১২০০০, অর্ডার খরচ ৫০, হোল্ডিং ২.৪', 'ok'],
  ['=40*9+120', 'Reorder point: 40/day x 9 days lead time + 120 safety stock', 'রিঅর্ডার পয়েন্ট: ৪০/দিন x ৯ দিন + ১২০ সেফটি স্টক', 'ok'],
  ['=ROUND(NORM.S.INV(0.95)*20*SQRT(9),1)', 'Safety stock for 95% service, daily sd 20, 9-day lead time', '৯৫% সার্ভিসের সেফটি স্টক, দৈনিক sd ২০, ৯ দিন লিডটাইম', 'new'],
  ['=IFS(G2<F2,"Early",G2=F2,"On time",G2>F2,"Late")', 'Label each order Early / On time / Late', 'প্রতিটি অর্ডারকে আগে/সময়মতো/দেরি লেবেল', 'new'],
  ['=MAXIFS(E2:E7,B2:B7,"Acme")', 'Highest unit cost for one supplier', 'এক সরবরাহকারীর সর্বোচ্চ ইউনিট খরচ', 'new'],
  ['=TEXTJOIN(", ",TRUE,B2,A2)', 'Join text with a separator', 'বিভাজক দিয়ে লেখা জোড়া', 'new'],
  ['=XLOOKUP("PO-103",A2:A7,E2:E7,"Not found")', 'Modern lookup, any direction', 'আধুনিক লুকআপ, যেকোনো দিকে', '365'],
  ['=TEXTJOIN(", ",TRUE,FILTER(A2:A7,C2:C7="Delayed","None"))', 'List all delayed order numbers', 'সব দেরির অর্ডার নম্বরের তালিকা', '365'],
  ['=LET(v,D2*E2,v*1.1)', 'Name a value once, reuse it (line value +10%)', 'একবার নাম দিয়ে আবার ব্যবহার (লাইন মূল্য +১০%)', '365'],
  ['=COUNTA(UNIQUE(B2:B7))', 'How many different suppliers', 'কতজন আলাদা সরবরাহকারী', '365'],
];
const BADGE = { ok: ['Tested in LibreOffice: works', 'LibreOffice-এ পরীক্ষিত: কাজ করে'], 'new': ['Excel 2019 or newer. Not tested here', 'Excel 2019 বা নতুন। এখানে পরীক্ষা হয়নি'], '365': ['Microsoft 365 / Excel 2021 only. Not tested here', 'শুধু Microsoft 365 / Excel 2021। এখানে পরীক্ষা হয়নি'] };
registerTool({
  id: 'cookbook', icon: 'calculator',
  title: ['Spreadsheet Formula Cookbook', 'স্প্রেডশিট ফর্মুলা কুকবুক'],
  blurb: ['27 ready formulas for supply chain work, with our own example data and honest compatibility labels.', 'সাপ্লাই চেইনের কাজের ২৭টি তৈরি ফর্মুলা, নিজস্ব উদাহরণ ও সৎ সামঞ্জস্য লেবেলসহ।'],
  async render(root) {
    const wrap = el('div');
    wrap.append(note(P('Example sheet layout used below: ', 'নিচের উদাহরণের শিট: ') + SHEET));
    wrap.append(note(P('Check each formula on your own data. Function names and separators can differ in other languages of Excel and in Google Sheets. "Tested" means we ran it in LibreOffice 7.3 on the example data and the result matched what we expected.', 'নিজের ডেটায় প্রতিটি ফর্মুলা যাচাই করুন। Excel-এর অন্য ভাষায় ও Google Sheets-এ ফাংশনের নাম বা বিভাজক আলাদা হতে পারে। "পরীক্ষিত" মানে আমরা LibreOffice 7.3-এ উদাহরণ ডেটায় চালিয়েছি ও ফল প্রত্যাশামতো এসেছে।')));
    const sb = el('div', 'searchbig'); sb.append(iconEl('search', 18)); const inp = el('input'); inp.placeholder = P('Filter: lookup, date, stock...', 'ফিল্টার: lookup, date, stock...'); sb.append(inp); sb.style.marginTop = '12px'; wrap.append(sb);
    const out = el('div'); out.style.marginTop = '12px'; wrap.append(out);
    function draw() {
      out.replaceChildren(); const q = inp.value.trim().toLowerCase();
      FX.filter(x => !q || (x[0] + x[1] + x[2]).toLowerCase().includes(q)).forEach(x => {
        const c = el('div', 'card'); c.style.marginBottom = '10px';
        const code = el('code', '', x[0]); code.style.cssText = 'display:block;overflow-x:auto;padding:8px;border-radius:8px;background:rgba(127,127,127,.12)';
        c.append(el('h3', '', LANG === 'bn' ? x[2] : x[1]), code);
        const b = el('div', 'm', P(BADGE[x[3]][0], BADGE[x[3]][1])); b.style.marginTop = '6px'; c.append(b);
        const cp = el('button', 'btn', P('Copy', 'কপি')); cp.style.cssText = 'margin-top:6px;padding:6px 12px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer';
        cp.onclick = async () => { try { await navigator.clipboard.writeText(x[0]); cp.textContent = P('Copied', 'কপি হয়েছে'); } catch (e) { cp.textContent = P('Select and copy by hand', 'হাতে সিলেক্ট করে কপি করুন'); } };
        c.append(cp); out.append(c);
      });
    }
    inp.oninput = draw; onLangChange(draw); draw(); root.append(wrap);
  }
});

/* ---------- Warehouse cutoff analysis ---------- */
const CAUSES = [
  ['People', 'লোক', ['Not enough pickers or packers on shift', 'Late shift start or handover gaps', 'New staff not yet trained']],
  ['Process', 'প্রক্রিয়া', ['Orders released to the floor too late', 'Pick, pack, label and load steps wait on each other', 'No clear cutoff time shown to the floor']],
  ['System', 'সিস্টেম', ['Scans posted late to the system', 'Order or label printing delays', 'Interface errors between systems']],
  ['Stock', 'স্টক', ['Item not at its pick location', 'Short stock found during picking', 'Replenishment late']],
  ['Equipment and space', 'সরঞ্জাম ও জায়গা', ['Forklift or scanner shortage', 'Dock doors or staging area full', 'Machine breakdown']],
  ['Carrier and outside', 'ক্যারিয়ার ও বাইরের', ['Truck arrives late or leaves early', 'Paperwork not ready from customer or carrier', 'Peak-day volume spike']],
];
registerTool({
  id: 'cutoff', icon: 'clock',
  title: ['Warehouse Cutoff Analysis (fishbone + KPIs)', 'গুদাম কাটঅফ বিশ্লেষণ (ফিশবোন + KPI)'],
  blurb: ['Find why shipments miss the carrier cutoff: editable cause worksheet and three KPI calculators.', 'শিপমেন্ট কেন ক্যারিয়ারের কাটঅফ মিস করে: সম্পাদনযোগ্য কারণ-শিট ও তিনটি KPI ক্যালকুলেটর।'],
  async render(root) {
    const S = Object.assign({ checked: {}, extra: {}, plan: 100, ontime: 88, orders: 120, ready: 96, lag: '10:02, 10:09\n10:15, 10:50\n11:00, 11:04' }, await store.get('cutoff_inputs', {}));
    const save = () => store.set('cutoff_inputs', S);
    const wrap = el('div');
    wrap.append(note(P('The causes below are possible contributors, not confirmed causes. Tick one only after you checked it with real data (timestamps, counts, a walk of the floor). Add your own in the boxes. Your entries stay on this device.', 'নিচের কারণগুলো সম্ভাব্য কারণ, নিশ্চিত নয়। বাস্তব তথ্য (টাইমস্ট্যাম্প, গণনা, গুদাম ঘুরে দেখা) দিয়ে যাচাইয়ের পরই টিক দিন। নিজের কারণ বাক্সে যোগ করুন। আপনার লেখা এই ডিভাইসেই থাকে।')));
    const g = el('div', 'grid c3'); g.style.marginTop = '12px';
    CAUSES.forEach(([en, bn, list]) => {
      const c = el('div', 'card'); c.append(el('h3', '', P(en, bn)));
      list.forEach((txt, i) => { const k = en + i; const lab = el('label'); lab.style.cssText = 'display:flex;gap:8px;margin:6px 0;font-size:13.5px';
        const cb = el('input'); cb.type = 'checkbox'; cb.checked = !!S.checked[k]; cb.onchange = () => { S.checked[k] = cb.checked; save(); };
        lab.append(cb, el('span', '', txt)); c.append(lab); });
      const ta = el('textarea'); ta.rows = 2; ta.placeholder = P('Your own causes for this group', 'এই গ্রুপের জন্য আপনার নিজের কারণ'); ta.value = S.extra[en] || ''; ta.oninput = () => { S.extra[en] = ta.value; save(); }; ta.style.width = '100%'; c.append(ta);
      g.append(c);
    });
    wrap.append(card(P('Fishbone worksheet: problem = "shipments miss the cutoff"', 'ফিশবোন শিট: সমস্যা = "শিপমেন্ট কাটঅফ মিস করছে"'), note(P('Tick = checked and confirmed with data.', 'টিক = তথ্য দিয়ে যাচাই ও নিশ্চিত।')), g));
    wrap.append(card(P('Verify the sequence first', 'আগে ধাপের ক্রম যাচাই করুন'),
      tbl([P('Step', 'ধাপ'), P('Timestamp to collect', 'যে টাইমস্ট্যাম্প নেবেন'), P('Ask', 'প্রশ্ন')], [
        ['1', P('Order received / released', 'অর্ডার পাওয়া / ছাড়া'), P('How long before cutoff?', 'কাটঅফের কত আগে?')],
        ['2', P('Pick start and finish', 'পিক শুরু ও শেষ'), P('Where is the longest wait?', 'সবচেয়ে বেশি অপেক্ষা কোথায়?')],
        ['3', P('Pack and label done', 'প্যাক ও লেবেল শেষ'), P('Ready to ship before cutoff?', 'কাটঅফের আগে শিপের জন্য প্রস্তুত?')],
        ['4', P('Loaded and scanned in system', 'লোড ও সিস্টেমে স্ক্যান'), P('Gap between physical and posted time?', 'বাস্তব ও পোস্টের সময়ের ফাঁক কত?')],
        ['5', P('Truck departure', 'ট্রাক ছাড়ার সময়'), P('Did we leave on time, or only post late?', 'সময়মতো ছেড়েছি, নাকি শুধু পোস্ট দেরি?')],
      ])));
    const k = el('div', 'grid c3'); const res = el('div');
    const mk = (key, label) => { const d = el('div'); d.append(el('label', '', label)); const i = el('input'); i.type = 'number'; i.min = '0'; i.value = S[key]; i.oninput = () => { S[key] = Number(i.value); save(); calc(); }; d.append(i); k.append(d); };
    mk('plan', P('Shipments due by cutoff', 'কাটঅফের মধ্যে শিপমেন্ট দেয়'));
    mk('ontime', P('Shipped on time', 'সময়মতো শিপ হয়েছে'));
    mk('orders', P('Orders due to be ready', 'প্রস্তুত থাকার কথা অর্ডার'));
    mk('ready', P('Orders ready to ship at cutoff', 'কাটঅফে শিপের জন্য প্রস্তুত'));
    const lagl = el('div'); lagl.append(el('label', '', P('Event times, one pair per line: physical HH:MM, posted HH:MM', 'ইভেন্ট সময়, প্রতি লাইনে জোড়া: বাস্তব HH:MM, পোস্ট HH:MM')));
    const ta = el('textarea'); ta.rows = 4; ta.value = S.lag; ta.oninput = () => { S.lag = ta.value; save(); calc(); }; ta.style.width = '100%'; lagl.append(ta);
    const pct = (a, b) => (b > 0 ? (100 * a / b).toFixed(1) + '%' : '-');
    const mins = (s) => { const m = /^(\d{1,2}):(\d{2})$/.exec(s.trim()); return m ? Number(m[1]) * 60 + Number(m[2]) : NaN; };
    function calc() {
      res.replaceChildren();
      const lags = S.lag.split('\n').map(l => l.split(',')).filter(p => p.length === 2).map(p => mins(p[1]) - mins(p[0])).filter(x => !isNaN(x) && x >= 0);
      const avg = lags.length ? (lags.reduce((a, b) => a + b, 0) / lags.length).toFixed(1) : '-';
      const mx = lags.length ? Math.max(...lags) : '-';
      const rows = [[P('On-time shipments %', 'সময়মতো শিপমেন্ট %'), pct(S.ontime, S.plan), P('shipped on time / due by cutoff', 'সময়মতো শিপ / কাটঅফের মধ্যে দেয়')],
        [P('Ready-to-ship %', 'শিপের জন্য প্রস্তুত %'), pct(S.ready, S.orders), P('ready at cutoff / due to be ready', 'কাটঅফে প্রস্তুত / প্রস্তুত থাকার কথা')],
        [P('Event posting lag (min)', 'ইভেন্ট পোস্টিং বিলম্ব (মিনিট)'), avg + ' / max ' + mx, P('average of posted minus physical time, valid lines: ', 'পোস্ট বিয়োগ বাস্তব সময়ের গড়, বৈধ লাইন: ') + lags.length]];
      res.append(tbl([P('KPI', 'KPI'), P('Result', 'ফল'), P('How it is calculated', 'কীভাবে হিসাব')], rows));
    }
    k.append(lagl);
    wrap.append(card(P('KPI calculators', 'KPI ক্যালকুলেটর'), k, res, note(P('Posting lag shows how late the system learns what already happened. A large lag can make a shipment look late when it left on time.', 'পোস্টিং বিলম্ব দেখায় যা ঘটে গেছে সিস্টেম তা কত দেরিতে জানে। বেশি বিলম্বে সময়মতো ছাড়া শিপমেন্টও দেরি দেখাতে পারে।'))));
    calc(); root.append(wrap);
  }
});
})();
