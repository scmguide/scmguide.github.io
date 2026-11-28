/* Road freight tools: truck load planner, LDM and chargeable weight, trip cost planner, road rules and word list.
   Own code and wording. Rule facts link to the official source next to them. */
'use strict';
(function () {
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, a, p) => { const n = document.createElementNS(NS, tag); Object.entries(a || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (p) p.append(n); return n; };
const fl = (x) => Math.floor(x + 1e-9);
const link = (txt, url) => { const a = el('a', '', txt); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
const field = (S, k, lab, cb, ty) => { const d = el('div'); d.append(el('label', '', lab)); const i = el('input'); if (!ty) i.inputMode = 'decimal'; i.value = S[k]; i.oninput = () => { S[k] = i.value; cb(); }; d.append(i); return d; };
const sel = (opts, val, cb) => { const s = el('select'); opts.forEach(([v, l]) => { const o = el('option', '', l); o.value = v; if (String(v) === String(val)) o.selected = true; s.append(o); }); s.onchange = () => cb(s.value); return s; };
const kvRow = (box, a, b) => { const k = el('div', 'kv'); k.append(el('span', '', a), el('b', '', b)); box.append(k); };
const colors = () => { const d = document.documentElement.dataset.theme === 'dark'; return { box: d ? '#22b8d6' : '#0e7490', box2: '#14b8a6', line: d ? '#8ba0bd' : '#5b6b80', bg: d ? '#0d1526' : '#f6f8fc', empty: d ? '#1f2f4a' : '#dde5ef' }; };

const TRUCKS = [
  ['semi', 'Semi-trailer 13.6 m (standard)', 'সেমি-ট্রেলার ১৩.৬ মি (স্ট্যান্ডার্ড)', 1360, 245, 270, 24000],
  ['mega', 'Mega trailer 13.6 m (high)', 'মেগা ট্রেলার ১৩.৬ মি (উঁচু)', 1360, 245, 300, 24000],
  ['reefer', 'Reefer semi-trailer (temperature controlled)', 'রিফার সেমি-ট্রেলার (তাপমাত্রা নিয়ন্ত্রিত)', 1340, 245, 250, 22000],
  ['rigid', 'Rigid truck about 7 m', 'রিজিড ট্রাক প্রায় ৭ মি', 720, 245, 240, 6500],
  ['van', 'Van 3.5 t', 'ভ্যান ৩.৫ টন', 420, 210, 210, 1100],
  ['custom', 'Custom (edit sizes below)', 'নিজের মাপ (নিচে বদলান)', 1360, 245, 270, 24000]
];
const PALS = [['eur', 'EUR / EPAL 120 x 80', 120, 80], ['eur2', 'Industrial 120 x 100', 120, 100], ['half', 'Half pallet 80 x 60', 80, 60], ['custom', 'Custom', 120, 80]];

/* ---------- Truck load planner ---------- */
registerTool({
  id: 'truckload', icon: 'truck',
  title: ['Truck Load Planner (pallets, LDM)', 'ট্রাক লোড প্ল্যানার (প্যালেট, LDM)'],
  blurb: ['How many pallets fit a trailer, stacking, payload check, loading metres (LDM) and a floor drawing.', 'ট্রেলারে কতটি প্যালেট ধরে, স্ট্যাকিং, ওজন যাচাই, লোডিং মিটার (LDM) ও মেঝের ছবি।'],
  async render(root) {
    const S = Object.assign({ truck: 'semi', L: 1360, W: 245, H: 270, payload: 24000, pal: 'eur', pl: 120, pw: 80, ph: 140, kg: 450, qty: 30, levels: 1, ldmw: 240 }, await store.get('truckload_inputs', {}));
    const save = () => store.set('truckload_inputs', S);
    const wrap = el('div'); const g = el('div', 'frow c3'); const out = el('div');
    const d1 = el('div'); d1.append(el('label', '', t('Truck type (typical sizes, editable)', 'ট্রাকের ধরন (সাধারণ মাপ, বদলানো যায়)')), sel(TRUCKS.map((x) => [x[0], t(x[1], x[2])]), S.truck, (v) => { S.truck = v; const x = TRUCKS.find((q) => q[0] === v); if (v !== 'custom') { S.L = x[3]; S.W = x[4]; S.H = x[5]; S.payload = x[6]; } save(); build(); }));
    g.append(d1);
    const inputs = [];
    const fl2 = [['L', t('Inside length (cm)', 'ভেতরের দৈর্ঘ্য (সেমি)')], ['W', t('Inside width (cm)', 'ভেতরের প্রস্থ (সেমি)')], ['H', t('Inside height (cm)', 'ভেতরের উচ্চতা (সেমি)')], ['payload', t('Payload (kg)', 'পে-লোড (কেজি)')]];
    fl2.forEach(([k, lab]) => g.append(field(S, k, lab, () => { S.truck = 'custom'; save(); calc(); })));
    const d2 = el('div'); d2.append(el('label', '', t('Pallet type', 'প্যালেটের ধরন')), sel(PALS.map((x) => [x[0], x[1]]), S.pal, (v) => { S.pal = v; const x = PALS.find((q) => q[0] === v); if (v !== 'custom') { S.pl = x[2]; S.pw = x[3]; } save(); build(); }));
    g.append(d2);
    [['pl', t('Pallet length (cm)', 'প্যালেট দৈর্ঘ্য (সেমি)')], ['pw', t('Pallet width (cm)', 'প্যালেট প্রস্থ (সেমি)')], ['ph', t('Loaded pallet height incl. pallet (cm)', 'মালসহ প্যালেটের উচ্চতা (সেমি)')], ['kg', t('Weight per loaded pallet (kg)', 'প্রতি ভরা প্যালেটের ওজন (কেজি)')], ['qty', t('Number of pallets', 'প্যালেট সংখ্যা')], ['levels', t('Max stack levels (1 = no stacking)', 'সর্বোচ্চ স্তর (১ = স্ট্যাক নয়)')], ['ldmw', t('Width used for LDM (cm)', 'LDM-এর জন্য প্রস্থ (সেমি)')]].forEach(([k, lab]) => g.append(field(S, k, lab, () => { if (k === 'pl' || k === 'pw') S.pal = 'custom'; save(); calc(); })));
    wrap.append(g, out);
    function build() { root.replaceChildren(); render2(); }
    function calc() {
      out.replaceChildren(); const c = colors();
      const L = num(S.L), W = num(S.W), H = num(S.H), pl = num(S.pl), pw = num(S.pw), ph = num(S.ph), kg = num(S.kg), qty = Math.max(0, Math.ceil(num(S.qty)));
      if (L <= 0 || W <= 0 || pl <= 0 || pw <= 0) return;
      const f1 = SCMPack.floorBest(L, W, pl, pw), f2 = SCMPack.floorBest(L, W, pw, pl); const f = f1.n >= f2.n ? f1 : f2;
      const maxLv = Math.max(1, Math.min(fl(num(S.levels)) || 1, ph > 0 ? fl(H / ph) : 1));
      const bySpace = f.n * maxLv, byW = kg > 0 ? fl(num(S.payload) / kg) : Infinity, cap = Math.min(bySpace, byW);
      const trucks = cap > 0 ? Math.ceil(qty / cap) : 0;
      const floorNeeded = Math.ceil(qty / maxLv); const ldm = floorNeeded * (pl * pw) / num(S.ldmw) / 100;
      const r = el('div', 'result'); r.append(el('div', 'm', t('Pallets that fit one truck', 'একটি ট্রাকে প্যালেট ধরে')), el('div', 'big', String(cap)));
      kvRow(r, t('Floor positions', 'মেঝেতে জায়গা'), f.n + ' (' + t('per level', 'প্রতি স্তরে') + ')');
      kvRow(r, t('Stack levels allowed by height', 'উচ্চতায় স্তর'), String(maxLv));
      kvRow(r, t('By space / by weight', 'জায়গা / ওজন অনুযায়ী'), bySpace + ' / ' + (Number.isFinite(byW) ? byW : '-'));
      kvRow(r, t('Limited by', 'সীমা'), byW < bySpace ? t('weight', 'ওজন') : t('space', 'জায়গা'));
      kvRow(r, t('Trucks for your pallets', 'আপনার প্যালেটের জন্য ট্রাক'), String(trucks));
      kvRow(r, t('Loading metres (LDM) for your pallets', 'আপনার প্যালেটের LDM'), ldm.toFixed(2) + ' LDM');
      kvRow(r, t('Cargo weight', 'মালের ওজন'), (qty * kg).toLocaleString() + ' kg');
      out.append(r);
      const card = el('div', 'card'); card.style.marginTop = '14px'; card.append(el('h3', '', t('Floor plan (top view, first level)', 'মেঝের নকশা (উপর থেকে, প্রথম স্তর)')));
      const s = Math.min(640 / L, 150 / W); const svg = sv('svg', { viewBox: `0 0 ${L * s + 2} ${W * s + 2}`, width: '100%' }); svg.style.maxWidth = '720px';
      sv('rect', { x: 1, y: 1, width: L * s, height: W * s, fill: c.bg, stroke: c.line, 'stroke-width': 1.5 }, svg);
      let i = 0; const filled = Math.min(floorNeeded, f.n);
      const put = (x, y, w, h) => { const on = i++ < filled; sv('rect', { x: 1 + x * s + .5, y: 1 + y * s + .5, width: Math.max(w * s - 1, .5), height: Math.max(h * s - 1, .5), fill: on ? c.box : c.empty, opacity: on ? .9 : .6 }, svg); };
      if (f.n) { for (let a = 0; a < f.k; a++) for (let b = 0; b < f.rowsA; b++) put(a * f.x, b * f.y, f.x, f.y); const cols = fl((L - f.k * f.x) / f.y); for (let a = 0; a < cols; a++) for (let b = 0; b < f.rowsB; b++) put(f.k * f.x + a * f.y, b * f.x, f.y, f.x); }
      card.append(svg, el('div', 'm', t('Cab end is on the left. Teal = pallets in your load, grey = free positions.', 'ক্যাব বাঁ দিকে। নীল = আপনার প্যালেট, ধূসর = খালি জায়গা।')));
      out.append(card);
      const nb = el('div', 'notebox'); nb.append(document.createTextNode(t('Truck sizes and payloads here are typical values for planning, not legal limits: confirm with your carrier. Legal maximum weights and dimensions in the EU come from Directive 96/53/EC. ', 'এখানকার ট্রাকের মাপ ও পে-লোড পরিকল্পনার সাধারণ মান, আইনি সীমা নয়: বাহকের কাছে নিশ্চিত করুন। ইইউতে আইনি সর্বোচ্চ ওজন ও মাপ Directive 96/53/EC থেকে। ')), link('EUR-Lex 96/53/EC', 'https://eur-lex.europa.eu/eli/dir/1996/53/2019-08-14/eng'));
      nb.style.marginTop = '12px'; out.append(nb);
    }
    function render2() { root.append(wrap); calc(); }
    onThemeChange(() => { if (out.isConnected) calc(); });
    render2();
  }
});

/* ---------- LDM and chargeable weight ---------- */
registerTool({
  id: 'ldm', icon: 'scale',
  title: ['LDM & Road Chargeable Weight', 'LDM ও সড়ক চার্জেবল ওজন'],
  blurb: ['Convert pallets to loading metres, find chargeable weight and price a part load against a full truck.', 'প্যালেটকে লোডিং মিটারে রূপান্তর, চার্জেবল ওজন এবং ফুল ট্রাকের সাথে পার্ট লোডের দাম তুলনা।'],
  async render(root) {
    const S = Object.assign({ w: 240, kgldm: 1850, rate: 60, full: 1100, truckldm: 13.6, lines: [{ q: 6, l: 120, wd: 80, s: 1, kg: 2400 }, { q: 4, l: 120, wd: 100, s: 2, kg: 1600 }, { q: 0, l: 120, wd: 80, s: 1, kg: 0 }] }, await store.get('ldm_inputs', {}));
    const save = () => store.set('ldm_inputs', S);
    const wrap = el('div'); const top = el('div', 'card'); const fr = el('div', 'frow c3'); const out = el('div');
    [['w', t('Loading width (cm)', 'লোডিং প্রস্থ (সেমি)')], ['kgldm', t('kg per LDM (carrier rule)', 'প্রতি LDM কেজি (বাহকের নিয়ম)')], ['rate', t('Price per LDM', 'প্রতি LDM দাম')], ['full', t('Full truck price (to compare)', 'ফুল ট্রাকের দাম (তুলনার জন্য)')], ['truckldm', t('Full truck LDM', 'ফুল ট্রাক LDM')]].forEach(([k, lab]) => fr.append(field(S, k, lab, () => { save(); calc(); })));
    top.append(el('h3', '', t('Settings', 'সেটিংস')), fr); wrap.append(top);
    const lc = el('div', 'card'); lc.style.marginTop = '12px'; lc.append(el('h3', '', t('Cargo lines', 'মালের লাইন')), el('div', 'm', t('Pallet count, length, width (cm), stack levels (2 = stackable two high), total weight (kg).', 'প্যালেট সংখ্যা, দৈর্ঘ্য, প্রস্থ (সেমি), স্তর (২ = দুই স্তর স্ট্যাক), মোট ওজন (কেজি)।')));
    S.lines.forEach((ln) => { const row = el('div', 'frow c3'); row.style.marginTop = '8px'; [['q', t('Pallets', 'প্যালেট')], ['l', t('Length', 'দৈর্ঘ্য')], ['wd', t('Width', 'প্রস্থ')], ['s', t('Stack levels', 'স্তর')], ['kg', t('Weight kg', 'ওজন কেজি')]].forEach(([k, lab]) => row.append(field(ln, k, lab, () => { save(); calc(); }))); lc.append(row); });
    wrap.append(lc, out);
    function calc() {
      out.replaceChildren(); const w = num(S.w) || 240;
      let ldm = 0, kg = 0, n = 0; S.lines.forEach((l) => { const q = num(l.q), s = Math.max(1, num(l.s)); ldm += q * num(l.l) * num(l.wd) / s / w / 100; kg += num(l.kg); n += q; });
      const rule = ldm * num(S.kgldm), chg = Math.max(kg, rule), cost = ldm * num(S.rate), full = num(S.full);
      const r = el('div', 'result'); r.style.marginTop = '12px'; r.append(el('div', 'm', t('Loading metres', 'লোডিং মিটার')), el('div', 'big', ldm.toFixed(2) + ' LDM'));
      kvRow(r, t('Pallets', 'প্যালেট'), String(n)); kvRow(r, t('Actual weight', 'আসল ওজন'), kg.toLocaleString() + ' kg');
      kvRow(r, t('Weight by LDM rule', 'LDM নিয়মে ওজন'), Math.round(rule).toLocaleString() + ' kg'); kvRow(r, t('Chargeable weight (higher of the two)', 'চার্জেবল ওজন (দুটির বড়টি)'), Math.round(chg).toLocaleString() + ' kg');
      kvRow(r, t('Part load price at your LDM rate', 'আপনার LDM রেটে পার্ট লোডের দাম'), money(cost));
      if (full > 0) kvRow(r, t('Cheaper option', 'সস্তা বিকল্প'), cost < full ? t('part load ', 'পার্ট লোড ') + money(cost) : t('full truck ', 'ফুল ট্রাক ') + money(full) + ' (' + t('uses ', 'লাগে ') + num(S.truckldm) + ' LDM)');
      out.append(r);
      const nb = el('div', 'notebox', t('LDM is an industry convention (1 loading metre = 1 m of trailer length across the loading width, here 2.4 m by default). The kg-per-LDM factor and price rules differ by carrier and country: use your carrier\'s own rule. Both numbers are editable.', 'LDM একটি শিল্প রীতি (১ লোডিং মিটার = ট্রেলারের ১ মিটার দৈর্ঘ্য, লোডিং প্রস্থ ধরে; এখানে ডিফল্ট ২.৪ মি)। প্রতি LDM কেজি ও দামের নিয়ম বাহক ও দেশভেদে আলাদা: আপনার বাহকের নিজস্ব নিয়ম ব্যবহার করুন। দুটোই বদলানো যায়।')); nb.style.marginTop = '12px'; out.append(nb);
    }
    root.append(wrap); calc();
  }
});

/* ---------- Trip cost planner ---------- */
registerTool({
  id: 'tripcost', icon: 'pin',
  title: ['Trip Cost Planner (fuel, tolls, driver)', 'ট্রিপ খরচ প্ল্যানার (জ্বালানি, টোল, ড্রাইভার)'],
  blurb: ['Cost per trip, per km and per pallet from fuel, tolls, driver time and your margin. Shows driving days under EU hours rules.', 'জ্বালানি, টোল, ড্রাইভারের সময় ও মার্জিন থেকে ট্রিপ, প্রতি কিমি ও প্রতি প্যালেট খরচ। ইইউ সময়বিধি অনুযায়ী কত দিন লাগে।']
  ,
  async render(root) {
    const S = Object.assign({ km: 1200, speed: 70, l100: 30, fuel: 1.5, toll: 0.2, tolls: '', dh: 18, fixday: 120, other: 100, load: 2, empty: 0, margin: 10, pallets: 33 }, await store.get('trip_inputs', {}));
    const save = () => store.set('trip_inputs', S);
    const wrap = el('div'); const g = el('div', 'frow c3'); const out = el('div');
    wrap.append(el('div', 'notebox', t('All starting numbers are examples. Replace them with your own fuel price, consumption, tolls and driver cost.', 'শুরুর সব সংখ্যা উদাহরণ। আপনার নিজের জ্বালানির দাম, খরচ, টোল ও ড্রাইভারের খরচ দিন।')));
    [['km', t('Loaded distance (km)', 'ভরা দূরত্ব (কিমি)')], ['empty', t('Empty return as % of distance', 'খালি ফেরা, দূরত্বের %')], ['speed', t('Average driving speed (km/h)', 'গড় গতি (কিমি/ঘণ্টা)')], ['l100', t('Fuel use (litres per 100 km)', 'জ্বালানি (প্রতি ১০০ কিমিতে লিটার)')], ['fuel', t('Fuel price per litre', 'প্রতি লিটার জ্বালানির দাম')], ['toll', t('Toll cost per km (estimate)', 'প্রতি কিমি টোল (আনুমানিক)')], ['tolls', t('Or total tolls for the trip (overrides)', 'অথবা ট্রিপের মোট টোল (এটা ধরবে)')], ['dh', t('Driver cost per hour', 'ড্রাইভারের প্রতি ঘণ্টা খরচ')], ['fixday', t('Truck fixed cost per day (lease, insurance, etc.)', 'ট্রাকের দৈনিক স্থির খরচ (লিজ, বীমা ইত্যাদি)')], ['other', t('Other (ferry, parking, permits)', 'অন্যান্য (ফেরি, পার্কিং, পারমিট)')], ['load', t('Loading + unloading hours', 'লোড + আনলোডের ঘণ্টা')], ['margin', t('Margin %', 'মার্জিন %')], ['pallets', t('Pallets on board (for cost per pallet)', 'প্যালেট সংখ্যা (প্রতি প্যালেট খরচের জন্য)')]].forEach(([k, lab]) => g.append(field(S, k, lab, () => { save(); calc(); })));
    wrap.append(g, out);
    function calc() {
      out.replaceChildren(); const km = num(S.km), kmAll = km * (1 + num(S.empty) / 100), sp = Math.max(num(S.speed), 1);
      const dh = kmAll / sp, breaks = Math.max(0, Math.ceil(dh / 4.5) - 1) * 0.75, days = Math.max(1, Math.ceil(dh / 9 - 1e-9));
      const elapsed = dh + breaks + num(S.load) + (days - 1) * 11, paidH = dh + breaks + num(S.load);
      const fuel = kmAll * num(S.l100) / 100 * num(S.fuel), tolls = num(S.tolls) > 0 ? num(S.tolls) : kmAll * num(S.toll);
      const driver = paidH * num(S.dh), fixed = days * num(S.fixday), other = num(S.other);
      const cost = fuel + tolls + driver + fixed + other, price = cost * (1 + num(S.margin) / 100);
      const r = el('div', 'result'); r.style.marginTop = '12px'; r.append(el('div', 'm', t('Trip cost', 'ট্রিপ খরচ')), el('div', 'big', money(cost)));
      kvRow(r, t('Fuel', 'জ্বালানি'), money(fuel)); kvRow(r, t('Tolls', 'টোল'), money(tolls)); kvRow(r, t('Driver', 'ড্রাইভার'), money(driver)); kvRow(r, t('Truck fixed cost', 'ট্রাকের স্থির খরচ'), money(fixed)); kvRow(r, t('Other', 'অন্যান্য'), money(other));
      kvRow(r, t('Cost per km (all km)', 'প্রতি কিমি খরচ (সব কিমি)'), kmAll > 0 ? money(cost / kmAll, 3) : '-');
      kvRow(r, t('Price at your margin', 'আপনার মার্জিনে দাম'), money(price));
      if (num(S.pallets) > 0) kvRow(r, t('Price per pallet', 'প্রতি প্যালেট দাম'), money(price / num(S.pallets)));
      out.append(r);
      const tm = el('div', 'card'); tm.style.marginTop = '12px'; tm.append(el('h3', '', t('Time on the road', 'রাস্তায় সময়')));
      kvRow(tm, t('Driving hours', 'ড্রাইভিং ঘণ্টা'), dh.toFixed(1)); kvRow(tm, t('Break time (45 min after each 4.5 h driving)', 'বিরতি (প্রতি ৪.৫ ঘণ্টা ড্রাইভিংয়ের পর ৪৫ মিনিট)'), breaks.toFixed(2) + ' h');
      kvRow(tm, t('Driving days at 9 h per day', 'দিনে ৯ ঘণ্টা ধরলে ড্রাইভিং দিন'), String(days)); kvRow(tm, t('Total elapsed hours (with 11 h daily rest)', 'মোট সময় (দৈনিক ১১ ঘণ্টা বিশ্রামসহ)'), elapsed.toFixed(1));
      const src = el('div', 'm'); src.append(document.createTextNode(t('Rules used: EU Regulation 561/2006, see ', 'ব্যবহৃত নিয়ম: ইইউ Regulation 561/2006, দেখুন ')), link('EC: driving time and rest periods', 'https://transport.ec.europa.eu/transport-modes/road/social-provisions/driving-time-and-rest-periods_en'), document.createTextNode(t('. This is a simple plan: it ignores the twice-a-week 10 h option, weekly rest and traffic.', '। এটি সহজ হিসাব: সপ্তাহে দুবার ১০ ঘণ্টার সুযোগ, সাপ্তাহিক বিশ্রাম ও যানজট ধরা হয়নি।')));
      tm.append(src); out.append(tm);
      out.append(el('div', 'notebox', t('An estimate for quoting and planning. Real fuel use, tolls (they vary by country, road and vehicle class) and wages change: check with your own records and the toll operators.', 'কোটেশন ও পরিকল্পনার জন্য আনুমানিক হিসাব। আসল জ্বালানি, টোল (দেশ, রাস্তা ও গাড়ির ধরনভেদে আলাদা) ও মজুরি বদলায়: নিজের রেকর্ড ও টোল অপারেটরের সাথে মিলিয়ে দেখুন।')));
    }
    root.append(wrap); calc();
  }
});

/* ---------- Road rules, documents and words ---------- */
registerTool({
  id: 'roadrules', icon: 'book',
  title: ['Road Rules, CMR & Cold Chain (EU)', 'সড়ক নিয়ম, CMR ও কোল্ড চেইন (ইইউ)'],
  blurb: ['Driver hours check, EU weight and size limits, CMR delivery rules, frozen food temperature, Italy links, and road freight words in English, Italian and Bangla.', 'ড্রাইভারের সময় যাচাই, ইইউ ওজন ও মাপের সীমা, CMR ডেলিভারি নিয়ম, ফ্রোজেন খাবারের তাপমাত্রা, ইতালির লিংক এবং ইংরেজি, ইতালীয় ও বাংলায় সড়ক পরিবহনের শব্দ।'],
  async render(root) {
    const S = Object.assign({ cont: 3, today: 8, ext: 0, week: 40, fort: 80 }, await store.get('roadrules_inputs', {}));
    const save = () => store.set('roadrules_inputs', S);
    const wrap = el('div'); const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(tabs, body);
    let cur = 'hours';
    const SRC_561 = 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=legissum%3Ac00018';
    const sec = (title, rows, srcs) => { const c = el('div', 'card'); c.style.marginBottom = '12px'; c.append(el('h3', '', title)); rows.forEach((x) => { const p = el('div', 'm', x); p.style.cssText = 'margin:7px 0;font-size:14px;color:var(--ink)'; c.append(p); }); const f = el('div', 'm'); f.style.marginTop = '8px'; f.append(document.createTextNode(t('Source: ', 'উৎস: '))); srcs.forEach(([a, u], i) => { if (i) f.append(document.createTextNode(' · ')); f.append(link(a, u)); }); c.append(f); return c; };
    const pages = {
      hours(b) {
        b.append(sec(t('EU driver hours (Regulation 561/2006)', 'ইইউ ড্রাইভারের সময় (Regulation 561/2006)'), [
          t('Daily driving: at most 9 hours, which can go to 10 hours no more than twice a week.', 'দৈনিক ড্রাইভিং: সর্বোচ্চ ৯ ঘণ্টা, সপ্তাহে সর্বোচ্চ দুবার ১০ ঘণ্টা।'),
          t('Weekly driving: at most 56 hours. Two weeks in a row: at most 90 hours.', 'সাপ্তাহিক ড্রাইভিং: সর্বোচ্চ ৫৬ ঘণ্টা। টানা দুই সপ্তাহে সর্বোচ্চ ৯০ ঘণ্টা।'),
          t('Break: after 4.5 hours of driving take an uninterrupted break of at least 45 minutes (unless you start a rest period).', 'বিরতি: ৪.৫ ঘণ্টা ড্রাইভিংয়ের পর কমপক্ষে ৪৫ মিনিটের টানা বিরতি (বিশ্রাম শুরু না করলে)।'),
          t('Daily rest: at least 11 hours, reducible to 9 hours no more than three times between two weekly rests.', 'দৈনিক বিশ্রাম: কমপক্ষে ১১ ঘণ্টা, দুই সাপ্তাহিক বিশ্রামের মাঝে সর্বোচ্চ তিনবার ৯ ঘণ্টা।'),
          t('Weekly rest: regular at least 45 hours, reduced at least 24 hours.', 'সাপ্তাহিক বিশ্রাম: নিয়মিত কমপক্ষে ৪৫ ঘণ্টা, কমানো হলে কমপক্ষে ২৪ ঘণ্টা।'),
          t('These rules apply to goods vehicles above 3.5 tonnes total mass. Tachograph records are used to check them.', 'এই নিয়ম ৩.৫ টনের বেশি মোট ওজনের মালবাহী গাড়িতে প্রযোজ্য। ট্যাকোগ্রাফ রেকর্ড দিয়ে যাচাই হয়।')],
          [[t('EUR-Lex summary', 'EUR-Lex সারাংশ'), SRC_561], [t('EC page', 'ইসি পেজ'), 'https://transport.ec.europa.eu/transport-modes/road/social-provisions/driving-time-and-rest-periods_en'], [t('Full regulation text', 'আইনের পূর্ণ পাঠ'), 'https://eur-lex.europa.eu/eli/reg/2006/561/oj/eng']]));
        const c = el('div', 'card'); c.append(el('h3', '', t('Quick check of your hours', 'আপনার ঘণ্টার দ্রুত যাচাই')), el('div', 'm', t('A planning aid only. Your tachograph and your employer or authority decide compliance.', 'শুধু পরিকল্পনার সহায়ক। সঠিকতা ট্যাকোগ্রাফ ও নিয়োগকর্তা/কর্তৃপক্ষ ঠিক করে।')));
        const fr = el('div', 'frow c3'); const o = el('div', 'result'); o.style.marginTop = '10px';
        const run = () => { save(); o.replaceChildren(); const msg = (ok, a) => kvRow(o, a, ok ? t('OK', 'ঠিক আছে') : t('Over the limit', 'সীমা পেরিয়েছে')); const lim = num(S.ext) < 2 ? 10 : 9;
          msg(num(S.cont) <= 4.5, t('Driving since last break (limit 4.5 h)', 'শেষ বিরতির পর ড্রাইভিং (সীমা ৪.৫ ঘণ্টা)')); msg(num(S.today) <= lim, t('Driving today (limit ', 'আজকের ড্রাইভিং (সীমা ') + lim + ' h)'); msg(num(S.week) <= 56, t('This week (limit 56 h)', 'এই সপ্তাহ (সীমা ৫৬ ঘণ্টা)')); msg(num(S.fort) <= 90, t('Two weeks (limit 90 h)', 'দুই সপ্তাহ (সীমা ৯০ ঘণ্টা)'));
          kvRow(o, t('Driving left today', 'আজ বাকি ড্রাইভিং'), Math.max(0, lim - num(S.today)).toFixed(1) + ' h'); kvRow(o, t('Left this week', 'এই সপ্তাহে বাকি'), Math.max(0, 56 - num(S.week)).toFixed(1) + ' h'); };
        [['cont', t('Driving since last break (h)', 'শেষ বিরতির পর ড্রাইভিং (ঘণ্টা)')], ['today', t('Driving today (h)', 'আজকের ড্রাইভিং (ঘণ্টা)')], ['ext', t('10 h days used this week', 'এই সপ্তাহে ১০ ঘণ্টার দিন')], ['week', t('Driving this week (h)', 'এই সপ্তাহের ড্রাইভিং (ঘণ্টা)')], ['fort', t('Driving in last two weeks (h)', 'গত দুই সপ্তাহের ড্রাইভিং (ঘণ্টা)')]].forEach(([k, lab]) => fr.append(field(S, k, lab, run)));
        c.append(fr, o); b.append(c); run();
      },
      limits(b) {
        b.append(sec(t('EU weights and dimensions (Directive 96/53/EC)', 'ইইউ ওজন ও মাপ (Directive 96/53/EC)'), [
          t('Maximum length: articulated vehicle 16.50 m; road train (truck + trailer) 18.75 m.', 'সর্বোচ্চ দৈর্ঘ্য: আর্টিকুলেটেড গাড়ি ১৬.৫০ মি; ট্রাক + ট্রেলার ১৮.৭৫ মি।'),
          t('Maximum width: 2.55 m, and 2.60 m for superstructures of temperature-conditioned vehicles.', 'সর্বোচ্চ প্রস্থ: ২.৫৫ মি, এবং তাপমাত্রা-নিয়ন্ত্রিত গাড়ির কাঠামোর জন্য ২.৬০ মি।'),
          t('Maximum weight for the usual 5-axle articulated truck in international traffic: 40 tonnes; 44 tonnes for a 3-axle tractor with a 2 or 3-axle semi-trailer carrying containers or swap bodies up to 45 feet in intermodal transport.', 'আন্তর্জাতিক চলাচলে সাধারণ ৫-অ্যাক্সেল আর্টিকুলেটেড ট্রাকের সর্বোচ্চ ওজন ৪০ টন; ইন্টারমোডাল পরিবহনে ৪৫ ফুট পর্যন্ত কন্টেইনার বা সোয়াপ বডি বহনে ৩-অ্যাক্সেল ট্রাক্টর ও ২/৩-অ্যাক্সেল সেমি-ট্রেলারের জন্য ৪৪ টন।'),
          t('Some countries allow more for national traffic. Check the country on your route.', 'কিছু দেশ নিজ দেশের চলাচলে বেশি অনুমতি দেয়। আপনার রুটের দেশটি দেখুন।')],
          [['EUR-Lex 96/53/EC', 'https://eur-lex.europa.eu/eli/dir/1996/53/2019-08-14/eng'], [t('EC weights and dimensions', 'ইসি ওজন ও মাপ'), 'https://transport.ec.europa.eu/transport-modes/road/weights-and-dimensions_en']]));
        b.append(sec(t('Road charges', 'সড়ক চার্জ'), [t('EU rules allow distance-based tolls and time-based vignettes. Whether and how much to charge is decided by each country, so toll cost varies by route and vehicle: use your toll operator\'s calculator.', 'ইইউ নিয়মে দূরত্ব-ভিত্তিক টোল ও সময়-ভিত্তিক ভিগনেট চার্জ চলে। চার্জ হবে কি না ও কত তা প্রতিটি দেশ ঠিক করে, তাই রুট ও গাড়িভেদে টোল আলাদা: টোল অপারেটরের ক্যালকুলেটর ব্যবহার করুন।')], [[t('EC road charging', 'ইসি রোড চার্জিং'), 'https://transport.ec.europa.eu/transport-modes/road/road-charging_en']]));
      },
      cmr(b) {
        b.append(sec(t('CMR consignment note and delivery', 'CMR কনসাইনমেন্ট নোট ও ডেলিভারি'), [
          t('The CMR Convention covers international carriage of goods by road between countries that apply it. The consignment note says what was handed over (Article 6): date and place, sender, carrier, consignee, place of taking over and delivery, description of the goods and packing, number of packages and marks, gross weight, carriage charges and customs instructions.', 'CMR কনভেনশন প্রযোজ্য দেশগুলোর মধ্যে আন্তর্জাতিক সড়ক পরিবহনে প্রযোজ্য। কনসাইনমেন্ট নোটে কী হস্তান্তর হয়েছে তা থাকে (Article 6): তারিখ ও স্থান, প্রেরক, বাহক, প্রাপক, মাল নেওয়া ও পৌঁছানোর স্থান, মাল ও প্যাকিংয়ের বিবরণ, প্যাকেজ সংখ্যা ও চিহ্ন, মোট ওজন, ভাড়া ও কাস্টমস নির্দেশনা।'),
          t('Apparent loss or damage (Article 30): note your reservation on the delivery document when you take delivery, or send it to the carrier no later than the time of delivery.', 'দৃশ্যমান ক্ষতি বা ঘাটতি (Article 30): মাল নেওয়ার সময় ডেলিভারি কাগজে আপনার আপত্তি লিখুন, বা ডেলিভারির সময়ের মধ্যে বাহককে পাঠান।'),
          t('Damage that is not apparent: reservations in writing within 7 days of delivery, Sundays and public holidays excepted.', 'যে ক্ষতি দেখা যায়নি: ডেলিভারির ৭ দিনের মধ্যে (রবিবার ও সরকারি ছুটি বাদে) লিখিতভাবে আপত্তি।'),
          t('Delay: no compensation unless a written reservation reaches the carrier within 21 days from when the goods were placed at your disposal.', 'দেরি: মাল আপনার হাতে দেওয়ার ২১ দিনের মধ্যে বাহকের কাছে লিখিত আপত্তি না পৌঁছালে ক্ষতিপূরণ নেই।'),
          t('Time limit to bring a claim in court: one year (Article 32), longer only in cases such as wilful misconduct.', 'আদালতে দাবির সময়সীমা: এক বছর (Article 32), ইচ্ছাকৃত অন্যায় ইত্যাদি ক্ষেত্রে বেশি।'),
          t('Not legal advice: wording and time limits as in the Convention text. Ask your carrier, insurer or a lawyer for a real claim.', 'আইনি পরামর্শ নয়: ভাষা ও সময়সীমা কনভেনশনের পাঠ অনুযায়ী। আসল দাবির জন্য বাহক, বীমা বা আইনজীবীর সাথে কথা বলুন।')],
          [[t('CMR Convention text (UNECE)', 'CMR কনভেনশনের পাঠ (UNECE)'), 'https://unece.org/DAM/trans/conventn/cmr_e.pdf']]));
      },
      cold(b) {
        b.append(sec(t('Frozen and chilled food', 'ফ্রোজেন ও ঠান্ডা খাবার'), [
          t('Quick-frozen foods must be kept at -18 C or colder. During transport and local distribution short deviations are allowed, up to 3 C.', 'কুইক-ফ্রোজেন খাবার -১৮ সি বা আরও ঠান্ডায় রাখতে হয়। পরিবহন ও স্থানীয় বিতরণে অল্প ব্যতিক্রম চলে, সর্বোচ্চ ৩ সি।'),
          t('Regulation 37/2005 sets how air temperature is monitored and recorded in vehicles, warehouses and storage for quick-frozen food.', 'Regulation 37/2005 কুইক-ফ্রোজেন খাবারের গাড়ি, গুদাম ও সংরক্ষণে বাতাসের তাপমাত্রা কীভাবে মনিটর ও রেকর্ড হবে তা ঠিক করে।'),
          t('For international carriage of perishable food, the ATP Agreement sets the rules and classes for insulated, refrigerated and mechanically refrigerated equipment.', 'পচনশীল খাবারের আন্তর্জাতিক পরিবহনে ATP চুক্তি ইনসুলেটেড, রেফ্রিজারেটেড ও মেকানিক্যালি রেফ্রিজারেটেড যন্ত্রের নিয়ম ও শ্রেণি ঠিক করে।'),
          t('Chilled and other products have their own limits set by the product rules and the buyer: follow the product label and your customer\'s specification.', 'চিলড ও অন্য পণ্যের সীমা পণ্যের নিয়ম ও ক্রেতা ঠিক করে: লেবেল ও ক্রেতার স্পেসিফিকেশন মানুন।')],
          [[t('EUR-Lex: quick-frozen food', 'EUR-Lex: কুইক-ফ্রোজেন খাবার'), 'https://eur-lex.europa.eu/EN/legal-content/summary/quick-frozen-food.html'], ['Regulation 37/2005', 'https://eur-lex.europa.eu/eli/reg/2005/37/oj/eng'], ['UNECE ATP', 'https://unece.org/transport/road-transport/text-and-status-agreement']]));
      },
      italy(b) {
        b.append(sec(t('Italy: official starting points', 'ইতালি: সরকারি শুরুর লিংক'), [
          t('Customs and import duty questions: Agenzia delle Dogane e dei Monopoli (ADM).', 'কাস্টমস ও আমদানি শুল্ক: Agenzia delle Dogane e dei Monopoli (ADM)।'),
          t('Road haulage operators in Italy register in the national register of road hauliers (Albo Autotrasporto).', 'ইতালিতে সড়ক পরিবহন অপারেটররা জাতীয় রেজিস্টারে (Albo Autotrasporto) নিবন্ধিত হয়।'),
          t('Ordinary Italian VAT (IVA) rate is 22%; some goods have reduced rates.', 'ইতালিতে সাধারণ ভ্যাট (IVA) ২২%; কিছু পণ্যে কম হার।'),
          t('EU tariff and rules of origin for goods entering the EU: Access2Markets.', 'ইইউতে ঢোকা পণ্যের শুল্ক ও উৎপত্তির নিয়ম: Access2Markets।')],
          [['ADM', 'https://www.adm.gov.it/portale/'], ['Albo Autotrasporto', 'https://www.alboautotrasporto.it/'], [t('Agenzia delle Entrate: IVA', 'Agenzia delle Entrate: IVA'), 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote'], ['Access2Markets', 'https://trade.ec.europa.eu/access-to-markets/en/home']]));
      },
      words(b) {
        const W = [['pallet', 'bancale / pallet', 'প্যালেট'], ['loading metre (LDM)', 'metro lineare di carico', 'লোডিং মিটার (LDM)'], ['trailer / semi-trailer', 'semirimorchio', 'ট্রেলার / সেমি-ট্রেলার'], ['tractor unit', 'trattore stradale / motrice', 'ট্রাক্টর ইউনিট'], ['driver', 'autista / conducente', 'ড্রাইভার'], ['carrier / haulier', 'vettore / trasportatore', 'বাহক / পরিবহনকারী'], ['sender / consignor', 'mittente', 'প্রেরক'], ['consignee', 'destinatario', 'প্রাপক'], ['CMR consignment note', 'lettera di vettura CMR', 'CMR কনসাইনমেন্ট নোট'], ['delivery note', 'documento di trasporto (DDT)', 'ডেলিভারি নোট'], ['loading / unloading', 'carico / scarico', 'লোডিং / আনলোডিং'], ['tachograph', 'tachigrafo', 'ট্যাকোগ্রাফ'], ['driving and rest times', 'tempi di guida e di riposo', 'ড্রাইভিং ও বিশ্রামের সময়'], ['cold chain', 'catena del freddo', 'কোল্ড চেইন'], ['refrigerated truck', 'camion frigorifero', 'রেফ্রিজারেটেড ট্রাক'], ['damage / reservation', 'danno / riserva', 'ক্ষতি / আপত্তি'], ['short delivery', 'ammanco', 'ঘাটতি'], ['full truckload', 'carico completo', 'ফুল ট্রাক লোড'], ['part load / groupage', 'collettame / carico parziale', 'পার্ট লোড / গ্রুপেজ'], ['warehouse', 'magazzino', 'গুদাম']];
        const c = el('div', 'card'); c.append(el('h3', '', t('Road freight words', 'সড়ক পরিবহনের শব্দ')), el('div', 'm', t('Common everyday terms. Confirm spelling with your employer or documents.', 'প্রচলিত দৈনন্দিন শব্দ। বানান আপনার নিয়োগকর্তা বা কাগজের সাথে মিলিয়ে নিন।')));
        const tb = el('table'); tb.style.cssText = 'width:100%;border-collapse:collapse;font-size:14px;margin-top:8px';
        const hr = el('tr'); ['English', 'Italiano', 'বাংলা'].forEach((h) => { const th = el('th', '', h); th.style.cssText = 'text-align:left;padding:6px;border-bottom:1px solid var(--line)'; hr.append(th); }); tb.append(hr);
        W.forEach((w) => { const tr = el('tr'); w.forEach((x) => { const td = el('td', '', x); td.style.cssText = 'padding:6px;border-bottom:1px solid var(--line)'; tr.append(td); }); tb.append(tr); });
        c.append(tb); b.append(c);
      }
    };
    const labels = [['hours', t('Driver hours', 'ড্রাইভারের সময়')], ['limits', t('Weights, sizes, tolls', 'ওজন, মাপ, টোল')], ['cmr', t('CMR and delivery', 'CMR ও ডেলিভারি')], ['cold', t('Cold chain', 'কোল্ড চেইন')], ['italy', t('Italy links', 'ইতালি লিংক')], ['words', t('Words EN/IT/BN', 'শব্দ EN/IT/BN')]];
    const paint = () => { tabs.replaceChildren(); labels.forEach(([k, lab]) => { const bt = el('button', k === cur ? 'on' : '', lab); bt.onclick = () => { cur = k; paint(); }; tabs.append(bt); }); body.replaceChildren(); pages[cur](body); };
    root.append(wrap); paint();
  }
});
})();
