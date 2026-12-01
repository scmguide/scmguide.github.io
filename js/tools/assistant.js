/* SCM Assistant (free version). Runs entirely in the browser: no AI model, no server, no key, nothing sent anywhere.
   It understands a fixed set of supply-chain jobs, does the arithmetic with shown formulas, asks guided questions,
   and says "I cannot do that" for the rest. */
'use strict';
(function () {
const NUM = '(\\d[\\d,]*(?:\\.\\d+)?)'; const n = x => parseFloat(String(x).replace(/,/g, ''));
const fmt = (x, d = 2) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const toM = (v, u) => { u = (u || 'cm').toLowerCase(); return u === 'mm' ? v / 1000 : u === 'm' ? v : (u.startsWith('in')) ? v * 0.0254 : v / 100; };

/* ---- skills: each returns {title, lines[], links[]} or null ---- */
function skillCbm(q) {
  const d = q.match(new RegExp(NUM + '\\s*[x×*]\\s*' + NUM + '\\s*[x×*]\\s*' + NUM + '\\s*(cm|mm|m|inch|inches|in)?\\b', 'i'));
  const c = q.match(new RegExp(NUM + '\\s*(?:cartons?|ctns?|boxes|packages|pallets?)\\b', 'i'));
  if (!d || !c) return null;
  const u = d[4]; const l = toM(n(d[1]), u), w = toM(n(d[2]), u), h = toM(n(d[3]), u), N = n(c[1]);
  const per = l * w * h, tot = per * N; const kg = q.match(new RegExp(NUM + '\\s*kgs?\\b', 'i'));
  const lines = ['Per carton: ' + fmt(l, 3) + ' m x ' + fmt(w, 3) + ' m x ' + fmt(h, 3) + ' m = ' + fmt(per, 4) + ' CBM', 'Total: ' + fmt(N, 0) + ' x ' + fmt(per, 4) + ' = ' + fmt(tot, 3) + ' CBM'];
  if (kg) lines.push('Weight (if ' + kg[1] + ' kg is per carton): ' + fmt(n(kg[1]) * N, 1) + ' kg');
  lines.push('Rough fit, volume only: 20 ft about ' + fmt(tot / 33 * 100, 0) + '% of a nominal 33 CBM; 40 ft about ' + fmt(tot / 67 * 100, 0) + '% of a nominal 67 CBM. Real fit depends on stacking, pallets and weight limits, which I do not model.');
  return { title: 'CBM calculation', lines, links: [['Open the CBM calculator', '#/cbm']] };
}
function skillReorder(q) {
  if (!/reorder|re-order|safety stock/i.test(q)) return null;
  const dem = q.match(new RegExp('(?:demand|usage|sell\\w*)[^\\d]{0,15}' + NUM + '\\s*(?:units?|pcs)?\\s*(?:/|per)\\s*day', 'i')) || q.match(new RegExp(NUM + '\\s*(?:units?|pcs)?\\s*(?:/|per)\\s*day', 'i'));
  const lt = q.match(new RegExp('lead\\s*time[^\\d]{0,10}' + NUM + '\\s*days?', 'i')) || q.match(new RegExp(NUM + '\\s*days?\\s*lead', 'i'));
  const ss = q.match(new RegExp('safety\\s*stock[^\\d]{0,10}' + NUM, 'i'));
  if (!dem || !lt) return { title: 'Reorder point', lines: ['Reorder point = daily demand x lead time (days) + safety stock.', 'Tell me, for example: "reorder point demand 40 per day lead time 12 days safety stock 100".'], links: [['Open the reorder tool', '#/reorder']] };
  const D = n(dem[1]), L = n(lt[1]), S = ss ? n(ss[1]) : 0;
  return { title: 'Reorder point', lines: [fmt(D, 0) + ' x ' + fmt(L, 0) + ' + ' + fmt(S, 0) + ' = ' + fmt(D * L + S, 0) + ' units', 'Reorder when stock on hand and on order falls to this level. Safety stock is your input; I do not estimate it.'], links: [['Open the reorder tool', '#/reorder']] };
}
function skillCountry(q) {
  const CT = window.COUNTRYTAX || {}; const key = Object.keys(CT).find(k => new RegExp('\\b' + CT[k].name + '\\b', 'i').test(q) || (k.length === 2 && new RegExp('\\b' + k + '\\b').test(q) && /vat|gst|tax|duty|import|official/i.test(q)));
  if (!/vat|gst|tax|duty|import|customs|official/i.test(q)) return null;
  if (!key) { const names = Object.values(CT).map(c => c.name).join(', '); return { title: 'Official country data', lines: ['I hold sourced import tax notes only for: ' + names + '. For any other country I have no official data held: enter your own rate in the Landed Cost tool.'], links: [['Open Landed Cost', '#/landed']] }; }
  const c = CT[key]; const lines = ['Read on ' + c.read + '.'];
  if (c.vat && c.vat.rate != null) lines.push(c.vatLabel + ' ' + c.vat.rate + '%  (source: ' + c.vat.src + ')'); else lines.push('No official ' + (c.vatLabel || 'VAT') + ' rate held.');
  if (c.base && c.base.text) lines.push('Tax base: ' + c.base.text + '  (source: ' + c.base.src + ')');
  (c.facts || []).slice(0, 3).forEach(f => lines.push(f.text + '  (source: ' + f.src + ')'));
  lines.push('Duty by HS code is not held: look it up on the official tariff and enter it.');
  return { title: c.name + ': official data held', lines, links: [['Open Landed Cost for ' + c.name, '#/landed']] };
}

/* ---- guided Incoterm chooser ---- */
const INCO = {
  EXW: 'You make goods available at your premises. The buyer arranges almost everything, including export clearance. Simplest for you, riskiest for the buyer.',
  FCA: 'You hand goods, export-cleared, to the buyer\'s carrier at a named place. Works for any mode, including containers.',
  FAS: 'Sea only: goods placed beside the ship. Rare for containers.',
  FOB: 'Sea only: goods are loaded on the ship, export-cleared. Common for bulk and break-bulk; for containers FCA is usually the better fit.',
  CPT: 'You pay main carriage to a named place; risk passes at first handover to the carrier. Any mode.',
  CIP: 'Like CPT, and you also insure (higher cover than CIF by default). Any mode.',
  CFR: 'Sea only: you pay sea freight to the destination port; risk passes on loading.',
  CIF: 'Sea only: like CFR plus minimum insurance for the buyer.',
  DAP: 'You deliver to the named place, ready for unloading; the buyer clears import and pays duty and tax.',
  DPU: 'Like DAP, but you also unload at the place.',
  DDP: 'You deliver cleared for import and pay duty and tax. Maximum seller burden; check you can legally clear imports there.'
};
function recommend(a) {
  if (a.clear === 'seller-import') return ['DDP', 'DDP fits because you want to deliver duty and tax paid.'];
  if (a.carriage === 'buyer') return a.exp === 'buyer' ? ['EXW', 'The buyer handles everything from your door, including export clearance.'] : [a.mode === 'sea-bulk' ? 'FOB' : 'FCA', 'You clear export and hand over; the buyer pays the main carriage.'];
  if (a.carriage === 'seller') {
    if (a.dest === 'door') return [a.unload === 'yes' ? 'DPU' : 'DAP', 'You pay transport all the way to the named place; the buyer clears import.'];
    if (a.mode === 'sea-bulk') return [a.ins === 'yes' ? 'CIF' : 'CFR', 'You pay sea freight to the destination port' + (a.ins === 'yes' ? ' and insure.' : '.')];
    return [a.ins === 'yes' ? 'CIP' : 'CPT', 'You pay main carriage to a named place' + (a.ins === 'yes' ? ' and insure.' : '.')];
  }
  return null;
}
function incotermFlow(out) {
  const a = {}; out.replaceChildren();
  const steps = [
    ['mode', 'How will the goods mainly travel?', [['sea-bulk', 'Sea, bulk or break-bulk (not containers)'], ['container-any', 'Container, air, road or rail']]],
    ['carriage', 'Who pays the main transport?', [['buyer', 'The buyer'], ['seller', 'I (the seller)']]],
    ['exp', 'Who clears the goods for export?', [['seller', 'I do'], ['buyer', 'The buyer']], s => a.carriage === 'buyer'],
    ['dest', 'Where does your responsibility end?', [['port', 'Port or terminal at destination'], ['door', 'The buyer\'s named address']], s => a.carriage === 'seller'],
    ['unload', 'Will you also unload at that address?', [['no', 'No'], ['yes', 'Yes']], s => a.carriage === 'seller' && a.dest === 'door'],
    ['ins', 'Will you insure the goods for the buyer?', [['no', 'No'], ['yes', 'Yes']], s => a.carriage === 'seller' && a.dest === 'port'],
    ['clear', 'Do you also want to clear import and pay duty and tax?', [['no', 'No'], ['seller-import', 'Yes']], s => a.carriage === 'seller' && a.dest === 'door']
  ];
  let i = 0;
  const next = () => {
    while (i < steps.length && steps[i][3] && !steps[i][3]()) i++;
    out.replaceChildren();
    if (i >= steps.length) { const r = recommend(a); const card = document.createElement('div'); card.className = 'notebox'; card.setAttribute('role', 'status');
      card.innerHTML = '<b></b><p></p><p></p>'; const [code, why] = r || ['?', 'I could not decide.']; card.children[0].textContent = 'Suggested: ' + code + ' (Incoterms 2020)'; card.children[1].textContent = why + ' ' + (INCO[code] || ''); card.children[2].textContent = 'This is a starting point, not legal advice. Always name the place (for example "FCA Shenzhen warehouse") and agree it in the contract.';
      const again = document.createElement('button'); again.className = 'btn'; again.type = 'button'; again.textContent = 'Start again'; again.onclick = () => { Object.keys(a).forEach(k => delete a[k]); i = 0; next(); };
      const lk = document.createElement('a'); lk.href = '#/incoterms'; lk.textContent = 'Open the Incoterms table'; lk.style.marginLeft = '12px'; out.append(card, again, lk); return; }
    const [k, qtxt, opts] = steps[i]; const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', qtxt);
    const h = document.createElement('p'); h.textContent = qtxt; h.style.fontWeight = '600'; g.append(h);
    opts.forEach(([v, lbl]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = lbl; b.style.marginRight = '8px'; b.onclick = () => { a[k] = v; i++; next(); }; g.append(b); });
    out.append(g);
  };
  next();
}


function skillGlossary(q) {
  if (typeof TERMS === 'undefined') return null;
  const m = q.match(/(?:what(?:'s| is| does)|define|meaning of|explain|what do you mean by)\s+(?:an?\s+|the\s+)?(.{2,60}?)\s*(?:\?|mean\??|stand for\??)?$/i);
  const key = (m ? m[1] : q).toLowerCase().replace(/[?.!]+$/, '').trim(); if (key.length < 2) return null;
  const hit = TERMS.filter(g => { const t = g.term.toLowerCase(); const ab = (t.match(/\(([^)]+)\)/) || [])[1]; const base = t.replace(/\s*\([^)]*\)/, '').trim(); return key === t || key === base || (ab && key === ab.toLowerCase()); });
  if (!hit.length && !m) return null;
  const found = hit.length ? hit : TERMS.filter(g => g.term.toLowerCase().includes(key)).slice(0, 3);
  if (!found.length) return null;
  return { title: 'Glossary', lines: found.map(g => g.term + ': ' + g.en), links: [['Open the glossary', '#/glossary']] };
}
function skillEta(q) {
  const d = q.match(/(\d{4})-(\d{2})-(\d{2})/); const tr = q.match(new RegExp('(?:transit|takes?|in)\\s*(?:time)?[^\\d]{0,8}' + NUM + '\\s*days?', 'i')) || q.match(new RegExp(NUM + '\\s*days?\\s*(?:transit|voyage|sailing)', 'i'));
  if (!/eta|arriv|transit|sailing|voyage/i.test(q) || !d || !tr) return null;
  const dt = new Date(Date.UTC(+d[1], +d[2] - 1, +d[3])); dt.setUTCDate(dt.getUTCDate() + Math.round(n(tr[1])));
  const wk = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dt.getUTCDay()];
  return { title: 'Estimated arrival', lines: [d[0] + ' + ' + tr[1] + ' days = ' + dt.toISOString().slice(0, 10) + ' (' + wk + ')', 'Calendar days only. Port delays, transhipment, cut-offs and customs clearance time are not included.'], links: [['Open Demurrage and free-time tool', '#/demurrage']] };
}
function skillDocs(q) {
  if (!/(document|paperwork|checklist|what do i need)/i.test(q) || !/(import|export|ship|clear|customs)/i.test(q)) return null;
  const imp = /import/i.test(q) || !/export/i.test(q);
  const L = imp ? ['Commercial invoice (seller to buyer)', 'Packing list', 'Transport document: bill of lading (sea) or air waybill', 'Import declaration filed with the destination customs (usually by a licensed broker)', 'Certificate of origin, only if you claim a preferential rate', 'Insurance certificate, if the Incoterm or your policy needs it', 'Permits or licences for regulated goods (food, chemicals, electronics, medicines and others)'] :
    ['Commercial invoice', 'Packing list', 'Booking confirmation and shipping instructions to the carrier or forwarder', 'Export declaration filed with the origin customs', 'Export licence, only for controlled goods', 'Certificate of origin or other certificates the buyer asks for', 'Bill of lading or air waybill issued by the carrier'];
  return { title: (imp ? 'Typical import' : 'Typical export') + ' documents', lines: L.concat(['This is a general list. Exact requirements depend on the country and the goods: confirm on the official customs site. For Bangladesh, sourced notes are in Country Resources.']), links: [['Open Country Resources', '#/country'], ['Open the Import/Export checklist', '#/checklist']] };
}
let hsLoading = null;
function loadHs() { if (typeof HS_CODES !== 'undefined') return Promise.resolve(); if (!hsLoading) hsLoading = new Promise(r => { const s = document.createElement('script'); s.src = 'js/data/hs.js'; s.onload = r; s.onerror = r; document.head.append(s); }); return hsLoading; }
async function skillHs(q) {
  if (!/\bhs\b|hs code|harmoni[sz]ed|tariff (?:code|heading)/i.test(q)) return null;
  await loadHs(); if (typeof HS_CODES === 'undefined') return { title: 'HS code', lines: ['The HS data did not load. Try the HS lookup tool.'], links: [['Open HS lookup', '#/hslookup']] };
  const stop = new Set(['hs', 'code', 'codes', 'for', 'the', 'of', 'what', 'is', 'find', 'a', 'an', 'harmonized', 'harmonised', 'tariff', 'heading', 'number', 'whats', 'my', 'to', 'and', 'in']);
  const nz = x => x.toLowerCase().replace(/t[- ]shirts?/g, 'tshirt'); const words = nz(q).split(/[^a-z]+/).filter(w => w.length > 2 && !stop.has(w)); if (!words.length) return { title: 'HS code', lines: ['Tell me the product, for example "HS code for cotton t-shirts".'], links: [['Open HS lookup', '#/hslookup']] };
  const sc = HS_CODES.map(([c, d]) => { const dl = nz(d); let k = 0; words.forEach(w => { if (new RegExp('\\b' + w + '(s|es)?\\b').test(dl)) k += 2; else if (dl.includes(w)) k += 1; }); return [k, c, d]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0] || a[1].localeCompare(b[1])).slice(0, 5);
  if (!sc.length) return { title: 'HS code', lines: ['No close match in the HS 2022 list. Try other words or the HS lookup tool.'], links: [['Open HS lookup', '#/hslookup']] };
  return { title: 'HS 2022 candidates (text match only)', lines: sc.map(x => x[1].slice(0, 4) + '.' + x[1].slice(4) + '  ' + x[2]).concat(['These are word matches in the WCO HS 2022 list, not a classification ruling. National tariff lines (8 to 10 digits) and duty rates differ by country and are not held here: check the official tariff.']), links: [['Open HS lookup with official tariff links', '#/hslookup']] };
}
async function answer(q, out) {
  out.replaceChildren();
  const s = [skillCbm, skillReorder, skillEta, skillDocs, skillCountry].map(f => f(q)).filter(Boolean);
  if (!s.length) { const h = await skillHs(q); if (h) s.push(h); }
  if (!s.length) { const g = skillGlossary(q); if (g) s.push(g); }
  if (/incoterm|fob|cif|exw|ddp|dap|fca|who pays|shipping terms/i.test(q) && /which|choose|pick|recommend|should|best/i.test(q)) { const d = document.createElement('div'); incotermFlow(d); out.append(d); return; }
  if (/landed/i.test(q) && !s.length) s.push({ title: 'Landed cost', lines: ['Landed cost = goods + freight + insurance + duty + taxes + local charges. The tool is route-based: you pick origin, destination, ports, Incoterm and mode.', 'Tip: paste your invoice or packing-list text into the box on the Landed Cost page and check each value before applying.'], links: [['Open Landed Cost', '#/landed']] });
  if (!s.length) { const m = document.createElement('div'); m.className = 'notebox'; m.textContent = 'I cannot answer that myself. I handle: CBM from carton sizes, reorder point, which Incoterm to choose (guided), glossary meanings, HS code candidates, typical import/export documents, arrival date from transit days, and what official import-tax data this site holds for a country. I do not guess rates or give legal advice. You can search the site instead.';
    const a = document.createElement('a'); a.href = '#/ask'; a.textContent = 'Search the site'; a.onclick = () => { window.SCMAskQ = q; }; a.style.display = 'inline-block'; a.style.marginTop = '8px'; m.append(document.createElement('br'), a); out.append(m); return; }
  s.forEach(r => { const c = document.createElement('div'); c.className = 'notebox'; c.style.marginBottom = '10px'; const h = document.createElement('b'); h.textContent = r.title; c.append(h); r.lines.forEach(L => { const p = document.createElement('p'); p.textContent = L; c.append(p); }); r.links.forEach(([tx, u]) => { const a = document.createElement('a'); a.href = u; a.textContent = tx; c.append(a); }); out.append(c); });
}

registerTool({ id: 'assistant', icon: 'search', title: ['SCM Assistant', 'SCM সহকারী'], blurb: ['Ask in plain words: CBM, reorder point, Incoterm choice, official import-tax data held. Runs in your browser.', ''], async render(root) {
  const w = el('div'); w.append(el('p','m','A free assistant that works only on jobs it can do correctly. It shows its formulas and sources, runs in your browser, and sends nothing anywhere.'));
  const b = el('div', 'pgbody'); const form = el('form'); form.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
  const inp = document.createElement('input'); inp.type = 'text'; inp.id = 'asstQ'; inp.maxLength = 400; inp.style.cssText = 'flex:1;min-width:240px'; inp.placeholder = 'e.g. 150 cartons 60x40x35 cm, 18 kg each';
  const lab = el('label', '', 'Your request'); lab.htmlFor = 'asstQ'; lab.style.cssText = 'flex-basis:100%;margin:0';
  const go = el('button', 'btn p', 'Ask'); go.type = 'submit'; form.append(lab, inp, go);
  const ex = el('div', 'm'); ex.style.margin = '8px 0'; ex.append('Try: ');
  ['What is demurrage?', 'HS code for cotton t-shirts', 'Documents needed to import', 'ETA departing 2026-12-10 transit 28 days', '150 cartons 60x40x35 cm, 18 kg each', 'reorder point demand 40 per day lead time 12 days safety stock 100', 'Which Incoterm should I choose?', 'What VAT does Singapore charge on imports?'].forEach(x => { const bt = el('button', 'btn', x); bt.type = 'button'; bt.style.cssText = 'margin:2px 6px 2px 0;font-size:13px'; bt.onclick = () => { inp.value = x; answer(x, out); }; ex.append(bt); });
  const out = el('div'); out.setAttribute('aria-live', 'polite');
  form.onsubmit = e => { e.preventDefault(); if (inp.value.trim()) answer(inp.value.trim(), out); };
  b.append(form, ex, out, el('div', 'notebox', 'Honest limits: this is a rule-based helper, not an AI model. It cannot read documents it does not understand, will not invent rates, and its results are estimates to check, not advice.')); b.lastChild.style.marginTop = '16px';
  w.append(b); root.append(w); } });
})();
