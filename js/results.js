/* Download results as Excel (.xlsx), PDF and Word (.docx). All files are made on the device with our own code, no library, nothing is sent anywhere. */
'use strict';
(function () {
const BRAND = 'Global SCM Guide', URLTXT = (window.SITE && window.SITE.host) || location.host, COPY = '\u00a9 2026 Global SCM Guide. All rights reserved.';
const NOTE = 'Estimate for information only. Not a quote, not customs, legal, tax or professional advice. Rates and rules are our own assumptions or public figures and can be out of date. Check with carriers, customs and authorities before you decide.';
const IDS = ['landed', 'route', 'cbm', 'loadplan', 'pallet', 'truckload', 'ldm', 'tripcost', 'freight', 'compare', 'demurrage', 'inventory', 'fx', 'cutoff', 'units'];
const pad2 = n => String(n).padStart(2, '0');
const stamp = () => { const d = new Date(), o = -d.getTimezoneOffset(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ' (UTC' + (o >= 0 ? '+' : '-') + pad2(Math.floor(Math.abs(o) / 60)) + ':' + pad2(Math.abs(o) % 60) + ')'; };
const dstr = () => stamp().slice(0, 10);
const clean = s => (s || '').replace(/\s+/g, ' ').trim();
/* ---- 1. read what is on screen ---- */
function visible(e) { return !(e.hidden || e.closest('[hidden]') || (e.offsetParent === null && getComputedStyle(e).position !== 'fixed')); }
function collect(root) {
  const items = [];
  const BLOCK = 'DIV,P,TABLE,UL,OL,H1,H2,H3,H4,SELECT,INPUT,TEXTAREA,BUTTON,SVG,LABEL';
  const labelFor = el => { const p = el.parentElement; let l = p && p.querySelector(':scope > label'); if (l) return clean(l.textContent); const le = el.closest('.line-edit'); if (le) { const b = le.querySelector('.lbl b'); if (b) return clean(b.textContent); } if (el.closest('label')) return clean(el.closest('label').textContent); let s = el.previousElementSibling; while (s) { if (s.tagName === 'LABEL' || s.tagName === 'SPAN' || s.tagName === 'B') return clean(s.textContent); s = s.previousElementSibling; } return el.getAttribute('aria-label') || el.placeholder || ''; };
  const walk = el => {
    if (el.nodeType !== 1) return; const tag = el.tagName;
    if (/^(SCRIPT|STYLE|svg|SVG|BUTTON|CANVAS|NOSCRIPT)$/.test(tag) || el.classList.contains('printonly') || el.classList.contains('btnrow') || el.classList.contains('dlbtn') || el.id === 'resBar') return;
    if (!visible(el)) return;
    if (/^H[1-4]$/.test(tag)) { const x = clean(el.textContent); if (x) items.push({ k: 'h', t: x }); return; }
    if (tag === 'SELECT') { const o = el.options[el.selectedIndex]; items.push({ k: 'f', i: 1, l: labelFor(el), v: o ? clean(o.textContent) : '', n: '' }); return; }
    if (tag === 'INPUT' || tag === 'TEXTAREA') { if (/^(button|checkbox|radio|file|range)$/.test(el.type)) { if (el.type === 'checkbox') items.push({ k: 'f', i: 1, l: labelFor(el), v: el.checked ? 'yes' : 'no', n: '' }); return; } const le = el.closest('.line-edit'); const sp = le && le.querySelector('.lbl span'); items.push({ k: 'f', i: 1, l: labelFor(el), v: el.value, n: sp ? clean(sp.textContent) : '' }); return; }
    if (tag === 'TABLE') { const rows = []; el.querySelectorAll('tr').forEach(tr => { if (!visible(tr)) return; const r = [...tr.children].map(c => clean(c.textContent)); if (r.some(Boolean)) rows.push(r); }); if (rows.length) items.push({ k: 't', rows }); return; }
    if (tag === 'LABEL') return;
    if (el.classList.contains('line-edit')) { const b = el.querySelector('.lbl b'), sp = el.querySelector('.lbl span'), inp = el.querySelector('input,select'), tot = el.querySelector('.tot'); items.push({ k: 'f', g: el.dataset.grp || '', l: b ? clean(b.textContent) : '', v: inp ? inp.value : (tot ? clean(tot.textContent) : ''), n: sp ? clean(sp.textContent) : '' }); return; }
    if (el.classList.contains('kv') && el.children.length === 2) { items.push({ k: 'f', l: clean(el.children[0].textContent), v: clean(el.children[1].textContent), n: '' }); return; }
    if (el.classList.contains('big')) { const lastI = items[items.length - 1]; if (lastI && lastI.k === 'x') { items.pop(); items.push({ k: 'f', l: lastI.t, v: clean(el.textContent), n: '' }); } else items.push({ k: 'x', t: clean(el.textContent) }); return; }
    const kids = [...el.children]; const hasBlock = kids.some(c => BLOCK.includes(c.tagName.toUpperCase()) || c.querySelector('input,select,table,h2,h3,h4'));
    if (!hasBlock) { let x; const vis = kids.filter(visible); if (vis.length === 2 && !vis.some(c => c.children.length)) x = clean(vis[0].textContent) + ': ' + clean(vis[1].textContent); else x = clean(el.textContent); if (x.length > 2 && !/^(Download|Print|Reset|\+ Add)/.test(x)) items.push({ k: 'x', t: x }); return; }
    kids.forEach(walk);
  };
  walk(root);
  const out = []; let last = ''; items.forEach(i => { const key = JSON.stringify(i); if (key === last) return; last = key; out.push(i); }); return out;
}/* ---- document details (typed by the user, kept only on this device) ---- */
const DKEY = 'scm_doc_details';
const DFIELDS = [['company', 'Company name', 'কোম্পানির নাম'], ['client', 'Client / buyer name', 'ক্লায়েন্ট / ক্রেতার নাম'], ['supplier', 'Supplier / origin', 'সরবরাহকারী / উৎস'], ['product', 'Product / description', 'পণ্য / বিবরণ'], ['lc', 'LC number', 'এলসি নম্বর'], ['po', 'PO number', 'পিও নম্বর'], ['inv', 'Invoice / reference no.', 'ইনভয়েস / রেফারেন্স নং'], ['ship', 'Shipment / consignment ref', 'শিপমেন্ট / কনসাইনমেন্ট রেফ'], ['by', 'Prepared by', 'প্রস্তুতকারক'], ['date', 'Date', 'তারিখ']];
let DET = {}; try { DET = JSON.parse(localStorage.getItem(DKEY) || '{}') || {}; } catch (e) { DET = {}; }
const saveDet = () => { try { localStorage.setItem(DKEY, JSON.stringify(DET)); } catch (e) { /* private mode: keep in memory only */ } };
/* ---- 1b. turn what was read into document blocks ---- */
const DOCT = { landed: ['Landed Cost Statement', 'ল্যান্ডেড কস্ট স্টেটমেন্ট'], route: ['Route and Transit Estimate', 'রুট ও ট্রানজিট অনুমান'], cbm: ['Cargo Volume (CBM) Calculation Sheet', 'কার্গো ভলিউম (CBM) হিসাব শিট'], loadplan: ['Container Load Plan', 'কন্টেইনার লোড প্ল্যান'], pallet: ['Pallet Loading Plan', 'প্যালেট লোডিং প্ল্যান'], truckload: ['Truck Load Plan', 'ট্রাক লোড প্ল্যান'], ldm: ['Loading Metres Calculation', 'লোডিং মিটার হিসাব'], tripcost: ['Trip Cost Sheet', 'ট্রিপ খরচ শিট'], freight: ['Freight Cost Estimate', 'ফ্রেইট খরচ অনুমান'], compare: ['Quotation Comparison Statement', 'কোটেশন তুলনা স্টেটমেন্ট'], demurrage: ['Demurrage and Detention Estimate', 'ডেমারেজ ও ডিটেনশন অনুমান'], inventory: ['Inventory Planning Sheet', 'ইনভেন্টরি প্ল্যানিং শিট'], fx: ['Currency Conversion Sheet', 'মুদ্রা রূপান্তর শিট'], cutoff: ['Shipping Cut-off Schedule', 'শিপিং কাট-অফ সময়সূচি'] };
const pn = v => { const s = String(v == null ? '' : v).trim().replace(/,(?=\d{3}(\D|$))/g, ''); return /^-?\d+(\.\d+)?$/.test(s) && s.length < 15 ? { n: parseFloat(s), d: (s.split('.')[1] || '').length } : null; };
const fmtN = (v, dec) => { const p = pn(v); if (!p) return String(v); const d = dec === 2 ? 2 : Math.min(p.d, 3); return p.n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); };
const TOTRE = /^(total|landed cost|trip cost|price at|grand)/i;
function details() { const r = []; DFIELDS.forEach(([k, e, b]) => { const v = clean(DET[k]); if (v) r.push({ s: '', c: [t(e, b), v] }); }); return r; }
function matrix(run) {
  if (run.length < 6 || !run.every(f => f.i)) return null; const cnt = {}; run.forEach(f => { cnt[f.l] = (cnt[f.l] || 0) + 1; }); const first = (run.find(f => cnt[f.l] > 1) || run[0]).l; const idx = []; run.forEach((f, i) => { if (f.l === first) idx.push(i); }); if (idx.length < 2 || idx.length > 8) return null;
  const pre = run.slice(0, idx[0]); const groups = idx.map((s, k) => run.slice(s, k + 1 < idx.length ? idx[k + 1] : run.length)); const len = groups[0].length; if (!groups.every(g => g.length === len)) return null;
  const used = groups.filter(g => clean(g[0].v)); if (used.length < 2) return null;
  const out = []; if (pre.length) out.push({ k: 'tab', kv: 1, cols: null, rows: pre.map(f => ({ s: '', c: [f.l, f.v] })), num: [1] });
  out.push({ k: 'tab', kv: 0, cols: [t('Item', 'বিষয়')].concat(used.map(g => g[0].v)), rows: groups[0].slice(1).map((f, r) => ({ s: '', c: [f.l].concat(used.map(g => g[r + 1].v)) })), num: used.map((_, i) => i + 1) });
  return out;
}
function blocks(m) {
  const B = []; const T = (e, b) => t(e, b);
  const dr = details(); if (dr.length) { B.push({ k: 'h', t: T('Document details', 'ডকুমেন্টের তথ্য') }); B.push({ k: 'tab', kv: 1, cols: null, rows: dr, txt: 1 }); }
  const tabOf = (fs, title) => { const hasN = fs.some(f => f.n); return { k: 'tab', kv: hasN ? 0 : 1, cols: hasN ? [T('Item', 'বিষয়'), T('Value', 'মান'), T('Basis / note', 'ভিত্তি / নোট')] : null, rows: fs.map(f => ({ s: TOTRE.test(f.l) ? 'T' : '', c: hasN ? [f.l, f.v, f.n] : [f.l, f.v] })), num: [1] }; };
  const items = m.items;
  if (m.id === 'landed' && items.some(i => i.g)) {
    const inputs = items.filter(i => i.k === 'f' && i.i), lines = items.filter(i => i.k === 'f' && i.g), outs = items.filter(i => i.k === 'f' && !i.i && !i.g);
    B.push({ k: 'h', t: T('Shipment particulars and rate inputs', 'শিপমেন্টের বিবরণ ও রেট ইনপুট') }); B.push(tabOf(inputs.filter(f => f.v !== ''), ''));
    const rows = []; const sec = x => rows.push({ s: 'S', c: [x, '', ''] }); const add = l => rows.push({ s: '', c: [l.l, l.v, l.n] });
    const sum = ls => ls.reduce((a, l) => a + ((pn(l.v) || { n: 0 }).n), 0); const sub = (x, ls) => rows.push({ s: 'B', c: [x, fmtN(String(sum(ls).toFixed(2)), 2), ''] });
    const g = k => lines.filter(l => l.g === k), ship = lines.filter(l => !['goods', 'sub', 'tax', 'dest', 'custom'].includes(l.g)), dest = lines.filter(l => l.g === 'dest' || l.g === 'custom'), tax = g('tax');
    sec(T('A. Goods', 'ক. পণ্য')); g('goods').forEach(add);
    sec(T('B. Origin charges, international freight and insurance', 'খ. মূল দেশের খরচ, আন্তর্জাতিক ফ্রেইট ও বীমা')); ship.forEach(add); sub(T('Subtotal B', 'সাবটোটাল খ'), ship);
    g('sub').forEach(l => rows.push({ s: 'B', c: [l.l, l.v, l.n] }));
    sec(T('C. Customs duties and taxes', 'গ. কাস্টমস শুল্ক ও কর')); tax.forEach(add); sub(T('Subtotal C', 'সাবটোটাল গ'), tax);
    sec(T('D. Destination and other charges', 'ঘ. গন্তব্য ও অন্যান্য খরচ')); dest.forEach(add); sub(T('Subtotal D', 'সাবটোটাল ঘ'), dest);
    if (outs[0]) rows.push({ s: 'T', c: [T('TOTAL LANDED COST (A + B + C + D)', 'মোট ল্যান্ডেড কস্ট (ক + খ + গ + ঘ)'), outs[0].v, ''] });
    outs.slice(1).forEach(o => rows.push({ s: '', c: [o.l, o.v, o.n] }));
    B.push({ k: 'h', brk: 1, t: T('Cost statement', 'খরচের স্টেটমেন্ট') }); B.push({ k: 'p', t: T('All amounts are in the single currency you used in the calculator. Subtotals B, C and D are added from the lines above.', 'সব অঙ্ক ক্যালকুলেটরে আপনার ব্যবহৃত একই কারেন্সিতে। সাবটোটাল খ, গ, ঘ উপরের লাইনগুলো যোগ করে।') });
    B.push({ k: 'tab', kv: 0, cols: [T('Description', 'বিবরণ'), T('Amount', 'অঙ্ক'), T('Basis / how it is worked out', 'ভিত্তি / কীভাবে হিসাব')], rows, num: [1], dec: 2 });
    items.filter(i => i.k === 'x' && i.t.length > 60 && !/^Estimates and reference/.test(i.t)).forEach(x => { B.push({ k: 'h', t: T('Basis of calculation', 'হিসাবের ভিত্তি') }); B.push({ k: 'p', t: x.t }); });
  } else {
    let run = [];
    const flush = () => { if (!run.length) return; const allIn = run.every(f => f.i); const last = B[B.length - 1]; if (!(last && last.k === 'h' && !last.used)) B.push({ k: 'h', t: allIn ? T('Inputs and assumptions', 'ইনপুট ও ধারণা') : T('Results', 'ফলাফল') }); const tabs = matrix(run); if (tabs) tabs.forEach(x => B.push(x)); else B.push(tabOf(run, '')); run = []; };
    items.forEach(i => {
      if (i.k === 'f') { if (run.length && !!run[0].i !== !!i.i) flush(); run.push(i); return; } flush();
      if (i.k === 'h') B.push({ k: 'h', t: i.t });
      else if (i.k === 't') { const hdr = i.rows[0], n = Math.max(...i.rows.map(r => r.length)); const body = i.rows.slice(1); const num = []; for (let c = 0; c < n; c++) { const col = body.map(r => r[c]).filter(Boolean); if (col.length && col.filter(x => pn(x) || /^[-+]?[\d,]*\.?\d+\s*%$/.test(x)).length * 2 > col.length) num.push(c); } B.push({ k: 'tab', kv: 0, cols: Array.from({ length: n }, (_, c) => hdr[c] || ''), rows: body.map(r => ({ s: /^total/i.test(r[0] || '') ? 'T' : '', c: Array.from({ length: n }, (_, c) => r[c] || '') })), num }); }
      else if (!/^Estimates and reference|^An estimate for|^Estimate for/.test(i.t) || i.t.length > 200) B.push({ k: 'p', t: i.t });
    }); flush();
  }
  return B;
}
function model() {
  const content = document.getElementById('content'); const title = document.getElementById('pageTitle').textContent; const id = location.hash.replace('#/', '') || 'results';
  let items = collect(content).filter(i => !(i.k === 'x' && /^Global SCM Guide \||^Estimate for information/.test(i.t)));
  const merged = []; items.forEach(i => { const lastI = merged[merged.length - 1]; if (i.k === 'x' && i.t.length < 90 && /^(Total|Lowest|Highest)\b/i.test(i.t) && lastI && lastI.k === 'f' && !lastI.i && !lastI.n) lastI.n = i.t; else merged.push(i); }); items = merged;
  let seen = false; items = items.filter(i => { if (i.k !== 'x') seen = true; return seen; });
  const m = { title, items, id, when: stamp(), docTitle: DOCT[id] ? t(DOCT[id][0], DOCT[id][1]) : title };
  m.blocks = blocks(m); m.wide = m.blocks.some(b => b.k === 'tab' && ((b.cols && b.cols.length >= 3) || (b.rows[0] && b.rows[0].c.length >= 3))); return m;
}
const widthsOf = (tab, total, min) => { const n = tab.rows.reduce((a, r) => Math.max(a, r.c.length), tab.cols ? tab.cols.length : 0); const w = []; for (let c = 0; c < n; c++) { let L = tab.cols && tab.cols[c] ? String(tab.cols[c]).length : 4; tab.rows.forEach(r => { const x = r.c[c]; if (x) L = Math.max(L, Math.min(c === 0 ? 38 : 30, String(x).length)); }); w.push(Math.max(L, 8)); } const s = w.reduce((a, b) => a + b, 0); return w.map(x => Math.max(min || 0, Math.floor(x / s * total))); };
const disp = (tab, v, ci) => (tab.num && tab.num.includes(ci) && pn(v)) ? fmtN(v, tab.dec) : String(v == null ? '' : v);
const pairUp = tab => { const r = tab.rows, out = []; for (let i = 0; i < r.length; i += 2) out.push({ s: '', c: [r[i].c[0], r[i].c[1], r[i + 1] ? r[i + 1].c[0] : '', r[i + 1] ? r[i + 1].c[1] : ''] }); return out; };
const FOOT = COPY + ' | ' + URLTXT;
const CRCT = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRCT[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zip(files) {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0; const le = (n, b) => { const a = new Uint8Array(b); for (let i = 0; i < b; i++) a[i] = (n >>> (8 * i)) & 255; return a; };
  const push = u => { parts.push(u); off += u.length; };
  files.forEach(f => { const nm = enc.encode(f[0]), data = enc.encode(f[1]), crc = crc32(data), o = off;
    push(le(0x04034b50, 4)); push(le(20, 2)); push(le(0x0800, 2)); push(le(0, 2)); push(le(0, 2)); push(le(0x21, 2)); push(le(crc, 4)); push(le(data.length, 4)); push(le(data.length, 4)); push(le(nm.length, 2)); push(le(0, 2)); push(nm); push(data);
    cen.push([nm, crc, data.length, o]); });
  const cs = off; cen.forEach(c => { push(le(0x02014b50, 4)); push(le(20, 2)); push(le(20, 2)); push(le(0x0800, 2)); push(le(0, 2)); push(le(0, 2)); push(le(0x21, 2)); push(le(c[1], 4)); push(le(c[2], 4)); push(le(c[2], 4)); push(le(c[0].length, 2)); push(le(0, 2)); push(le(0, 2)); push(le(0, 2)); push(le(0, 2)); push(le(0, 4)); push(le(c[3], 4)); push(c[0]); });
  const cl = off - cs; push(le(0x06054b50, 4)); push(le(0, 2)); push(le(0, 2)); push(le(cen.length, 2)); push(le(cen.length, 2)); push(le(cl, 4)); push(le(cs, 4)); push(le(0, 2));
  return parts;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
const colName = i => String.fromCharCode(65 + i);
/* ---- 3. Excel ---- *//* ---- 3. Excel ---- */
function xlsx(m) {
  const fonts = ['<font><sz val="11"/><name val="Calibri"/></font>', '<font><b/><sz val="11"/><name val="Calibri"/></font>', '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>', '<font><b/><sz val="18"/><color rgb="FF0F766E"/><name val="Calibri"/></font>', '<font><sz val="9"/><color rgb="FF64748B"/><name val="Calibri"/></font>', '<font><b/><sz val="12"/><color rgb="FF0F766E"/><name val="Calibri"/></font>', '<font><b/><sz val="12"/><name val="Calibri"/></font>', '<font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>'];
  const fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>', '<fill><patternFill patternType="solid"><fgColor rgb="FF0F766E"/></patternFill></fill>', '<fill><patternFill patternType="solid"><fgColor rgb="FFE6F2F0"/></patternFill></fill>', '<fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/></patternFill></fill>'];
  const ln = (s, c) => '<' + s + ' style="thin"><color rgb="' + c + '"/></' + s + '>';
  const borders = ['<border><left/><right/><top/><bottom/><diagonal/></border>', '<border>' + ln('left', 'FFCBD5E1') + ln('right', 'FFCBD5E1') + ln('top', 'FFCBD5E1') + ln('bottom', 'FFCBD5E1') + '<diagonal/></border>', '<border>' + ln('left', 'FFCBD5E1') + ln('right', 'FFCBD5E1') + '<top style="medium"><color rgb="FF0F766E"/></top><bottom style="double"><color rgb="FF0F766E"/></bottom><diagonal/></border>', '<border><left/><right/><top/><bottom style="medium"><color rgb="FF0F766E"/></bottom><diagonal/></border>'];
  const xfs = [], xmap = {};
  const sty = o => { o = Object.assign({ f: 0, fl: 0, b: 0, nf: 0, h: '', wrap: 1, v: 'top' }, o); const k = JSON.stringify(o); if (xmap[k] === undefined) { xmap[k] = xfs.length; xfs.push('<xf numFmtId="' + o.nf + '" fontId="' + o.f + '" fillId="' + o.fl + '" borderId="' + o.b + '" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment' + (o.h ? ' horizontal="' + o.h + '"' : '') + ' vertical="' + o.v + '"' + (o.wrap ? ' wrapText="1"' : '') + '/></xf>'); } return xmap[k]; };
  sty({ wrap: 0 });
  const blocks = m.blocks; const tabs = blocks.filter(b => b.k === 'tab').map(b => (b.kv && !b.cols && b.rows.every(r => r.c.length === 2)) ? Object.assign({}, b, { rows: pairUp(b), pair: 1 }) : b);
  blocks.forEach((b, i) => { if (b.k === 'tab') blocks[i] = tabs[blocks.slice(0, i).filter(x => x.k === 'tab').length]; });
  const nC = Math.max(4, ...tabs.map(b => b.rows.reduce((a, r) => Math.max(a, r.c.length), b.cols ? b.cols.length : 0)));
  const caps = [50, 34, 55, 30, 30, 30, 30, 30]; const widths = []; for (let c = 0; c < nC; c++) { let L = 14; tabs.forEach(b => { if (b.cols && b.cols[c]) L = Math.max(L, Math.min(caps[c] || 30, b.cols[c].length + 3)); b.rows.forEach(r => { if (r.s !== 'S' && r.c[c]) L = Math.max(L, Math.min(caps[c] || 30, String(r.c[c]).length + 2)); }); }); widths.push(L); }
  const totalW = widths.reduce((a, b) => a + b, 0);
  const R = [], merges = [], brks = []; const lines = (txt, w) => Math.max(1, Math.ceil(String(txt || '').length / (w * 1.0)));
  const full = (txt, o, ht) => { const r = R.length + 1; const cells = []; for (let c = 0; c < nC; c++) cells.push({ c, v: c ? '' : txt, s: sty(o) }); R.push({ cells, ht: ht || Math.max(15, lines(txt, totalW) * 15 + 2) }); if (nC > 1) merges.push('A' + r + ':' + colName(nC - 1) + r); };
  full(BRAND + '  |  ' + URLTXT, { f: 7, fl: 2, v: 'center', wrap: 0 }, 26); full(m.docTitle, { f: 3, v: 'center', wrap: 0 }, 30); full(t('Made ', 'তৈরি ') + m.when, { f: 4, wrap: 0 }, 14); R.push({ cells: [], ht: 8 });
  blocks.forEach(b => {
    if (b.k === 'h') { if (b.brk) brks.push(R.length); R.push({ cells: [], ht: 6 }); full(b.t, { f: 5, b: 3, v: 'center', wrap: 0 }, 20); return; }
    if (b.k === 'p') { full(b.t, {}); return; }
    const num = b.num || [], n = nC;
    const span3 = (b.cols ? b.cols.length : b.rows[0].c.length) === 3 && nC === 4;
    if (b.cols) { const r = R.length + 1; const hc = b.cols.map((x, c) => ({ c, v: x, s: sty({ f: 2, fl: 2, b: 1, v: 'center', h: num.includes(c) ? 'right' : '' }) })); if (span3) { hc.push({ c: 3, v: '', s: hc[2].s }); merges.push('C' + r + ':D' + r); } R.push({ cells: hc, ht: 20 }); }
    b.rows.forEach(row => {
      const r = R.length + 1;
      if (row.s === 'S') { const cells = []; for (let c = 0; c < nC; c++) cells.push({ c, v: c ? '' : row.c[0], s: sty({ f: 1, fl: 3, b: 1, wrap: 0 }) }); R.push({ cells, ht: 18 }); merges.push('A' + r + ':' + colName(nC - 1) + r); return; }
      const base = row.s === 'T' ? { f: 6, fl: 3, b: 2, v: 'center' } : row.s === 'B' ? { f: 1, fl: 4, b: 1 } : { b: 1 };
      let ht = 15; const cells = row.c.map((x, c) => {
        const p = (!b.txt && !b.pair && num.includes(c)) ? pn(x) : null; const o = Object.assign({}, base);
        if (b.kv && !b.cols && c % 2 === 0) { o.f = 1; o.fl = 4; }
        if (p) { o.nf = b.dec === 2 ? 4 : p.d === 0 ? 3 : p.d === 1 ? 164 : p.d === 2 ? 4 : 165; o.h = 'right'; return { c, v: x, num: p.n, s: sty(o) }; }
        if (num.includes(c) && /%$/.test(String(x))) o.h = 'right';
        ht = Math.max(ht, lines(x, widths[c] || 20) * 15 + 2); return { c, v: x, s: sty(o) };
      }); if (span3) { cells.push({ c: 3, v: '', s: cells[2].s }); merges.push('C' + r + ':D' + r); }
      R.push({ cells, ht: row.s === 'T' ? Math.max(22, ht) : ht });
    });
    R.push({ cells: [], ht: 6 });
  });
  R.push({ cells: [], ht: 8 }); full(t('Notes and disclaimer', 'নোট ও দাবিত্যাগ'), { f: 5, b: 3, v: 'center', wrap: 0 }, 20); full(NOTE, {}); full(t('Values are the fields and results shown on screen when you pressed download. Formulas are described in the basis column, not stored as live spreadsheet formulas. The details above were typed by the user on their own device.', 'ডাউনলোডের সময় স্ক্রিনে দেখানো ঘর ও ফলাফল এখানে আছে। সূত্র "ভিত্তি" কলামে বর্ণিত, লাইভ ফর্মুলা নয়। উপরের তথ্য ব্যবহারকারী নিজের ডিভাইসে লিখেছেন।'), { f: 4 }); full(FOOT + ' | ' + t('Made ', 'তৈরি ') + m.when, { f: 4, wrap: 0 }, 14);
  let rows = ''; R.forEach((r, ri) => { rows += '<row r="' + (ri + 1) + '" ht="' + r.ht + '" customHeight="1">' + r.cells.map(c => { const ref = colName(c.c) + (ri + 1); if (c.num !== undefined) return '<c r="' + ref + '" s="' + c.s + '"><v>' + c.num + '</v></c>'; if (c.v === '' || c.v === undefined) return '<c r="' + ref + '" s="' + c.s + '"/>'; return '<c r="' + ref + '" s="' + c.s + '" t="inlineStr"><is><t xml:space="preserve">' + esc(c.v) + '</t></is></c>'; }).join('') + '</row>'; });
  const sname = esc(m.docTitle.replace(/[\\\/?*\[\]:]/g, ' ').slice(0, 31));
  const sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>' + widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols><sheetData>' + rows + '</sheetData>' + (merges.length ? '<mergeCells count="' + merges.length + '">' + merges.map(x => '<mergeCell ref="' + x + '"/>').join('') + '</mergeCells>' : '') + '<printOptions horizontalCentered="1"/><pageMargins left="0.5" right="0.5" top="0.6" bottom="0.7" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/><headerFooter><oddFooter>' + esc('&L' + COPY + '&C' + URLTXT + ' | ' + m.when + '&RPage &P of &N') + '</oddFooter></headerFooter>' + (brks.length ? '<rowBreaks count="' + brks.length + '" manualBreakCount="' + brks.length + '">' + brks.map(n => '<brk id="' + n + '" max="16383" man="1"/>').join('') + '</rowBreaks>' : '') + '</worksheet>';
  const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0.0"/><numFmt numFmtId="165" formatCode="#,##0.000"/></numFmts><fonts count="' + fonts.length + '">' + fonts.join('') + '</fonts><fills count="' + fills.length + '">' + fills.join('') + '</fills><borders count="' + borders.length + '">' + borders.join('') + '</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + xfs.length + '">' + xfs.join('') + '</cellXfs></styleSheet>';
  return zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + sname + '" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">\'' + sname + '\'!$1:$3</definedName></definedNames></workbook>'],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', styles], ['xl/worksheets/sheet1.xml', sheet]]);
}
/* ---- 4. Word ---- */
function docx(m) {
  const land = m.wide, PW = land ? 14400 : 9500;
  const run = (t, o) => '<w:r><w:rPr>' + (o.b ? '<w:b/>' : '') + (o.c ? '<w:color w:val="' + o.c + '"/>' : '') + '<w:sz w:val="' + (o.z || 20) + '"/></w:rPr><w:t xml:space="preserve">' + esc(t) + '</w:t></w:r>';
  const p = (t, o) => { o = o || {}; return '<w:p><w:pPr>' + (o.pb ? '<w:pageBreakBefore/>' : '') + (o.shd ? '<w:shd w:val="clear" w:color="auto" w:fill="' + o.shd + '"/>' : '') + (o.bb ? '<w:pBdr><w:bottom w:val="single" w:sz="8" w:space="2" w:color="0F766E"/></w:pBdr>' : '') + '<w:spacing w:before="' + (o.sp || 0) + '" w:after="' + (o.af === undefined ? 60 : o.af) + '"/>' + (o.jc ? '<w:jc w:val="' + o.jc + '"/>' : '') + '</w:pPr>' + run(t, o) + '</w:p>'; };
  const tc = (txt, w, o) => '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + (o.span ? '<w:gridSpan w:val="' + o.span + '"/>' : '') + (o.bt ? '<w:tcBorders><w:top w:val="single" w:sz="12" w:color="0F766E"/><w:bottom w:val="double" w:sz="6" w:color="0F766E"/></w:tcBorders>' : '') + (o.fill ? '<w:shd w:val="clear" w:color="auto" w:fill="' + o.fill + '"/>' : '') + '<w:vAlign w:val="center"/></w:tcPr>' + p(txt, { b: o.b, c: o.c, z: o.z || 19, jc: o.jc, af: 20 }) + '</w:tc>';
  const tbl = b => {
    let rows = b.rows, cols = b.cols; const pair = b.kv && !cols && rows.every(r => r.c.length === 2);
    if (pair) rows = pairUp(b);
    const tab = { cols, rows, num: b.num, dec: b.dec }; const n = Math.max(cols ? cols.length : 0, ...rows.map(r => r.c.length)); const W = pair ? [Math.floor(PW * .24), Math.floor(PW * .26), Math.floor(PW * .24), Math.floor(PW * .26)] : widthsOf(tab, PW, 900);
    const num = pair ? [] : (b.num || []);
    let x = '<w:tbl><w:tblPr><w:tblW w:w="' + PW + '" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(s => '<w:' + s + ' w:val="single" w:sz="4" w:color="CBD5E1"/>').join('') + '</w:tblBorders><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + W.map(w => '<w:gridCol w:w="' + w + '"/>').join('') + '</w:tblGrid>';
    if (cols) x += '<w:tr><w:trPr><w:cantSplit/><w:tblHeader/></w:trPr>' + cols.map((c, i) => tc(c, W[i], { b: 1, c: 'FFFFFF', fill: '0F766E', jc: num.includes(i) ? 'right' : '' })).join('') + '</w:tr>';
    rows.forEach(r => {
      if (r.s === 'S') { x += '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + tc(r.c[0], PW, { b: 1, fill: 'E6F2F0', span: n }) + '</w:tr>'; return; }
      x += '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + Array.from({ length: n }, (_, i) => { const v = r.c[i] || ''; const o = { jc: num.includes(i) ? 'right' : '' }; if (r.s === 'T') { o.b = 1; o.fill = 'E6F2F0'; o.bt = 1; o.z = 22; } else if (r.s === 'B') { o.b = 1; o.fill = 'F1F5F9'; } else if (pair && i % 2 === 0) { o.b = 1; o.fill = 'F1F5F9'; } else if (b.kv && !cols && i === 0) { o.b = 1; o.fill = 'F1F5F9'; } return tc(b.txt ? v : disp({ num, dec: b.dec }, v, i), W[i], o); }).join('') + '</w:tr>';
    });
    return x + '</w:tbl>' + p('', { z: 8, af: 80 });
  };
  let body = p(BRAND + '  |  ' + URLTXT, { b: 1, z: 28, c: 'FFFFFF', shd: '0F766E', af: 120 }) + p(m.docTitle, { b: 1, z: 40, c: '0F766E', af: 20 }) + p(t('Made ', 'তৈরি ') + m.when, { z: 18, c: '64748B', af: 120 });
  m.blocks.forEach(b => { if (b.k === 'h') body += p(b.t, { pb: b.brk, b: 1, z: 26, sp: 160, c: '0F766E', bb: 1 }); else if (b.k === 'p') body += p(b.t, { z: 19 }); else body += tbl(b); });
  body += p(t('Notes and disclaimer', 'নোট ও দাবিত্যাগ'), { b: 1, z: 26, sp: 200, c: '0F766E', bb: 1 }) + p(NOTE, { z: 19 }) + p(t('Values are the fields and results shown on screen when you pressed download. The details above were typed by the user on their own device.', 'ডাউনলোডের সময় স্ক্রিনে দেখানো ঘর ও ফলাফল এখানে আছে। উপরের তথ্য ব্যবহারকারী নিজের ডিভাইসে লিখেছেন।'), { z: 18, c: '64748B' });
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const footer = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ' + NS + '><w:p><w:pPr><w:pBdr><w:top w:val="single" w:sz="4" w:space="4" w:color="0F766E"/></w:pBdr></w:pPr>' + run(FOOT + '  |  ' + m.when + '  |  ' + t('Page ', 'পৃষ্ঠা '), { z: 16, c: '0F766E' }) + '<w:r><w:rPr><w:sz w:val="16"/><w:color w:val="0F766E"/></w:rPr><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr><w:sz w:val="16"/></w:rPr><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:rPr><w:sz w:val="16"/></w:rPr><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr><w:sz w:val="16"/></w:rPr><w:t>1</w:t></w:r><w:r><w:rPr><w:sz w:val="16"/></w:rPr><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>';
  return zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
    ['word/_rels/document.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdF" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/></Relationships>'],
    ['word/footer1.xml', footer],
    ['word/document.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ' + NS + '><w:body>' + body + '<w:sectPr><w:footerReference w:type="default" r:id="rIdF"/>' + (land ? '<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>' : '<w:pgSz w:w="11906" w:h="16838"/>') + '<w:pgMar w:top="900" w:right="1200" w:bottom="1000" w:left="1200" w:header="500" w:footer="500" w:gutter="0"/></w:sectPr></w:body></w:document>']]);
}
/* ---- 5. PDF (pages drawn on canvas, then embedded as images, so Bangla text also works; text in the PDF is not selectable) ---- */
function pdf(m) {
  const land = m.wide, W = land ? 1754 : 1240, H = land ? 1240 : 1754, M = 70, TW = W - 2 * M, pages = []; let cv, c, y;
  const F = (px, b) => (b ? 'bold ' : '') + px + 'px sans-serif';
  const newPage = () => { cv = document.createElement('canvas'); cv.width = W; cv.height = H; c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#0f766e'; c.fillRect(0, 0, W, 84); c.fillStyle = '#fff'; c.font = F(34, 1); c.textAlign = 'left'; c.fillText(BRAND, M, 54); c.font = F(22); c.textAlign = 'right'; c.fillText(URLTXT, W - M, 52); c.textAlign = 'left'; c.fillStyle = '#0f172a'; y = 134; pages.push(cv); };
  const foot = (i, n) => { const x = pages[i].getContext('2d'); x.strokeStyle = '#0f766e'; x.lineWidth = 2; x.beginPath(); x.moveTo(M, H - 66); x.lineTo(W - M, H - 66); x.stroke(); x.fillStyle = '#0f766e'; x.font = F(17); x.textAlign = 'left'; x.fillText(FOOT + '  |  ' + m.docTitle + '  |  ' + m.when, M, H - 36); x.textAlign = 'right'; x.fillText(t('Page ', 'পৃষ্ঠা ') + (i + 1) + ' / ' + n, W - M, H - 36); };
  const wrap = (txt, w, font) => { c.font = font; const out = []; let cur = ''; String(txt).split(/\s+/).forEach(wd => { const s = cur ? cur + ' ' + wd : wd; if (c.measureText(s).width > w && cur) { out.push(cur); cur = wd; } else cur = s; }); if (cur) out.push(cur); return out.length ? out : ['']; };
  const need = h => { if (y + h > H - 90) { newPage(); return true; } return false; };
  const para = (txt, font, color, lh, w) => { wrap(txt, w || TW, font).forEach(l => { need(lh); c.font = font; c.fillStyle = color; c.fillText(l, M, y); y += lh; }); };
  newPage(); para(m.docTitle, F(46, 1), '#0f766e', 58); para(t('Made ', 'তৈরি ') + m.when, F(21), '#64748b', 32); y += 6;
  const row = (cells, widths, o) => {
    o = o || {}; const fs = o.z || 21; const ls = cells.map((x, i) => wrap(x, widths[i] - 20, F(fs, o.b || (o.lab && o.lab(i)))));
    const lh = fs + 8, h = Math.max(...ls.map(a => a.length)) * lh + 14; const brk = need(h);
    const fill = o.fill; if (fill) { c.fillStyle = fill; c.fillRect(M, y - 24, TW, h); }
    c.strokeStyle = '#cbd5e1'; c.lineWidth = 1; c.strokeRect(M, y - 24, TW, h); if (o.top) { c.strokeStyle = '#0f766e'; c.lineWidth = 3; c.beginPath(); c.moveTo(M, y - 24); c.lineTo(M + TW, y - 24); c.moveTo(M, y - 24 + h); c.lineTo(M + TW, y - 24 + h); c.stroke(); }
    let x = M; ls.forEach((a, i) => { const bold = o.b || (o.lab && o.lab(i)); if (o.lab && o.lab(i) && !fill) { c.fillStyle = '#f1f5f9'; c.fillRect(x, y - 24, widths[i], h); c.strokeStyle = '#cbd5e1'; c.lineWidth = 1; c.strokeRect(x, y - 24, widths[i], h); } c.fillStyle = o.color || '#0f172a'; c.font = F(fs, bold); a.forEach((l, k) => { if (o.right && o.right.includes(i)) { c.textAlign = 'right'; c.fillText(l, x + widths[i] - 10, y + k * lh); c.textAlign = 'left'; } else c.fillText(l, x + 10, y + k * lh); }); x += widths[i]; if (i < ls.length - 1) { c.strokeStyle = '#cbd5e1'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y - 24); c.lineTo(x, y - 24 + h); c.stroke(); } });
    y += h; return brk;
  };
  const drawTab = b => {
    let rows = b.rows, cols = b.cols; const pair = b.kv && !cols && rows.every(r => r.c.length === 2); if (pair) rows = pairUp(b);
    const n = Math.max(cols ? cols.length : 0, ...rows.map(r => r.c.length)); const Wd = pair ? [TW * .22, TW * .28, TW * .22, TW * .28] : widthsOf({ cols, rows }, TW, 110); const sc = TW / Wd.reduce((a, q) => a + q, 0); const wd = Wd.map(q => q * sc); const num = pair ? [] : (b.num || []);
    const hdr = () => { if (cols) row(cols, wd, { b: 1, fill: '#0f766e', color: '#fff', right: num }); };
    need(80); hdr();
    rows.forEach(r => {
      if (r.s === 'S') { need(50); c.fillStyle = '#e6f2f0'; c.fillRect(M, y - 24, TW, 44); c.strokeStyle = '#cbd5e1'; c.strokeRect(M, y - 24, TW, 44); c.fillStyle = '#0f172a'; c.font = F(22, 1); c.fillText(r.c[0], M + 10, y + 4); y += 44; return; }
      const cells = Array.from({ length: n }, (_, i) => b.txt ? (r.c[i] || '') : disp({ num, dec: b.dec }, r.c[i] || '', i));
      const o = { right: num }; if (r.s === 'T') { o.b = 1; o.fill = '#e6f2f0'; o.top = 1; o.z = 24; } else if (r.s === 'B') { o.b = 1; o.fill = '#f1f5f9'; } else if (pair || (b.kv && !cols)) o.lab = i => i % 2 === 0;
      const saveY = y; const est = 60; if (y + est > H - 90) { newPage(); hdr(); } row(cells, wd, o);
    }); y += 18;
  };
  m.blocks.forEach(b => { if (b.k === 'h') { if (b.brk) newPage(); y += 12; need(170); para(b.t, F(28, 1), '#0f766e', 38); c.strokeStyle = '#0f766e'; c.lineWidth = 2; c.beginPath(); c.moveTo(M, y - 24); c.lineTo(W - M, y - 24); c.stroke(); y += 8; } else if (b.k === 'p') { para(b.t, F(21), '#334155', 30); y += 8; } else drawTab(b); });
  y += 14; need(220); para(t('Notes and disclaimer', 'নোট ও দাবিত্যাগ'), F(28, 1), '#0f766e', 38); c.strokeStyle = '#0f766e'; c.lineWidth = 2; c.beginPath(); c.moveTo(M, y - 24); c.lineTo(W - M, y - 24); c.stroke(); y += 8; para(NOTE, F(20), '#334155', 28); para(t('Values are the fields and results shown on screen when you pressed download. The details above were typed by the user on their own device.', 'ডাউনলোডের সময় স্ক্রিনে দেখানো ঘর ও ফলাফল এখানে আছে। উপরের তথ্য ব্যবহারকারী নিজের ডিভাইসে লিখেছেন।'), F(20), '#64748b', 28);
  pages.forEach((_, i) => foot(i, pages.length));
  const imgs = pages.map(p => { const b = atob(p.toDataURL('image/jpeg', 0.9).split(',')[1]); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; });
  const enc = s => new TextEncoder().encode(s), parts = [], offs = []; let len = 0; const push = u => { parts.push(u); len += u.length; }; const obj = (n, b) => { offs[n] = len; push(enc(n + ' 0 obj\n')); b.forEach(x => push(typeof x === 'string' ? enc(x) : x)); push(enc('\nendobj\n')); };
  const np = imgs.length, pw = land ? 842 : 595, ph = land ? 595 : 842; push(enc('%PDF-1.4\n'));
  obj(1, ['<< /Type /Catalog /Pages 2 0 R >>']); obj(2, ['<< /Type /Pages /Kids [' + imgs.map((_, i) => (3 + i * 3) + ' 0 R').join(' ') + '] /Count ' + np + ' >>']);
  imgs.forEach((u, i) => { const b = 3 + i * 3; obj(b, ['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 ' + (b + 1) + ' 0 R >> >> /Contents ' + (b + 2) + ' 0 R >>']); obj(b + 1, ['<< /Type /XObject /Subtype /Image /Width ' + W + ' /Height ' + H + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + u.length + ' >>\nstream\n', u, '\nendstream']); const cs = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q'; obj(b + 2, ['<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream']); });
  const total = 3 + np * 3, xr = len; let x = 'xref\n0 ' + total + '\n0000000000 65535 f \n'; for (let i = 1; i < total; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
  push(enc(x + 'trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF'));
  return parts;
}
function save(parts, mime, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(parts, { type: mime })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
window.SCMResults = { collect, model, xlsx, docx, pdf };
function addBar(content) {
  const id = location.hash.replace('#/', ''); const old = document.getElementById('resBar'); if (old) old.remove(); if (!IDS.includes(id)) return;
  const wrap = document.createElement('div'); wrap.id = 'resBar'; wrap.className = 'card'; wrap.style.cssText = 'margin:0 0 12px;padding:10px 14px';
  const bar = document.createElement('div'); bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center';
  const lab = document.createElement('b'); lab.textContent = t('Download results:', 'ফলাফল ডাউনলোড:'); bar.append(lab);
  [['Excel (.xlsx)', 'xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['PDF', 'pdf', 'application/pdf'], ['Word (.docx)', 'docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']].forEach(([l, ext, mime]) => {
    const b = document.createElement('button'); b.className = 'pill'; b.textContent = l; b.onclick = () => { try { const m = model(); const parts = ext === 'xlsx' ? xlsx(m) : ext === 'docx' ? docx(m) : pdf(m); save(parts, mime, 'scm-guide-' + m.id + '-' + dstr() + '.' + ext); } catch (e) { b.textContent = t('Failed on this browser', 'এই ব্রাউজারে হয়নি'); } }; bar.append(b); });
  const n = document.createElement('span'); n.className = 'm'; n.textContent = t('Made on your device, in a document layout. Inputs, results and the estimate-only notice are included.', 'আপনার ডিভাইসেই ডকুমেন্ট ফরম্যাটে তৈরি। ইনপুট, ফলাফল ও "শুধু অনুমান" নোটিশ থাকে।'); bar.append(n);
  const det = document.createElement('details'); det.style.marginTop = '8px'; const sm = document.createElement('summary'); sm.textContent = t('Optional: add document details (company, client, LC / PO numbers...)', 'ঐচ্ছিক: ডকুমেন্টের তথ্য যোগ করুন (কোম্পানি, ক্লায়েন্ট, এলসি / পিও নম্বর...)'); sm.style.cursor = 'pointer'; det.append(sm);
  const g = document.createElement('div'); g.className = 'grid c3'; g.style.marginTop = '8px';
  DFIELDS.forEach(([k, e, b]) => { const w = document.createElement('div'); const l = document.createElement('label'); l.textContent = t(e, b); const i = document.createElement('input'); i.value = DET[k] || ''; i.maxLength = 120; if (k === 'date') i.placeholder = dstr(); i.oninput = () => { DET[k] = i.value; saveDet(); }; w.append(l, i); g.append(w); });
  const nt = document.createElement('div'); nt.className = 'm'; nt.style.marginTop = '6px'; nt.textContent = t('You type these yourself. They stay on this device (saved in your browser only), are never sent anywhere, and appear in the file only where filled.', 'এগুলো আপনি নিজে লেখেন। শুধু এই ডিভাইসে (ব্রাউজারে) থাকে, কোথাও পাঠানো হয় না, এবং ফাইলে শুধু পূরণ করা ঘরগুলো আসে।');
  det.append(g, nt); wrap.append(bar, det);
  const first = content.querySelector('.printonly'); if (first && first.nextSibling) first.after(wrap); else content.prepend(wrap);
}
const prev = window.initExport; window.initExport = function (content) { if (prev) prev(content); addBar(content); };
})();
