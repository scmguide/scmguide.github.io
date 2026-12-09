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
 ['Sustainability', 'Emissions, packaging and responsible sourcing in supply chain decisions.'],
 ['Oil and Gas Supply Chain', 'Upstream, midstream and downstream, long-lead equipment, national oil company vendor qualification, traceability and critical spares.']
];
const LINKS = { 'Oil and Gas Supply Chain': '/guide/oil-gas-supply-chain.html', 'Sustainability': '/guide/sustainability.html', 'Supply Chain Analytics': '/guide/supply-chain-analytics.html', 'Risk Management': '/guide/risk-management.html', 'Forecasting': '/guide/forecasting.html', 'Production Planning': '/guide/production-planning.html', 'Sourcing and Supplier Management': '/guide/sourcing-and-supplier-management.html', 'Distribution Management': '/guide/distribution-management.html', 'Supply Chain Operations': '/guide/supply-chain-operations.html', 'Inventory Management': '/guide/inventory-management.html', 'Procurement Management': '/guide/procurement-management.html', 'Transportation Management': '/guide/transportation-management.html', 'Logistics Management': '/guide/logistics-management.html', 'Supply Chain Fundamentals': '/guide/supply-chain-fundamentals.html', 'Supply Chain Strategy': '/guide/supply-chain-strategy.html', 'Supply Chain Planning': '/guide/supply-chain-planning.html', 'Warehouse Management': '/guide/warehouse-management.html', 'Demand Planning': '/guide/demand-planning.html' };
window.SCM_KNOW = KNOW; window.SCM_KNOW_LINKS = LINKS;

