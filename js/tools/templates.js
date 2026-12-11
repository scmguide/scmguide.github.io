/* Free templates hub: original ecosystem diagram, category cards, downloadable xlsx files (built by tools/templates/build.py). */
'use strict';
(function () {
const NS = 'http://www.w3.org/2000/svg';
const sv = (n, a, p) => { const e = document.createElementNS(NS, n); Object.keys(a || {}).forEach(k => e.setAttribute(k, a[k])); if (p) p.append(e); return e; };
const CATS = [
  { id: 'procurement', n: 'Procurement and Sourcing', bn: 'প্রকিউরমেন্ট ও সোর্সিং', c: '#1F5E9E', d: 'Choose suppliers, track orders and contracts, plan sourcing.', bd: 'সরবরাহকারী বাছাই, অর্ডার ও চুক্তি ট্র্যাক, সোর্সিং পরিকল্পনা।',
    files: [
      ['supplier-scoring-matrix.xlsx', 'Supplier Scoring Matrix', 'Score suppliers on weighted criteria and get a rank.', '3 sheets: instructions, scoring with weights, sample suppliers'],
      ['po-status-tracker.xlsx', 'Purchase Order Status Tracker', 'Log POs; see Open, Late or Received and days late.', 'PO log with auto status, plus a summary sheet'],
      ['vendor-contract-register.xlsx', 'Vendor Contract Register', 'One list of contracts with days to expiry and notice-by date.', 'Alert windows you can change, colour status'],
      ['sourcing-strategy-planner.xlsx', 'Sourcing Strategy Planner', 'Sort spend categories by size and risk; get a suggested approach.', 'Four-quadrant logic with a spend threshold you set'],
      ['quote-cost-comparison.xlsx', 'Quote Cost Comparison', 'Compare quotes on landed cost per unit and total.', 'Cheapest quote highlighted, gap to cheapest']] },
  { id: 'demand', n: 'Demand Planning', bn: 'চাহিদা পরিকল্পনা', c: '#7A4FA3', d: 'Forecast demand, check accuracy, plan for seasons.', bd: 'চাহিদার পূর্বাভাস, নির্ভুলতা যাচাই, মৌসুমি পরিকল্পনা।', files: [] },
  { id: 'inventory', n: 'Inventory Management', bn: 'ইনভেন্টরি ব্যবস্থাপনা', c: '#8A5300', d: 'Stock levels, safety stock, reorder points, ageing.', bd: 'স্টকের মাত্রা, সেফটি স্টক, রিঅর্ডার পয়েন্ট, বয়স।', files: [] },
  { id: 'logistics', n: 'Logistics and Distribution', bn: 'লজিস্টিকস ও বিতরণ', c: '#d32f26', d: 'Shipments, transport cost, delivery performance.', bd: 'চালান, পরিবহন খরচ, ডেলিভারি পারফরম্যান্স।', files: [] },
  { id: 'warehouse', n: 'Warehouse Operations', bn: 'গুদাম পরিচালনা', c: '#2E7D32', d: 'Layout, picking, space use, cycle counts.', bd: 'লেআউট, পিকিং, জায়গার ব্যবহার, সাইকেল কাউন্ট।', files: [] },
  { id: 'supplierperf', n: 'Supplier Performance', bn: 'সরবরাহকারীর পারফরম্যান্স', c: '#B3261E', d: 'Scorecards, service levels, risk, lead times.', bd: 'স্কোরকার্ড, সার্ভিস লেভেল, ঝুঁকি, লিড টাইম।', files: [] },
  { id: 'control', n: 'Control Tower', bn: 'কন্ট্রোল টাওয়ার', c: '#8e1b16', d: 'End-to-end visibility, exceptions, disruption impact.', bd: 'শুরু থেকে শেষ দৃশ্যমানতা, ব্যতিক্রম, বিঘ্নের প্রভাব।', files: [] }
];
window.TEMPLATE_LIB = CATS;

function diagram(onPick) {
  const W = 720, H = 560, cx = W / 2, cy = H / 2 + 5;
  const s = sv('svg', { viewBox: `-130 0 ${W + 260} ${H}`, role: 'group', 'aria-label': 'Template library map: seven categories around the supply chain' });
  s.setAttribute('class', 'ecomap');
  [190, 130].forEach((r, i) => sv('circle', { cx, cy, r, fill: 'none', stroke: 'currentColor', 'stroke-opacity': i ? .12 : .2, 'stroke-dasharray': i ? '' : '5 6' }, s));
  const mid = sv('g', {}, s);
  sv('circle', { cx, cy, r: 62, fill: '#8e1b16', class: 'ctmid' }, mid);
  [['Your', -8], ['supply', 8], ['chain', 24]].forEach(([tx, dy]) => { const t = sv('text', { x: cx, y: cy + dy, 'text-anchor': 'middle', fill: '#fff', 'font-size': 15, 'font-weight': 600 }, mid); t.textContent = tx; });
  CATS.forEach((k, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / CATS.length, x = cx + 190 * Math.cos(a), y = cy + 190 * Math.sin(a);
    sv('line', { x1: cx + 62 * Math.cos(a), y1: cy + 62 * Math.sin(a), x2: x - 34 * Math.cos(a), y2: y - 34 * Math.sin(a), stroke: k.c, 'stroke-width': 3, 'stroke-opacity': .5 }, s);
    const g = sv('g', { tabindex: 0, role: 'link', 'aria-label': k.n, style: 'cursor:pointer' }, s);
    sv('circle', { cx: x, cy: y, r: 34, fill: k.c }, g);
    const nm = sv('text', { x: cx + 258 * Math.cos(a) * (Math.abs(Math.cos(a)) > .3 ? 1.12 : 1), y: cy + 232 * Math.sin(a) + (Math.sin(a) > .3 ? 14 : 0), 'text-anchor': Math.cos(a) > .3 ? 'start' : Math.cos(a) < -.3 ? 'end' : 'middle', fill: 'currentColor', 'font-size': 14, 'font-weight': 600, class: 'dlbl' }, g);
    nm.setAttribute('x', Math.cos(a) > .3 ? x + 42 : Math.cos(a) < -.3 ? x - 42 : x);
    nm.setAttribute('y', Math.abs(Math.cos(a)) > .3 ? y + 5 : (Math.sin(a) < 0 ? y - 44 : y + 56));
    nm.textContent = t(k.n.replace(' and ', ' & '), k.bn);
    const num = sv('text', { x, y: y + 7, 'text-anchor': 'middle', fill: '#fff', 'font-size': 20, 'font-weight': 700 }, g); num.textContent = i + 1;
    num.setAttribute('aria-hidden', 'true'); g.removeAttribute('aria-label'); const go = () => onPick(k.id); g.addEventListener('click', go); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  return s;
}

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
registerTool({ id: 'templates', icon: 'book', title: ['Free Templates', 'ফ্রি টেমপ্লেট'], blurb: ['Free Excel templates and trackers for procurement, inventory, logistics and more.', 'প্রকিউরমেন্ট, ইনভেন্টরি, লজিস্টিকস ইত্যাদির ফ্রি এক্সেল টেমপ্লেট।'], async render(root) {
  const w = el('div');
  w.append(window.pghead('Free Templates', t('Free Templates and Trackers', 'ফ্রি টেমপ্লেট ও ট্র্যাকার'), t('Excel files with working formulas, sample data and an instructions sheet. Free, no sign-up, no ads. Download, replace the sample rows with yours, and use them.', 'কাজ করা ফর্মুলা, নমুনা তথ্য ও নির্দেশনা শিটসহ এক্সেল ফাইল। ফ্রি, সাইন-আপ নেই, বিজ্ঞাপন নেই।')));
  const sec = el('section', 'sec4'); sec.append(el('div', 'eyebrow', t('Library map', 'লাইব্রেরি ম্যাপ')), el('h2', '', t('Seven areas of the supply chain', 'সাপ্লাই চেইনের সাতটি ক্ষেত্র')), el('p', 'sub', t('Tap a numbered area to jump to its templates. Procurement is ready now; the others are being built one area at a time.', 'একটি ক্ষেত্রে ট্যাপ করুন। প্রকিউরমেন্ট এখন প্রস্তুত; বাকিগুলো একে একে আসছে।')));
  const dw = el('div', 'ecowrap'); const pick = id => { const e = document.getElementById('tpl-' + id); if (e) { e.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); e.focus({ preventScroll: true }); } };
  dw.append(diagram(pick)); sec.append(dw);
  const grid = el('div', 'tgrid');
  CATS.forEach((k, i) => {
    const a = el('a', 'tcard'); a.href = '#/templates'; a.style.setProperty('--ac', k.c);
    a.onclick = e => { e.preventDefault(); pick(k.id); };
    const ic = el('span', 'tic'); ic.textContent = i + 1; ic.style.fontWeight = '700'; ic.style.fontSize = '20px';
    const ready = k.files.length;
    a.append(ic, el('b', '', t(k.n, k.bn)), el('span', 'tdesc', t(k.d, k.bd)), el('span', 'tgo', ready ? t(ready + ' templates ready', ready + 'টি টেমপ্লেট প্রস্তুত') : t('Coming next', 'শীঘ্রই আসছে')));
    grid.append(a);
  });
  sec.append(grid); w.append(sec);
  CATS.forEach(k => {
    const s = el('section', 'sec4 tplsec'); s.id = 'tpl-' + k.id; s.tabIndex = -1; s.style.setProperty('--ac', k.c);
    s.append(el('div', 'eyebrow', t('Category', 'বিভাগ')), el('h2', '', t(k.n, k.bn)));
    if (!k.files.length) { s.append(el('p', 'sub', t('Templates for this area are being built. They will appear here when each one is tested.', 'এই ক্ষেত্রের টেমপ্লেট তৈরি হচ্ছে। পরীক্ষার পর এখানে আসবে।'))); w.append(s); return; }
    const l = el('div', 'tpllist');
    k.files.forEach(([f, ti, d, inside]) => {
      const c = el('div', 'tplrow'); const tx = el('div', 'tpltx'); tx.append(el('b', '', ti), el('span', '', d), el('span', 'm', inside));
      const dl = el('a', 'tpldl', t('Download .xlsx', 'ডাউনলোড .xlsx')); dl.href = 'templates/' + f; dl.setAttribute('download', f); dl.setAttribute('aria-label', t('Download .xlsx', 'ডাউনলোড .xlsx') + ': ' + ti);
      c.append(tx, dl); l.append(c);
    });
    s.append(l); w.append(s);
  });
  const n = el('div', 'notebox', t('Sample data is invented. The templates use ordinary Excel formulas and work in Excel, LibreOffice and Google Sheets. They are decision aids: check results before you rely on them. Free to use in your own work; copyright stays with the site.', 'নমুনা তথ্য কাল্পনিক। টেমপ্লেটে সাধারণ এক্সেল ফর্মুলা আছে, Excel, LibreOffice ও Google Sheets-এ চলে। ফলাফল যাচাই করে ব্যবহার করুন।')); n.style.marginTop = '28px'; w.append(n);
  w.append(hireBlock());
  root.append(w);
} });
})();
