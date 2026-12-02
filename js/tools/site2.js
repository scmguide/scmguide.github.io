/* Preview: homepage, SCM Knowledge, Global Trade, Tools index, image library. Original text. */
'use strict';
(function () {
const A = (h, c, txt) => { const a = el('a', c || '', txt); a.href = h; return a; };
const row = (h, b, s, st) => { const a = A(h, 'lrow'); a.append(el('b', '', b)); if (s) a.append(el('span', '', s)); if (st) { const x = el('span', 'stat' + (st === 'soon' ? ' soon' : ''), st === 'soon' ? t('In progress', 'চলমান') : t('Available', 'আছে')); x.style.display = 'inline-block'; x.style.marginTop = '6px'; a.append(x); } return a; };
const sec = (eyebrow, h, sub) => { const s = el('section', 'sec4'); s.append(el('div', 'eyebrow', eyebrow), el('h2', '', h)); if (sub) s.append(el('p', 'sub', sub)); return s; };
const pghead = (crumb, h, p) => { const d = el('div', 'pghead'); const c = el('div', 'crumb'); c.append(A('#/home', '', t('Home', 'হোম')), document.createTextNode(' / ' + crumb)); d.append(c, el('h1', '', h), el('p', '', p)); return d; }; window.pghead = pghead;
const T = (a, b) => t(a, b);

const KNOW = [
 ['Supply Chain Fundamentals', 'What a supply chain is, who is in it and how goods, money and information flow.'],
 ['Supply Chain Strategy', 'Matching network design and service level to what the business competes on.'],
 ['Supply Chain Planning', 'Turning demand and capacity into a plan for buying, making and moving.'],
 ['Demand Planning', 'Forecasting demand, handling error and agreeing one number across the business.'],
 ['Supply Chain Operations', 'Day-to-day execution: orders, fulfilment, exceptions and performance measures.'],
 ['Inventory Management', 'How much to hold and when to reorder: safety stock, EOQ, ABC, turnover.'],
 ['Warehouse Management', 'Layout, receiving, put-away, picking, packing and warehouse KPIs.'],
 ['Distribution Management', 'Getting product from warehouses to customers through the right network.'],
 ['Logistics Management', 'Moving and storing goods: modes, carriers, cost and service trade-offs.'],
 ['Transportation Management', 'Choosing modes, loading vehicles, routing and controlling freight cost.'],
 ['Procurement Management', 'Buying the right goods at the right total cost: RFQ, PO, contracts, spend.'],
 ['Sourcing and Supplier Management', 'Finding, scoring and developing suppliers; managing supplier risk.'],
 ['Production Planning', 'Scheduling materials, capacity and labour to meet the demand plan.'],
 ['Forecasting', 'Moving average, smoothing and measuring forecast accuracy.'],
 ['Risk Management', 'Spotting disruptions in supply, transport and trade, and planning responses.'],
 ['Supply Chain Analytics', 'Using data to explain cost, service and inventory, and to decide.'],
 ['Sustainability', 'Emissions, packaging and responsible sourcing in supply chain decisions.']
];
const LINKS = { 'Inventory Management': '#/inventory', 'Procurement Management': '#/compare', 'Forecasting': '#/inventory', 'Transportation Management': '#/truckload', 'Logistics Management': '#/freight', 'Supply Chain Fundamentals': '/guide/supply-chain-fundamentals.html', 'Supply Chain Strategy': '/guide/supply-chain-strategy.html', 'Supply Chain Planning': '/guide/supply-chain-planning.html', 'Warehouse Management': '#/topics', 'Demand Planning': '#/topics' };

registerTool({ id: 'home', icon: 'dashboard', title: ['Home', 'হোম'], blurb: ['', ''], async render(root) {
  const w = el('div');
  const hero = el('section', 'hero4'); const hbg = el('div','hbg'); hbg.style.backgroundImage = 'url(img/lib/hero-network.webp)'; hbg.setAttribute('aria-hidden','true'); hero.append(hbg, el('div','hshine')); const mp = el('button','mpause',t('Pause motion','মোশন বন্ধ')); mp.type='button'; mp.setAttribute('aria-pressed','false'); mp.onclick=()=>{const o=hero.classList.toggle('still'); mp.setAttribute('aria-pressed',o); mp.textContent=o?t('Play motion','মোশন চালু'):t('Pause motion','মোশন বন্ধ');}; hero.append(mp);
  const hin = el('div', 'in');
  hin.append(el('h1', '', T('Plan, price and move goods across borders with confidence', 'সীমান্ত পেরিয়ে মাল পরিকল্পনা, খরচ নির্ধারণ ও পরিবহন, আত্মবিশ্বাসের সাথে')),
    el('p', 'lead', T('Free supply chain, logistics and international trade tools and guides. Work out landed cost, plan container loads, check Incoterms and learn the method behind each result.', 'বিনামূল্যে সাপ্লাই চেইন, লজিস্টিকস ও আন্তর্জাতিক বাণিজ্যের টুল ও গাইড। ল্যান্ডেড কস্ট হিসাব, কন্টেইনার লোড পরিকল্পনা, Incoterms যাচাই এবং প্রতিটি ফলাফলের পদ্ধতি শিখুন।')));
  const f = el('form'); f.setAttribute('role', 'search'); const i = el('input'); i.placeholder = T('Search tools, terms and guides', 'টুল, শব্দ ও গাইড খুঁজুন'); i.setAttribute('aria-label', T('Search', 'খুঁজুন')); const b = el('button', '', T('Search', 'খুঁজুন')); b.type = 'submit'; f.append(i, b);
  f.onsubmit = e => { e.preventDefault(); if (i.value.trim()) { window.SCMAskQ = i.value.trim(); location.hash = '#/ask'; } };
  hin.append(f, el('div', 'who', T('For students, supply chain and procurement professionals, importers, exporters and freight teams. Free, no ads, no sign-up. Figures are estimates for planning.', 'শিক্ষার্থী, সাপ্লাই চেইন ও প্রকিউরমেন্ট পেশাজীবী, আমদানিকারক, রপ্তানিকারক ও ফ্রেইট টিমের জন্য। বিনামূল্যে, বিজ্ঞাপন নেই, সাইন-আপ নেই। সংখ্যাগুলো পরিকল্পনার অনুমান।')));
  hero.append(hin);
  // original supply-chain motion scene: plane landing, crane unloading a ship, trucks leaving the warehouse. No text inside the artwork; CSS motion only.
  const sc = el('div', 'scwrap'); sc.setAttribute('aria-hidden', 'true');
  sc.innerHTML = '<svg class="scscene" viewBox="0 0 640 300" preserveAspectRatio="xMidYMax meet">'
    + '<rect x="0" y="170" width="400" height="130" fill="rgba(13,30,46,.55)"/>'
    + '<rect x="380" y="170" width="260" height="130" fill="rgba(21,52,74,.65)"/>'
    + '<path d="M380 185q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="rgba(127,214,207,.25)" stroke-width="2" fill="none"/>'
    + '<path d="M395 215q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="rgba(127,214,207,.16)" stroke-width="2" fill="none"/>'
    + '<rect x="20" y="158" width="250" height="7" rx="3" fill="rgba(219,229,238,.5)"/>'
    + '<path d="M40 161.5h18M76 161.5h18M112 161.5h18M148 161.5h18M184 161.5h18M220 161.5h18" stroke="rgba(18,38,58,.9)" stroke-width="2.5"/>'
    + '<g class="sc-plane"><path d="M0 0l-34 6l-8 -12l-10 1l6 12l-16 3l2 5l20 2l-4 9l9 1l8 -10l27 -3z" fill="rgba(224,232,240,.92)"/><path d="M-12 2l-6 -14l8 0l6 12z" fill="rgba(127,214,207,.85)"/></g>'
    + '<g class="sc-ship"><path d="M430 172h150l-12 26h-126z" fill="rgba(224,232,240,.85)"/><rect x="446" y="150" width="26" height="20" rx="2" fill="rgba(224,164,88,.9)"/><rect x="476" y="150" width="26" height="20" rx="2" fill="rgba(127,214,207,.9)"/><rect x="506" y="150" width="26" height="20" rx="2" fill="rgba(127,179,213,.9)"/><rect x="461" y="132" width="26" height="16" rx="2" fill="rgba(217,140,140,.9)"/><rect x="491" y="132" width="26" height="16" rx="2" fill="rgba(224,164,88,.75)"/></g>'
    + '<g><rect x="296" y="86" width="10" height="86" fill="rgba(159,216,210,.8)"/><rect x="262" y="80" width="150" height="8" rx="2" fill="rgba(159,216,210,.8)"/><rect x="262" y="80" width="8" height="34" fill="rgba(159,216,210,.6)"/><g class="sc-trolley"><rect x="330" y="88" width="14" height="8" rx="2" fill="rgba(224,232,240,.9)"/><g class="sc-hook"><rect x="336" y="96" width="2" height="34" fill="rgba(224,232,240,.8)"/><rect x="327" y="130" width="20" height="13" rx="2" fill="rgba(224,164,88,.95)"/></g></g></g>'
    + '<g><rect x="56" y="112" width="128" height="60" rx="3" fill="rgba(127,179,213,.28)" stroke="rgba(159,216,210,.55)" stroke-width="2"/><path d="M48 112l72 -30l72 30z" fill="rgba(159,216,210,.5)"/><rect x="96" y="132" width="30" height="40" rx="2" fill="rgba(13,30,46,.8)"/><rect x="134" y="146" width="16" height="12" rx="1" fill="rgba(224,164,88,.85)"/><rect x="152" y="146" width="16" height="12" rx="1" fill="rgba(127,214,207,.8)"/><rect x="143" y="132" width="16" height="12" rx="1" fill="rgba(217,140,140,.8)"/></g>'
    + '<rect x="0" y="238" width="640" height="16" fill="rgba(219,229,238,.16)"/>'
    + '<g class="sc-truck t1"><rect x="0" y="-22" width="52" height="22" rx="3" fill="rgba(127,179,213,.9)"/><rect x="52" y="-16" width="18" height="16" rx="3" fill="rgba(224,232,240,.9)"/><circle cx="14" cy="2" r="5" fill="#0d1e2e" stroke="rgba(219,229,238,.9)" stroke-width="2"/><circle cx="58" cy="2" r="5" fill="#0d1e2e" stroke="rgba(219,229,238,.9)" stroke-width="2"/></g>'
    + '<g class="sc-truck t2"><rect x="0" y="-22" width="52" height="22" rx="3" fill="rgba(224,164,88,.9)"/><rect x="52" y="-16" width="18" height="16" rx="3" fill="rgba(224,232,240,.9)"/><circle cx="14" cy="2" r="5" fill="#0d1e2e" stroke="rgba(219,229,238,.9)" stroke-width="2"/><circle cx="58" cy="2" r="5" fill="#0d1e2e" stroke="rgba(219,229,238,.9)" stroke-width="2"/></g>'
    + '</svg>';
  hero.append(sc);
  w.append(hero);
  // world ports map high on the page: blinking ports with names, tap a port for a short fact, stylised trade routes with moving lights
  const pb = el('section', 'portband');
  pb.append(el('div', 'eyebrow', T('World trade in motion', 'চলমান বিশ্ব বাণিজ্য')), el('h2', '', T('Major world ports', 'প্রধান বিশ্ব বন্দর')), el('p', 'sub', T('Tap a port for a short fact. Approximate locations on an illustrative map, not for navigation; routes are stylised, not actual shipping lanes.', 'বন্দরে ট্যাপ করলে সংক্ষিপ্ত তথ্য দেখুন। চিত্রমূলক মানচিত্রে আনুমানিক অবস্থান, নৌচলাচলের জন্য নয়; রুটগুলো রূপক, প্রকৃত নৌপথ নয়।')));
  const pbtn = el('button', 'mpause pstill', t('Pause motion', 'মোশন বন্ধ')); pbtn.type = 'button'; pbtn.setAttribute('aria-pressed', 'false'); pbtn.onclick = () => { const o = pb.classList.toggle('still'); pbtn.setAttribute('aria-pressed', o); pbtn.textContent = o ? t('Play motion', 'মোশন চালু') : t('Pause motion', 'মোশন বন্ধ'); };
  pb.append(pbtn);
  const pmap = el('div', 'portmap'); const pinfo = el('div', 'pinfo'); pinfo.hidden = true; pb.append(pmap, pinfo); w.append(pb);
  const drawPorts = () => {
    const PORTS = window.SCM_PORTS || [], ROUTES = window.SCM_ROUTES || [];
    const S = 1000 / 360, px = lon => (lon + 180) * S, py = lat => (80 - lat) * S;
    let s = '<svg class="wmap ports" viewBox="0 0 1000 383" role="img" aria-label="' + t('World map marking 31 major ports with name and country, plus stylised trade routes. Illustrative, approximate locations.', 'নাম ও দেশসহ ৩১টি প্রধান বন্দর ও রূপক বাণিজ্য পথ চিহ্নিত বিশ্ব মানচিত্র। চিত্রমূলক, আনুমানিক অবস্থান।') + '">';
    s += '<rect width="1000" height="383" fill="rgba(29,111,138,.18)"/>';
    for (let lon = -150; lon <= 180; lon += 30) s += '<path class="grat" d="M' + px(lon) + ' 0V383"/>';
    for (let lat = 60; lat >= -40; lat -= 20) s += '<path class="grat" d="M0 ' + py(lat) + 'H1000"/>';
    s += '<path class="land" d="' + (window.SCM_LAND || '') + '"/>';
    const byName = {}; PORTS.forEach(p => byName[p[0]] = p);
    ROUTES.forEach((r, i) => { const a = byName[r[0]], b = byName[r[1]]; if (!a || !b) return; const x1 = px(a[2]), y1 = py(a[3]), x2 = px(b[2]), y2 = py(b[3]); const mx = (x1 + x2) / 2; let cy = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.25; if (cy < 4) cy = 4; const d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1); s += '<path class="proute2" d="' + d + '"/><path class="proute" d="' + d + '" style="animation-delay:' + (i * 0.33).toFixed(2) + 's"/>'; });
    PORTS.forEach((p, i) => { const x = px(p[2]).toFixed(1), y = py(p[3]).toFixed(1);
      s += '<g class="port" data-i="' + i + '" tabindex="0" role="button" aria-label="' + p[0] + ', ' + p[1] + '"><circle class="pping" cx="' + x + '" cy="' + y + '" r="4" style="animation-delay:' + (i * 0.31).toFixed(2) + 's"/><circle class="pdot" cx="' + x + '" cy="' + y + '" r="4"/><text class="plabel" x="' + x + '" y="' + y + '" text-anchor="' + p[4] + '" dx="' + p[5] + '" dy="' + p[6] + '"><tspan class="pn">' + p[0] + '</tspan><tspan class="pc" x="' + x + '" dx="' + p[5] + '" dy="' + (p[6] > 0 ? 11 : -11) + '">' + p[1] + '</tspan></text></g>'; });
    s += '</svg>';
    pmap.innerHTML = s;
  };
  const showPort = i => { const p = (window.SCM_PORTS || [])[i]; if (!p) return; pmap.querySelectorAll('.port.sel').forEach(g => g.classList.remove('sel')); const g = pmap.querySelector('.port[data-i="' + i + '"]'); if (g) g.classList.add('sel'); pinfo.innerHTML = ''; const cb = el('button', 'px', '\u00d7'); cb.type = 'button'; cb.setAttribute('aria-label', t('Close', 'বন্ধ')); cb.onclick = () => { pinfo.hidden = true; if (g) g.classList.remove('sel'); }; pinfo.append(el('b', '', p[0]), el('span', 'pco', p[1]), el('span', 'pf', t(p[7], p[8])), cb); pinfo.hidden = false; };
  pmap.addEventListener('click', e => { const g = e.target.closest('.port'); if (g) showPort(+g.dataset.i); });
  pmap.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest('.port'); if (g) { e.preventDefault(); showPort(+g.dataset.i); } });
  if (window.SCM_LAND && window.SCM_PORTS) drawPorts(); else { const scr = document.createElement('script'); scr.src = 'js/data/map.js?v=20261202e'; const scr2 = document.createElement('script'); scr2.src = 'js/data/ports.js?v=20261202f'; let n = 0; const go = () => { if (++n === 2 && window.SCM_LAND && window.SCM_PORTS) drawPorts(); }; scr.onload = go; scr2.onload = go; document.head.append(scr, scr2); pmap.append(el('div', 'm', t('Loading map...', 'মানচিত্র লোড হচ্ছে...'))); }
  // category cards, full width so the side gaps are used
  const cat = el('section', 'catband');
  cat.append(el('div', 'eyebrow', T('Browse by category', 'ক্যাটাগরি অনুযায়ী দেখুন')), el('h2', '', T('Everything on the site, grouped by job', 'কাজ অনুযায়ী সাজানো পুরো সাইট')), el('p', 'sub', T('Pick a category to open its page. Free, no sign-up.', 'ক্যাটাগরি বেছে পেজ খুলুন। ফ্রি, সাইন-আপ নেই।')));
  const cg = el('div', 'catgrid');
  [['#/knowledge', 'SCM Knowledge', T('Seventeen supply chain topics with honest status; chapters published one at a time.', 'সতেরোটি বিষয় সৎ অবস্থাসহ; অধ্যায় একে একে প্রকাশিত।')],
   ['#/trade', 'Global Trade', T('Incoterms, customs, HS codes, valuation, documents, letters of credit.', 'Incoterms, কাস্টমস, HS কোড, মূল্যায়ন, ডকুমেন্ট, এলসি।')],
   ['#/alltools', T('Tools and calculators', 'টুল ও ক্যালকুলেটর'), T('Landed cost, CBM, truck loads, modes, reorder point and 30+ more.', 'ল্যান্ডেড কস্ট, CBM, ট্রাক লোড, মোড, রিঅর্ডার পয়েন্টসহ ৩০+।')],
   ['#/templates', T('Free templates', 'ফ্রি টেমপ্লেট'), T('Excel trackers and planners with working formulas. No sign-up.', 'কাজ করা ফর্মুলাসহ এক্সেল ট্র্যাকার ও প্ল্যানার। সাইন-আপ নেই।')],
   ['#/country', 'Country Resources', T('Import facts per country with official sources and read dates.', 'অফিসিয়াল উৎস ও তারিখসহ দেশভিত্তিক আমদানি তথ্য।')],
   ['#/learn', T('Learning Hub', 'লার্নিং হাব'), T('Free study path, honest course labels, lessons and quiz.', 'ফ্রি পড়ার পথ, সৎ কোর্স তালিকা, পাঠ ও কুইজ।')]].forEach(([h, n, d]) => { const a = A(h, 'catcard'); a.append(el('b', '', n), el('span', '', d)); const ar = el('span', 'cgo', t('Open', 'খুলুন') + ' \u2192'); a.append(ar); cg.append(a); });
  cat.append(cg); w.append(cat);
  // 4 featured tools
  const s4 = sec(T('Featured tools', 'প্রধান টুল'), T('Start with the numbers that decide a shipment', 'যে সংখ্যা শিপমেন্ট ঠিক করে, সেখান থেকে শুরু'), '');
const ART = [
 '<rect x="20" y="52" width="40" height="14" rx="3" fill="currentColor" opacity=".35"/><rect x="20" y="36" width="40" height="14" rx="3" fill="currentColor" opacity=".55"/><rect x="20" y="20" width="40" height="14" rx="3" fill="currentColor" opacity=".8"/><circle cx="108" cy="30" r="14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M108 24v12m-4-9h6a3 3 0 0 1 0 6h-6" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M76 58h60" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".5"/>',
 '<path d="M30 30l28-14 28 14v30l-28 14-28-14z" fill="currentColor" opacity=".3"/><path d="M30 30l28 14 28-14M58 44v30" stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round"/><rect x="100" y="30" width="34" height="34" rx="4" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="6 5"/><rect x="104" y="46" width="14" height="14" rx="2" fill="currentColor" opacity=".7"/>',
 '<path d="M14 62h128" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".4"/><path d="M22 52l30-6 18-18h8l-8 20 26-2 8-8h6l-4 12 4 12h-6l-8-8-26-2 8 20h-8L52 52z" fill="currentColor" opacity=".75" transform="translate(8 -8) scale(.8)"/><path d="M96 58h40l-6 10H102z" fill="currentColor" opacity=".55"/>',
 '<rect x="16" y="16" width="70" height="52" rx="5" fill="currentColor" opacity=".2"/><path d="M26 30h32M26 42h44M26 54h24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="108" cy="38" r="16" fill="none" stroke="currentColor" stroke-width="4"/><path d="M120 50l16 16" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'];
  const ft = el('div', 'feat');
  [['#/landed', '01', 'Landed Cost', T('Full cost to your door: goods, freight, insurance, duty, VAT and clearance. Bangladesh method built in.', 'দরজা পর্যন্ত পুরো খরচ: পণ্য, ফ্রেইট, বীমা, শুল্ক, ভ্যাট ও ক্লিয়ারেন্স। বাংলাদেশ পদ্ধতিসহ।')],
   ['#/cbm', '02', T('CBM and container fill', 'CBM ও কন্টেইনার ভরা'), T('Volume, weight and how much fits in 20ft, 40ft and 40HC.', 'আয়তন, ওজন এবং ২০ফুট, ৪০ফুট ও ৪০HC-তে কতটা ধরে।')],
   ['#/modes', '03', T('Air vs LCL vs FCL', 'এয়ার বনাম LCL বনাম FCL'), T('Compare cost and days for the same cargo, side by side.', 'একই মালের খরচ ও দিন পাশাপাশি তুলনা।')],
   ['#/hs', '04', T('HS code lookup', 'HS কোড খোঁজ'), T('Find the 6-digit code and open the official tariff.', '৬-সংখ্যার কোড খুঁজে অফিসিয়াল ট্যারিফ খুলুন।')]].forEach(([h, n, ti, d], i) => { const a = A(h, 'tcard'); a.style.setProperty('--ac', ['#147D78', '#1F5E9E', '#8A5300', '#7A4FA3'][i]); const IC = ['M4 7h16M4 12h10M4 17h7M17 14v6m-3-3h6', 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8', 'M3 17l6-6 4 4 8-8M15 7h6v6', 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5'][i]; const bn = el('span', 'tart'); bn.innerHTML = '<svg viewBox="0 0 152 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' + ART[i] + '</svg>'; const ic = el('span', 'tic'); ic.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + IC + '"/></svg>'; const go = el('span', 'tgo', t('Open tool', 'টুল খুলুন')); go.append(' \u2192'); a.append(bn, ic, el('b', '', ti), el('span', 'tdesc', d), go); ft.append(a); });
  s4.append(ft); w.append(s4);
  // popular calculators
  const s5 = sec(T('Popular calculators', 'জনপ্রিয় ক্যালকুলেটর'), T('Calculators you can use in a minute', 'এক মিনিটে ব্যবহার করার ক্যালকুলেটর'), '');
  const c5 = el('div', 'cols2'); const L1 = el('div'), L2 = el('div');
  [['#/demurrage', T('Demurrage and detention', 'ডেমারেজ ও ডিটেনশন'), T('Free days, tiers and total charge.', 'ফ্রি ডে, টায়ার ও মোট চার্জ।')], ['#/lccost', T('LC cost', 'এলসি খরচ'), T('Bank charges and cash tied up.', 'ব্যাংক চার্জ ও আটকে থাকা টাকা।')], ['#/valuation', T('Customs value (CIF)', 'কাস্টমস মূল্য (CIF)'), T('Build the value duty is charged on.', 'যে মূল্যে শুল্ক ধরা হয় তা তৈরি।')]].forEach(x => L1.append(row(...x)));
  [['#/reorder', T('Reorder point and turnover', 'রিঅর্ডার পয়েন্ট ও টার্নওভার'), T('Min-max levels and days of stock.', 'মিন-ম্যাক্স ও স্টকের দিন।')], ['#/compare', T('Supplier compare and scorecard', 'সাপ্লায়ার তুলনা ও স্কোরকার্ড'), T('Landed cost per unit plus weighted score.', 'প্রতি ইউনিট ল্যান্ডেড কস্ট ও ওজনযুক্ত স্কোর।')], ['#/alltools', T('All 30+ tools and calculators', 'সব ৩০+ টুল ও ক্যালকুলেটর'), T('Browse by category.', 'ক্যাটাগরি অনুযায়ী দেখুন।')]].forEach(x => L2.append(row(...x)));
  c5.append(L1, L2); s5.append(c5); w.append(s5);
  { const sT = sec(T('Free templates', 'ফ্রি টেমপ্লেট'), T('Excel trackers and planners, ready to use', 'ব্যবহারের জন্য তৈরি এক্সেল ট্র্যাকার ও প্ল্যানার'), T('Supplier scoring, PO tracking, contract register and more. Working formulas, sample data, free, no sign-up.', 'সরবরাহকারী স্কোরিং, PO ট্র্যাকিং, চুক্তি রেজিস্টার ও আরও। কাজ করা ফর্মুলা, নমুনা তথ্য, ফ্রি।')); sT.append(row('#/templates', T('Browse the template library', 'টেমপ্লেট লাইব্রেরি দেখুন'), T('Procurement templates are ready; more areas are coming.', 'প্রকিউরমেন্ট টেমপ্লেট প্রস্তুত; আরও আসছে।'))); w.append(sT); };
  // SCM categories
  const s6 = sec(T('SCM Knowledge', 'SCM জ্ঞান'), T('Supply chain topics, from basics to analytics', 'সাপ্লাই চেইনের বিষয়, মৌলিক থেকে অ্যানালিটিক্স'), '');
  const c6 = el('div', 'cols3'); [0, 1, 2].forEach(k => { const col = el('div'); KNOW.filter((_, i) => i % 3 === k).forEach(([n]) => col.append(row('#/knowledge', n))); c6.append(col); }); s6.append(c6, A('#/knowledge', 'btn g', T('All SCM topics', 'সব SCM বিষয'))); s6.lastChild.style.marginTop = '18px'; w.append(s6);
  // global trade
  const s7 = sec(T('Global Trade', 'গ্লোবাল ট্রেড'), T('Import and export, step by step', 'আমদানি ও রপ্তানি, ধাপে ধাপে'), T('Incoterms, customs, HS codes, valuation, documents and letters of credit, with tools that match each step.', 'Incoterms, কাস্টমস, HS কোড, মূল্যায়ন, ডকুমেন্ট ও এলসি, প্রতিটি ধাপের টুলসহ।'));
  const c7 = el('div', 'cols2'); const a7 = el('div'), b7 = el('div');
  [['#/incoterms', 'Incoterms 2020', T('All 11 rules and who pays what.', '১১টি নিয়ম এবং কে কী দেয়।')], ['#/hs', T('HS codes', 'HS কোড'), T('How classification works and where to check.', 'শ্রেণিবিন্যাস কীভাবে হয় ও কোথায় যাচাই।')], ['#/valuation', T('Customs valuation', 'কাস্টমস মূল্যায়ন'), T('What goes into the value.', 'মূল্যে কী কী ধরা হয়।')]].forEach(x => a7.append(row(...x)));
  [['#/checklist', T('Import documentation', 'আমদানি ডকুমেন্ট'), T('Checklists for each shipment.', 'প্রতিটি শিপমেন্টের চেকলিস্ট।')], ['#/lccost', T('Letters of credit', 'লেটার অব ক্রেডিট'), T('Cost and cash impact.', 'খরচ ও নগদে প্রভাব।')], ['#/trade', T('All Global Trade topics', 'সব গ্লোবাল ট্রেড বিষয়'), T('Status of each topic.', 'প্রতিটি বিষয়ের অবস্থা।')]].forEach(x => b7.append(row(...x)));
  c7.append(a7, b7); s7.append(c7); w.append(s7);
  // country
  const s8 = sec(T('Country Resources', 'কান্ট্রি রিসোর্স'), T('Country import information with sources and dates', 'উৎস ও তারিখসহ দেশভিত্তিক আমদানি তথ্য'), T('Every fact links to an official page and shows the date it was read. No unsourced rates.', 'প্রতিটি তথ্য অফিসিয়াল পেজে লিংকযুক্ত এবং পড়ার তারিখসহ। সোর্সবিহীন কোনো হার নেই।'));
  const c8 = el('div', 'cols2'); const a8 = el('div'), b8 = el('div');
  a8.append(row('#/country', T('Bangladesh', 'বাংলাদেশ'), T('Customs clearance steps, documents, IRC, official links.', 'কাস্টমস ক্লিয়ারেন্সের ধাপ, ডকুমেন্ট, IRC, অফিসিয়াল লিংক।'), 'ok'), row('#/country', T('Malaysia', 'মালয়েশিয়া'), '', 'soon'));
  b8.append(row('#/country', T('Indonesia', 'ইন্দোনেশিয়া'), '', 'soon'), row('#/country', T('Singapore', 'সিঙ্গাপুর'), '', 'soon')); c8.append(a8, b8); s8.append(c8); w.append(s8);
  // articles
  const s9 = sec(T('Knowledge articles', 'জ্ঞান নিবন্ধ'), T('Short guides with worked examples', 'উদাহরণসহ সংক্ষিপ্ত গাইড'), '');
  const c9 = el('div', 'cols2'); const a9 = el('div'), b9 = el('div');
  [['guide/cbm-calculation.html', T('How to calculate CBM', 'CBM কীভাবে হিসাব করবেন'), ''], ['guide/landed-cost.html', T('Landed cost explained', 'ল্যান্ডেড কস্ট ব্যাখ্যা'), '']].forEach(x => a9.append(row(...x)));
  [['guide/incoterms.html', T('Incoterms 2020 guide', 'Incoterms ২০২০ গাইড'), ''], ['guide/demurrage-vs-detention.html', T('Demurrage vs detention', 'ডেমারেজ বনাম ডিটেনশন'), ''], ['guide/hs-code.html', T('What is an HS code?', 'HS কোড কী?'), '']].forEach(x => b9.append(row(...x)));
  c9.append(a9, b9); s9.append(c9); w.append(s9);
  // insights
  const s10 = sec(T('Industry insights', 'ইন্ডাস্ট্রি ইনসাইট'), T('Supply chain news, collected automatically', 'স্বয়ংক্রিয়ভাবে সংগৃহীত সাপ্লাই চেইন খবর'), T('Headlines from public news feeds with links to the original publishers. We do not rewrite or claim them.', 'পাবলিক নিউজ ফিডের শিরোনাম, মূল প্রকাশকের লিংকসহ। আমরা সেগুলো নিজের বলে দাবি করি না।'));
  s10.append(A('#/news', 'btn g', T('Open the news feed', 'খবর দেখুন'))); w.append(s10);
  // methodology
  const m = el('section', 'method'); m.append(el('div', 'eyebrow', T('Methodology and credibility', 'পদ্ধতি ও বিশ্বাসযোগ্যতা')), el('h2', '', T('How we keep this useful and honest', 'কীভাবে এটি কার্যকর ও সৎ রাখি')));
  const mc = el('div', 'cols3');
  [[T('Original content', 'মৌলিক কনটেন্ট'), T('Guides and lessons are written for this site. Standards and laws are cited, not copied.', 'গাইড ও পাঠ এই সাইটের জন্য লেখা। মান ও আইন উদ্ধৃত, কপি নয়।')], [T('Sourced facts only', 'শুধু সোর্সসহ তথ্য'), T('Duty, VAT and regulatory facts come from official pages, with the link and the date read. If we cannot source it, we leave it out.', 'শুল্ক, ভ্যাট ও নিয়মের তথ্য অফিসিয়াল পেজ থেকে, লিংক ও পড়ার তারিখসহ। সোর্স না পেলে বাদ।')], [T('Calculations you can check', 'যাচাইযোগ্য হিসাব'), T('Each calculator shows its formula and assumptions. Rates are yours to enter. Results are estimates, not customs or legal advice.', 'প্রতিটি ক্যালকুলেটর সূত্র ও অনুমান দেখায়। হার আপনি দেন। ফলাফল অনুমান, কাস্টমস বা আইনি পরামর্শ নয়।')]].forEach(([a, b]) => { const d = el('div'); d.append(el('b', '', a), el('p', '', b)); mc.append(d); });
  m.append(mc, el('p', 'sub', T('Bangla text is machine-translated and may contain errors.', 'বাংলা লেখা মেশিন-অনুবাদ, ভুল থাকতে পারে।'))); w.append(m);
  // footer
  const ft2 = el('footer', 'foot4'); const g = el('div', 'cols4');
  const c1 = el('div'); c1.append(el('h3', '', 'Global Supply Chain Management Guide'), el('p', '', T('Free supply chain, logistics and trade tools and guides.', 'বিনামূল্যে সাপ্লাই চেইন, লজিস্টিকস ও ট্রেড টুল ও গাইড।')));
  const cb = (h, items) => { const c = el('div'); c.append(el('h3', '', h)); items.forEach(([l, tx]) => c.append(A(l, '', tx))); return c; };
  g.append(c1, cb(T('Explore', 'দেখুন'), [['#/knowledge', 'SCM Knowledge'], ['#/trade', 'Global Trade'], ['#/alltools', T('Tools and calculators', 'টুল ও ক্যালকুলেটর')], ['#/templates', T('Free templates', 'ফ্রি টেমপ্লেট')], ['#/country', 'Country Resources']]), cb(T('Learn', 'শিখুন'), [['#/learn', T('Learning Hub', 'লার্নিং হাব')], ['#/glossary', T('Glossary', 'শব্দকোষ')], ['#/guide', T('Guides and FAQ', 'গাইড ও FAQ')]]), cb(T('About', 'সম্পর্কে'), [['#/about', T('About the creator', 'নির্মাতা সম্পর্কে')], ['#/legal', T('Terms, disclaimer, privacy', 'শর্ত, দাবিত্যাগ, গোপনীয়তা')]]));
  ft2.append(g, el('div', 'legal', T('Estimates for planning only, not legal, tax or customs advice. All rights reserved. No ads, no tracking cookies.', 'শুধু পরিকল্পনার অনুমান, আইনি, কর বা কাস্টমস পরামর্শ নয়। সর্বস্বত্ব সংরক্ষিত। বিজ্ঞাপন নেই, ট্র্যাকিং কুকি নেই।'))); w.append(ft2);
  root.append(w); } });

