'use strict';
/* UI helpers, charts, modal, router */
const UI = { state: { ordSort: ['created', -1], ordPage: 0, ordF: { q: '', st: '', cc: '', m: '', hold: '' }, wmsTab: 'floor', skuF: '', duty: null, tmsF: 'open' }, views: {}, cur: null };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = new Intl.NumberFormat('en-MY');
const n0 = x => nf.format(Math.round(x));
const n2 = x => new Intl.NumberFormat('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(x);
const rm = x => 'RM ' + n2(x);
const tz = 'Asia/Kuala_Lumpur';
const fDT = new Intl.DateTimeFormat('en-GB', { timeZone: tz, day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
const fT = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false });
const fD = new Intl.DateTimeFormat('en-GB', { timeZone: tz, weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
const dt = t => fDT.format(new Date(t));
const tm = t => fT.format(new Date(t));
const ago = t => { const m = Math.max(0, Math.round((ANX.now() - t) / 60e3)); return m < 60 ? m + 'm' : m < 1440 ? Math.round(m / 60) + 'h' : Math.round(m / 1440) + 'd'; };
const dayStart = t => { const o = 8 * 3600e3; return Math.floor((t + o) / 864e5) * 864e5 - o; };
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

const STATUS_CLS = { 'Received': 'mut', 'DDP settled': 'info', 'Allocated': 'info', 'Picking': 'info', 'Packed': 'info', 'Manifested': 'info', 'In linehaul': 'warn', 'At gateway': 'warn', 'Customs cleared': 'warn', 'Out for delivery': 'warn', 'Delivered': 'ok', 'Cancelled': 'mut', 'On hold': 'bad' };
const statusPill = o => o.hold ? '<span class="pill bad">On hold: ' + esc(o.hold.reason) + '</span>' : '<span class="pill ' + (STATUS_CLS[o.status] || 'mut') + '">' + esc(o.status) + '</span>';
const flag = cc => '<span class="mono" style="background:#eef1f6;border-radius:4px;padding:1px 5px;font-size:11px;font-weight:700">' + esc(cc) + '</span>';
const cName = cc => ANX.COUNTRIES[cc].name;

function toast(msg, kind) {
  const d = document.createElement('div'); d.className = 'toast ' + (kind || ''); d.textContent = msg;
  $('#toasts').appendChild(d); setTimeout(() => d.remove(), kind === 'bad' ? 6000 : 3500);
}
function res(r) { toast(r.msg, r.ok ? 'ok' : 'bad'); render(); return r; }

/* modal */
function modal(title, body, foot, onMount) {
  closeModal();
  const bg = document.createElement('div'); bg.className = 'modalbg'; bg.id = 'modal';
  bg.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><header><h2>' + esc(title) + '</h2><button class="x" data-act="closeModal" aria-label="Close">&times;</button></header><div class="bd f">' + body + '</div>' + (foot ? '<footer>' + foot + '</footer>' : '') + '</div>';
  bg.addEventListener('mousedown', e => { if (e.target === bg) closeModal(); });
  $('#modalroot').appendChild(bg);
  const f = $('input,select,textarea', bg); if (f) f.focus();
  if (onMount) onMount(bg);
}
function closeModal() { $('#modalroot').innerHTML = ''; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* charts (inline SVG, no external libs) */
const charts = {
  spark(vals, color, w, h) {
    w = w || 110; h = h || 30; if (vals.length < 2) return '';
    const mx = Math.max(...vals), mn = Math.min(...vals), r = mx - mn || 1;
    const pts = vals.map((v, i) => [i * (w / (vals.length - 1)), h - 3 - (v - mn) / r * (h - 6)]);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><path d="' + d + 'L' + w + ' ' + h + 'L0 ' + h + 'Z" fill="' + color + '" opacity=".12"/><path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="1.8"/></svg>';
  },
  bars(items, w, h, color) { // items [{l,v,c?}]
    w = w || 560; h = h || 200; const mx = Math.max(1, ...items.map(i => i.v)), bw = (w - 30) / items.length, base = h - 24;
    let s = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img">';
    [0, .5, 1].forEach(f => { const y = base - f * (base - 14); s += '<line x1="30" x2="' + w + '" y1="' + y + '" y2="' + y + '" stroke="#e9eef6"/><text x="26" y="' + (y + 3) + '" font-size="9" fill="#8793a8" text-anchor="end">' + n0(mx * f) + '</text>'; });
    items.forEach((it, i) => { const bh = it.v / mx * (base - 14), x = 34 + i * bw; s += '<rect x="' + x.toFixed(1) + '" y="' + (base - bh).toFixed(1) + '" width="' + (bw - 8).toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + (it.c || color || '#1f6feb') + '"/><text x="' + (x + (bw - 8) / 2).toFixed(1) + '" y="' + (h - 8) + '" font-size="9.5" fill="#5b6b85" text-anchor="middle">' + esc(it.l) + '</text>'; });
    return s + '</svg>';
  },
  line(series, labels, w, h, ref) { // series [{n,c,v[]}]
    w = w || 560; h = h || 200; const all = series.flatMap(s => s.v).concat(ref ? [ref.v] : []), mx = Math.max(1, ...all) * 1.1, n = labels.length, base = h - 24, X = i => 34 + i * ((w - 44) / Math.max(1, n - 1)), Y = v => base - v / mx * (base - 12);
    let s = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img">';
    [0, .5, 1].forEach(f => { const y = Y(mx * f); s += '<line x1="34" x2="' + w + '" y1="' + y + '" y2="' + y + '" stroke="#e9eef6"/><text x="30" y="' + (y + 3) + '" font-size="9" fill="#8793a8" text-anchor="end">' + n0(mx * f) + '</text>'; });
    if (ref) s += '<line x1="34" x2="' + w + '" y1="' + Y(ref.v) + '" y2="' + Y(ref.v) + '" stroke="#c4262e" stroke-dasharray="5 4"/><text x="' + (w - 2) + '" y="' + (Y(ref.v) - 4) + '" font-size="9.5" fill="#c4262e" text-anchor="end">' + esc(ref.l) + '</text>';
    series.forEach(se => { const d = se.v.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(''); s += '<path d="' + d + 'L' + X(n - 1) + ' ' + base + 'L' + X(0) + ' ' + base + 'Z" fill="' + se.c + '" opacity=".1"/><path d="' + d + '" fill="none" stroke="' + se.c + '" stroke-width="2.2" stroke-linejoin="round"/>'; });
    labels.forEach((l, i) => { if (n <= 8 || i % Math.ceil(n / 8) === 0) s += '<text x="' + X(i) + '" y="' + (h - 8) + '" font-size="9.5" fill="#5b6b85" text-anchor="middle">' + esc(l) + '</text>'; });
    return s + '</svg>';
  },
  donut(parts, size) { // parts [{l,v,c}]
    size = size || 130; const tot = parts.reduce((a, p) => a + p.v, 0) || 1, r = size / 2 - 12, C = 2 * Math.PI * r; let off = 0;
    let s = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img">';
    parts.forEach(p => { const len = p.v / tot * C; s += '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + p.c + '" stroke-width="16" stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>'; off += len; });
    return s + '</svg>';
  }
};

/* generic table */
function table(cols, rows, o) {
  o = o || {};
  if (!rows.length) return '<div class="empty">' + esc(o.empty || 'Nothing to show') + '</div>';
  return '<div class="tw"' + (o.maxh ? ' style="max-height:' + o.maxh + 'px"' : '') + '><table><thead><tr>' + cols.map(c => '<th' + (c.sort ? ' class="s" data-act="sort" data-k="' + c.sort + '"' : '') + (c.cls ? ' style="text-align:right"' : '') + '>' + esc(c.h) + (o.sort && o.sort[0] === c.sort ? (o.sort[1] > 0 ? ' \u25b2' : ' \u25bc') : '') + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map(r => '<tr>' + cols.map(c => '<td' + (c.cls ? ' class="' + c.cls + '"' : '') + '>' + c.f(r) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
}
const orderLink = id => '<a href="#/orders/' + esc(id) + '" class="mono">' + esc(id) + '</a>';
const trackLink = tn => '<a href="#/track/' + esc(tn) + '" class="mono">' + esc(tn) + '</a>';

/* router */
const ROUTES = [
  ['dashboard', 'Control Tower', 'M3 12h4l3-8 4 16 3-8h4', 'Overview'],
  ['orders', 'Orders (OMS)', 'M4 5h16M4 12h16M4 19h10', 'Execution'],
  ['wms', 'Warehouse (WMS)', 'M3 20V9l9-5 9 5v11M8 20v-6h8v6', 'Execution'],
  ['tms', 'Transport (TMS)', 'M2 7h12v9H2zM14 10h4l3 3v3h-7M6 19a1.5 1.5 0 1 0 0-.01M17 19a1.5 1.5 0 1 0 0-.01', 'Execution'],
  ['duty', 'Duty & Tax (DDP)', 'M12 3v18M7 7c0-2 10-2 10 1s-10 2-10 5 10 3 10 1', 'Execution'],
  ['track', 'Parcel tracking', 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-.01', 'Customer'],
  ['settings', 'Settings & data', 'M12 15a3 3 0 1 0 0-.01M19 12l2-1-2-4-2 1-2-1-1-2h-4l-1 2-2 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 2 1 1 2h4l1-2 2-1 2 1 2-4-2-1z', 'System'],
  ['about', 'About this demo', 'M12 8h.01M11 12h1v5h1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'System']
];
function buildNav(active) {
  let last = '', h = '';
  ROUTES.forEach(r => { if (r[3] !== last) { h += '<h6>' + r[3] + '</h6>'; last = r[3]; } h += '<a href="#/' + r[0] + '" class="' + (active === r[0] ? 'on' : '') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + r[2] + '"/></svg>' + r[1] + '</a>'; });
  $('#nav').innerHTML = h;
}
function parseHash() { const p = (location.hash || '#/dashboard').slice(2).split('/'); return { v: p[0] || 'dashboard', a: decodeURIComponent(p.slice(1).join('/') || '') }; }
function render() {
  const h = parseHash(), v = UI.views[h.v] || UI.views.dashboard, name = UI.views[h.v] ? h.v : 'dashboard';
  const main = $('#main'), sc = main.scrollTop;
  try { main.innerHTML = v.render(h.a); if (v.mount) v.mount(h.a); }
  catch (e) { main.innerHTML = '<div class="err">View error: ' + esc(e.message) + '</div>'; console.error(e); }
  buildNav(name); $('#ttl').textContent = (ROUTES.find(r => r[0] === name) || ROUTES[0])[1];
  UI.cur = name; main.scrollTop = sc; clock();
}
function clock() {
  const t = ANX.now(); $('#clk1').textContent = fD.format(new Date(t)) + ' MYT'; $('#clk2').textContent = tm(t);
  const b = $('#simbtn'); const on = ANX.state().sim; b.textContent = on ? 'Simulator: ON (x300)' : 'Simulator: OFF (manual)'; b.className = 'btn' + (on ? '' : ' bad');
}

/* delegated actions */
const ACTS = {};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const f = ACTS[t.dataset.act]; if (f) { e.preventDefault(); f(t.dataset, t); }
});
ACTS.closeModal = closeModal;
ACTS.sort = d => { const s = UI.state.ordSort; UI.state.ordSort = [d.k, s[0] === d.k ? -s[1] : 1]; render(); };
function download(name, text, type) { const b = new Blob([text], { type: type || 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }

function init() {
  ANX.load();
  window.addEventListener('hashchange', () => { closeModal(); render(); });
  $('#gsearch').addEventListener('submit', e => { e.preventDefault(); const v = $('#gq').value.trim(); if (v) { location.hash = '#/track/' + encodeURIComponent(v); $('#gq').value = ''; } });
  $('#gq').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const v = $('#gq').value.trim(); if (v) { location.hash = '#/track/' + encodeURIComponent(v); $('#gq').value = ''; } } });
  $('#simbtn').addEventListener('click', () => { ANX.setSim(!ANX.state().sim); toast(ANX.state().sim ? 'Simulator on: orders, trips and stock move automatically' : 'Simulator off: only your manual actions change data'); clock(); });
  render();
  let n = 0;
  setInterval(() => {
    ANX.tick(); n++; clock();
    if (n % 2 === 0 && !$('#modal') && !(document.activeElement && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) && !UI.noRefresh) render();
  }, 1000);
}
window.addEventListener('DOMContentLoaded', () => { if (UI.views.dashboard) init(); });