registerTool({ id: 'home', icon: 'dashboard', title: ['Home', 'হোম'], blurb: ['', ''], async render(root) {
  const w = el('div');
  const hero = el('section', 'hero4 slim'); const hbg = el('div','hbg'); hbg.style.backgroundImage = 'url(img/lib/hero-network.webp)'; hbg.setAttribute('aria-hidden','true'); hero.append(hbg, el('div','hshine')); const mp = el('button','mpause',t('Pause motion','মোশন বন্ধ')); mp.type='button'; mp.setAttribute('aria-pressed','false'); mp.onclick=()=>{const o=hero.classList.toggle('still'); mp.setAttribute('aria-pressed',o); mp.textContent=o?t('Play motion','মোশন চালু'):t('Pause motion','মোশন বন্ধ');}; hero.append(mp);
  const hin = el('div', 'in');
  hin.append(el('h1', '', T('Import, export and ship with confidence: Malaysia first', 'আত্মবিশ্বাসের সাথে আমদানি, রপ্তানি ও শিপিং: আগে মালয়েশিয়া')),
    el('p', 'lead', T('Free supply chain, logistics and trade tools, Malaysia first: landed cost, container loading, Incoterms, HS codes. Bangladesh and other countries covered too.', 'ফ্রি সাপ্লাই চেইন, লজিস্টিকস ও ট্রেড টুল, আগে মালয়েশিয়া: ল্যান্ডেড কস্ট, কন্টেইনার লোডিং, Incoterms, HS কোড। বাংলাদেশ ও অন্য দেশও আছে।')));
  const f = el('form'); f.setAttribute('role', 'search'); const i = el('input'); i.placeholder = T('Search tools, topics, terms, guides', 'টুল, টপিক, শব্দ, গাইড খুঁজুন'); i.setAttribute('aria-label', T('Search', 'খুঁজুন')); const b = el('button', '', T('Search', 'খুঁজুন')); b.type = 'submit'; f.append(i, b);
  f.onsubmit = e => { e.preventDefault(); if (i.value.trim()) { location.hash = '#/search?q=' + encodeURIComponent(i.value.trim()); } };
  if (window.SCMSearch) window.SCMSearch.attach(i);
  hin.append(f, el('div', 'who', T('For students, professionals, importers, exporters and freight teams. Free, no ads, no sign-up.', 'শিক্ষার্থী, পেশাজীবী, আমদানিকারক, রপ্তানিকারক ও ফ্রেইট টিমের জন্য। ফ্রি, বিজ্ঞাপন নেই, সাইন-আপ নেই।')));
  hero.append(hin);

  // three-part shell: menu groups on the left and right; hero, ports map and method in the middle. Same 35 links as the tool registry, no link lost.
  const sgroup = (title, rows, open) => { const d = el('section', 'sgroup' + (open ? ' open' : '')); const hd = el('button', 'sghead', title); hd.type = 'button'; hd.setAttribute('aria-expanded', open ? 'true' : 'false'); hd.onclick = () => { const o = d.classList.toggle('open'); hd.setAttribute('aria-expanded', o ? 'true' : 'false'); }; const bd = el('div', 'sbody'); rows.forEach(r => bd.append(r)); d.append(hd, bd); return d; };
  const trows = ids => ids.map(getTool).filter(Boolean).map(x => A('#/' + x.id, 'srow', t(x.title[0], x.title[1])));
  const sideL = el('aside', 'hside hl');
  sideL.append(sgroup(T('Costing and pricing', 'খরচ হিসাব ও মূল্য'), trows(['landed', 'route', 'fx', 'freight', 'modes', 'lccost', 'compare', 'rfqpo', 'demurrage', 'tripcost']), true));
  sideL.append(sgroup(T('Loading and transport', 'লোডিং ও পরিবহন'), trows(['cbm', 'loadplan', 'pallet', 'truckload', 'ldm', 'roadrules', 'visual'])));
  sideL.append(sgroup(T('Planning and reference', 'পরিকল্পনা ও রেফারেন্স'), trows(['inventory', 'reorder', 'formulas', 'units', 'glossary'])));
  const sideR = el('aside', 'hside hr');
  sideR.append(sgroup(T('Trade and customs', 'বাণিজ্য ও কাস্টমস'), trows(['hs', 'valuation', 'incoterms', 'checklist', 'cutoff'])));
  sideR.append(sgroup(T('More resources', 'আরও রিসোর্স'), [['/trade-docs/', T('Trade Document Library', 'ট্রেড ডকুমেন্ট লাইব্রেরি')], ['#/guide', T('Guides and FAQ', 'গাইড ও FAQ')], ['#/news', T('Industry news feed', 'ইন্ডাস্ট্রি খবর')]].map(x => A(x[0], 'srow', x[1]))));

  // world ports map high on the page: blinking ports with names, tap a port for a short fact, stylised trade routes with moving lights
  const pb = el('section', 'portband');
  pb.append(el('div', 'eyebrow', T('World trade in motion', 'চলমান বিশ্ব বাণিজ্য')), el('h2', '', T('Major world ports', 'প্রধান বিশ্ব বন্দর')), el('p', 'sub', T('Tap a port for a short fact. Approximate locations on an illustrative map, not for navigation; routes are stylised, not actual shipping lanes.', 'বন্দরে ট্যাপ করলে সংক্ষিপ্ত তথ্য দেখুন। চিত্রমূলক মানচিত্রে আনুমানিক অবস্থান, নৌচলাচলের জন্য নয়; রুটগুলো রূপক, প্রকৃত নৌপথ নয়।')));
  const pbtn = el('button', 'mpause pstill', t('Pause motion', 'মোশন বন্ধ')); pbtn.type = 'button'; pbtn.setAttribute('aria-pressed', 'false'); pbtn.onclick = () => { const o = pb.classList.toggle('still'); pbtn.setAttribute('aria-pressed', o); pbtn.textContent = o ? t('Play motion', 'মোশন চালু') : t('Pause motion', 'মোশন বন্ধ'); };
  pb.append(pbtn);
  const pmap = el('div', 'portmap'); const pinfo = el('div', 'pinfo'); pinfo.hidden = true; pb.append(pmap, pinfo);
  const SCENE_ART = ''
    + '<path d="M380 185q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="rgba(127,214,207,.25)" stroke-width="2" fill="none"/>'
    + '<path d="M395 215q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="rgba(127,214,207,.16)" stroke-width="2" fill="none"/>'
    + '<rect x="20" y="158" width="250" height="7" rx="3" fill="rgba(219,229,238,.5)"/>'
    + '<path d="M40 161.5h18M76 161.5h18M112 161.5h18M148 161.5h18M184 161.5h18M220 161.5h18" stroke="rgba(80,14,12,.9)" stroke-width="2.5"/>'
    + '<g class="sc-plane"><path d="M0 0l-34 6l-8 -12l-10 1l6 12l-16 3l2 5l20 2l-4 9l9 1l8 -10l27 -3z" fill="rgba(224,232,240,.92)"/><path d="M-12 2l-6 -14l8 0l6 12z" fill="rgba(127,214,207,.85)"/></g>'
    + '<g class="sc-ship"><path d="M430 172h150l-12 26h-126z" fill="rgba(224,232,240,.85)"/><rect x="446" y="150" width="26" height="20" rx="2" fill="rgba(224,164,88,.9)"/><rect x="476" y="150" width="26" height="20" rx="2" fill="rgba(127,214,207,.9)"/><rect x="506" y="150" width="26" height="20" rx="2" fill="rgba(127,179,213,.9)"/><rect x="461" y="132" width="26" height="16" rx="2" fill="rgba(217,140,140,.9)"/><rect x="491" y="132" width="26" height="16" rx="2" fill="rgba(224,164,88,.75)"/></g>'
    + '<g><rect x="296" y="86" width="10" height="86" fill="rgba(159,216,210,.8)"/><rect x="262" y="80" width="150" height="8" rx="2" fill="rgba(159,216,210,.8)"/><rect x="262" y="80" width="8" height="34" fill="rgba(159,216,210,.6)"/><g class="sc-trolley"><rect x="330" y="88" width="14" height="8" rx="2" fill="rgba(224,232,240,.9)"/><g class="sc-hook"><rect x="336" y="96" width="2" height="34" fill="rgba(224,232,240,.8)"/><rect x="327" y="130" width="20" height="13" rx="2" fill="rgba(224,164,88,.95)"/></g></g></g>'
    + '<g><rect x="56" y="112" width="128" height="60" rx="3" fill="rgba(127,179,213,.28)" stroke="rgba(159,216,210,.55)" stroke-width="2"/><path d="M48 112l72 -30l72 30z" fill="rgba(159,216,210,.5)"/><rect x="96" y="132" width="30" height="40" rx="2" fill="rgba(13,30,46,.8)"/><rect x="134" y="146" width="16" height="12" rx="1" fill="rgba(224,164,88,.85)"/><rect x="152" y="146" width="16" height="12" rx="1" fill="rgba(127,214,207,.8)"/><rect x="143" y="132" width="16" height="12" rx="1" fill="rgba(217,140,140,.8)"/></g>'
    + '<rect x="0" y="238" width="640" height="16" fill="rgba(219,229,238,.16)"/>'
    + '<g class="sc-truck t1"><rect x="0" y="-22" width="52" height="22" rx="3" fill="rgba(127,179,213,.9)"/><rect x="52" y="-16" width="18" height="16" rx="3" fill="rgba(224,232,240,.9)"/><circle cx="14" cy="2" r="5" fill="#1d1112" stroke="rgba(219,229,238,.9)" stroke-width="2"/><circle cx="58" cy="2" r="5" fill="#1d1112" stroke="rgba(219,229,238,.9)" stroke-width="2"/></g>'
    + '<g class="sc-truck t2"><rect x="0" y="-22" width="52" height="22" rx="3" fill="rgba(224,164,88,.9)"/><rect x="52" y="-16" width="18" height="16" rx="3" fill="rgba(224,232,240,.9)"/><circle cx="14" cy="2" r="5" fill="#1d1112" stroke="rgba(219,229,238,.9)" stroke-width="2"/><circle cx="58" cy="2" r="5" fill="#1d1112" stroke="rgba(219,229,238,.9)" stroke-width="2"/></g>'
   ;
  const drawPorts = () => {
    const PORTS = window.SCM_PORTS || [], ROUTES = window.SCM_ROUTES || [];
    const px = lon => (lon + 180) * 5, py = lat => (80 - lat) * 5;
    const CONT = { 'Asia': '#7fb3d5', 'Europe': '#8fc7a8', 'Africa': '#d9a06b', 'North America': '#9aa8d6', 'South America': '#b39ddb', 'Oceania': '#e08fa8' };
    let s = '<svg class="wmap ports" viewBox="0 0 1800 690" role="img" aria-label="' + t('World map marking 31 major ports with name and country, plus stylised trade routes. Illustrative, approximate locations.', 'নাম ও দেশসহ ৩১টি প্রধান বন্দর ও রূপক বাণিজ্য পথ চিহ্নিত বিশ্ব মানচিত্র। চিত্রমূলক, আনুমানিক অবস্থান।') + '">';
    s += '<rect width="1800" height="690" fill="rgba(29,111,138,.18)"/>';
    for (let lon = -150; lon <= 180; lon += 30) s += '<path class="grat" d="M' + px(lon) + ' 0V690"/>';
    for (let lat = 60; lat >= -40; lat -= 20) s += '<path class="grat" d="M0 ' + py(lat) + 'H1800"/>';
    if (typeof WORLD_C !== 'undefined' && typeof WORLD_P !== 'undefined') {
      WORLD_C.forEach(c => { const d = WORLD_P[c[0]]; if (!d) return; s += '<path class="cty" d="' + d + '" transform="translate(0,-50)" fill="' + (CONT[c[2]] || '#8fa8bf') + '"/>'; });
      const NAMES = { 'United States of America': 'USA', 'Canada': 0, 'Mexico': 0, 'Brazil': 0, 'Argentina': 0, 'Russia': 0, 'China': 0, 'India': 0, 'Australia': 0, 'Indonesia': 0, 'Japan': 0, 'Malaysia': 'Malaysia', 'Bangladesh': 0, 'Saudi Arabia': 0, 'Egypt': 0, 'South Africa': 0, 'Germany': 0, 'United Kingdom': 'UK', 'Thailand': 0, 'Vietnam': 0, 'South Korea': 'S. Korea' };
      WORLD_C.forEach(c => { if (!(c[1] in NAMES)) return; s += '<text class="clbl' + (c[1] === 'Malaysia' ? ' my' : '') + '" x="' + px(c[4]) + '" y="' + py(c[3]) + '" text-anchor="middle">' + (NAMES[c[1]] || c[1]) + '</text>'; });
    } else {
      s += '<path class="land" transform="scale(1.8)" d="' + (window.SCM_LAND || '') + '"/>';
    }
    const byName = {}; PORTS.forEach(p => byName[p[0]] = p);
    ROUTES.forEach((r, i) => { const a = byName[r[0]], b = byName[r[1]]; if (!a || !b) return; const x1 = px(a[2]), y1 = py(a[3]), x2 = px(b[2]), y2 = py(b[3]); const mx = (x1 + x2) / 2; let cy = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.25; if (cy < 8) cy = 8; const d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1); s += '<path class="proute2" d="' + d + '"/><path class="proute" d="' + d + '" style="animation-delay:' + (i * 0.33).toFixed(2) + 's"/>'; });
    PORTS.forEach((p, i) => { const x = px(p[2]).toFixed(1), y = py(p[3]).toFixed(1); const dx = p[5] * 1.8, dy = p[6] * 1.8;
      s += '<g class="port" data-i="' + i + '" tabindex="0" role="button" aria-label="' + p[0] + ', ' + p[1] + '"><circle class="pping" cx="' + x + '" cy="' + y + '" r="7" style="animation-delay:' + (i * 0.31).toFixed(2) + 's"/><circle class="pdot" cx="' + x + '" cy="' + y + '" r="7"/><text class="plabel" x="' + x + '" y="' + y + '" text-anchor="' + p[4] + '" dx="' + dx + '" dy="' + dy + '"><tspan class="pn">' + p[0] + '</tspan><tspan class="pc" x="' + x + '" dx="' + dx + '" dy="' + (p[6] > 0 ? 20 : -20) + '">' + p[1] + '</tspan></text></g>'; });
    s += '<g class="scmini" transform="translate(24,452) scale(.62)">' + SCENE_ART + '</g>';
    s += '</svg>';
    pmap.innerHTML = s;
    const ki = PORTS.findIndex(p => p[0] === 'Port Klang'); if (ki > -1) showPort(ki);
  };
  const showPort = i => { const p = (window.SCM_PORTS || [])[i]; if (!p) return; pmap.querySelectorAll('.port.sel').forEach(g => g.classList.remove('sel')); const g = pmap.querySelector('.port[data-i="' + i + '"]'); if (g) g.classList.add('sel'); pinfo.innerHTML = ''; const cb = el('button', 'px', '\u00d7'); cb.type = 'button'; cb.setAttribute('aria-label', t('Close', 'বন্ধ')); cb.onclick = () => { pinfo.hidden = true; if (g) g.classList.remove('sel'); }; pinfo.append(el('b', '', p[0]), el('span', 'pco', p[1]), el('span', 'pf', t(p[7], p[8])), cb); pinfo.hidden = false; };
  pmap.addEventListener('click', e => { const g = e.target.closest('.port'); if (g) showPort(+g.dataset.i); });
  pmap.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest('.port'); if (g) { e.preventDefault(); showPort(+g.dataset.i); } });
  if (window.SCM_LAND && window.SCM_PORTS) drawPorts(); else { const scr = document.createElement('script'); scr.src = 'js/data/map.js?v=20261202e'; const scr2 = document.createElement('script'); scr2.src = 'js/data/ports.js?v=20261202f'; let n = 0; const go = () => { if (++n === 2 && window.SCM_LAND && window.SCM_PORTS) drawPorts(); }; scr.onload = go; scr2.onload = go; document.head.append(scr, scr2); pmap.append(el('div', 'm', t('Loading map...', 'মানচিত্র লোড হচ্ছে...'))); }
  // methodology
  const m = el('section', 'method'); m.append(el('div', 'eyebrow', T('Methodology and credibility', 'পদ্ধতি ও বিশ্বাসযোগ্যতা')), el('h2', '', T('How we keep this useful and honest', 'কীভাবে এটি কার্যকর ও সৎ রাখি')));
  const mc = el('div', 'cols3');
  [[T('Original content', 'মৌলিক কনটেন্ট'), T('Guides and lessons are written for this site. Standards and laws are cited, not copied.', 'গাইড ও পাঠ এই সাইটের জন্য লেখা। মান ও আইন উদ্ধৃত, কপি নয়।')], [T('Sourced facts only', 'শুধু সোর্সসহ তথ্য'), T('Duty, VAT and regulatory facts come from official pages, with the link and the date read. If we cannot source it, we leave it out.', 'শুল্ক, ভ্যাট ও নিয়মের তথ্য অফিসিয়াল পেজ থেকে, লিংক ও পড়ার তারিখসহ। সোর্স না পেলে বাদ।')], [T('Calculations you can check', 'যাচাইযোগ্য হিসাব'), T('Each calculator shows its formula and assumptions. Rates are yours to enter. Results are estimates, not customs or legal advice.', 'প্রতিটি ক্যালকুলেটর সূত্র ও অনুমান দেখায়। হার আপনি দেন। ফলাফল অনুমান, কাস্টমস বা আইনি পরামর্শ নয়।')]].forEach(([a, b]) => { const d = el('div'); d.append(el('b', '', a), el('p', '', b)); mc.append(d); });
  m.append(mc, el('p', 'sub', T('Bangla text is machine-translated and may contain errors.', 'বাংলা লেখা মেশিন-অনুবাদ, ভুল থাকতে পারে।')));
  // footer
  const ft2 = el('footer', 'foot4'); const g = el('div', 'cols4');
  const c1 = el('div'); c1.append(el('h3', '', 'Global Supply Chain Management Guide'), el('p', '', T('Free supply chain, logistics and trade tools and guides.', 'বিনামূল্যে সাপ্লাই চেইন, লজিস্টিকস ও ট্রেড টুল ও গাইড।')));
  const cb = (h, items) => { const c = el('div'); c.append(el('h3', '', h)); items.forEach(([l, tx]) => c.append(A(l, '', tx))); return c; };
  g.append(c1, cb(T('Explore', 'দেখুন'), [['#/knowledge', 'SCM Knowledge'], ['#/trade', 'Global Trade'], ['#/alltools', T('Tools and calculators', 'টুল ও ক্যালকুলেটর')], ['#/templates', T('Free templates', 'ফ্রি টেমপ্লেট')], ['/trade-docs/', T('Trade Document Library', 'ট্রেড ডকুমেন্ট লাইব্রেরি')], ['#/country', 'Country Resources']]), cb(T('Learn', 'শিখুন'), [['#/learn', T('Learning Hub', 'লার্নিং হাব')], ['#/glossary', T('Glossary', 'শব্দকোষ')], ['#/guide', T('Guides and FAQ', 'গাইড ও FAQ')]]), cb(T('About', 'সম্পর্কে'), [['#/about', T('About the creator', 'নির্মাতা সম্পর্কে')], ['#/legal', T('Terms, disclaimer, privacy', 'শর্ত, দাবিত্যাগ, গোপনীয়তা')]]));
  ft2.append(g, el('div', 'legal', T('Estimates for planning only, not legal, tax or customs advice. All rights reserved. No ads, no tracking cookies.', 'শুধু পরিকল্পনার অনুমান, আইনি, কর বা কাস্টমস পরামর্শ নয়। সর্বস্বত্ব সংরক্ষিত। বিজ্ঞাপন নেই, ট্র্যাকিং কুকি নেই।')));
  // practice lab: free software to run live for learning - highlighted band
  const pl = el('section', 'pracband');
  pl.append(el('div', 'eyebrow', T('Practice software - free, no sign-up', 'প্র্যাকটিস সফটওয়্যার - ফ্রি, সাইন-আপ নেই')), el('h2', '', T('Run real supply chain software in your browser', 'ব্রাউজারেই আসল সাপ্লাই চেইন সফটওয়্যার চালান')), el('p', 'sub', T('Six complete practice systems. Click Open to use each one live in its own tab. Fictional sample data, clearly labelled.', 'ছয়টি সম্পূর্ণ প্র্যাকটিস সিস্টেম। Open চাপলে প্রতিটি আলাদা ট্যাবে লাইভ চলে। কাল্পনিক স্যাম্পল ডেটা, স্পষ্ট চিহ্নিত।')));
  const pg = el('div', 'pgrid');
  [['SAP S/4HANA-style ERP', 'Ordinexa', T('S/4HANA is the ERP suite large groups run finance, sales, purchasing, inventory, manufacturing and HR on. Practise the same end-to-end flow with 4 companies and 5 product lines.', 'S/4HANA হলো সেই ERP স্যুট যেখানে বড় গ্রুপগুলো ফাইন্যান্স, বিক্রয়, ক্রয়, ইনভেন্টরি, উৎপাদন ও HR চালায়। ৪ কোম্পানি ও ৫ প্রোডাক্ট লাইন নিয়ে একই পুরো ফ্লো প্র্যাকটিস করুন।'), 'https://ordinexa.github.io/'], ['SAP TM / Oracle OTM-style TMS', 'Kargolane', T('SAP TM and Oracle OTM plan, dispatch, track and cost transport for large fleets. Run a 1,000-vehicle fleet the same way: orders, dispatch, live map, proof of delivery, KPIs.', 'SAP TM ও Oracle OTM বড় ফ্লিটের পরিবহন পরিকল্পনা, ডিসপ্যাচ, ট্র্যাকিং ও খরচ চালায়। ১,০০০ গাড়ির ফ্লিট একইভাবে চালান: অর্ডার, ডিসপ্যাচ, লাইভ ম্যাপ, ডেলিভারি প্রমাণ, KPI।'), 'https://kargolane.github.io/'], ['Kinaxis-style control tower', 'ASEANexus', T('Kinaxis RapidResponse gives one live view of orders, stock and shipments across a network. Run cross-border ASEAN e-commerce the same way: OMS, WMS, TMS and a DDP duty engine.', 'Kinaxis RapidResponse পুরো নেটওয়ার্কের অর্ডার, স্টক ও চালানের এক লাইভ ভিউ দেয়। ক্রস-বর্ডার ASEAN ই-কমার্স একইভাবে চালান: OMS, WMS, TMS ও DDP ডিউটি ইঞ্জিন।'), 'aseanexus/'], ['Manhattan / Blue Yonder-style WMS', 'Simpanex', T('Manhattan Active and Blue Yonder run big distribution centres: receiving, putaway, picking, packing, shipping, cycle counts. Work a full DC floor in Shah Alam.', 'Manhattan Active ও Blue Yonder বড় ডিস্ট্রিবিউশন সেন্টার চালায়: রিসিভিং, পুটঅ্যাওয়ে, পিকিং, প্যাকিং, শিপিং, সাইকেল কাউন্ট। শাহ আলমের একটি পূর্ণ DC ফ্লোর চালান।'), 'simpanex/'], ['AspenTech / Quintiq-style O&G planning', 'Oil & Gas tools', T('AspenTech and DELMIA Quintiq set the planning standard in oil and gas. Five tools mirror that work: long-lead scheduling, critical spares, LNG shipments and more.', 'তেল ও গ্যাসে পরিকল্পনার মান হলো AspenTech ও DELMIA Quintiq। পাঁচটি টুল সেই কাজই মিরর করে: লং-লিড শিডিউলিং, ক্রিটিক্যাল স্পেয়ার্স, LNG চালান ও আরও।'), 'oil-gas/'], ['SAP IBP / Kinaxis-style demand planning', 'Ramalex', T('SAP IBP and Kinaxis are what planners use for statistical forecasting, safety stock and S&OP. Run the full cycle: backtested forecasts, ROP and EOQ, replenishment to PO, plan sign-off.', 'প্ল্যানাররা পরিসংখ্যানগত ফোরকাস্ট, সেফটি স্টক ও S&OP-এর জন্য SAP IBP ও Kinaxis ব্যবহার করে। পুরো চক্রটি চালান: ব্যাকটেস্টেড ফোরকাস্ট, ROP ও EOQ, PO পর্যন্ত রিপ্লেনিশমেন্ট, প্ল্যান সাইন-অফ।'), 'ramalex/']].forEach(([n, code, d, h]) => { const c = el('div', 'pcard'); c.append(el('span', 'pbadge', T('Practice app', 'প্র্যাকটিস অ্যাপ')), el('b', '', n), el('span', 'pcode', T('Practice app: ', 'প্র্যাকটিস অ্যাপ: ')+code), el('p', '', d)); const a = el('a', 'hbtn p', T('Open', 'খুলুন')); a.href = h; a.target = '_blank'; a.rel = 'noopener noreferrer'; c.append(a); pg.append(c); });
  pl.append(pg);
  const plink = A('#/practice', 'pmore', T('Open the full practice lab', 'পুরো প্র্যাকটিস ল্যাব খুলুন')); pl.append(plink);
  const shell = el('div', 'homeshell'); shell.append(hero, sideL, sideR, pb); w.append(shell, pl, m, ft2);
  root.append(w); } });