registerTool({ id: 'knowledge', icon: 'book', title: ['SCM Knowledge', 'SCM জ্ঞান'], blurb: ['', ''], async render(root) {
  const w = el('div'); w.append(pghead('SCM Knowledge', T('SCM Knowledge', 'SCM জ্ঞান'), T('Seventeen topics that make up supply chain management. Each line says what the topic covers and links to the best page we have today.', 'সাপ্লাই চেইন ব্যবস্থাপনার সতেরোটি বিষয়। প্রতিটির সারাংশ এবং এখন যে সেরা পেজ আছে তার লিংক।')));
  const b = el('div', 'pgbody'); const tb = el('table', 'tbl'); const h = el('tr'); [T('Topic', 'বিষয়'), T('What it covers', 'কী নিয়ে'), T('Status', 'অবস্থা')].forEach(x => h.append(el('th', '', x))); tb.append(h);
  KNOW.forEach(([n, d]) => { const tr = el('tr'); const l = LINKS[n]; const tdn = el('td'); if (l) tdn.append(A(l, 'tlink', n)); else tdn.append(el('span', '', n)); tr.append(tdn, el('td', '', d)); const s = el('td'); const isCh = l && l.indexOf('/guide/') === 0; s.append(el('span', 'stat' + (l ? '' : ' soon'), isCh ? T('Chapter available', 'অধ্যায় আছে') : (l ? T('Partly covered', 'আংশিক') : T('Article in progress', 'নিবন্ধ চলমান')))); tr.append(s); tb.append(tr); });
  b.append(tb, el('div', 'notebox', T('Honest status: today these topics are covered by lessons and tools, not by a dedicated article each. Articles are being written one topic at a time. A topic only becomes tappable when its page has real detail. Tap a topic name to open its page.', 'সৎ অবস্থা: এখন এই বিষয়গুলো পাঠ ও টুলে আছে, প্রতিটির আলাদা নিবন্ধ নেই। একটি একটি করে নিবন্ধ লেখা হচ্ছে। কোনো বিষয় তখনই ট্যাপযোগ্য হয় যখন তার পেজে যথেষ্ট বিস্তারিত থাকে। পেজ খুলতে বিষয়ের নামে ট্যাপ করুন।'))); b.lastChild.style.marginTop = '20px'; w.append(b); root.append(w); } });

