/* Load planner: visual container fill and pallet planner. Own code, standard grid-packing arithmetic. */
'use strict';
(function () {
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (parent) parent.append(n); return n; };
const fl = (x) => Math.floor(x + 1e-9);

/* Best way to fill an L x W floor with x by y rectangles. Two sections along L: first with x along L, rest rotated. */
function floorBest(L, W, x, y) {
  let best = { n: 0, k: 0 };
  if (x <= 0 || y <= 0) return best;
  const rowsA = fl(W / y), rowsB = fl(W / x);
  for (let k = 0; k <= fl(L / x); k++) {
    const n = k * rowsA + fl((L - k * x) / y) * rowsB;
    if (n > best.n) best = { n, k };
  }
  best.x = x; best.y = y; best.rowsA = rowsA; best.rowsB = rowsB;
  return best;
}
/* Try footprint orientations (2 if upright only, else 6) and keep the one with most units. */
function bestFit(L, W, H, a, b, c, upright) {
  const o = upright ? [[a, b, c], [b, a, c]] : [[a, b, c], [b, a, c], [a, c, b], [c, a, b], [b, c, a], [c, b, a]];
  let best = { total: 0 };
  o.forEach(([x, y, z]) => {
    const f1 = floorBest(L, W, x, y), f2 = floorBest(L, W, y, x);
    const fb = f1.n >= f2.n ? f1 : f2;
    const layers = fl(H / z);
    const total = fb.n * layers;
    if (total > best.total) best = { total, perLayer: fb.n, layers, f: fb, z };
  });
  return best;
}

window.SCMPack = { floorBest, bestFit, fl };

function select(opts, val, onchange) {
  const s = el('select');
  opts.forEach(([v, l]) => { const o = el('option', '', l); o.value = v; if (String(v) === String(val)) o.selected = true; s.append(o); });
  s.onchange = () => onchange(s.value);
  return s;
}

function colors() {
  const dark = document.documentElement.dataset.theme === 'dark';
  return { box: dark ? '#22b8d6' : '#b3241d', box2: dark ? '#e04a3f' : '#e04a3f', empty: dark ? '#3a1a1a' : '#dde5ef', line: dark ? '#8ba0bd' : '#5b6b80', txt: dark ? '#e6edf7' : '#0f1c2e', bg: dark ? '#0d1526' : '#f6f8fc' };
}

/* Top view: container floor with first-layer cartons. */
function topView(L, W, f, filled, col) {
  const s = Math.min(640 / L, 150 / W), w = L * s, h = W * s;
  const svg = sv('svg', { viewBox: `0 0 ${w + 2} ${h + 2}`, width: '100%', role: 'img', 'aria-label': 'Top view' });
  svg.style.maxWidth = '720px';
  sv('rect', { x: 1, y: 1, width: w, height: h, fill: col.bg, stroke: col.line, 'stroke-width': 1.5 }, svg);
  let i = 0;
  const put = (px, py, bw, bh) => {
    const on = i < filled; i++;
    sv('rect', { x: 1 + px * s + 0.5, y: 1 + py * s + 0.5, width: Math.max(bw * s - 1, 0.5), height: Math.max(bh * s - 1, 0.5), fill: on ? col.box : col.empty, opacity: on ? 0.9 : 0.6 }, svg);
  };
  if (f.n) {
    for (let c = 0; c < f.k; c++) for (let r = 0; r < f.rowsA; r++) put(c * f.x, r * f.y, f.x, f.y);
    const rem = L - f.k * f.x, cols = fl(rem / f.y);
    for (let c = 0; c < cols; c++) for (let r = 0; r < f.rowsB; r++) put(f.k * f.x + c * f.y, r * f.x, f.y, f.x);
  }
  return svg;
}
/* Side view: layers stacked along the length. */
function sideView(L, H, f, layers, z, perLayer, qty, col) {
  const s = Math.min(640 / L, 130 / H), w = L * s, h = H * s;
  const svg = sv('svg', { viewBox: `0 0 ${w + 2} ${h + 2}`, width: '100%', role: 'img', 'aria-label': 'Side view' });
  svg.style.maxWidth = '720px';
  sv('rect', { x: 1, y: 1, width: w, height: h, fill: col.bg, stroke: col.line, 'stroke-width': 1.5 }, svg);
  for (let li = 0; li < layers; li++) {
    const have = Math.max(0, Math.min(perLayer, qty - li * perLayer));
    if (!have) break;
    const frac = have / perLayer;
    const y = 1 + h - (li + 1) * z * s;
    sv('rect', { x: 1, y: y + 0.5, width: Math.max(w * frac, 1), height: z * s - 1, fill: li % 2 ? col.box2 : col.box, opacity: 0.88 }, svg);
  }
  return svg;
}

const CONT = [
  ['20', '20 ft', 589.8, 235.2, 239.3, 28000],
  ['40', '40 ft', 1203.2, 235.2, 239.3, 26500],
  ['40hc', '40 ft HC', 1203.2, 235.2, 269.8, 26500]
];

registerTool({
  id: 'loadplan', icon: 'layers',
  title: ['Container Load Planner (visual)', 'কন্টেইনার লোড প্ল্যানার (ছবি সহ)'],
  blurb: ['See how cartons fill a 20ft / 40ft / 40HC: count, layers, weight check, top and side view.', '২০/৪০ ফুট কন্টেইনারে কার্টুন কীভাবে বসে: সংখ্যা, স্তর, ওজন যাচাই, উপর ও পাশের ছবি।'],
  async render(root) {
    const S = Object.assign({ cont: '40hc', l: 50, w: 40, h: 30, kg: 12, qty: 3000, upright: '1', payload: '' }, await store.get('loadplan_inputs', {}));
    const wrap = el('div');
    const grid = el('div', 'frow c3');
    [['l', () => t('Carton length (cm)', 'কার্টুন দৈর্ঘ্য (সেমি)')], ['w', () => t('Carton width (cm)', 'কার্টুন প্রস্থ (সেমি)')], ['h', () => t('Carton height (cm)', 'কার্টুন উচ্চতা (সেমি)')], ['kg', () => t('Weight per carton (kg)', 'প্রতি কার্টুন ওজন (কেজি)')], ['qty', () => t('Total cartons', 'মোট কার্টুন')], ['payload', () => t('Payload limit kg (blank = typical)', 'সর্বোচ্চ ওজন কেজি (ফাঁকা = সাধারণ)')]].forEach(([k, lf]) => {
      const d = el('div'); d.append(el('label', '', lf()));
      const i = el('input'); i.inputMode = 'decimal'; i.value = S[k];
      i.oninput = () => { S[k] = i.value; store.set('loadplan_inputs', S); calc(); };
      d.append(i); grid.append(d);
    });
    const d1 = el('div'); d1.append(el('label', '', t('Container', 'কন্টেইনার')), select(CONT.map((c) => [c[0], c[1]]), S.cont, (v) => { S.cont = v; store.set('loadplan_inputs', S); calc(); }));
    const d2 = el('div'); d2.append(el('label', '', t('Carton orientation', 'কার্টুন বসানো')), select([['1', t('Keep upright (this side up)', 'সোজা রাখুন (এই দিক উপরে)')], ['0', t('Any side up allowed', 'যেকোনো দিক উপরে চলবে')]], S.upright, (v) => { S.upright = v; store.set('loadplan_inputs', S); calc(); }));
    grid.append(d1, d2);
    const out = el('div'); wrap.append(grid, out);
    function calc() {
      out.replaceChildren();
      const c = CONT.find((x) => x[0] === S.cont) || CONT[2];
      const [, name, L, W, H, pl0] = c; const col = colors();
      const a = num(S.l), b = num(S.w), h = num(S.h), kg = num(S.kg), qty = Math.max(0, Math.ceil(num(S.qty)));
      if (a <= 0 || b <= 0 || h <= 0) { out.append(el('div', 'notebox', t('Enter carton size.', 'কার্টুনের মাপ দিন।'))); return; }
      const r = bestFit(L, W, H, a, b, h, S.upright === '1');
      const payload = num(S.payload) > 0 ? num(S.payload) : pl0;
      const byWeight = kg > 0 ? fl(payload / kg) : Infinity;
      const cap = Math.min(r.total, byWeight);
      const limited = byWeight < r.total ? t('weight', 'ওজন') : t('space', 'জায়গা');
      const boxes = cap > 0 ? Math.ceil(qty / cap) : 0;
      const res = el('div', 'result');
      res.append(el('div', 'm', t('Cartons per ' + name, 'প্রতি ' + name + ' কন্টেইনারে কার্টুন') + ' (' + limited + ')'));
      res.append(el('div', 'big', String(cap)));
      const kv = (k, v) => { const z = el('div', 'kv'); z.append(el('span', '', k), el('b', '', v)); res.append(z); };
      kv(t('By space', 'জায়গা অনুযায়ী'), r.total + t(' cartons', ' কার্টুন'));
      kv(t('By weight', 'ওজন অনুযায়ী'), (Number.isFinite(byWeight) ? byWeight : '-') + t(' cartons', ' কার্টুন'));
      kv(t('Layers x cartons per layer', 'স্তর x প্রতি স্তরে কার্টুন'), r.layers + ' x ' + r.perLayer);
      kv(t('Containers needed for your cartons', 'আপনার কার্টুনের জন্য কন্টেইনার'), String(boxes));
      const cbm1 = a * b * h / 1e6;
      kv(t('Volume used (one container)', 'আয়তন ব্যবহার (একটি কন্টেইনার)'), (Math.min(qty, cap) * cbm1).toFixed(1) + ' CBM / ' + (L * W * H / 1e6).toFixed(1) + ' CBM (' + (Math.min(qty, cap) * cbm1 / (L * W * H / 1e6) * 100).toFixed(0) + '%)');
      kv(t('Cargo weight (one container)', 'মালের ওজন (একটি কন্টেইনার)'), (Math.min(qty, cap) * kg).toFixed(0) + ' kg');
      out.append(res);
      const first = Math.min(qty, cap);
      const card = el('div', 'card'); card.style.marginTop = '14px';
      card.append(el('h3', '', t('Top view, first layer', 'উপর থেকে দেখা, প্রথম স্তর')));
      card.append(topView(L, W, r.f || { n: 0 }, Math.min(first, r.perLayer), col));
      const h2 = el('h3', '', t('Side view, layers along the length', 'পাশ থেকে দেখা, দৈর্ঘ্য বরাবর স্তর')); h2.style.marginTop = '14px'; card.append(h2);
      card.append(sideView(L, H, r.f || { n: 0 }, r.layers, r.z || h, r.perLayer || 1, first, col));
      card.append(el('div', 'm', t('Inside size used: ', 'ভেতরের মাপ: ') + (L / 100).toFixed(2) + ' x ' + (W / 100).toFixed(2) + ' x ' + (H / 100).toFixed(2) + ' m'));
      out.append(card);
      out.append(el('div', 'notebox', t('Planning estimate. Uses typical inside sizes and a simple grid arrangement (one or two blocks per layer, all layers the same). Real loading loses space to door gaps, dunnage, pallets and uneven cartons. Typical payload limits are 28t (20ft) and 26.5t (40ft); the shipping line and container plate show the true limit. Ask your forwarder for a final stuffing plan.', 'এটি পরিকল্পনার হিসাব। সাধারণ ভেতরের মাপ ও সহজ গ্রিড সাজানো ধরা হয়েছে। বাস্তবে দরজার ফাঁক, ডানেজ, প্যালেট ও অমসৃণ কার্টুনে জায়গা কমে। সাধারণ ওজন সীমা ২০ফুটে ২৮ টন, ৪০ফুটে ২৬.৫ টন; আসল সীমা শিপিং লাইন ও কন্টেইনারের প্লেটে দেখুন। চূড়ান্ত স্টাফিং প্ল্যান ফরোয়ার্ডারের কাছ থেকে নিন।')));
    }
    onThemeChange(() => { if (out.isConnected) calc(); });
    root.append(wrap); calc();
  }
});

const PAL = [['1200x1000', '120 x 100 cm'], ['1200x800', '120 x 80 cm (Euro)'], ['1219x1016', '122 x 102 cm (48 x 40 in)'], ['1100x1100', '110 x 110 cm'], ['custom', 'Custom']];
registerTool({
  id: 'pallet', icon: 'truck',
  title: ['Pallet Planner', 'প্যালেট প্ল্যানার'],
  blurb: ['Cartons per pallet, layers, pallet weight, and how many pallets fit a container floor.', 'প্রতি প্যালেটে কার্টুন, স্তর, প্যালেটের ওজন, কন্টেইনারে কতটি প্যালেট ধরে।'],
  async render(root) {
    const S = Object.assign({ pal: '1200x1000', pl: 120, pw: 100, ph: 15, maxh: 150, maxkg: 1000, l: 50, w: 40, h: 30, kg: 12, qty: 1500, upright: '1' }, await store.get('pallet_inputs', {}));
    const wrap = el('div'); const grid = el('div', 'frow c3');
    const save = () => store.set('pallet_inputs', S);
    const d0 = el('div'); d0.append(el('label', '', t('Pallet size', 'প্যালেটের মাপ')), select(PAL, S.pal, (v) => { S.pal = v; if (v !== 'custom') { const [a, b] = v.split('x'); S.pl = a / 10; S.pw = b / 10; } save(); draw(); }));
    grid.append(d0);
    const fields = [['pl', () => t('Pallet length (cm)', 'প্যালেট দৈর্ঘ্য (সেমি)')], ['pw', () => t('Pallet width (cm)', 'প্যালেট প্রস্থ (সেমি)')], ['ph', () => t('Pallet own height (cm)', 'প্যালেটের উচ্চতা (সেমি)')], ['maxh', () => t('Max stack height incl. pallet (cm)', 'সর্বোচ্চ উচ্চতা, প্যালেটসহ (সেমি)')], ['maxkg', () => t('Max pallet weight (kg)', 'প্যালেটের সর্বোচ্চ ওজন (কেজি)')], ['l', () => t('Carton length (cm)', 'কার্টুন দৈর্ঘ্য (সেমি)')], ['w', () => t('Carton width (cm)', 'কার্টুন প্রস্থ (সেমি)')], ['h', () => t('Carton height (cm)', 'কার্টুন উচ্চতা (সেমি)')], ['kg', () => t('Weight per carton (kg)', 'প্রতি কার্টুন ওজন (কেজি)')], ['qty', () => t('Total cartons', 'মোট কার্টুন')]];
    const inputs = {};
    fields.forEach(([k, lf]) => { const d = el('div'); d.append(el('label', '', lf())); const i = el('input'); i.inputMode = 'decimal'; i.value = S[k]; i.oninput = () => { S[k] = i.value; if (['pl', 'pw'].includes(k)) S.pal = 'custom'; save(); draw(); }; inputs[k] = i; d.append(i); grid.append(d); });
    const d3 = el('div'); d3.append(el('label', '', t('Carton orientation', 'কার্টুন বসানো')), select([['1', t('Keep upright', 'সোজা রাখুন')], ['0', t('Any side up', 'যেকোনো দিক')]], S.upright, (v) => { S.upright = v; save(); draw(); }));
    grid.append(d3);
    const out = el('div'); wrap.append(grid, out);
    function draw() {
      out.replaceChildren();
      const PL = num(S.pl), PW = num(S.pw), usableH = num(S.maxh) - num(S.ph);
      const a = num(S.l), b = num(S.w), h = num(S.h), kg = num(S.kg), qty = Math.max(0, Math.ceil(num(S.qty)));
      if (PL <= 0 || PW <= 0 || a <= 0 || b <= 0 || h <= 0 || usableH <= 0) { out.append(el('div', 'notebox', t('Enter pallet and carton sizes.', 'প্যালেট ও কার্টুনের মাপ দিন।'))); return; }
      const r = bestFit(PL, PW, usableH, a, b, h, S.upright === '1');
      const byW = kg > 0 ? fl(num(S.maxkg) / kg) : Infinity;
      const per = Math.min(r.total, byW);
      const pallets = per > 0 ? Math.ceil(qty / per) : 0;
      const res = el('div', 'result'); res.append(el('div', 'm', t('Cartons per pallet', 'প্রতি প্যালেটে কার্টুন')), el('div', 'big', String(per)));
      const kv = (k, v) => { const z = el('div', 'kv'); z.append(el('span', '', k), el('b', '', v)); res.append(z); };
      kv(t('Per layer x layers', 'প্রতি স্তরে x স্তর'), r.perLayer + ' x ' + r.layers);
      kv(t('Limited by', 'সীমা'), byW < r.total ? t('weight', 'ওজন') : t('space', 'জায়গা'));
      kv(t('Pallets for your cartons', 'আপনার কার্টুনের জন্য প্যালেট'), String(pallets));
      kv(t('Full pallet weight (cartons only)', 'ভরা প্যালেটের ওজন (শুধু কার্টুন)'), (per * kg).toFixed(0) + ' kg');
      kv(t('Pallet footprint use', 'প্যালেটের মেঝে ব্যবহার'), (r.perLayer * a * b / (PL * PW) * 100).toFixed(0) + '%');
      out.append(res);
      const cc = el('div', 'card'); cc.style.marginTop = '14px'; cc.append(el('h3', '', t('Pallets on a container floor (single layer)', 'কন্টেইনারের মেঝেতে প্যালেট (এক স্তর)')));
      CONT.forEach(([, name, L, W]) => { const f1 = floorBest(L, W, PL, PW), f2 = floorBest(L, W, PW, PL); const n = Math.max(f1.n, f2.n); const z = el('div', 'kv'); z.append(el('span', '', name), el('b', '', n + t(' pallets', ' প্যালেট') + ' (' + (n * per) + t(' cartons', ' কার্টুন') + ')')); cc.append(z); });
      out.append(cc);
      const col = colors();
      const pc = el('div', 'card'); pc.style.marginTop = '14px'; pc.append(el('h3', '', t('One layer on the pallet (top view)', 'প্যালেটে এক স্তর (উপর থেকে)')));
      const s = Math.min(320 / PL, 220 / PW); const svg = sv('svg', { viewBox: `0 0 ${PL * s + 2} ${PW * s + 2}`, width: '100%' }); svg.style.maxWidth = '420px';
      sv('rect', { x: 1, y: 1, width: PL * s, height: PW * s, fill: col.bg, stroke: col.line, 'stroke-width': 1.5 }, svg);
      const f = r.f; if (f && f.n) {
        for (let c = 0; c < f.k; c++) for (let q = 0; q < f.rowsA; q++) sv('rect', { x: 1 + c * f.x * s + .5, y: 1 + q * f.y * s + .5, width: f.x * s - 1, height: f.y * s - 1, fill: col.box, opacity: .9 }, svg);
        const cols = fl((PL - f.k * f.x) / f.y);
        for (let c = 0; c < cols; c++) for (let q = 0; q < f.rowsB; q++) sv('rect', { x: 1 + (f.k * f.x + c * f.y) * s + .5, y: 1 + q * f.x * s + .5, width: f.y * s - 1, height: f.x * s - 1, fill: col.box2, opacity: .9 }, svg);
      }
      pc.append(svg); out.append(pc);
      out.append(el('div', 'notebox', t('Planning estimate: assumes the same layout on every layer, no overhang, no pallet stacking in the container. Pallet and carton limits vary by carrier and warehouse.', 'পরিকল্পনার হিসাব: প্রতি স্তরে একই সাজানো, ওভারহ্যাং নেই, কন্টেইনারে প্যালেটের ওপর প্যালেট নেই ধরা হয়েছে। বাহক ও গুদামভেদে সীমা আলাদা।')));
    }
    onThemeChange(() => { if (out.isConnected) draw(); });
    root.append(wrap); draw();
  }
});
})();