registerTool({ id: 'knowledge', icon: 'book', title: ['SCM Knowledge', 'SCM জ্ঞান'], blurb: ['', ''], async render(root) {
  const w = el('div'); w.append(pghead('SCM Knowledge', T('SCM Knowledge', 'SCM জ্ঞান'), T('Eighteen topics that make up supply chain management. Each line says what the topic covers and links to the best page we have today.', 'সাপ্লাই চেইন ব্যবস্থাপনার আঠারোটি বিষয়। প্রতিটির সারাংশ এবং এখন যে সেরা পেজ আছে তার লিংক।')));
  const b = el('div', 'pgbody'); const tb = el('table', 'tbl'); const h = el('tr'); [T('Topic', 'বিষয়'), T('What it covers', 'কী নিয়ে'), T('Status', 'অবস্থা')].forEach(x => h.append(el('th', '', x))); tb.append(h);
  KNOW.forEach(([n, d]) => { const tr = el('tr'); const l = LINKS[n]; const tdn = el('td'); if (l) tdn.append(A(l, 'tlink', n)); else tdn.append(el('span', '', n)); tr.append(tdn, el('td', '', d)); const s = el('td'); const isCh = l && l.indexOf('/guide/') === 0; s.append(el('span', 'stat' + (l ? '' : ' soon'), isCh ? T('Chapter available', 'অধ্যায় আছে') : (l ? T('Partly covered', 'আংশিক') : T('Article in progress', 'নিবন্ধ চলমান')))); tr.append(s); tb.append(tr); });
  b.append(tb, el('div', 'notebox', T('Honest status: today these topics are covered by lessons and tools, not by a dedicated article each. Articles are being written one topic at a time. A topic only becomes tappable when its page has real detail. Tap a topic name to open its page.', 'সৎ অবস্থা: এখন এই বিষয়গুলো পাঠ ও টুলে আছে, প্রতিটির আলাদা নিবন্ধ নেই। একটি একটি করে নিবন্ধ লেখা হচ্ছে। কোনো বিষয় তখনই ট্যাপযোগ্য হয় যখন তার পেজে যথেষ্ট বিস্তারিত থাকে। পেজ খুলতে বিষয়ের নামে ট্যাপ করুন।'))); b.lastChild.style.marginTop = '20px';
  w.append(b); root.append(w); } });