registerTool({ id: 'trade', icon: 'globe', title: ['Global Trade', 'গ্লোবাল ট্রেড'], blurb: ['', ''], async render(root) {
  const w = el('div'); w.append(pghead('Global Trade', T('Global Trade', 'গ্লোবাল ট্রেড'), T('How goods are bought, shipped, cleared and paid for across borders, with the tool or page for each step.', 'সীমান্ত পেরিয়ে মাল কেনা, পাঠানো, ছাড় করা ও দাম মেটানো, প্রতিটি ধাপের টুল বা পেজসহ।')));
    const b = el('div', 'pgbody'); const tb = el('table', 'tbl'); const h = el('tr'); [T('Topic', 'বিষয়'), T('What it covers', 'কী নিয়ে'), T('Status', 'অবস্থা')].forEach(x => h.append(el('th', '', x))); tb.append(h);
  [['Import and Export Fundamentals', 'The steps of an import or export shipment from order to delivery.', '#/checklist', 'Shipment checklists', 1], ['Incoterms', 'Who pays, who carries risk and where delivery happens.', '#/incoterms', 'Incoterms 2020', 1], ['International Shipping', 'Sea, air and road options and how to compare them.', '#/modes', 'Compare modes', 1], ['Freight Forwarding', 'What a forwarder and C&F agent do and how their charges add up.', '#/freight', 'Freight and C&F helper', 1], ['Customs Clearance', 'Declaration, assessment, payment and release.', '#/country', 'Country resources', 1], ['HS Codes', 'How classification works and where to confirm a code.', '#/hs', 'HS lookup', 1], ['Customs Valuation', 'Which costs make up the value duty is charged on.', '#/valuation', 'Customs value build-up', 1], ['Import Documentation', 'Documents customs and banks ask for.', '#/checklist', 'Checklists', 1], ['Export Documentation', 'Commercial invoice, packing list, certificates of origin.', '', '', 0], ['International Payment Methods', 'Open account, advance payment, collection and LC.', '', '', 0], ['Letter of Credit', 'How an LC works and what it costs.', '#/lccost', 'LC cost calculator', 1], ['Trade Compliance', 'Licences, restricted goods and screening.', '', '', 0], ['Tariffs and Duties', 'How duty and tax stack on the customs value. You enter the rates.', '#/landed', 'Landed cost', 1]].forEach(([n, d, l, lt, ok]) => { const tr = el('tr'); const tdn = el('td'); if (l) tdn.append(A(l, 'tlink', n)); else tdn.append(el('span', '', n)); tr.append(tdn, el('td', '', d)); const s = el('td'); s.append(el('span', 'stat' + (ok ? '' : ' soon'), ok ? T('Page available', 'পেজ আছে') : T('Article in progress', 'নিবন্ধ চলমান'))); tr.append(s); tb.append(tr); });
  b.append(tb); w.append(b); root.append(w); } });

