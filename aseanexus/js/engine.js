/* ASEANexus Control Tower - data model and business logic.
   DEMO SYSTEM: all data is simulated and stored only in this browser (localStorage). */
'use strict';
const ANX = {};
(function () {
  const LS_KEY = 'anx.demo.v1';
  const H = 3600e3;

  /* ---------- reference data ---------- */
  ANX.COUNTRIES = {
    MY: { name: 'Malaysia', cur: 'MYR', mode: 'Road', transitH: 5, gateway: 'Regional DC (Shah Alam)', cities: ['Kuala Lumpur', 'Petaling Jaya', 'Penang', 'Johor Bahru', 'Kuching'], w: 22 },
    SG: { name: 'Singapore', cur: 'SGD', mode: 'Road', transitH: 9, gateway: 'Tuas Gateway', cities: ['Jurong', 'Tampines', 'Woodlands', 'Bishan'], w: 28 },
    ID: { name: 'Indonesia', cur: 'IDR', mode: 'Air', transitH: 16, gateway: 'Soekarno-Hatta Cargo (CGK)', cities: ['Jakarta', 'Surabaya', 'Bandung', 'Medan'], w: 18 },
    TH: { name: 'Thailand', cur: 'THB', mode: 'Air', transitH: 22, gateway: 'Suvarnabhumi Cargo (BKK)', cities: ['Bangkok', 'Chiang Mai', 'Phuket', 'Khon Kaen'], w: 14 },
    VN: { name: 'Vietnam', cur: 'VND', mode: 'Air', transitH: 18, gateway: 'Tan Son Nhat Cargo (SGN)', cities: ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Hai Phong'], w: 10 },
    PH: { name: 'Philippines', cur: 'PHP', mode: 'Air', transitH: 20, gateway: 'NAIA Cargo (MNL)', cities: ['Manila', 'Cebu', 'Davao', 'Quezon City'], w: 8 }
  };
  ANX.CC = Object.keys(ANX.COUNTRIES);
  ANX.STAGES = ['Received', 'DDP settled', 'Allocated', 'Picking', 'Packed', 'Manifested', 'In linehaul', 'At gateway', 'Customs cleared', 'Out for delivery', 'Delivered'];
  ANX.HOLD_REASONS = ['Customs inspection', 'Stock short', 'Address issue', 'Delivery attempt failed', 'Document query', 'Damaged in handling'];
  ANX.DEFAULT_SETTINGS = {
    // ILLUSTRATIVE demo rates. NOT official. Must be verified against each country's customs tariff before real use.
    fx: { MYR: 1, SGD: 0.30, IDR: 3600, THB: 7.6, VND: 5900, PHP: 13.2 },
    vat: { MY: 10, SG: 9, ID: 11, TH: 7, VN: 10, PH: 12 },
    dutyDeMinMYR: { MY: 500, SG: 0, ID: 13, TH: 0, VN: 0, PH: 757 },
    insurancePct: 0.5, ddpFeePct: 2.5, ddpFeeMinMYR: 2.0, freightPerKgMYR: { MY: 3.5, SG: 6, ID: 11, TH: 12, VN: 13, PH: 14 }, freightBaseMYR: { MY: 4, SG: 6, ID: 8, TH: 8, VN: 9, PH: 9 },
    hs: [
      ['8517.13', 'Smartphones', 0, 0, 0, 0, 0, 0], ['8518.30', 'Headphones and earphones', 0, 0, 10, 0, 10, 5],
      ['8471.30', 'Portable computers (laptops)', 0, 0, 0, 0, 0, 0], ['6109.10', 'T-shirts, cotton, knitted', 20, 0, 15, 30, 20, 15],
      ['6403.99', 'Footwear, leather uppers', 20, 0, 25, 30, 30, 15], ['4202.22', 'Handbags, textile or plastic', 20, 0, 15, 30, 25, 15],
      ['3304.99', 'Skincare preparations', 0, 0, 5, 10, 10, 7], ['3305.10', 'Shampoos', 0, 0, 5, 10, 15, 7],
      ['2106.90', 'Food supplements', 5, 0, 5, 10, 10, 7], ['9503.00', 'Toys and games', 0, 0, 15, 20, 20, 10],
      ['8509.40', 'Food grinders and blenders', 0, 0, 10, 20, 25, 10], ['9506.91', 'Fitness equipment', 0, 0, 15, 20, 15, 10],
      ['7117.19', 'Fashion jewellery', 25, 0, 15, 20, 20, 15], ['9102.11', 'Wrist-watches, electric', 0, 0, 10, 20, 20, 10],
      ['3924.10', 'Plastic tableware, kitchenware', 20, 0, 15, 30, 25, 10], ['8528.72', 'Colour TV receivers', 0, 0, 10, 20, 25, 15]
    ] // columns: code, description, then duty % for MY SG ID TH VN PH
  };
  const MERCHANTS = ['Lumora Beauty', 'Kopi Tech Gadgets', 'Nusa Apparel', 'Orbit Home', 'PulseFit Gear', 'Tiga Toys', 'Meridian Watches', 'Aurelia Jewels', 'Vita Naturals', 'Stride Footwear'];
  const CHANNELS = ['Marketplace A', 'Marketplace B', 'Brand webstore', 'Social commerce'];
  const FIRST = ['Aisyah', 'Daniel', 'Mei Ling', 'Arjun', 'Putri', 'Somchai', 'Linh', 'Maria', 'Wei Jie', 'Nurul', 'Budi', 'Anong', 'Minh', 'Jose', 'Priya', 'Hafiz', 'Siti', 'Kevin', 'Thao', 'Angela'];
  const LAST = ['Tan', 'Rahman', 'Lim', 'Santoso', 'Nguyen', 'Reyes', 'Wong', 'Kaur', 'Chaiyo', 'Abdullah', 'Pratama', 'Cruz', 'Lee', 'Tran', 'Hassan'];
  const SKU_SEED = [
    ['NB-1001', 'NovaBuds Pro ANC earbuds', '8518.30', 189, 0.12, 'Kopi Tech Gadgets', 'AMR'], ['PH-2002', 'Kopi X5 smartphone 128GB', '8517.13', 899, 0.35, 'Kopi Tech Gadgets', 'AMR'],
    ['LT-3003', 'Slate 14 laptop i5/16GB', '8471.30', 2899, 1.9, 'Kopi Tech Gadgets', 'BND'], ['TS-4004', 'Nusa organic cotton tee', '6109.10', 49, 0.2, 'Nusa Apparel', 'AMR'],
    ['TS-4005', 'Nusa batik print tee', '6109.10', 59, 0.2, 'Nusa Apparel', 'AMR'], ['FW-5006', 'Stride leather trainer', '6403.99', 259, 0.9, 'Stride Footwear', 'BND'],
    ['FW-5007', 'Stride city loafer', '6403.99', 299, 0.8, 'Stride Footwear', 'BND'], ['HB-6008', 'Aurelia tote bag', '4202.22', 169, 0.6, 'Aurelia Jewels', 'AMR'],
    ['SK-7009', 'Lumora vitamin C serum 30ml', '3304.99', 79, 0.15, 'Lumora Beauty', 'COLD'], ['SK-7010', 'Lumora barrier moisturiser 50ml', '3304.99', 69, 0.2, 'Lumora Beauty', 'COLD'],
    ['SH-8011', 'Lumora scalp shampoo 250ml', '3305.10', 39, 0.3, 'Lumora Beauty', 'AMR'], ['SP-9012', 'Vita collagen powder 300g', '2106.90', 99, 0.35, 'Vita Naturals', 'COLD'],
    ['SP-9013', 'Vita omega-3 softgels', '2106.90', 85, 0.25, 'Vita Naturals', 'COLD'], ['TY-1014', 'Tiga wooden puzzle set', '9503.00', 55, 0.5, 'Tiga Toys', 'AMR'],
    ['TY-1015', 'Tiga remote racer car', '9503.00', 119, 0.7, 'Tiga Toys', 'AMR'], ['BL-1116', 'Orbit 600W blender', '8509.40', 189, 2.3, 'Orbit Home', 'BND'],
    ['FT-1217', 'PulseFit adjustable dumbbell pair', '9506.91', 349, 8.5, 'PulseFit Gear', 'BND'], ['FT-1218', 'PulseFit resistance band kit', '9506.91', 59, 0.6, 'PulseFit Gear', 'AMR'],
    ['JW-1319', 'Aurelia gold-tone bracelet', '7117.19', 89, 0.05, 'Aurelia Jewels', 'AMR'], ['JW-1320', 'Aurelia pearl earrings', '7117.19', 69, 0.03, 'Aurelia Jewels', 'AMR'],
    ['WT-1421', 'Meridian solar watch', '9102.11', 459, 0.15, 'Meridian Watches', 'AMR'], ['TW-1522', 'Orbit borosilicate food box set', '3924.10', 79, 1.1, 'Orbit Home', 'BND'],
    ['TV-1623', 'Orbit 43in 4K TV', '8528.72', 1399, 9.8, 'Orbit Home', 'BND'], ['NB-1024', 'NovaBuds Air open-ear', '8518.30', 129, 0.1, 'Kopi Tech Gadgets', 'AMR']
  ];

  /* ---------- helpers ---------- */
  ANX.now = () => Date.now() + S.offset;
  let S = null;
  ANX.state = () => S;
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  let rnd = mulberry(20261209);
  const pick = a => a[Math.floor(rnd() * a.length)];
  const wpick = () => { let r = rnd() * 100, c = 0; for (const k of ANX.CC) { c += ANX.COUNTRIES[k].w; if (r < c) return k; } return 'SG'; };
  ANX.round2 = x => Math.round((x + Number.EPSILON) * 100) / 100;
  const R2 = ANX.round2;
  ANX.uid = (p) => p + Date.now().toString(36).toUpperCase().slice(-4) + Math.floor(rnd() * 1296).toString(36).toUpperCase().padStart(2, '0');

  /* ---------- duty & tax engine ---------- */
  ANX.hsRow = (code) => S.settings.hs.find(r => r[0] === code);
  ANX.dutyRate = (code, cc) => { const r = ANX.hsRow(code); if (!r) return null; const i = 2 + ANX.CC.indexOf(cc); return r[i]; };
  // lines: [{hs, valueMYR}], returns itemised DDP estimate in MYR plus destination currency
  ANX.calcDDP = function (cc, lines, weightKg, opts) {
    opts = opts || {};
    const st = S.settings, errs = [];
    if (!ANX.COUNTRIES[cc]) return { error: 'Unknown destination' };
    const goods = lines.reduce((a, l) => a + l.valueMYR, 0);
    if (!(goods > 0)) return { error: 'Declared value must be greater than zero' };
    const freight = opts.freightMYR != null ? opts.freightMYR : R2(st.freightBaseMYR[cc] + st.freightPerKgMYR[cc] * Math.max(0.1, weightKg));
    const ins = opts.insuranceMYR != null ? opts.insuranceMYR : R2(goods * st.insurancePct / 100);
    const cif = goods + freight + ins;
    const dem = st.dutyDeMinMYR[cc];
    const exempt = cif <= dem;
    let duty = 0; const rows = [];
    for (const l of lines) {
      const rate = ANX.dutyRate(l.hs, cc);
      if (rate == null) { errs.push('HS ' + l.hs + ' not in tariff table'); continue; }
      const share = l.valueMYR / goods;
      const lcif = cif * share;
      const d = exempt ? 0 : lcif * rate / 100;
      duty += d; rows.push({ hs: l.hs, rate, cif: R2(lcif), duty: R2(d) });
    }
    if (errs.length) return { error: errs.join('; ') };
    const vatRate = st.vat[cc];
    const vat = (cif + duty) * vatRate / 100;
    const fee = Math.max(st.ddpFeeMinMYR, goods * st.ddpFeePct / 100);
    const taxes = duty + vat;
    const total = taxes + fee;
    const fx = st.fx[ANX.COUNTRIES[cc].cur];
    const out = { cc, goods: R2(goods), freight: R2(freight), insurance: R2(ins), cif: R2(cif), exempt, deMin: dem, rows, duty: R2(duty), vatRate, vat: R2(vat), taxes: R2(taxes), fee: R2(fee), total: R2(total), landed: R2(goods + freight + ins + total), cur: ANX.COUNTRIES[cc].cur, fx };
    return out;
  };

  /* ---------- state: seed, persist ---------- */
  function seedState() {
    rnd = mulberry(20261209);
    const t = Date.now();
    S = { v: 1, offset: 0, created: t, settings: JSON.parse(JSON.stringify(ANX.DEFAULT_SETTINGS)), skus: [], orders: [], trips: [], asn: [], feed: [], alerts: [], seq: 1000, sim: true, adj: [], audit: [] };
    SKU_SEED.forEach((s, i) => {
      const onHand = 30 + Math.floor(rnd() * 420);
      S.skus.push({ sku: s[0], name: s[1], hs: s[2], priceMYR: s[3], kg: s[4], merchant: s[5], zone: s[6], bin: s[6] === 'AMR' ? 'P-' : s[6] === 'COLD' ? 'C-' : 'B-' + String(1 + (i % 14)).padStart(2, '0') + '-' + String(1 + (i * 3 % 9)).padStart(2, '0'), onHand: onHand, alloc: 0, reorder: Math.round(onHand * 0.18) + 15, bonded: s[6] !== 'AMR' || rnd() > 0.35 });
      if (s[6] === 'AMR') S.skus[i].bin = 'P-' + String(1 + (i % 20)).padStart(2, '0') + '-' + String(1 + (i * 7 % 12)).padStart(2, '0');
      if (s[6] === 'COLD') S.skus[i].bin = 'C-' + String(1 + (i % 6)).padStart(2, '0') + '-' + String(1 + (i * 5 % 8)).padStart(2, '0');
    });
    // two SKUs deliberately low for the demo
    S.skus[3].onHand = 22; S.skus[3].reorder = 60; S.skus[17].onHand = 14; S.skus[17].reorder = 40;
    for (let i = 0; i < 6; i++) { const k = S.skus[(i * 4) % S.skus.length]; S.asn.push({ id: 'ASN-' + (5100 + i), sku: k.sku, qty: 60 + Math.floor(rnd() * 200), eta: t + (i * 5 + 3) * H, supplier: pick(MERCHANTS), status: 'Expected' }); }
    // historical orders
    const n = 520;
    const items = [];
    for (let i = 0; i < n; i++) { const age = Math.pow(rnd(), 1.3) * 14 * 24; items.push(age); }
    items.sort((a, b) => b - a); // oldest first so ids ascend
    items.forEach(age => makeOrder(S, null, t - age * H, true));
    S.orders.forEach(o => S.orders.length);
    S.feed = [];
    pushFeed('info', 'Workspace initialised with simulated sample data');
    save(true);
  }

  function tripSlot(cc, tms) {
    const air = ANX.COUNTRIES[cc].mode === 'Air';
    const slot = (air ? 12 : 4) * H, off = 8 * H; // MYT aligned
    return Math.ceil((tms + off) / slot) * slot - off;
  }
  function laneOf(cc) { return 'KUL-' + (cc === 'MY' ? 'MY' : cc); }
  function getTrip(st, cc, depart) {
    const id = 'TRP-' + laneOf(cc) + '-' + new Date(depart + 8 * H).toISOString().slice(2, 13).replace(/[-T:]/g, '');
    let tr = st.trips.find(x => x.id === id);
    if (!tr) {
      const air = ANX.COUNTRIES[cc].mode === 'Air';
      tr = { id, cc, lane: laneOf(cc), mode: ANX.COUNTRIES[cc].mode, depart, status: 'Planned', cap: air ? 80 : 120, orders: [], delay: 0, vehicle: (air ? 'AX-' : 'TRK-') + (100 + Math.floor(rnd() * 800)), departedAt: null, arrivedAt: null };
      st.trips.push(tr);
    }
    return tr;
  }
  function ev(o, status, note, loc, t) { o.events.push({ t: t || ANX.now(), s: status, n: note, l: loc || '' }); }

  function priceOrderLines(st, lines) { return lines.map(l => { const k = st.skus.find(s => s.sku === l.sku); return { hs: k.hs, valueMYR: k.priceMYR * l.qty }; }); }

  function makeOrder(st, data, t0, seeded) {
    const cc = data ? data.cc : wpick();
    const lines = data ? data.lines : (() => { const nl = rnd() < 0.75 ? 1 : rnd() < 0.8 ? 2 : 3, ls = []; for (let i = 0; i < nl; i++) { const k = pick(st.skus); if (!ls.find(x => x.sku === k.sku)) ls.push({ sku: k.sku, qty: rnd() < 0.8 ? 1 : 2 }); } return ls; })();
    const kg = lines.reduce((a, l) => a + st.skus.find(s => s.sku === l.sku).kg * l.qty, 0);
    const ddp = ANX.calcDDP(cc, priceOrderLines(st, lines), kg + 0.1);
    st.seq += 1;
    const id = 'SO-' + st.seq;
    const first = data ? null : pick(FIRST) + ' ' + pick(LAST);
    const merchant = data ? data.merchant : st.skus.find(s => s.sku === lines[0].sku).merchant;
    const o = {
      id, tn: 'ANX' + String(st.seq * 7919 % 1e8).padStart(8, '0') + cc, merchant, channel: data ? data.channel : pick(CHANNELS), cc,
      customer: data ? data.customer : first, city: data ? data.city : pick(ANX.COUNTRIES[cc].cities), service: data ? data.service : (rnd() < 0.22 ? 'Express' : 'Standard'),
      lines, kg: R2(kg + 0.1), ddp, status: 'Received', hold: null, trip: null, created: t0, events: [], nextAt: 0, pod: null, ref: data && data.ref || ''
    };
    const promiseH = (o.service === 'Express' ? 0.6 : 1) * (ANX.COUNTRIES[cc].transitH + 36);
    o.promise = t0 + promiseH * H;
    ev(o, 'Received', 'Order received from ' + o.channel + ' (' + o.merchant + ')', 'API / import', t0);
    st.orders.push(o);
    if (seeded) buildHistory(st, o, t0);
    else { o.nextAt = ANX.now() + dwell(o, 'Received'); }
    return o;
  }
  function dwell(o, stage) {
    const base = { 'Received': 0.3, 'DDP settled': 0.5, 'Allocated': 1.2, 'Picking': 1.4, 'Packed': 1.0, 'Manifested': 99, 'In linehaul': 99, 'At gateway': 3.5, 'Customs cleared': 5, 'Out for delivery': 5, 'Delivered': 0 }[stage];
    return base * (0.7 + 0.6 * rnd()) * H;
  }
  function buildHistory(st, o, t0) {
    const cc = o.cc, C = ANX.COUNTRIES[cc], now = Date.now();
    const step = [0.3, 0.8, 2.0, 3.5, 4.5];
    const names = ['DDP settled', 'Allocated', 'Picking', 'Packed', 'Manifested'];
    const notes = ['Duty and tax prepaid by merchant (DDP)', 'Stock allocated from bonded zone', 'Released to AMR wave', 'Packed, labelled and weighed', 'Added to linehaul manifest'];
    let last = 'Received';
    for (let i = 0; i < names.length; i++) { const t = t0 + step[i] * H; if (t > now) break; ev(o, names[i], notes[i], i < 4 ? 'KLIA Aeropolis hub' : 'Outbound dock', t); last = names[i]; }
    o.status = last;
    if (last === 'Manifested') {
      const tr = getTrip(st, cc, tripSlot(cc, t0 + 4.5 * H)); tr.orders.push(o.id); o.trip = tr.id;
      const arr = tr.depart + C.transitH * H, cleared = arr + (3 + rnd() * 3) * H, ofd = cleared + (3 + rnd() * 5) * H, del = ofd + (3 + rnd() * 6) * H;
      const seq = [['In linehaul', tr.depart, 'Departed KLIA on ' + tr.id, 'Linehaul KUL to ' + cc], ['At gateway', arr, 'Arrived at ' + C.gateway, C.gateway], ['Customs cleared', cleared, 'Cleared customs, duty prepaid (DDP)', C.name + ' customs'], ['Out for delivery', ofd, 'Out for delivery with last-mile partner', o.city], ['Delivered', del, 'Delivered', o.city]];
      for (const s of seq) { if (s[1] > now) break; ev(o, s[0], s[2], s[3], s[1]); o.status = s[0]; }
      if (o.status === 'Delivered') o.pod = { name: o.customer, at: del };
      if (now >= tr.depart && tr.status === 'Planned') { tr.status = 'In transit'; tr.departedAt = tr.depart; }
      if (now >= arr && tr.status !== 'Arrived') { tr.status = 'Arrived'; tr.arrivedAt = arr; }
      // occasional hold
      if (rnd() < 0.07 && ['At gateway', 'Out for delivery'].includes(o.status)) {
        const reason = o.status === 'At gateway' ? 'Customs inspection' : 'Delivery attempt failed';
        o.hold = { reason, prev: o.status, at: Date.now() - rnd() * 6 * H, note: 'Seeded demo exception' };
        const lastEv = o.events[o.events.length - 1]; o.hold.at = Math.max(o.hold.at, lastEv.t + 0.1 * H);
        ev(o, 'On hold', reason, o.status === 'At gateway' ? C.gateway : o.city, o.hold.at);
      }
    } else if (last === 'Allocated' || last === 'Picking') {
      // allocate stock for in-flight seeded orders
      o.lines.forEach(l => { const k = st.skus.find(s => s.sku === l.sku); k.alloc += l.qty; }); o.allocated = true;
    }
    o.nextAt = Date.now() + dwell(o, o.status);
  }

  function pushFeed(level, text, ref) {
    S.feed.unshift({ t: ANX.now(), level, text, ref: ref || null });
    if (S.feed.length > 80) S.feed.length = 80;
  }
  ANX.pushFeed = pushFeed;
  function audit(text) { S.audit.unshift({ t: ANX.now(), text }); if (S.audit.length > 200) S.audit.length = 200; }
  ANX.audit = audit;

  let saveTimer = null;
  function save(now) {
    const go = () => { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); ANX.saveError = null; } catch (e) { ANX.saveError = String(e && e.message || e); } };
    if (now) go(); else { clearTimeout(saveTimer); saveTimer = setTimeout(go, 800); }
  }
  ANX.save = save;
  function valid(x) {
    return x && x.v === 1 && Array.isArray(x.orders) && Array.isArray(x.skus) && Array.isArray(x.trips) && Array.isArray(x.asn) && x.settings && x.settings.hs && x.settings.vat && typeof x.offset === 'number';
  }
  ANX.load = function () {
    try { const raw = localStorage.getItem(LS_KEY); if (raw) { const x = JSON.parse(raw); if (valid(x)) { S = x; if (!S.audit) S.audit = []; if (!S.feed) S.feed = []; return 'loaded'; } } } catch (e) { /* fall through */ }
    seedState(); return 'seeded';
  };
  ANX.reset = function () { try { localStorage.removeItem(LS_KEY); } catch (e) { /* ignore */ } seedState(); };
  ANX.exportJSON = () => JSON.stringify(S);
  ANX.importJSON = function (txt) {
    let x; try { x = JSON.parse(txt); } catch (e) { return 'File is not valid JSON'; }
    if (!valid(x)) return 'File is not an ASEANexus backup (structure check failed)';
    S = x; save(true); return null;
  };

  /* ---------- queries ---------- */
  ANX.order = (idOrTn) => { const q = String(idOrTn || '').trim().toUpperCase(); return S.orders.find(o => o.id.toUpperCase() === q || o.tn.toUpperCase() === q); };
  ANX.sku = (c) => S.skus.find(s => s.sku === c);
  ANX.avail = (k) => k.onHand - k.alloc;
  ANX.stageIdx = (o) => ANX.STAGES.indexOf(o.status);
  ANX.isActive = (o) => o.status !== 'Delivered' && o.status !== 'Cancelled';
  ANX.orderValue = (o) => o.ddp && !o.ddp.error ? o.ddp.goods : 0;

  /* ---------- order creation / import ---------- */
  ANX.createOrder = function (d) {
    const errs = [];
    if (!ANX.COUNTRIES[d.cc]) errs.push('Choose a destination country');
    if (!d.customer || !d.customer.trim()) errs.push('Customer name is required');
    if (d.customer && d.customer.length > 80) errs.push('Customer name too long (max 80)');
    if (!d.city || !d.city.trim()) errs.push('City is required');
    if (!d.merchant || !d.merchant.trim()) errs.push('Merchant is required');
    if (!d.lines || !d.lines.length) errs.push('Add at least one item');
    (d.lines || []).forEach(l => { if (!ANX.sku(l.sku)) errs.push('Unknown SKU ' + l.sku); if (!(Number.isInteger(l.qty) && l.qty > 0 && l.qty <= 500)) errs.push('Quantity for ' + l.sku + ' must be a whole number 1 to 500'); });
    if (errs.length) return { errors: errs };
    const lines = [], seen = {};
    d.lines.forEach(l => { if (seen[l.sku]) seen[l.sku].qty += l.qty; else { seen[l.sku] = { sku: l.sku, qty: l.qty }; lines.push(seen[l.sku]); } });
    const o = makeOrder(S, { cc: d.cc, customer: d.customer.trim(), city: d.city.trim(), merchant: d.merchant.trim(), channel: d.channel || 'Manual entry', service: d.service === 'Express' ? 'Express' : 'Standard', lines, ref: (d.ref || '').slice(0, 40) }, ANX.now(), false);
    if (o.ddp.error) { S.orders.pop(); S.seq--; return { errors: [o.ddp.error] }; }
    pushFeed('info', 'New order ' + o.id + ' for ' + ANX.COUNTRIES[o.cc].name + ' (' + o.merchant + ')', o.id);
    audit('Created order ' + o.id);
    save();
    return { order: o };
  };
  ANX.importCSV = function (text) {
    const rows = parseCSV(text), res = { created: [], errors: [] };
    if (rows.length < 2) { res.errors.push('CSV needs a header row and at least one data row'); return res; }
    const head = rows[0].map(h => h.trim().toLowerCase());
    const need = ['merchant', 'country', 'customer', 'city', 'sku', 'qty'];
    const miss = need.filter(n => head.indexOf(n) < 0);
    if (miss.length) { res.errors.push('Missing column(s): ' + miss.join(', ')); return res; }
    if (rows.length > 501) { res.errors.push('Import limit is 500 rows per file'); return res; }
    const g = (r, n) => (r[head.indexOf(n)] || '').trim();
    const groups = new Map();
    rows.slice(1).forEach((r, i) => {
      if (r.every(c => !c.trim())) return;
      const ref = g(r, 'ref') || ('row' + (i + 2));
      const key = ref + '|' + g(r, 'merchant') + '|' + g(r, 'country') + '|' + g(r, 'customer');
      if (!groups.has(key)) groups.set(key, { row: i + 2, d: { merchant: g(r, 'merchant'), cc: g(r, 'country').toUpperCase(), customer: g(r, 'customer'), city: g(r, 'city'), service: /express/i.test(g(r, 'service')) ? 'Express' : 'Standard', channel: 'CSV import', ref: g(r, 'ref'), lines: [] } });
      groups.get(key).d.lines.push({ sku: g(r, 'sku').toUpperCase(), qty: Number(g(r, 'qty')) });
    });
    groups.forEach(gp => { const r = ANX.createOrder(gp.d); if (r.errors) res.errors.push('Row ' + gp.row + ': ' + r.errors.join('; ')); else res.created.push(r.order.id); });
    return res;
  };
  function parseCSV(t) {
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true; else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    if (cur.length || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  ANX.csvCell = function (v) { let s = v == null ? '' : String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };

  /* ---------- workflow engine ---------- */
  function release(o) { o.lines.forEach(l => { const k = ANX.sku(l.sku); if (k && o.allocated) k.alloc = Math.max(0, k.alloc - l.qty); }); o.allocated = false; }
  ANX.advance = function (id, auto, extra) {
    const o = ANX.order(id); if (!o) return { ok: false, msg: 'Order not found' };
    if (o.hold) return { ok: false, msg: 'Order is on hold (' + o.hold.reason + '). Resolve the hold first.' };
    if (o.status === 'Cancelled' || o.status === 'Delivered') return { ok: false, msg: 'Order is already ' + o.status.toLowerCase() };
    const C = ANX.COUNTRIES[o.cc]; let to, note, loc = 'KLIA Aeropolis hub';
    switch (o.status) {
      case 'Received': to = 'DDP settled'; note = 'Duty and tax prepaid by merchant (DDP), est. RM ' + o.ddp.taxes.toFixed(2); break;
      case 'DDP settled': {
        const short = o.lines.filter(l => { const k = ANX.sku(l.sku); return ANX.avail(k) < l.qty; });
        if (short.length) { ANX.setHold(o.id, 'Stock short', 'Short: ' + short.map(l => l.sku).join(', '), auto); return { ok: false, msg: 'Stock short for ' + short.map(l => l.sku).join(', ') + '. Order placed on hold.' }; }
        o.lines.forEach(l => { ANX.sku(l.sku).alloc += l.qty; }); o.allocated = true;
        to = 'Allocated'; note = 'Stock allocated from ' + o.lines.map(l => ANX.sku(l.sku).bin).join(', '); break;
      }
      case 'Allocated': to = 'Picking'; note = 'Released to AMR wave W' + (1 + Math.floor(ANX.now() / (2 * H)) % 900); break;
      case 'Picking':
        o.lines.forEach(l => { const k = ANX.sku(l.sku); k.onHand = Math.max(0, k.onHand - l.qty); k.alloc = Math.max(0, k.alloc - l.qty); }); o.allocated = false;
        to = 'Packed'; note = 'Picked, packed, labelled. ' + o.kg.toFixed(2) + ' kg'; break;
      case 'Packed': {
        const tr = getTrip(S, o.cc, tripSlot(o.cc, ANX.now()));
        if (tr.orders.length >= tr.cap) { return { ok: false, msg: 'Next trip ' + tr.id + ' is full' }; }
        tr.orders.push(o.id); o.trip = tr.id; to = 'Manifested'; note = 'Added to manifest ' + tr.id; loc = 'Outbound dock'; break;
      }
      case 'Manifested': return { ok: false, msg: 'Dispatch trip ' + o.trip + ' in Transport to move this parcel into linehaul.' };
      case 'In linehaul': return { ok: false, msg: 'Mark trip ' + o.trip + ' as arrived in Transport.' };
      case 'At gateway': to = 'Customs cleared'; note = 'Cleared customs, duty prepaid (DDP)'; loc = C.name + ' customs'; break;
      case 'Customs cleared': to = 'Out for delivery'; note = 'Out for delivery with last-mile partner'; loc = o.city; break;
      case 'Out for delivery': to = 'Delivered'; note = 'Delivered'; loc = o.city; o.pod = { name: (extra && extra.pod) || o.customer, at: ANX.now() }; break;
    }
    o.status = to; ev(o, to, note + (extra && extra.pod && to === 'Delivered' ? ' (received by ' + extra.pod + ')' : ''), loc);
    o.nextAt = ANX.now() + dwell(o, to);
    if (to === 'Delivered') pushFeed('ok', o.id + ' delivered in ' + o.city + ' (' + C.name + ')', o.id);
    else if (!auto) pushFeed('info', o.id + ' moved to ' + to, o.id);
    if (!auto) audit('Advanced ' + o.id + ' to ' + to);
    save(); return { ok: true, msg: o.id + ' is now "' + to + '"' };
  };
  ANX.setHold = function (id, reason, note, auto) {
    const o = ANX.order(id); if (!o || o.hold || !ANX.isActive(o)) return { ok: false, msg: 'Cannot place this order on hold' };
    o.hold = { reason, prev: o.status, at: ANX.now(), note: note || '' };
    if (auto) o.hold.autoAt = ANX.now() + (4 + rnd() * 8) * H;
    ev(o, 'On hold', reason + (note ? ': ' + note : ''), ''); pushFeed('warn', o.id + ' on hold: ' + reason, o.id);
    if (!auto) audit('Hold on ' + id + ': ' + reason); save(); return { ok: true, msg: o.id + ' placed on hold: ' + reason };
  };
  ANX.resolveHold = function (id, note, auto) {
    const o = ANX.order(id); if (!o || !o.hold) return { ok: false, msg: 'Order is not on hold' };
    const r = o.hold.reason; o.hold = null; ev(o, o.status, 'Hold resolved (' + r + ')' + (note ? ': ' + note : ''), ''); o.nextAt = ANX.now() + dwell(o, o.status) * 0.5;
    pushFeed('ok', o.id + ' hold released', o.id); if (!auto) audit('Resolved hold on ' + id); save(); return { ok: true, msg: o.id + ' hold resolved' };
  };
  ANX.cancel = function (id) {
    const o = ANX.order(id); if (!o) return { ok: false, msg: 'Not found' };
    if (ANX.stageIdx(o) >= ANX.STAGES.indexOf('In linehaul') || o.status === 'Cancelled') return { ok: false, msg: 'Cannot cancel after linehaul departure' };
    release(o);
    if (o.trip) { const tr = S.trips.find(t => t.id === o.trip); if (tr) tr.orders = tr.orders.filter(x => x !== o.id); o.trip = null; }
    o.hold = null; o.status = 'Cancelled'; ev(o, 'Cancelled', 'Order cancelled', ''); pushFeed('warn', o.id + ' cancelled', o.id); audit('Cancelled ' + id); save(); return { ok: true, msg: o.id + ' cancelled' };
  };
  ANX.dispatchTrip = function (id, auto) {
    const tr = S.trips.find(t => t.id === id); if (!tr) return { ok: false, msg: 'Trip not found' };
    if (tr.status !== 'Planned') return { ok: false, msg: 'Trip is already ' + tr.status };
    const ords = tr.orders.map(ANX.order).filter(o => o && o.status === 'Manifested' && !o.hold);
    if (!ords.length) return { ok: false, msg: 'No manifested parcels on this trip' };
    tr.status = 'In transit'; tr.departedAt = ANX.now();
    ords.forEach(o => { o.status = 'In linehaul'; ev(o, 'In linehaul', 'Departed KLIA on ' + tr.id + ' (' + tr.vehicle + ')', 'Linehaul KUL to ' + tr.cc); o.nextAt = Infinity; });
    pushFeed('info', tr.id + ' departed with ' + ords.length + ' parcels (' + tr.mode + ' to ' + ANX.COUNTRIES[tr.cc].name + ')', null);
    if (!auto) audit('Dispatched ' + id); save(); return { ok: true, msg: tr.id + ' dispatched with ' + ords.length + ' parcels' };
  };
  ANX.arriveTrip = function (id, auto) {
    const tr = S.trips.find(t => t.id === id); if (!tr) return { ok: false, msg: 'Trip not found' };
    if (tr.status !== 'In transit') return { ok: false, msg: 'Only an in-transit trip can arrive' };
    const C = ANX.COUNTRIES[tr.cc]; tr.status = 'Arrived'; tr.arrivedAt = ANX.now(); let n = 0;
    tr.orders.map(ANX.order).forEach(o => { if (o && o.status === 'In linehaul') { o.status = 'At gateway'; ev(o, 'At gateway', 'Arrived at ' + C.gateway, C.gateway); o.nextAt = ANX.now() + dwell(o, 'At gateway'); n++; } });
    pushFeed('info', tr.id + ' arrived at ' + C.gateway + ' (' + n + ' parcels)', null); if (!auto) audit('Arrived ' + id); save(); return { ok: true, msg: tr.id + ' arrived, ' + n + ' parcels at gateway' };
  };
  ANX.delayTrip = function (id, mins) {
    const tr = S.trips.find(t => t.id === id); if (!tr || tr.status === 'Arrived') return { ok: false, msg: 'Cannot delay this trip' };
    if (!(mins > 0 && mins <= 1440)) return { ok: false, msg: 'Delay must be 1 to 1440 minutes' };
    tr.delay += mins; pushFeed('warn', tr.id + ' delayed by ' + mins + ' min', null); audit('Delayed ' + id + ' ' + mins + 'm'); save(); return { ok: true, msg: tr.id + ' delay now ' + tr.delay + ' min' };
  };
  ANX.tripEta = (tr) => (tr.departedAt || tr.depart) + ANX.COUNTRIES[tr.cc].transitH * H + tr.delay * 60e3;

  /* ---------- inventory ---------- */
  ANX.receiveASN = function (id, qty) {
    const a = S.asn.find(x => x.id === id); if (!a || a.status !== 'Expected') return { ok: false, msg: 'ASN not receivable' };
    qty = qty == null ? a.qty : qty;
    if (!(Number.isInteger(qty) && qty >= 0 && qty <= 100000)) return { ok: false, msg: 'Quantity must be a whole number' };
    const k = ANX.sku(a.sku); k.onHand += qty; a.status = 'Received'; a.rcvQty = qty; a.rcvAt = ANX.now();
    pushFeed('ok', a.id + ' received: ' + qty + ' x ' + a.sku, null); audit('Received ' + a.id + ' qty ' + qty); save(); return { ok: true, msg: a.id + ' received into ' + k.bin + ' (+' + qty + ')' };
  };
  ANX.createASN = function (sku, qty, supplier, etaH) {
    if (!ANX.sku(sku)) return { ok: false, msg: 'Unknown SKU' };
    if (!(Number.isInteger(qty) && qty > 0 && qty <= 100000)) return { ok: false, msg: 'Quantity must be a whole number' };
    const id = 'ASN-' + (5100 + S.asn.length + 1);
    S.asn.push({ id, sku, qty, eta: ANX.now() + (etaH || 6) * H, supplier: (supplier || 'Merchant').slice(0, 60), status: 'Expected' }); audit('Created ' + id); save(); return { ok: true, msg: id + ' created' };
  };
  ANX.adjustStock = function (sku, delta, reason) {
    const k = ANX.sku(sku); if (!k) return { ok: false, msg: 'Unknown SKU' };
    if (!Number.isInteger(delta) || delta === 0) return { ok: false, msg: 'Adjustment must be a non-zero whole number' };
    if (k.onHand + delta < k.alloc) return { ok: false, msg: 'Cannot reduce below allocated quantity (' + k.alloc + ')' };
    k.onHand += delta; S.adj.unshift({ t: ANX.now(), sku, delta, reason: (reason || 'Cycle count').slice(0, 80) }); audit('Adjusted ' + sku + ' by ' + delta); save(); return { ok: true, msg: sku + ' on hand now ' + k.onHand };
  };
  ANX.addSKU = function (d) {
    if (!/^[A-Z0-9-]{3,16}$/.test(d.sku || '')) return { ok: false, msg: 'SKU: 3-16 chars, A-Z, 0-9, dash' };
    if (ANX.sku(d.sku)) return { ok: false, msg: 'SKU already exists' };
    if (!ANX.hsRow(d.hs)) return { ok: false, msg: 'HS code not in tariff table (add it in Settings first)' };
    if (!d.name || !(d.priceMYR > 0) || !(d.kg > 0)) return { ok: false, msg: 'Name, price and weight are required' };
    S.skus.push({ sku: d.sku, name: d.name.slice(0, 80), hs: d.hs, priceMYR: d.priceMYR, kg: d.kg, merchant: (d.merchant || 'Merchant').slice(0, 60), zone: d.zone, bin: d.bin || 'NEW', onHand: 0, alloc: 0, reorder: d.reorder || 10, bonded: !!d.bonded });
    audit('Added SKU ' + d.sku); save(); return { ok: true, msg: 'SKU ' + d.sku + ' added' };
  };

  /* ---------- simulator ---------- */
  ANX.tick = function () {
    if (!S.sim) return;
    S.offset += 299000; // 1 real second = 5 model minutes
    const t = ANX.now();
    if (rnd() < 0.45) { const o = makeOrder(S, null, t, false); pushFeed('info', 'New order ' + o.id + ' for ' + ANX.COUNTRIES[o.cc].name + ' (' + o.merchant + ')', o.id); }
    for (const o of S.orders) {
      if (!ANX.isActive(o)) continue;
      if (o.hold) { if (o.hold.autoAt && t >= o.hold.autoAt) ANX.resolveHold(o.id, 'Auto-resolved (simulator)', true); else if (o.hold.reason === 'Stock short' && ANX.avail(ANX.sku(o.lines[0].sku)) >= o.lines[0].qty && t > o.hold.at + 2 * H) ANX.resolveHold(o.id, 'Stock available', true); continue; }
      if (t < o.nextAt || ['Manifested', 'In linehaul'].includes(o.status)) continue;
      if (o.status === 'At gateway' && rnd() < 0.06) { ANX.setHold(o.id, 'Customs inspection', 'Random selection (simulated)', true); continue; }
      if (o.status === 'Out for delivery' && rnd() < 0.04) { ANX.setHold(o.id, 'Delivery attempt failed', 'Recipient unavailable (simulated)', true); continue; }
      ANX.advance(o.id, true);
    }
    for (const tr of S.trips) {
      if (tr.status === 'Planned' && t >= tr.depart + tr.delay * 60e3) { if (tr.orders.length) ANX.dispatchTrip(tr.id, true); }
      else if (tr.status === 'In transit' && t >= ANX.tripEta(tr)) ANX.arriveTrip(tr.id, true);
      if (tr.status === 'In transit' && rnd() < 0.002) { tr.delay += 30 + Math.floor(rnd() * 90); pushFeed('warn', tr.id + ' delayed (simulated congestion)', null); }
    }
    S.trips = S.trips.filter(tr => tr.orders.length || tr.status !== 'Planned' || tr.depart > t - H);
    for (const a of S.asn) if (a.status === 'Expected' && t >= a.eta) ANX.receiveASN(a.id);
    S.skus.forEach(k => { if (ANX.avail(k) <= k.reorder && !S.asn.some(a => a.sku === k.sku && a.status === 'Expected')) { ANX.createASN(k.sku, k.reorder * 4, k.merchant, 6 + rnd() * 10); pushFeed('info', 'Replenishment ASN raised for ' + k.sku + ' (below reorder point)', null); } });
    if (S.orders.length > 1600) { const keep = S.orders.filter(o => ANX.isActive(o)); const done = S.orders.filter(o => !ANX.isActive(o)).slice(-900); S.orders = keep.concat(done).sort((a, b) => a.created - b.created); }
    save();
  };
  ANX.setSim = (on) => { S.sim = !!on; save(true); };
  ANX.H = H;
})();