registerTool({ id: 'trade', icon: 'globe', title: ['Global Trade', 'গ্লোবাল ট্রেড'], blurb: ['', ''], async render(root) {
  const w = el('div'); w.append(pghead('Global Trade', T('Global Trade', 'গ্লোবাল ট্রেড'), T('How goods are bought, shipped, cleared and paid for across borders, with the tool or page for each step.', 'সীমান্ত পেরিয়ে মাল কেনা, পাঠানো, ছাড় করা ও দাম মেটানো, প্রতিটি ধাপের টুল বা পেজসহ।')));
    const b = el('div', 'pgbody'); const tb = el('table', 'tbl'); const h = el('tr'); [T('Topic', 'বিষয়'), T('What it covers', 'কী নিয়ে'), T('Status', 'অবস্থা')].forEach(x => h.append(el('th', '', x))); tb.append(h);
  [['Import and Export Fundamentals', 'The steps of an import or export shipment from order to delivery.', '#/checklist', 'Shipment checklists', 1], ['Incoterms', 'Who pays, who carries risk and where delivery happens.', '#/incoterms', 'Incoterms 2020', 1], ['International Shipping', 'Sea, air and road options and how to compare them.', '#/modes', 'Compare modes', 1], ['Freight Forwarding', 'What a forwarder and C&F agent do and how their charges add up.', '#/freight', 'Freight and C&F helper', 1], ['Customs Clearance', 'Declaration, assessment, payment and release.', '#/country', 'Country resources', 1], ['HS Codes', 'How classification works and where to confirm a code.', '#/hs', 'HS lookup', 1], ['Customs Valuation', 'Which costs make up the value duty is charged on.', '#/valuation', 'Customs value build-up', 1], ['Import Documentation', 'Documents customs and banks ask for.', '#/checklist', 'Checklists', 1], ['Export Documentation', 'Commercial invoice, packing list, certificates of origin.', '', '', 0], ['International Payment Methods', 'Open account, advance payment, collection and LC.', '', '', 0], ['Letter of Credit', 'How an LC works and what it costs.', '#/lccost', 'LC cost calculator', 1], ['Trade Compliance', 'Licences, restricted goods and screening.', '', '', 0], ['Tariffs and Duties', 'How duty and tax stack on the customs value. You enter the rates.', '#/landed', 'Landed cost', 1]].forEach(([n, d, l, lt, ok]) => { const tr = el('tr'); const tdn = el('td'); if (l) tdn.append(A(l, 'tlink', n)); else tdn.append(el('span', '', n)); tr.append(tdn, el('td', '', d)); const s = el('td'); s.append(el('span', 'stat' + (ok ? '' : ' soon'), ok ? T('Page available', 'পেজ আছে') : T('Article in progress', 'নিবন্ধ চলমান'))); tr.append(s); tb.append(tr); });
  b.append(tb); w.append(b); root.append(w); } });