registerTool({ id: 'alltools', icon: 'calculator', title: ['Tools & Calculators', 'টুল ও ক্যালকুলেটর'], blurb: ['', ''], async render(root) {
  const w = el('div'); const tfig = el('div','imgfig'); const tband = el('div','imgband'); tband.style.backgroundImage='url(img/lib/tools-banner.webp)'; tfig.append(tband); w.append(pghead(T('Tools and Calculators', 'টুল ও ক্যালকুলেটর'), T('Tools and Calculators', 'টুল ও ক্যালকুলেটর'), T('Every calculator on the site, grouped by the job it does. You enter the rates; the tool shows the formula.', 'সাইটের প্রতিটি ক্যালকুলেটর, কাজ অনুযায়ী সাজানো। হার আপনি দেন; টুল সূত্র দেখায়।'))); w.append(tfig);
  const b = el('div', 'pgbody');
  [['Costs and routes', ['assistant', 'landed', 'route', 'fx', 'freight', 'modes', 'lccost', 'compare', 'rfqpo', 'demurrage', 'tripcost']], ['Loading and transport', ['cbm', 'loadplan', 'pallet', 'truckload', 'ldm', 'roadrules', 'visual']], ['Trade and customs', ['hs', 'valuation', 'incoterms', 'checklist', 'cutoff']], ['Planning and reference', ['inventory', 'reorder', 'formulas', 'units', 'glossary']]].forEach(([g, ids]) => { const s = el('section', 'sec4'); s.append(el('h2', '', g)); const c = el('div', 'cols2'); const a = el('div'), bb = el('div'); ids.map(getTool).filter(Boolean).forEach((x, i) => (i % 2 ? bb : a).append(row('#/' + x.id, t(x.title[0], x.title[1]), t(x.blurb[0], x.blurb[1])))); c.append(a, bb); s.append(c); b.append(s); });
  w.append(b); root.append(w); } });


})();

