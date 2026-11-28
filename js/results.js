/* Download results as Excel (.xlsx), PDF and Word (.docx). All files are made on the device with our own code, no library, nothing is sent anywhere. */
'use strict';
(function () {
const BRAND = 'SCM Guide', URLTXT = 'scmguide.github.io', COPY = '\u00a9 2026 SCM Guide. All rights reserved.';
const NOTE = 'Estimate for information only. Not a quote, not customs, legal, tax or professional advice. Rates and rules are our own assumptions or public figures and can be out of date. Check with carriers, customs and authorities before you decide.';
const IDS = ['landed', 'route', 'cbm', 'loadplan', 'pallet', 'truckload', 'ldm', 'tripcost', 'freight', 'compare', 'demurrage', 'inventory', 'fx', 'cutoff'];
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
    if (tag === 'SELECT') { const o = el.options[el.selectedIndex]; items.push({ k: 'f', l: labelFor(el), v: o ? clean(o.textContent) : '', n: '' }); return; }
    if (tag === 'INPUT' || tag === 'TEXTAREA') { if (/^(button|checkbox|radio|file|range)$/.test(el.type)) { if (el.type === 'checkbox') items.push({ k: 'f', l: labelFor(el), v: el.checked ? 'yes' : 'no', n: '' }); return; } const le = el.closest('.line-edit'); const sp = le && le.querySelector('.lbl span'); items.push({ k: 'f', l: labelFor(el), v: el.value, n: sp ? clean(sp.textContent) : '' }); return; }
    if (tag === 'TABLE') { const rows = []; el.querySelectorAll('tr').forEach(tr => { if (!visible(tr)) return; const r = [...tr.children].map(c => clean(c.textContent)); if (r.some(Boolean)) rows.push(r); }); if (rows.length) items.push({ k: 't', rows }); return; }
    if (tag === 'LABEL') return;
    if (el.classList.contains('line-edit')) { const b = el.querySelector('.lbl b'), sp = el.querySelector('.lbl span'), inp = el.querySelector('input,select'), tot = el.querySelector('.tot'); items.push({ k: 'f', l: b ? clean(b.textContent) : '', v: inp ? inp.value : (tot ? clean(tot.textContent) : ''), n: sp ? clean(sp.textContent) : '' }); return; }
    if (el.classList.contains('kv') && el.children.length === 2) { items.push({ k: 'f', l: clean(el.children[0].textContent), v: clean(el.children[1].textContent), n: '' }); return; }
    if (el.classList.contains('big')) { const lastI = items[items.length - 1]; if (lastI && lastI.k === 'x') { items.pop(); items.push({ k: 'f', l: lastI.t, v: clean(el.textContent), n: '' }); } else items.push({ k: 'x', t: clean(el.textContent) }); return; }
    const kids = [...el.children]; const hasBlock = kids.some(c => BLOCK.includes(c.tagName.toUpperCase()) || c.querySelector('input,select,table,h2,h3,h4'));
    if (!hasBlock) { let x; const vis = kids.filter(visible); if (vis.length === 2 && !vis.some(c => c.children.length)) x = clean(vis[0].textContent) + ': ' + clean(vis[1].textContent); else x = clean(el.textContent); if (x.length > 2 && !/^(Download|Print|Reset|\+ Add)/.test(x)) items.push({ k: 'x', t: x }); return; }
    kids.forEach(walk);
  };
  walk(root);
  const out = []; let last = ''; items.forEach(i => { const key = JSON.stringify(i); if (key === last) return; last = key; out.push(i); }); return out;
}
function model() {
  const content = document.getElementById('content'); const title = document.getElementById('pageTitle').textContent;
  const items = collect(content).filter(i => !(i.k === 'x' && /^SCM Guide \||^Estimate for information/.test(i.t)));
  return { title, items, id: location.hash.replace('#/', '') || 'results', when: stamp() };
}
/* ---- 2. ZIP (stored, no compression) ---- */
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
/* ---- 3. Excel ---- */
function toRows(m) {
  const R = []; const B = (cells) => R.push({ b: true, c: cells }); const N = (cells) => R.push({ c: cells });
  B([BRAND + ' | ' + URLTXT]); B([m.title]); N(['Made', m.when]); N([]);
  m.items.forEach(i => { if (i.k === 'h') { N([]); B([i.t]); } else if (i.k === 'f') N([i.l, i.v, i.n]); else if (i.k === 't') i.rows.forEach((r, ri) => R.push({ b: ri === 0, c: r })); else N([i.t]); });
  N([]); B(['Notes']); N([NOTE]); N(['Values are the fields and results shown on screen when you pressed download. Formulas are described in the lines next to each value, not stored as live spreadsheet formulas.']); N([COPY]); N([BRAND + ' | ' + URLTXT + ' | Made ' + m.when]);
  return R;
}
function xlsx(m) {
  const R = toRows(m); let maxc = 1; R.forEach(r => { maxc = Math.max(maxc, r.c.length); });
  const widths = []; for (let c = 0; c < maxc; c++) { let w = 10; R.forEach(r => { const v = r.c[c]; if (v !== undefined && r.c.length > 1) w = Math.max(w, Math.min(60, String(v).length + 2)); }); widths.push(w); }
  let rows = ''; R.forEach((r, ri) => { let cs = ''; r.c.forEach((v, ci) => { if (v === '' || v === undefined) return; const ref = colName(ci) + (ri + 1); const s = r.b ? ' s="1"' : ''; const vs = String(v).trim().replace(/,(?=\d{3}(\D|$))/g, ''); const num = /^-?\d+(\.\d+)?$/.test(vs) && vs.length < 15 && !r.b; cs += num ? '<c r="' + ref + '"' + s + '><v>' + vs + '</v></c>' : '<c r="' + ref + '" t="inlineStr"' + s + '><is><t xml:space="preserve">' + esc(v) + '</t></is></c>'; }); rows += '<row r="' + (ri + 1) + '">' + cs + '</row>'; });
  const sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>' + widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols><sheetData>' + rows + '</sheetData></worksheet>';
  const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>';
  return zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Results" sheetId="1" r:id="rId1"/></sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', styles], ['xl/worksheets/sheet1.xml', sheet]]);
}
/* ---- 4. Word ---- */
function docx(m) {
  const p = (t, o) => { o = o || {}; return '<w:p><w:pPr>' + (o.sp ? '<w:spacing w:before="' + o.sp + '" w:after="60"/>' : '<w:spacing w:after="40"/>') + '</w:pPr><w:r><w:rPr>' + (o.b ? '<w:b/>' : '') + (o.c ? '<w:color w:val="' + o.c + '"/>' : '') + '<w:sz w:val="' + (o.z || 21) + '"/></w:rPr><w:t xml:space="preserve">' + esc(t) + '</w:t></w:r></w:p>'; };
  const tbl = rows => { const n = Math.max(...rows.map(r => r.length)); const w = Math.floor(9000 / n); return '<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(s => '<w:' + s + ' w:val="single" w:sz="4" w:color="BBBBBB"/>').join('') + '</w:tblBorders></w:tblPr><w:tblGrid>' + Array(n).fill('<w:gridCol w:w="' + w + '"/>').join('') + '</w:tblGrid>' + rows.map((r, ri) => '<w:tr>' + Array.from({ length: n }, (_, i) => '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + (ri === 0 ? '<w:shd w:val="clear" w:color="auto" w:fill="E6F2F0"/>' : '') + '</w:tcPr>' + p(r[i] || '', { b: ri === 0, z: 19 }) + '</w:tc>').join('') + '</w:tr>').join('') + '</w:tbl>' + p('', { z: 8 }); };
  let body = p(BRAND + ' | ' + URLTXT, { b: true, z: 32, c: '0F766E' }) + p(m.title, { b: true, z: 26 }) + p('Made ' + m.when, { z: 19, c: '555555' });
  let fields = [];
  const flush = () => { if (fields.length) { body += tbl([['Field', 'Value', 'How it is worked out']].concat(fields)); fields = []; } };
  m.items.forEach(i => { if (i.k === 'f') { fields.push([i.l, i.v, i.n]); return; } flush(); if (i.k === 'h') body += p(i.t, { b: true, z: 24, sp: 200, c: '0F766E' }); else if (i.k === 't') body += tbl(i.rows); else body += p(i.t); });
  flush(); body += p('Notes', { b: true, z: 24, sp: 200 }) + p(NOTE, { z: 19 }) + p('Values are the fields and results shown on screen when you pressed download.', { z: 19 }) + p(COPY + '  |  ' + BRAND + ' | ' + URLTXT + ' | Made ' + m.when, { z: 18, c: '0F766E' });
  return zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
    ['word/document.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:right="1100" w:bottom="1000" w:left="1100" w:header="500" w:footer="500" w:gutter="0"/></w:sectPr></w:body></w:document>']]);
}
/* ---- 5. PDF (pages drawn on canvas, then embedded as images, so Bangla text also works; text in the PDF is not selectable) ---- */
function pdf(m) {
  const W = 1240, H = 1754, M = 70, pages = []; let cv, c, y;
  const newPage = () => { cv = document.createElement('canvas'); cv.width = W; cv.height = H; c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#0f766e'; c.fillRect(0, 0, W, 84); c.fillStyle = '#fff'; c.font = 'bold 34px sans-serif'; c.textAlign = 'left'; c.fillText(BRAND, M, 54); c.font = '22px sans-serif'; c.textAlign = 'right'; c.fillText(URLTXT, W - M, 52); c.textAlign = 'left'; c.fillStyle = '#0f172a'; y = 130; pages.push(cv); };
  const foot = (i, n) => { const x = pages[i].getContext('2d'); x.fillStyle = '#0f766e'; x.font = '17px sans-serif'; x.textAlign = 'left'; x.fillText(COPY + '  |  ' + URLTXT + '  |  Made ' + m.when, M, H - 40); x.textAlign = 'right'; x.fillText((i + 1) + ' / ' + n, W - M, H - 40); };
  const wrap = (t, w, font) => { c.font = font; const out = []; let cur = ''; String(t).split(/\s+/).forEach(wd => { const s = cur ? cur + ' ' + wd : wd; if (c.measureText(s).width > w && cur) { out.push(cur); cur = wd; } else cur = s; }); if (cur) out.push(cur); return out.length ? out : ['']; };
  const need = h => { if (y + h > H - 90) newPage(); };
  const para = (t, font, color, lh, w) => { wrap(t, w || W - 2 * M, font).forEach(l => { need(lh); c.font = font; c.fillStyle = color; c.fillText(l, M, y); y += lh; }); };
  newPage(); para(m.title, 'bold 38px sans-serif', '#0f172a', 50); para('Made ' + m.when, '21px sans-serif', '#555', 32); y += 10;
  const row = (cells, widths, bold, shade) => { c.font = (bold ? 'bold ' : '') + '21px sans-serif'; const ls = cells.map((t, i) => wrap(t, widths[i] - 16, c.font)); const h = Math.max(...ls.map(a => a.length)) * 28 + 12; need(h); if (shade) { c.fillStyle = '#e6f2f0'; c.fillRect(M, y - 22, W - 2 * M, h); } c.strokeStyle = '#cbd5e1'; c.strokeRect(M, y - 22, W - 2 * M, h); let x = M; ls.forEach((a, i) => { c.fillStyle = '#0f172a'; c.font = (bold ? 'bold ' : '') + '21px sans-serif'; a.forEach((l, k) => c.fillText(l, x + 8, y + k * 28)); x += widths[i]; c.beginPath(); c.moveTo(x, y - 22); c.lineTo(x, y - 22 + h); c.stroke(); }); y += h; };
  let fields = []; const fl = () => { if (!fields.length) return; const T = W - 2 * M; fields.forEach((f, i) => row([f[0], f[1], f[2]], [T * .42, T * .22, T * .36], false, false)); fields = []; y += 14; };
  m.items.forEach(i => { if (i.k === 'f') { fields.push([i.l, i.v, i.n]); return; } fl(); if (i.k === 'h') { y += 14; need(60); para(i.t, 'bold 27px sans-serif', '#0f766e', 38); } else if (i.k === 't') { const n = Math.max(...i.rows.map(r => r.length)), T = W - 2 * M; i.rows.forEach((r, ri) => row(Array.from({ length: n }, (_, k) => r[k] || ''), Array(n).fill(T / n), ri === 0, ri === 0)); y += 14; } else para(i.t, '21px sans-serif', '#0f172a', 29); });
  fl(); y += 20; need(160); para('Notes', 'bold 27px sans-serif', '#0f172a', 38); para(NOTE, '20px sans-serif', '#334155', 28); para('Values are the fields and results shown on screen when you pressed download.', '20px sans-serif', '#334155', 28);
  pages.forEach((_, i) => foot(i, pages.length));
  const imgs = pages.map(p => { const b = atob(p.toDataURL('image/jpeg', 0.9).split(',')[1]); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; });
  const enc = s => new TextEncoder().encode(s), parts = [], offs = []; let len = 0; const push = u => { parts.push(u); len += u.length; }; const obj = (n, b) => { offs[n] = len; push(enc(n + ' 0 obj\n')); b.forEach(x => push(typeof x === 'string' ? enc(x) : x)); push(enc('\nendobj\n')); };
  const np = imgs.length, pw = 595, ph = 842; push(enc('%PDF-1.4\n'));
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
  const bar = document.createElement('div'); bar.id = 'resBar'; bar.className = 'card'; bar.style.cssText = 'margin:0 0 12px;padding:10px 14px;display:flex;flex-wrap:wrap;gap:8px;align-items:center';
  const lab = document.createElement('b'); lab.textContent = t('Download results:', 'ফলাফল ডাউনলোড:'); bar.append(lab);
  [['Excel (.xlsx)', 'xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['PDF', 'pdf', 'application/pdf'], ['Word (.docx)', 'docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']].forEach(([l, ext, mime]) => {
    const b = document.createElement('button'); b.className = 'pill'; b.textContent = l; b.onclick = () => { try { const m = model(); const parts = ext === 'xlsx' ? xlsx(m) : ext === 'docx' ? docx(m) : pdf(m); save(parts, mime, 'scm-guide-' + m.id + '-' + dstr() + '.' + ext); } catch (e) { b.textContent = t('Failed on this browser', 'এই ব্রাউজারে হয়নি'); } }; bar.append(b); });
  const n = document.createElement('span'); n.className = 'm'; n.textContent = t('Made on your device. Inputs, results and the estimate-only notice are included.', 'আপনার ডিভাইসেই তৈরি। ইনপুট, ফলাফল ও "শুধু অনুমান" নোটিশ থাকে।'); bar.append(n);
  const first = content.querySelector('.printonly'); if (first && first.nextSibling) first.after(bar); else content.prepend(bar);
}
const prev = window.initExport; window.initExport = function (content) { if (prev) prev(content); addBar(content); };
})();