registerTool({ id: 'alltools', icon: 'calculator', title: ['Tools & Calculators', 'টুল ও ক্যালকুলেটর'], blurb: ['', ''], async render(root) {
  const w = el('div'); const tfig = el('div','imgfig'); const tband = el('div','imgband'); tband.style.backgroundImage='url(img/lib/tools-banner.webp)'; tfig.append(tband); w.append(pghead(T('Tools and Calculators', 'টুল ও ক্যালকুলেটর'), T('Tools and Calculators', 'টুল ও ক্যালকুলেটর'), T('Every calculator on the site, grouped by the job it does. You enter the rates; the tool shows the formula.', 'সাইটের প্রতিটি ক্যালকুলেটর, কাজ অনুযায়ী সাজানো। হার আপনি দেন; টুল সূত্র দেখায়।'))); w.append(tfig);
  const b = el('div', 'pgbody');
  [['Costs and routes', ['landed', 'route', 'fx', 'freight', 'modes', 'lccost', 'compare', 'rfqpo', 'demurrage', 'tripcost']], ['Loading and transport', ['cbm', 'loadplan', 'pallet', 'truckload', 'ldm', 'roadrules', 'visual']], ['Trade and customs', ['hs', 'valuation', 'incoterms', 'checklist', 'cutoff']], ['Planning and reference', ['inventory', 'reorder', 'formulas', 'units', 'glossary']]].forEach(([g, ids]) => { const s = el('section', 'sec4'); s.append(el('h2', '', g)); const c = el('div', 'cols2'); const a = el('div'), bb = el('div'); ids.map(getTool).filter(Boolean).forEach((x, i) => (i % 2 ? bb : a).append(row('#/' + x.id, t(x.title[0], x.title[1]), t(x.blurb[0], x.blurb[1])))); c.append(a, bb); s.append(c); b.append(s); });
  { const s2 = el('section', 'sec4'); s2.append(el('h2', '', T('Oil and gas', 'তেল ও গ্যাস'))); const c2 = el('div', 'cols2'); const a2 = el('div'); a2.append(row('/oil-gas/', T('Oil & gas supply chain tools', 'তেল ও গ্যাস সাপ্লাই চেইন টুল'), T('Long-lead back-scheduler, critical spares calculator, Malaysia vendor licence checker, mill certificate walkthrough and LNG scheduling demo. Interactive pages that pair with Chapter 18.', 'লং-লিড ব্যাক-শিডিউলার, ক্রিটিক্যাল স্পেয়ার্স ক্যালকুলেটর, মালয়েশিয়া ভেন্ডর লাইসেন্স চেকার, মিল সার্টিফিকেট ওয়াকথ্রু ও এলএনজি শিডিউলিং ডেমো — চ্যাপ্টার ১৮-এর সঙ্গে যুক্ত ইন্টারঅ্যাকটিভ পেজ।'))); c2.append(a2, el('div')); s2.append(c2); b.append(s2); }
  w.append(b); root.append(w); } });


})();

/* v2 fixes: keep the download bar under the page header; mobile menu button */
(function(){
  function fixBar(){const b=document.getElementById('resBar'),c=document.getElementById('content');if(!b||!c)return;const body=c.querySelector('.pgbody')||c;if(body.lastElementChild!==b||b.parentNode!==body)body.append(b);const has=!![...body.querySelectorAll('.big,.kv,.tot,table,.line-edit')].find(n=>!b.contains(n)&&n.offsetParent!==null);b.style.display=has?'':'none';}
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