/* v2 fixes: keep the download bar under the page header; mobile menu button */
(function(){
  function fixBar(){const b=document.getElementById('resBar'),h=document.querySelector('.pghead'),body=document.querySelector('.pgbody');if(b&&h&&body&&b.parentNode!==body)body.prepend(b);}
  new MutationObserver(fixBar).observe(document.body,{childList:true,subtree:true});
  function menu(){const nav=document.getElementById('topLinks');if(!nav||document.getElementById('menuBtn'))return;
    const btn=document.createElement('button');btn.id='menuBtn';btn.type='button';btn.textContent='Menu';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','topLinks');
    btn.onclick=()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);};
    nav.addEventListener('click',e=>{if(e.target.closest('a,button')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
    nav.parentNode.insertBefore(btn,nav);}
  menu();document.addEventListener('DOMContentLoaded',menu);
})();

/* accessibility pass: connect every visible label to its control, name unlabeled selects */
(function(){
  let n=0;
  function pass(){
    document.querySelectorAll('label:not([for])').forEach(l=>{
      if(l.querySelector('input,select,textarea'))return;
      let c=l.nextElementSibling; while(c&&!/^(INPUT|SELECT|TEXTAREA)$/.test(c.tagName)&&!c.querySelector?.('input,select,textarea'))c=c.nextElementSibling;
      if(c&&!/^(INPUT|SELECT|TEXTAREA)$/.test(c.tagName))c=c.querySelector('input,select,textarea');
      if(!c&&l.parentElement)c=l.parentElement.querySelector('input,select,textarea');
      if(!c)return; if(!c.id)c.id='f'+(++n)+'_'+Math.random().toString(36).slice(2,6); l.htmlFor=c.id;});
    document.querySelectorAll('select:not([id]):not([aria-label])').forEach(s=>{const l=s.closest('div')&&s.closest('div').querySelector('label');if(l&&!l.htmlFor){s.id='s'+(++n);l.htmlFor=s.id;}});
  }
  new MutationObserver(()=>{clearTimeout(pass.t);pass.t=setTimeout(pass,60);}).observe(document.body,{childList:true,subtree:true});
  pass();
})();

(function(){
  function pass2(){
    document.querySelectorAll('.line-edit').forEach(d=>{const i=d.querySelector('input:not([aria-label])'),b=d.querySelector('.lbl b');if(i&&b)i.setAttribute('aria-label',b.textContent);});
    const pt=document.getElementById('pageTitle'),c=document.getElementById('content');
    if(pt&&c&&c.querySelector('h1')&&!pt.hidden)pt.hidden=true;
    document.querySelectorAll('#content h3').forEach(h=>{if(h.getAttribute('aria-level'))return;let p=h.previousElementSibling,found=false;
      const hs=[...document.querySelectorAll('#content h1,#content h2,#content h3')];const i=hs.indexOf(h);if(i>0&&hs[i-1].tagName==='H1'){h.setAttribute('role','heading');h.setAttribute('aria-level','2');}});
  }
  new MutationObserver(()=>{clearTimeout(pass2.t);pass2.t=setTimeout(pass2,80);}).observe(document.body,{childList:true,subtree:true});
})();
