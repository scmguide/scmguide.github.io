/* Branded downloads: PNG of any drawing (with its numbers) and a branded print/PDF. Everything is made on the user's device. */
'use strict';
(function () {
const BRAND = 'Global SCM Guide', URLTXT = (window.SITE && window.SITE.host) || location.host, COPY = '\u00a9 2026 Global SCM Guide. All rights reserved.';
const NOTE = 'Estimate for information only. Not a quote, not customs, legal, tax or professional advice. Check with carriers and authorities.';
const pad2 = n => String(n).padStart(2, '0');
const localDate = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
const stamp = () => { const d = new Date(); const o = -d.getTimezoneOffset(); return localDate() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ' (UTC' + (o >= 0 ? '+' : '-') + pad2(Math.floor(Math.abs(o) / 60)) + ':' + pad2(Math.abs(o) % 60) + ')'; };
const NS = 'http://www.w3.org/2000/svg';
function wrapText(ctx, text, maxW) { const words = text.split(/\s+/); const lines = []; let cur = ''; words.forEach(w => { const test = cur ? cur + ' ' + w : w; if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test; }); if (cur) lines.push(cur); return lines; }
function resolveVars(str) { const cs = getComputedStyle(document.documentElement); return str.replace(/var\((--[a-z0-9-]+)\)/gi, (m, n) => (cs.getPropertyValue(n) || '#888').trim()); }
async function svgToPng(svg, title, details) {
  const vb = (svg.getAttribute('viewBox') || '0 0 800 400').split(/\s+/).map(Number); const sc = Math.max(1, Math.ceil(1400 / vb[2]));
  const w = Math.round(vb[2] * sc), h = Math.round(vb[3] * sc);
  const clone = svg.cloneNode(true); clone.setAttribute('xmlns', NS); clone.setAttribute('width', w); clone.setAttribute('height', h); clone.removeAttribute('style');
  let src = resolveVars(new XMLSerializer().serializeToString(clone));
  const img = new Image(); await new Promise((ok, bad) => { img.onload = ok; img.onerror = bad; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src); });
  const pad = 36, W = Math.max(w + pad * 2, 1000); const probe = document.createElement('canvas').getContext('2d'); probe.font = '22px sans-serif';
  const dl = []; details.forEach(d => wrapText(probe, d, W - pad * 2).forEach(l => dl.push(l))); const lines = dl.slice(0, 14);
  const headH = 90, footH = 40 + lines.length * 30 + 110; const H = headH + h + footH;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#d32f26'; ctx.fillRect(0, 0, W, headH); ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px sans-serif'; ctx.fillText(BRAND, pad, 40); ctx.font = '22px sans-serif'; ctx.fillText(title.slice(0, 90), pad, 72);
  ctx.fillStyle = '#f1f5f9'; ctx.fillRect(pad, headH + 10, w, h); ctx.drawImage(img, pad, headH + 10, w, h);
  let y = headH + h + 50; ctx.fillStyle = '#0f172a'; ctx.font = '22px sans-serif'; lines.forEach(l => { ctx.fillText(l, pad, y); y += 30; });
  y += 14; ctx.fillStyle = '#475569'; ctx.font = '18px sans-serif'; wrapText(ctx, NOTE, W - pad * 2).forEach(l => { ctx.fillText(l, pad, y); y += 24; });
  ctx.fillStyle = '#d32f26'; ctx.font = 'bold 18px sans-serif'; ctx.fillText(BRAND + '  |  ' + URLTXT + '  |  ' + COPY + '  |  Made ' + stamp(), pad, H - 20);
  return new Promise(ok => cv.toBlob(ok, 'image/png'));
}
function cardText(svg) { const root = document.getElementById('content'); const bits = []; const own = svg.closest('.card') || svg.parentElement;
  const add = n => { if (n.closest('.printonly') || n.closest('button,select,textarea,label') || n.children.length) return; const s = (n.textContent || '').trim().replace(/\s+/g, ' '); if (s.length > 2 && s.length < 120 && !bits.includes(s)) bits.push(s); };
  own.querySelectorAll('h3,.m').forEach(add);
  root.querySelectorAll('*').forEach(n => { if (bits.length < 30 && /\d/.test(n.textContent) && !own.contains(n)) add(n); });
  const merged = []; let cur = ''; bits.forEach(b => { if ((cur + ' | ' + b).length > 110) { merged.push(cur); cur = b; } else cur = cur ? cur + ' | ' + b : b; }); if (cur) merged.push(cur); return merged.slice(0, 12); }
const DL_OK = []; const DL_OK_OFF = ['landed', 'route', 'cbm', 'loadplan', 'pallet', 'truckload', 'ldm', 'tripcost', 'freight', 'compare', 'demurrage', 'inventory', 'fx', 'cutoff', 'units'];
function addButtons(content) {
  if (!DL_OK.includes(location.hash.replace('#/', ''))) return;
  content.querySelectorAll('svg').forEach(svg => {
    if (svg.closest('.hero') || svg.closest('.dash') || document.body.classList.contains('guard') || svg.classList.contains('equip') || svg.classList.contains('ic') || svg._dl || !svg.getAttribute('viewBox')) return; const vb = svg.getAttribute('viewBox').split(/\s+/).map(Number); if (!(vb[2] > 100 && vb[3] > 30)) return;
    svg._dl = true; const b = document.createElement('button'); b.textContent = t('Download picture (PNG, with numbers)', 'ছবি ডাউনলোড (PNG, সংখ্যাসহ)'); b.style.cssText = 'margin:8px 6px 0 0;padding:6px 12px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer;font-size:13px'; b.className = 'dlbtn';
    b.onclick = async () => { try { const title = document.getElementById('pageTitle').textContent; const blob = await svgToPng(svg, title, cardText(svg)); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'scm-guide-' + (location.hash.replace('#/', '') || 'result') + '-' + localDate() + '.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } catch (e) { b.textContent = t('PNG failed on this browser. Use PDF/Print.', 'এই ব্রাউজারে PNG হয়নি। PDF/প্রিন্ট ব্যবহার করুন।'); } };
    svg.insertAdjacentElement('afterend', b);
  });
}
let obs = null;
window.initExport = function (content) {
  if (obs) obs.disconnect();
  [...content.querySelectorAll('.printonly')].forEach(n => n.remove());
  const hd = document.createElement('div'); hd.className = 'printonly'; hd.style.cssText = 'border-bottom:3px solid #d32f26;margin-bottom:12px;padding-bottom:6px';
  const b = document.createElement('b'); b.textContent = BRAND + ' | ' + URLTXT; const s = document.createElement('div'); s.textContent = document.getElementById('pageTitle').textContent + ' | Made ' + stamp(); hd.append(b, s); content.prepend(hd);
  const ft = document.createElement('div'); ft.className = 'printonly'; ft.style.cssText = 'border-top:1px solid #999;margin-top:14px;padding-top:6px;font-size:12px'; ft.textContent = COPY + ' ' + NOTE + ' Made ' + stamp(); content.append(ft);
  let pend = false; obs = new MutationObserver(() => { if (pend) return; pend = true; setTimeout(() => { pend = false; addButtons(content); }, 200); }); obs.observe(content, { childList: true, subtree: true }); addButtons(content);
};
})();
