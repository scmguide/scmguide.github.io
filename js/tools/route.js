/* World Route Cost Estimator: any country to any country, by sea, air, rail, road. Original code. Editable assumptions, not quotes. */
'use strict';
(function () {
const ASSUMP_DATE = '2026-11-29';
const C = WORLD_C.map(c => ({ id: c[0], name: c[1], cont: c[2], lat: c[3], lon: c[4], ll: c[5], nb: c[6], iso2: c[7], type: c[8] }));
const BY = {}; C.forEach(c => BY[c.id] = c);
const WATCH = 'AFG BLR CUB IRN IRQ LBY MMR PRK RUS SDN SDS SOM SYR UKR VEN YEM PSX LBN MLI CAF COD ISR ERI ETH HTI NIC ZWE'.split(' ');
const NOROAD = [['PAN', 'COL', 'No road link at the Darien Gap.'], ['PRK', 'KOR', 'Border closed to normal trade.'], ['IND', 'PAK', 'Land trade is heavily restricted.'], ['ARM', 'AZE', 'Border closed.'], ['ARM', 'TUR', 'Border closed to normal traffic.']];
const LINKS = [['US OFAC sanctions programs', 'https://ofac.treasury.gov/sanctions-programs-and-country-information'], ['EU Sanctions Map', 'https://www.sanctionsmap.eu/'], ['UK sanctions list (OFSI/FCDO)', 'https://www.gov.uk/government/collections/uk-sanctions-regimes-under-the-sanctions-act'], ['UN Security Council sanctions', 'https://main.un.org/securitycouncil/en/sanctions/information']];
const rad = x => x * Math.PI / 180;
const gc = (a, b) => { const R = 6371, dl = rad(b.lat - a.lat), dn = rad(b.lon - a.lon); const h = Math.sin(dl / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
function landPath(a, b) { if (a === b) return [a]; const prev = { [a]: null }; const q = [a]; while (q.length) { const x = q.shift(); if (x === b) break; (BY[x].nb || []).forEach(n => { if (BY[n] && !(n in prev)) { prev[n] = x; q.push(n); } }); } if (!(b in prev)) return null; const p = []; for (let x = b; x; x = prev[x]) p.unshift(x); return p; }
const num = v => Number(v) || 0;
const f0 = n => Math.round(n).toLocaleString('en-US');
const link = (txt, url) => { const a = el('a', '', txt); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };

registerTool({
  id: 'route', icon: 'globe2',
  title: ['World Route Cost Estimator', 'বিশ্ব রুট খরচ অনুমান'],
  blurb: ['Pick any country to any country and get an editable cost and time estimate by sea, air, rail and road.', 'যেকোনো দেশ থেকে যেকোনো দেশ বেছে সমুদ্র, আকাশ, রেল ও সড়কে সম্পাদনযোগ্য খরচ ও সময়ের অনুমান।'],
  async render(root) {
    const S = Object.assign({ from: 'CHN', to: 'BGD', kg: 5000, cbm: 20, usd: 'USD', fSea: 1.6, fAir: 1.05, fLand: 1.3, fclBase: 700, fclKm: 0.12, lclBase: 40, lclKm: 0.006, airBase: 1.2, airKm: 0.0005, roadBase: 0.02, roadKm: 0.00008, railBase: 0.015, railKm: 0.00005, airDiv: 167, landDiv: 333 }, await store.get('route_inputs', {}));
    const save = () => store.set('route_inputs', S);
    const wrap = el('div'); await FX.load();
    const warn = el('div', 'card'); warn.style.marginBottom = '12px';
    warn.append(el('div', '', t('This is an ESTIMATE, not a quote. It uses straight-line distance between country centre points, a route factor, and rate assumptions that WE set on ' + ASSUMP_DATE + ' (USD). They are not live market prices and not from any carrier. Real prices depend on carrier, season, fuel, exact ports and addresses, cargo type and rules. Ask carriers or forwarders for quotes.', 'এটি একটি অনুমান, কোটেশন নয়। এখানে দেশের কেন্দ্রবিন্দুর সরলরেখার দূরত্ব, রুট ফ্যাক্টর ও রেটের ধারণা ব্যবহৃত হয়েছে যা আমরা ' + ASSUMP_DATE + '-এ ঠিক করেছি (USD)। এগুলো বাজারের লাইভ দাম নয়, কোনো ক্যারিয়ারের নয়। আসল দাম ক্যারিয়ার, মৌসুম, জ্বালানি, নির্দিষ্ট বন্দর/ঠিকানা, পণ্যের ধরন ও নিয়মের ওপর নির্ভর করে। কোটেশনের জন্য ক্যারিয়ার বা ফরওয়ার্ডারকে জিজ্ঞেস করুন।')));
    wrap.append(warn);
    const g = el('div', 'frow c3');
    const opts = C.map(c => [c.id, c.name]);
    const mkSel = (key, label) => { const d = el('div'); d.append(el('label', '', label)); const s = el('select'); opts.forEach(o => { const op = el('option', '', o[1]); op.value = o[0]; if (o[0] === S[key]) op.selected = true; s.append(op); }); s.onchange = () => { S[key] = s.value; save(); calc(); drawMap(); }; d.append(s); g.append(d); return s; };
    const sf = mkSel('from', t('From country', 'কোন দেশ থেকে')); const st = mkSel('to', t('To country', 'কোন দেশে'));
    const mkNum = (key, label, cls) => { const d = el('div'); d.append(el('label', '', label)); const i = el('input'); i.type = 'number'; i.min = '0'; i.step = 'any'; i.value = S[key]; i.oninput = () => { S[key] = num(i.value); save(); calc(); }; d.append(i); (cls || g).append(d); };
    mkNum('kg', t('Cargo weight (kg)', 'পণ্যের ওজন (কেজি)')); mkNum('cbm', t('Cargo volume (CBM)', 'পণ্যের আয়তন (CBM)'));
    const dc = el('div'); dc.append(el('label', '', t('Show prices in', 'দাম দেখান'))); const cs = el('select'); Object.keys(FX.data.rates).sort().forEach(c => { const o = el('option', '', c); o.value = c; if (c === S.usd) o.selected = true; cs.append(o); }); cs.onchange = () => { S.usd = cs.value; save(); calc(); }; dc.append(cs); g.append(dc);
    wrap.append(g);
    const mapBox = el('div', 'card rtmapwrap'); mapBox.style.cssText = 'margin:12px 0;padding:8px'; wrap.append(mapBox);
    const hint = el('div', 'm', t('Click the map: first click sets From, second sets To. Or use the lists. Hover or tap a country to see its name; large countries are named on the map.', 'ম্যাপে ক্লিক করুন: প্রথম ক্লিকে From, দ্বিতীয় ক্লিকে To। বা তালিকা ব্যবহার করুন। দেশের নাম দেখতে হোভার বা ট্যাপ করুন; বড় দেশগুলোর নাম ম্যাপেই আছে।')); wrap.insertBefore(hint, mapBox);
    let clickN = 0; const NS = 'http://www.w3.org/2000/svg';
    const X = c => (c.lon + 180) * 5, Y = c => (90 - c.lat) * 5 - 50;
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 1800 800'); svg.setAttribute('class', 'rtmap'); svg.style.cssText = 'width:100%;height:auto;display:block'; mapBox.append(svg);
    const paths = {}, nodes = {};
    C.forEach(c => { const d = WORLD_P[c.id]; if (!d) return; const gn = document.createElementNS(NS, 'g'); gn.setAttribute('class', 'cnode'); const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('transform', 'translate(0,-50)'); p.style.cssText = 'fill:var(--line);stroke:var(--panel);stroke-width:.6;cursor:pointer'; const ti = document.createElementNS(NS, 'title'); ti.textContent = c.name; p.append(ti); p.onclick = () => { if (clickN++ % 2 === 0) { S.from = c.id; sf.value = c.id; } else { S.to = c.id; st.value = c.id; } Object.values(nodes).forEach(n => n.classList.remove('seltap')); gn.classList.add('seltap'); save(); calc(); drawMap(); };
      const lb = document.createElementNS(NS, 'text'); lb.setAttribute('class', 'clbl'); lb.setAttribute('x', X(c)); lb.setAttribute('y', Y(c)); lb.textContent = c.name;
      gn.append(p, lb); svg.append(gn); paths[c.id] = p; nodes[c.id] = gn; });
    const CONT = { 'Asia': '#F3DFB9', 'Europe': '#CCE3D2', 'Africa': '#F2C9B4', 'North America': '#C9DCEC', 'South America': '#DAD4EC', 'Oceania': '#F2CDDA', 'Antarctica': '#E4E9EF', 'Seven seas (open ocean)': '#E4E9EF' };
    const line = document.createElementNS(NS, 'line'); line.style.cssText = 'stroke:var(--accent,#14b8a6);stroke-width:3;stroke-dasharray:8 6;pointer-events:none'; svg.append(line);
    const zbar = el('div'); zbar.style.cssText = 'display:flex;gap:8px;align-items:center;margin:0 0 6px';
    const zout = el('span', 'm', ''); let zoom = 0; const ZW = [100, 150, 210];
    const applyZoom = () => { svg.style.width = ZW[zoom] + '%'; svg.classList.toggle('zoomed', zoom > 0); zout.textContent = ZW[zoom] + '%'; };
    const zb = (label, fn, aria) => { const bt = el('button', '', label); bt.type = 'button'; bt.setAttribute('aria-label', aria); bt.style.cssText = 'min-width:44px;min-height:36px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font-size:17px;cursor:pointer'; bt.onclick = fn; zbar.append(bt); return bt; };
    zb('-', () => { zoom = Math.max(0, zoom - 1); applyZoom(); }, t('Zoom out', 'জুম আউট')); zbar.append(zout);
    zb('+', () => { zoom = Math.min(2, zoom + 1); applyZoom(); }, t('Zoom in - all country names show', 'জুম ইন - সব দেশের নাম দেখা যাবে'));
    mapBox.append(zbar);
    const mkBadge = fill => { const g = document.createElementNS(NS, 'g'); g.style.pointerEvents = 'none'; const r = document.createElementNS(NS, 'rect'); r.setAttribute('rx', 8); r.setAttribute('height', 36); r.style.fill = fill; const tx = document.createElementNS(NS, 'text'); tx.style.cssText = 'font:600 23px Inter,system-ui,sans-serif;fill:#fff'; tx.setAttribute('x', 12); tx.setAttribute('y', 25); g.append(r, tx); svg.append(g); return { g, r, tx }; };
    const bF = mkBadge('#0f766e'), bT = mkBadge('#b45309');
    const setBadge = (bd, label, c, dy) => { const txt = label + ': ' + c.name; bd.tx.textContent = txt; const w = txt.length * 12.5 + 24; bd.r.setAttribute('width', w); let x = X(c) - w / 2, y = Y(c) + dy; x = Math.max(4, Math.min(1800 - w - 4, x)); y = Math.max(4, Math.min(800 - 42, y)); bd.g.setAttribute('transform', 'translate(' + x + ',' + y + ')'); };
    function drawMap() { Object.keys(paths).forEach(k => { paths[k].style.fill = k === S.from ? '#14b8a6' : k === S.to ? '#f59e0b' : (CONT[BY[k].cont] || '#E4E9EF'); }); const a = BY[S.from], b = BY[S.to]; line.setAttribute('x1', X(a)); line.setAttribute('y1', Y(a)); line.setAttribute('x2', X(b)); line.setAttribute('y2', Y(b)); line.style.display = a === b ? 'none' : ''; setBadge(bF, t('From', 'থেকে'), a, -54); setBadge(bT, t('To', 'গন্তব্য'), b, 18); }
    const out = el('div'); wrap.append(out);
    const adv = el('details', 'card'); adv.style.marginTop = '12px'; adv.append(el('summary', '', t('Rate assumptions (ours, editable)', 'রেটের ধারণা (আমাদের, সম্পাদনযোগ্য)')));
    const ag = el('div', 'frow c3'); ag.style.marginTop = '8px';
    [['fSea', 'Sea route factor x straight distance'], ['fAir', 'Air route factor'], ['fLand', 'Road/rail route factor'], ['fclBase', '40ft container base USD'], ['fclKm', '40ft container USD per km'], ['lclBase', 'LCL base USD per CBM'], ['lclKm', 'LCL USD per CBM per km'], ['airBase', 'Air base USD per kg'], ['airKm', 'Air USD per kg per km'], ['roadBase', 'Road base USD per kg'], ['roadKm', 'Road USD per kg per km'], ['railBase', 'Rail base USD per kg'], ['railKm', 'Rail USD per kg per km'], ['airDiv', 'Air volumetric divisor (kg per m3)'], ['landDiv', 'Road/rail volumetric (kg per m3)']].forEach(([k, l]) => mkNum(k, l, ag));
    adv.append(ag); wrap.append(adv);
    function calc() {
      out.replaceChildren(); const a = BY[S.from], b = BY[S.to];
      if (a === b) { out.append(el('div', 'empty', t('Pick two different countries.', 'দুটি আলাদা দেশ বেছে নিন।'))); return; }
      const km = gc(a, b); const kg = S.kg, cbm = S.cbm;
      const lp = landPath(a.id, b.id); const landKm = lp ? lp.slice(1).reduce((s, id, i) => s + gc(BY[lp[i]], BY[id]), 0) * S.fLand : 0;
      const rows = []; const flags = [];
      const seaKm = km * S.fSea; const seaOk = true;
      if (a.ll || b.ll) flags.push(t('Sea: ' + (a.ll ? a.name : b.name) + ' has no coast. Sea freight needs a port in a neighbouring country plus a land leg, which is not in this estimate.', 'সমুদ্র: ' + (a.ll ? a.name : b.name) + '-এর উপকূল নেই। প্রতিবেশী দেশের বন্দর ও স্থলপথ লাগবে, যা এই অনুমানে নেই।'));
      const fcl = Math.max(1, Math.ceil(cbm / 67)); const fclCost = fcl * (S.fclBase + S.fclKm * seaKm); const lclCost = Math.max(cbm, kg / 1000) * (S.lclBase + S.lclKm * seaKm);
      const seaDays = [Math.round(seaKm / 650 + 8), Math.round(seaKm / 450 + 16)];
      rows.push(['sea-fcl', t('Sea, full container (40ft x ' + fcl + ')', 'সমুদ্র, পুরো কন্টেইনার (৪০ফু x ' + fcl + ')'), fclCost, seaDays, 'port to port']);
      rows.push(['sea-lcl', t('Sea, shared (LCL)', 'সমুদ্র, শেয়ারড (LCL)'), lclCost, [seaDays[0] + 5, seaDays[1] + 8], 'port to port']);
      const airKg = Math.max(kg, cbm * 1000 / S.airDiv); rows.push(['air', t('Air (chargeable ' + f0(airKg) + ' kg)', 'এয়ার (চার্জেবল ' + f0(airKg) + ' কেজি)'), airKg * (S.airBase + S.airKm * km * S.fAir), [3, 8], 'airport to airport']);
      let landNote = '';
      const blocked = lp && NOROAD.find(x => (x[0] === a.id && x[1] === b.id) || (x[1] === a.id && x[0] === b.id));
      if (!lp) flags.push(t('Road and rail: no land route between these countries on the map (island or separated by sea). Not shown.', 'সড়ক ও রেল: ম্যাপে এই দেশগুলোর মধ্যে স্থলপথ নেই (দ্বীপ বা সমুদ্র দ্বারা বিচ্ছিন্ন)। দেখানো হয়নি।'));
      else {
        const lkg = Math.max(kg, cbm * 1000 / S.landDiv); landNote = lp.map(id => BY[id].name).join(' > ');
        if (lp.length > 3) flags.push(t('Land route crosses ' + (lp.length - 2) + ' other countries (' + landNote + '). Transit, customs and permits at each border can change cost and time a lot.', 'স্থলপথে আরও ' + (lp.length - 2) + 'টি দেশ পার হতে হয় (' + landNote + ')। প্রতি সীমান্তে ট্রানজিট, কাস্টমস ও পারমিট খরচ ও সময় অনেক বদলাতে পারে।'));
        if (blocked) flags.push(t('Road/rail warning: ' + blocked[2], 'সড়ক/রেল সতর্কতা: ' + blocked[2]));
        if (!blocked) { rows.push(['road', t('Road truck/courier (' + f0(lkg) + ' kg chargeable)', 'সড়ক ট্রাক/কুরিয়ার (' + f0(lkg) + ' কেজি)'), lkg * (S.roadBase + S.roadKm * landKm), [Math.round(landKm / 650 + 2 + lp.length), Math.round(landKm / 400 + 4 + 2 * lp.length)], 'door/border based']);
          rows.push(['rail', t('Rail (if a service exists)', 'রেল (সেবা থাকলে)'), lkg * (S.railBase + S.railKm * landKm), [Math.round(landKm / 800 + 5 + lp.length), Math.round(landKm / 450 + 10 + 2 * lp.length)], 'terminal to terminal']);
          flags.push(t('Rail: we only know the countries touch on the map. We have NOT checked whether a freight rail service, matching gauge or open border crossing exists. Confirm with a rail operator.', 'রেল: আমরা শুধু জানি দেশগুলো ম্যাপে লাগোয়া। মালবাহী রেল সেবা, একই গেজ বা খোলা সীমান্ত আছে কিনা যাচাই করিনি। রেল অপারেটরকে জিজ্ঞেস করুন।')); }
      }
      [a, b].forEach(c => { if (WATCH.includes(c.id)) flags.push(t(c.name + ' is on our short watchlist (possible sanctions, conflict or restrictions). The list is from our own notes, is not complete and may be out of date. Check official lists before any shipment.', c.name + ' আমাদের সংক্ষিপ্ত নজরতালিকায় (সম্ভাব্য নিষেধাজ্ঞা, সংঘাত বা বিধিনিষেধ)। তালিকাটি আমাদের নিজস্ব, সম্পূর্ণ নয় ও পুরোনো হতে পারে। চালানের আগে সরকারি তালিকা দেখুন।')); });
      const head = el('div', 'card'); head.style.marginTop = '12px'; head.append(el('h3', '', a.name + '  >  ' + b.name), el('div', 'm', t('Price date: our rate assumptions of ' + ASSUMP_DATE + '; currency rates as of ' + FX.data.date + ' (indicative). ', 'দামের তারিখ: আমাদের রেট ধারণা ' + ASSUMP_DATE + '; মুদ্রার রেট ' + FX.data.date + ' (ইঙ্গিতমূলক)। ') + t('Straight-line distance ', 'সরলরেখার দূরত্ব ') + f0(km) + ' km, ' + t('sea route about ', 'সমুদ্রপথ প্রায় ') + f0(seaKm) + ' km' + (lp ? ', ' + t('land route about ', 'স্থলপথ প্রায় ') + f0(landKm) + ' km' : '')));
      out.append(head);
      const tb = el('table', 'tbl'); const hr = el('tr'); [t('Mode', 'মাধ্যম'), t('Estimate (USD)', 'অনুমান (USD)'), t('In ' + S.usd, S.usd + '-এ'), t('Range (-35% to +50%)', 'পরিসর (-৩৫% থেকে +৫০%)'), t('Transit days (rough)', 'দিন (মোটামুটি)'), t('Scope', 'পরিধি')].forEach(h => hr.append(el('th', '', h))); tb.append(hr);
      rows.forEach(r => { const tr = el('tr'); tr.append(el('th', '', r[1]), el('td', '', f0(r[2])), el('td', '', f0(FX.conv(r[2], 'USD', S.usd)) + ' ' + S.usd), el('td', '', f0(r[2] * 0.65) + ' - ' + f0(r[2] * 1.5)), el('td', '', r[3][0] + ' - ' + r[3][1]), el('td', '', r[4]));
        const td = el('td'); if (r[0] !== 'rail') { const bt = el('button', '', t('Use in Landed Cost', 'ল্যান্ডেড কস্টে ব্যবহার')); bt.style.cssText = 'padding:4px 10px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer'; bt.onclick = async () => { const cur = await store.get('landed_inputs', {}) || {}; const rate = r[0] === 'sea-fcl' ? r[2] / fcl : r[0] === 'sea-lcl' ? r[2] / Math.max(cbm, kg / 1000) : r[2] / (r[0] === 'air' ? airKg : Math.max(kg, cbm * 1000 / S.landDiv)); await store.set('landed_inputs', Object.assign(cur, { mode: r[0], rate: Math.round(rate * 100) / 100, containers: fcl, originCountry: a.name, routeNote: 'route estimate ' + ASSUMP_DATE })); bt.textContent = t('Saved. Open Landed Cost.', 'সংরক্ষিত। ল্যান্ডেড কস্ট খুলুন।'); }; td.append(bt); } tr.append(td); tb.append(tr); });
      const w = el('div'); w.style.overflowX = 'auto'; w.append(tb); const c2 = el('div', 'card'); c2.style.marginTop = '12px'; c2.append(w); out.append(c2);
      const fc = el('div', 'card'); fc.style.marginTop = '12px'; fc.append(el('h3', '', t('Check before you rely on this', 'ভরসা করার আগে যাচাই করুন')));
      const ul = el('ul'); flags.forEach(f => ul.append(el('li', '', f))); ul.append(el('li', '', t('Not included: origin and destination charges, customs, duty, VAT, insurance, fuel and peak surcharges, dangerous-goods or temperature-control fees, restricted or prohibited goods rules.', 'অন্তর্ভুক্ত নয়: উৎস ও গন্তব্যের চার্জ, কাস্টমস, শুল্ক, ভ্যাট, বীমা, জ্বালানি ও পিক সারচার্জ, বিপজ্জনক বা তাপমাত্রা-নিয়ন্ত্রিত পণ্যের ফি, নিষিদ্ধ পণ্যের নিয়ম।'))); fc.append(ul);
      const lk = el('div', 'm'); lk.append(document.createTextNode(t('Official lists: ', 'সরকারি তালিকা: '))); LINKS.forEach(x => { lk.append(link(x[0], x[1]), document.createTextNode('  ')); }); fc.append(lk); out.append(fc);
      const src = el('div', 'm', t('Country outlines and centre points: Natural Earth (public domain). Land borders are read from shared outline points, so a few river or small-state borders may be missing or extra. Disputed areas follow Natural Earth and imply no position by us.', 'দেশের রূপরেখা ও কেন্দ্রবিন্দু: Natural Earth (পাবলিক ডোমেইন)। স্থল সীমান্ত রূপরেখার সাধারণ বিন্দু থেকে নেওয়া, তাই কিছু নদী বা ছোট দেশের সীমান্ত বাদ বা বাড়তি থাকতে পারে। বিতর্কিত এলাকা Natural Earth অনুসরণ করে, আমাদের কোনো অবস্থান বোঝায় না।')); src.style.marginTop = '8px'; out.append(src);
    }
    drawMap(); calc(); onLangChange(() => { calc(); drawMap(); }); root.append(wrap);
    requestAnimationFrame(() => { C.forEach(c => { const p = paths[c.id]; if (!p) return; try { const bb = p.getBBox(); if (bb.width * bb.height >= 4200) nodes[c.id].querySelector('.clbl').classList.add('big'); } catch (e) {} }); });
  }
});
})();
