/* Paste-and-fill: parses pasted text on the device (no upload, no server, no AI), shows what it found, and fills fields only after you press Apply. */
'use strict';
(function () {
const NUM = '(\\d[\\d,]*(?:\\.\\d+)?)'; const n = (x) => parseFloat(String(x).replace(/,/g, ''));
const toCm = (v, u) => { u = (u || 'cm').toLowerCase(); return u === 'mm' ? v / 10 : u === 'm' ? v * 100 : (u === 'in' || u === 'inch' || u === 'inches') ? v * 2.54 : v; };
function parse(text) {
  const R = []; const add = (k, label, val, src) => R.push({ k, label, val, src: src.trim().slice(0, 80), on: true });
  let m;
  if ((m = text.match(new RegExp(NUM + '\\s*(?:cartons?|ctns?|boxes|packages)\\b', 'i')))) add('cartons', 'Number of cartons', n(m[1]), m[0]);
  if ((m = text.match(new RegExp(NUM + '\\s*[x×*]\\s*' + NUM + '\\s*[x×*]\\s*' + NUM + '\\s*(cm|mm|m|inch|inches|in)?\\b', 'i')))) { const u = m[4]; add('l', 'Length (cm)', +toCm(n(m[1]), u).toFixed(2), m[0]); add('w', 'Width (cm)', +toCm(n(m[2]), u).toFixed(2), m[0]); add('h', 'Height (cm)', +toCm(n(m[3]), u).toFixed(2), m[0]); if (!u) R.forEach(r => { if (['l', 'w', 'h'].includes(r.k)) r.note = 'no unit written, assumed cm'; }); }
  if ((m = text.match(new RegExp('(?:per\\s*(?:carton|ctn|box)|each|/\\s*ctn|gross weight|g\\.?w\\.?)[^\\d\\n]{0,15}' + NUM + '\\s*kgs?\\b', 'i'))) || (m = text.match(new RegExp(NUM + '\\s*kgs?\\s*(?:per|/|each)\\s*(?:carton|ctn|box)', 'i')))) add('kg', 'Weight per carton (kg)', n(m[1]), m[0]);
  else if ((m = text.match(new RegExp(NUM + '\\s*kgs?\\b', 'i')))) { add('kg', 'Weight per carton (kg)', n(m[1]), m[0]); R[R.length - 1].note = 'unclear if per carton or total: check'; }
  if ((m = text.match(new RegExp('(?:qty|quantity|units|pcs|pieces)[^\\d\\n]{0,10}' + NUM, 'i'))) || (m = text.match(new RegExp(NUM + '\\s*(?:pcs|pieces|units)\\b', 'i')))) add('qty', 'Quantity (units)', n(m[1]), m[0]);
  if ((m = text.match(new RegExp('(?:unit price|price per (?:unit|pc|piece)|price)[^\\d\\n]{0,10}(?:usd|\\$|us\\$|eur|€|£)?\\s*' + NUM, 'i'))) || (m = text.match(new RegExp('(?:usd|\\$)\\s*' + NUM + '\\s*(?:each|/pc|/unit|per (?:pc|unit|piece))', 'i')))) add('price', 'Unit price', n(m[1]), m[0]);
  if ((m = text.match(new RegExp('(?:freight|ocean freight|sea freight)[^\\d\\n]{0,10}(?:usd|\\$|us\\$)?\\s*' + NUM, 'i')))) add('rate', 'Freight rate (see mode: per container / CBM / kg)', n(m[1]), m[0]);
  if ((m = text.match(new RegExp('insurance[^\\d\\n]{0,10}' + NUM + '\\s*%', 'i')))) add('insPct', 'Insurance %', n(m[1]), m[0]);
  if ((m = text.match(new RegExp('(?:import )?duty[^\\d\\n]{0,10}' + NUM + '\\s*%', 'i')))) add('duty', 'Import duty %', n(m[1]), m[0]);
  if ((m = text.match(new RegExp('(?:vat|gst)[^\\d\\n]{0,10}' + NUM + '\\s*%', 'i')))) add('vat', 'VAT / GST %', n(m[1]), m[0]);
  if ((m = text.match(/\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/))) add('incoterm', 'Incoterm', m[1], m[0]);
  const names = (typeof WORLD_C !== 'undefined' ? WORLD_C : []).map(c => c[1]);
  const find = (re) => { const mm = text.match(re); if (!mm) return null; const w = mm[1].split(/\s+(?:to|via|and|by|for)\s+|[,.;\n(]/i)[0].trim(); const al = { 'usa': 'United States', 'us': 'United States', 'uk': 'United Kingdom', 'uae': 'United Arab Emirates', 'vietnam': 'Vietnam' }; const k = al[w.toLowerCase()] || w; return names.find(x => x.toLowerCase() === k.toLowerCase()) || names.find(x => x.toLowerCase().replace(/\s/g, '') === k.toLowerCase().replace(/\s/g, '')) || null; };
  const o = find(/\b(?:origin|from|ex)[:\s]+([A-Z][A-Za-z ]{2,30})/), d = find(/\b(?:destination|deliver(?:ed)? to|to|dest)[:\s]+([A-Z][A-Za-z ]{2,30})/);
  if (o) add('originCountry', 'Origin country', o, 'origin: ' + o); if (d) add('dest', 'Destination (country)', d, 'destination: ' + d);
  return R;
}
function setField(root, r) {
  let el = root.querySelector('[data-k=' + r.k + ']');
  if (!el) { const lab = [...root.querySelectorAll('label')].find(l => l.textContent.trim().toLowerCase().startsWith(r.label.split(' (')[0].toLowerCase())); const id = lab && lab.htmlFor; el = id && root.querySelector('#' + id); }
  if (!el) return false;
  let v = r.val;
  if (el.tagName === 'SELECT') { const names = [...el.options]; const o = names.find(x => x.value === String(v)) || names.find(x => x.textContent.toLowerCase().startsWith(String(v).toLowerCase())); if (!o) return false; v = o.value; }
  el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); return true;
}
function build(root, anchor) {
  const box = document.createElement('section'); box.id = 'pasteBox'; box.className = 'notebox'; box.style.margin = '0 0 14px';
  box.innerHTML = '<label for="pasteIn" style="margin-top:0">Paste notes, an invoice or a packing list (optional)</label><textarea id="pasteIn" rows="3" style="width:100%" placeholder="Example: 100 cartons, 50x40x30 cm, 12 kg per carton, qty 1000 pcs, unit price $5, FOB, freight $2500, from China to Port Klang, Malaysia"></textarea><div style="margin-top:8px"><button type="button" class="btn p" id="pasteGo">Read text</button> <span class="m">Read on your device only. Nothing is uploaded. You review before anything is filled. Works on typed or pasted text, not photos or scanned pages.</span></div><div id="pasteOut" aria-live="polite"></div>';
  anchor.before(box);
  const ta = box.querySelector('#pasteIn'), out = box.querySelector('#pasteOut');
  const go = () => {
    out.replaceChildren(); const R = parse(ta.value);
    if (!R.length) { out.textContent = 'Nothing recognised. Try quantities, sizes like 50x40x30 cm, kg, prices, an Incoterm, or "from X to Y".'; return; }
    const tb = document.createElement('table'); tb.innerHTML = '<thead><tr><th>Use</th><th>Field</th><th>Found</th><th>From your text</th></tr></thead>'; const tbd = document.createElement('tbody');
    R.forEach((r, i) => { const tr = document.createElement('tr'); tr.innerHTML = '<td><input type="checkbox" checked aria-label="Use ' + r.label + '"></td><td></td><td><input type="text" style="width:9em" aria-label="Value for ' + r.label + '"></td><td></td>'; tr.children[1].textContent = r.label; tr.querySelector('input[type=text]').value = r.val; tr.children[3].textContent = '"' + r.src + '"' + (r.note ? ' (' + r.note + ')' : ''); tr._r = r; tbd.append(tr); });
    tb.append(tbd); const ap = document.createElement('button'); ap.type = 'button'; ap.className = 'btn p'; ap.textContent = 'Apply checked values'; ap.style.marginTop = '8px';
    ap.onclick = () => { let c = 0, miss = []; const rows = [...tbd.children]; const order = ['dest', 'originCountry', 'incoterm']; rows.sort((a, b) => order.indexOf(b._r.k) - order.indexOf(a._r.k)); rows.forEach(tr => { if (!tr.querySelector('input[type=checkbox]').checked) return; tr._r.val = tr.querySelector('input[type=text]').value; if (setField(root, tr._r)) c++; else miss.push(tr._r.label); }); msg.textContent = c + ' field(s) filled' + (miss.length ? '; could not place: ' + miss.join(', ') : '') + '. Check every value before relying on the result.'; };
    const msg = document.createElement('div'); msg.className = 'm'; out.append(tb, ap, msg);
  };
  box.querySelector('#pasteGo').onclick = go;
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || !e.shiftKey)) { e.preventDefault(); go(); } });
}
function scan() {
  const c = document.getElementById('content'); if (!c || document.getElementById('pasteBox')) return;
  const id = location.hash.replace('#/', ''); if (id !== 'landed' && id !== 'cbm') return;
  const first = id === 'landed' ? (c.querySelector('[data-k=qty]') && c.querySelector('[data-k=qty]').closest('.grid')) : c.querySelector('.frow'); if (first) build(c, first);
}
new MutationObserver(() => { clearTimeout(scan.t); scan.t = setTimeout(scan, 100); }).observe(document.body, { childList: true, subtree: true });
})();
