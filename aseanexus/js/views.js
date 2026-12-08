'use strict';
/* Views: Control Tower, OMS, WMS, TMS, Duty engine, Tracking, Settings, About */
(function () {
  const V = UI.views, S = () => ANX.state(), H = ANX.H;
  const card = (t, sub, body, hd) => '<section class="card"><div class="hd"><h3>' + t + '</h3>' + (hd || '') + '</div>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + body + '</section>';
  const demoBanner = '<div class="banner"><b>Demo system.</b> All orders, stock, trips and duty rates are simulated sample data held only in this browser. Nothing here is connected to real customs, carriers or merchants.</div>';
  const opts = (arr, sel) => arr.map(a => '<option value="' + esc(a[0]) + '"' + (a[0] === sel ? ' selected' : '') + '>' + esc(a[1]) + '</option>').join('');

  /* ---------- analytics ---------- */
  function analytics() {
    const s = S(), t = ANX.now(), d0 = dayStart(t), d1 = d0 - 864e5, O = s.orders;
    const created = (a, b) => O.filter(o => o.created >= a && o.created < b).length;
    const evCount = (st, a, b) => O.reduce((n, o) => n + o.events.filter(e => e.s === st && e.t >= a && e.t < b).length, 0);
    const delivered7 = O.filter(o => o.status === 'Delivered' && o.pod && o.pod.at > t - 7 * 864e5);
    const ontime = delivered7.length ? delivered7.filter(o => o.pod.at <= o.promise).length / delivered7.length * 100 : 100;
    const shippedEvents = O.filter(o => o.events.some(e => e.s === 'Manifested' && e.t >= t - 864e5));
    const disp = shippedEvents.length ? shippedEvents.filter(o => { const m = o.events.find(e => e.s === 'Manifested'); return (m.t - o.created) <= 6 * H; }).length / shippedEvents.length * 100 : 100;
    const holds = O.filter(o => o.hold);
    const stage = {}; ANX.STAGES.forEach(x => stage[x] = 0); O.forEach(o => { if (ANX.isActive(o) || (o.status === 'Delivered' && o.pod && o.pod.at > t - 864e5)) stage[o.status]++; });
    const picking = stage['Picking'], alloc = stage['Allocated'];
    const util = Math.min(97, Math.round(26 + picking * 5 + alloc * 2));
    const byCC = {}; ANX.CC.forEach(c => byCC[c] = O.filter(o => o.cc === c && o.created >= t - 864e5).length);
    const days = []; for (let i = 13; i >= 0; i--) { const a = d0 - i * 864e5; days.push({ l: new Date(a + 8 * H).toISOString().slice(8, 10), v: i === 0 ? created(a, t + 1) : created(a, a + 864e5) }); }
    const dutyDay = O.filter(o => o.created >= t - 864e5 && o.ddp && !o.ddp.error).reduce((a, o) => a + o.ddp.taxes, 0);
    const risk = O.filter(o => ANX.isActive(o) && !o.hold && t > o.promise - 8 * H);
    const lowSku = s.skus.filter(k => ANX.avail(k) <= k.reorder);
    return { s, t, d0, today: created(d0, t + 1), yest: created(d1, d0), delivToday: evCount('Delivered', d0, t + 1), shipToday: evCount('In linehaul', d0, t + 1), ontime, disp, holds, stage, util, byCC, days, dutyDay, risk, lowSku, picking, alloc, active: O.filter(ANX.isActive).length };
  }
  function alertsList(a) {
    const out = [];
    a.holds.forEach(o => out.push({ sev: o.hold.reason === 'Customs inspection' ? 'bad' : 'warn', t: o.hold.at, title: o.id + ': ' + o.hold.reason, sub: cName(o.cc) + ' / ' + o.city + (o.hold.note ? ' / ' + o.hold.note : ''), href: '#/orders/' + o.id }));
    a.s.trips.filter(tr => tr.delay > 0 && tr.status !== 'Arrived').forEach(tr => out.push({ sev: 'warn', t: tr.depart, title: tr.id + ' delayed ' + tr.delay + ' min', sub: tr.mode + ' to ' + cName(tr.cc), href: '#/tms' }));
    a.lowSku.slice(0, 6).forEach(k => out.push({ sev: ANX.avail(k) <= 0 ? 'bad' : 'warn', t: a.t, title: 'Low stock: ' + k.sku, sub: k.name + ' / available ' + ANX.avail(k) + ' vs reorder ' + k.reorder, href: '#/wms' }));
    if (a.risk.length) out.push({ sev: 'info', t: a.t, title: a.risk.length + ' parcels at SLA risk', sub: 'Within 8 hours of promised delivery and not yet delivered', href: '#/orders' });
    const sev = { bad: 0, warn: 1, info: 2 };
    return out.sort((x, y) => sev[x.sev] - sev[y.sev] || y.t - x.t);
  }

  /* ---------- schematic network map ---------- */
  const NODES = { KUL: [101.7, 2.74, 'KLIA Hub'], SG: [103.8, 1.35, 'Singapore'], MY: [101.0, 3.1, 'Malaysia DC'], ID: [106.8, -6.2, 'Jakarta'], TH: [100.6, 13.7, 'Bangkok'], VN: [106.7, 10.8, 'Ho Chi Minh'], PH: [121.0, 14.5, 'Manila'] };
  function proj(n, W, Hh) { return [(n[0] - 95) / 31 * W, (16.5 - n[1]) / 24 * Hh]; }
  function networkMap(trips) {
    const W = 720, Hh = 330; let s = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" width="100%" role="img" aria-label="Schematic lane map"><rect width="' + W + '" height="' + Hh + '" rx="10" fill="#0a1a33"/>';
    for (let x = 0; x <= W; x += 60) s += '<line x1="' + x + '" x2="' + x + '" y1="0" y2="' + Hh + '" stroke="#16335f" stroke-width="1"/>';
    for (let y = 0; y <= Hh; y += 55) s += '<line y1="' + y + '" y2="' + y + '" x1="0" x2="' + W + '" stroke="#16335f" stroke-width="1"/>';
    const hub = proj(NODES.KUL, W, Hh), lane = {};
    ANX.CC.forEach(cc => { const n = proj(cc === 'MY' ? [102.6, 3.9, ''] : NODES[cc], W, Hh); lane[cc] = n; const mx = (hub[0] + n[0]) / 2, my = (hub[1] + n[1]) / 2 - Math.hypot(n[0] - hub[0], n[1] - hub[1]) * 0.18; s += '<path id="ln' + cc + '" d="M' + hub[0].toFixed(1) + ' ' + hub[1].toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + n[0].toFixed(1) + ' ' + n[1].toFixed(1) + '" fill="none" stroke="' + (ANX.COUNTRIES[cc].mode === 'Air' ? '#4aa3ff' : '#37c6c9') + '" stroke-width="1.6" stroke-dasharray="' + (ANX.COUNTRIES[cc].mode === 'Air' ? '5 4' : '0') + '" opacity=".75"/>'; });
    ANX.CC.forEach(cc => { const n = lane[cc]; s += '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="5" fill="#0a1a33" stroke="#cfe3ff" stroke-width="2"/><text x="' + (n[0] + 9) + '" y="' + (n[1] + 4) + '" font-size="11" fill="#cfe3ff">' + esc(cName(cc)) + '</text>'; });
    s += '<circle cx="' + hub[0] + '" cy="' + hub[1] + '" r="9" fill="#1f6feb" stroke="#fff" stroke-width="2"/><text x="' + (hub[0] - 12) + '" y="' + (hub[1] + 24) + '" font-size="11" fill="#fff" font-weight="700" text-anchor="end">KLIA Aeropolis hub</text>';
    // moving vehicles from in-transit trips
    trips.filter(tr => tr.status === 'In transit').forEach(tr => {
      const eta = ANX.tripEta(tr), p = Math.min(1, Math.max(0, (ANX.now() - tr.departedAt) / (eta - tr.departedAt)));
      const n = lane[tr.cc], mx = (hub[0] + n[0]) / 2, my = (hub[1] + n[1]) / 2 - Math.hypot(n[0] - hub[0], n[1] - hub[1]) * 0.18;
      const x = (1 - p) * (1 - p) * hub[0] + 2 * (1 - p) * p * mx + p * p * n[0], y = (1 - p) * (1 - p) * hub[1] + 2 * (1 - p) * p * my + p * p * n[1];
      s += '<g><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9" fill="' + (tr.delay ? '#e69b1e' : '#37c6c9') + '" opacity=".25"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="' + (tr.delay ? '#ffb53e' : '#7ff0f2') + '"><title>' + esc(tr.id + ' ' + Math.round(p * 100) + '%') + '</title></circle></g>';
    });
    s += '<text x="12" y="' + (Hh - 10) + '" font-size="10" fill="#6f86b0">Schematic lane map, not to scale. Solid = road, dashed = air. Vehicle markers move with trip progress.</text></svg>';
    return s;
  }

  /* ---------- Control tower ---------- */
  V.dashboard = {
    render() {
      const a = analytics(), s = a.s, al = alertsList(a);
      const dlt = (x, y, inv) => { const p = y ? Math.round((x - y) / y * 100) : 0; return '<span class="d ' + ((p >= 0) !== !!inv ? 'up' : 'dn') + '">' + (p >= 0 ? '+' : '') + p + '% vs yesterday so far</span>'; };
      const kpi = (l, v, d, sp) => '<div class="card kpi"><div class="l">' + l + '</div><div class="v">' + v + '</div><div style="display:flex;justify-content:space-between;align-items:end"><div class="d">' + d + '</div>' + (sp || '') + '</div></div>';
      const dv = a.days.map(x => x.v);
      const annual = 1800000, avgDay = annual / 365;
      const pipeline = ANX.STAGES.map(st => ({ l: st.replace('Customs cleared', 'Cleared').replace('Out for delivery', 'OFD').replace('DDP settled', 'DDP'), v: a.stage[st], c: st === 'Delivered' ? '#22a06b' : ['In linehaul', 'At gateway', 'Customs cleared', 'Out for delivery'].includes(st) ? '#e69b1e' : '#1f6feb' }));
      const cc = ANX.CC.map(c => ({ l: c, v: a.byCC[c] }));
      const feed = s.feed.slice(0, 40).map(f => '<li><time>' + tm(f.t) + '</time><i class="dot ' + (f.level === 'ok' ? 'ok' : f.level) + '"></i><span>' + (f.ref ? '<a href="#/orders/' + esc(f.ref) + '">' + esc(f.text) + '</a>' : esc(f.text)) + '</span></li>').join('');
      const alerts = al.slice(0, 7).map(x => '<a class="alert ' + x.sev + '" href="' + x.href + '" style="color:inherit;text-decoration:none"><div><b>' + esc(x.title) + '</b><small>' + esc(x.sub) + '</small></div></a>').join('') || '<div class="empty">No open alerts</div>';
      const sla = ANX.CC.map(c => { const del = s.orders.filter(o => o.cc === c && o.status === 'Delivered' && o.pod && o.pod.at > a.t - 7 * 864e5); const ot = del.length ? Math.round(del.filter(o => o.pod.at <= o.promise).length / del.length * 100) : null; const hold = s.orders.filter(o => o.cc === c && o.hold).length; const inflight = s.orders.filter(o => o.cc === c && ANX.isActive(o)).length; return { c, ot, hold, inflight, del: del.length }; });
      const slaT = table([{ h: 'Destination', f: r => flag(r.c) + ' ' + esc(cName(r.c)) }, { h: 'In flight', f: r => r.inflight, cls: 'num' }, { h: 'Delivered 7d', f: r => r.del, cls: 'num' }, { h: 'On-time', f: r => r.ot == null ? '-' : '<span class="pill ' + (r.ot >= 92 ? 'ok' : r.ot >= 80 ? 'warn' : 'bad') + '">' + r.ot + '%</span>', cls: 'num' }, { h: 'Holds', f: r => r.hold ? '<span class="pill bad">' + r.hold + '</span>' : '0', cls: 'num' }], sla);
      return demoBanner + '<div class="grid g6">' +
        kpi('Orders today', n0(a.today), dlt(a.today, a.yest * (((a.t - a.d0) / 864e5) || 1)), charts.spark(dv, '#1f6feb')) +
        kpi('Shipped today', n0(a.shipToday), 'Parcels departed on linehaul') +
        kpi('Delivered today', n0(a.delivToday), 'Last-mile completed') +
        kpi('On-time delivery', a.ontime.toFixed(1) + '%', 'Delivered within promise, 7 days') +
        kpi('Open exceptions', a.holds.length, a.holds.filter(o => o.hold.reason === 'Customs inspection').length + ' at customs') +
        kpi('DDP duty & tax (24h)', 'RM ' + n0(a.dutyDay), 'Prepaid on behalf of merchants') + '</div>' +
        '<div class="grid g-21" style="margin-top:16px">' + card('Fulfilment pipeline', 'Parcels per stage right now (active orders plus delivered in the last 24 hours)', charts.bars(pipeline, 620, 200)) +
        card('Alerts & exceptions', 'Exceptions first. Click to open.', alerts) + '</div>' +
        '<div class="grid g-21" style="margin-top:16px">' + card('Network: linehaul lanes', 'KLIA Aeropolis hub to ASEAN-6', networkMap(s.trips) + '<div class="legend"><span><i style="background:#37c6c9"></i>Road</span><span><i style="background:#4aa3ff"></i>Air</span><span><i style="background:#e69b1e"></i>Delayed</span><span>In transit: ' + s.trips.filter(t => t.status === 'In transit').length + ' trips</span></div>') +
        card('Live event feed', 'Newest first, model time', '<ul class="feed">' + feed + '</ul>') + '</div>' +
        '<div class="grid g3" style="margin-top:16px">' + card('Orders per day (14 days)', 'Orders created in this demo workspace', charts.bars(a.days, 460, 190, '#0e9aa7')) +
        card('Orders by destination (24h)', 'ASEAN-6 mix', '<div style="display:flex;align-items:center;gap:14px">' + charts.donut(cc.map((x, i) => ({ v: x.v, c: ['#1f6feb', '#0e9aa7', '#7c5cff', '#e69b1e', '#22a06b', '#c4262e'][i] }))) + '<div class="legend" style="flex-direction:column;gap:6px;margin:0">' + cc.map((x, i) => '<span><i style="background:' + ['#1f6feb', '#0e9aa7', '#7c5cff', '#e69b1e', '#22a06b', '#c4262e'][i] + '"></i>' + esc(cName(x.l)) + ' ' + x.v + '</span>').join('') + '</div></div>') +
        card('Service level by destination', 'Delivered orders in the last 7 model days', slaT) + '</div>' +
        '<div class="grid g3" style="margin-top:16px">' + card('Warehouse load (simulated)', '10,000 m2 smart bonded warehouse', '<div class="small">AMR fleet utilisation</div><div class="bar ' + (a.util > 85 ? 'warn' : '') + '"><i style="width:' + a.util + '%"></i></div><div class="small" style="margin:4px 0 12px">' + a.util + '% (' + Math.round(a.util / 100 * 48) + ' of 48 AMRs active)</div><div class="small">Orders in picking: <b>' + a.picking + '</b> / allocated: <b>' + a.alloc + '</b></div><div class="small">SKUs at or below reorder point: <b>' + a.lowSku.length + '</b></div>') +
        card('Design basis (project brief)', 'Planning numbers behind the model', '<dl class="kv"><dt>Annual volume</dt><dd>1.8 million parcels</dd><dt>Average per day</dt><dd>' + n0(avgDay) + ' parcels</dd><dt>Peak day (x1.6)</dt><dd>' + n0(avgDay * 1.6) + ' parcels</dd><dt>Average per hour (24h)</dt><dd>' + n0(avgDay / 24) + ' parcels</dd><dt>Footprint</dt><dd>10,000 m2 bonded</dd><dt>Model</dt><dd>DDP, road + air linehaul</dd></dl><div class="small" style="margin-top:8px">Orders in this workspace are a small sample, not the design volume.</div>') +
        card('Quick actions', 'Common operator tasks', '<div style="display:flex;flex-direction:column;gap:8px"><a class="btn pri" href="#/orders" data-act="goNew">+ New order</a><a class="btn" href="#/duty">Estimate duty & tax</a><a class="btn" href="#/wms">Receive stock / adjust inventory</a><a class="btn" href="#/tms">Dispatch a trip</a><a class="btn" href="#/track">Track a parcel</a></div>') + '</div>';
    }
  };
  ACTS.goNew = () => { UI.pendingNew = true; location.hash = '#/orders'; setTimeout(() => { if (UI.pendingNew) { UI.pendingNew = false; newOrderModal(); } }, 60); };

  /* ---------- OMS ---------- */
  function filterOrders() {
    const f = UI.state.ordF, q = f.q.trim().toLowerCase();
    let r = S().orders.filter(o => (!f.st || (f.st === 'ACTIVE' ? ANX.isActive(o) : o.status === f.st)) && (!f.cc || o.cc === f.cc) && (!f.m || o.merchant === f.m) && (!f.hold || (f.hold === '1' ? !!o.hold : !o.hold)) &&
      (!q || o.id.toLowerCase().includes(q) || o.tn.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.merchant.toLowerCase().includes(q) || o.city.toLowerCase().includes(q) || (o.ref || '').toLowerCase().includes(q)));
    const [k, dir] = UI.state.ordSort;
    const key = { created: o => o.created, id: o => o.id, tn: o => o.tn, merchant: o => o.merchant, cc: o => o.cc, status: o => ANX.stageIdx(o), value: o => ANX.orderValue(o), promise: o => o.promise }[k] || (o => o.created);
    return r.sort((a, b) => { const x = key(a), y = key(b); return (x > y ? 1 : x < y ? -1 : 0) * dir; });
  }
  V.orders = {
    render(arg) {
      if (arg) return orderDetail(arg);
      const s = S(), f = UI.state.ordF, all = filterOrders(), per = 20, pages = Math.max(1, Math.ceil(all.length / per)); if (UI.state.ordPage >= pages) UI.state.ordPage = pages - 1;
      const rows = all.slice(UI.state.ordPage * per, UI.state.ordPage * per + per);
      const active = s.orders.filter(ANX.isActive);
      const chips = [['Open orders', active.length], ['To pick', active.filter(o => ['DDP settled', 'Allocated', 'Picking'].includes(o.status)).length], ['Ready to ship', active.filter(o => ['Packed', 'Manifested'].includes(o.status)).length], ['In linehaul / gateway', active.filter(o => ['In linehaul', 'At gateway', 'Customs cleared'].includes(o.status)).length], ['On hold', active.filter(o => o.hold).length]];
      return demoBanner + '<div class="grid g6" style="grid-template-columns:repeat(5,1fr);margin-bottom:16px">' + chips.map(c => '<div class="card kpi"><div class="l">' + c[0] + '</div><div class="v">' + c[1] + '</div></div>').join('') + '</div>' +
        card('Orders', 'Order management: every order carries its own DDP estimate and event history.',
          '<div class="filters"><input id="of-q" placeholder="Search ID, tracking, customer, merchant, city" value="' + esc(f.q) + '" style="min-width:280px" maxlength="60">' +
          '<select id="of-st"><option value="">All statuses</option><option value="ACTIVE"' + (f.st === 'ACTIVE' ? ' selected' : '') + '>Active only</option>' + opts(ANX.STAGES.concat(['Cancelled']).map(x => [x, x]), f.st) + '</select>' +
          '<select id="of-cc"><option value="">All countries</option>' + opts(ANX.CC.map(c => [c, cName(c)]), f.cc) + '</select>' +
          '<select id="of-m"><option value="">All merchants</option>' + opts([...new Set(s.orders.map(o => o.merchant))].sort().map(x => [x, x]), f.m) + '</select>' +
          '<select id="of-h"><option value="">Hold: any</option><option value="1"' + (f.hold === '1' ? ' selected' : '') + '>On hold</option><option value="0"' + (f.hold === '0' ? ' selected' : '') + '>Not on hold</option></select>' +
          '<span style="flex:1"></span><button class="btn" data-act="exportOrders">Export CSV</button><button class="btn" data-act="importModal">Import CSV</button><button class="btn pri" data-act="newOrder">+ New order</button></div>' +
          table([{ h: 'Order', sort: 'id', f: r => orderLink(r.id) }, { h: 'Created', sort: 'created', f: r => dt(r.created) }, { h: 'Merchant', sort: 'merchant', f: r => esc(r.merchant) }, { h: 'Customer', f: r => esc(r.customer) }, { h: 'To', sort: 'cc', f: r => flag(r.cc) + ' ' + esc(r.city) }, { h: 'Service', f: r => r.service === 'Express' ? '<span class="pill info">Express</span>' : 'Standard' }, { h: 'Goods (RM)', sort: 'value', cls: 'num', f: r => n2(ANX.orderValue(r)) }, { h: 'Status', sort: 'status', f: r => statusPill(r) }, { h: 'Promise', sort: 'promise', f: r => dt(r.promise) }, { h: 'Tracking', f: r => trackLink(r.tn) }], rows, { sort: UI.state.ordSort, empty: 'No orders match these filters' }) +
          '<div class="pager"><span>' + all.length + ' orders. Page ' + (UI.state.ordPage + 1) + ' of ' + pages + '</span><button class="btn sm" data-act="pg" data-d="-1"' + (UI.state.ordPage <= 0 ? ' disabled' : '') + '>Prev</button><button class="btn sm" data-act="pg" data-d="1"' + (UI.state.ordPage >= pages - 1 ? ' disabled' : '') + '>Next</button></div>');
    },
    mount() {
      const f = UI.state.ordF, bind = (id, k) => { const e = $(id); if (!e) return; e.addEventListener('input', () => { f[k] = e.value; UI.state.ordPage = 0; const pos = e.selectionStart; render(); const n = $(id); if (n && k === 'q') { n.focus(); n.setSelectionRange(pos, pos); } }); };
      bind('#of-q', 'q'); bind('#of-st', 'st'); bind('#of-cc', 'cc'); bind('#of-m', 'm'); bind('#of-h', 'hold');
    }
  };
  ACTS.pg = d => { UI.state.ordPage = Math.max(0, UI.state.ordPage + Number(d.d)); render(); };
  ACTS.exportOrders = () => {
    const rows = [['order_id', 'tracking', 'created_myt', 'merchant', 'channel', 'customer', 'country', 'city', 'service', 'status', 'hold', 'goods_myr', 'duty_myr', 'vat_myr', 'ddp_fee_myr', 'items']].concat(filterOrders().map(o => [o.id, o.tn, dt(o.created), o.merchant, o.channel, o.customer, o.cc, o.city, o.service, o.status, o.hold ? o.hold.reason : '', o.ddp.goods, o.ddp.duty, o.ddp.vat, o.ddp.fee, o.lines.map(l => l.sku + 'x' + l.qty).join(' ')]));
    download('aseanexus-orders.csv', rows.map(r => r.map(ANX.csvCell).join(',')).join('\n'), 'text/csv'); toast('Exported ' + (rows.length - 1) + ' orders (CSV)', 'ok');
  };
  ACTS.newOrder = () => newOrderModal();
  function newOrderModal() {
    const s = S(), merchants = [...new Set(s.skus.map(k => k.merchant))].sort();
    const skuOpts = s.skus.map(k => [k.sku, k.sku + ' - ' + k.name + ' (RM ' + k.priceMYR + ', avail ' + ANX.avail(k) + ')']);
    const lineRow = '<div class="row nl" style="grid-template-columns:3fr 1fr auto;align-items:end"><div><label>Item</label><select class="l-sku">' + opts(skuOpts) + '</select></div><div><label>Qty</label><input class="l-qty" type="number" min="1" max="500" step="1" value="1"></div><button class="btn sm bad" data-act="rmLine" type="button">Remove</button></div>';
    modal('New order', '<div class="row"><div><label>Merchant</label><select id="n-m">' + opts(merchants.map(x => [x, x])) + '</select></div><div><label>Sales channel</label><select id="n-ch">' + opts(['Marketplace A', 'Marketplace B', 'Brand webstore', 'Social commerce', 'Manual entry'].map(x => [x, x])) + '</select></div></div>' +
      '<div class="row"><div><label>Destination country</label><select id="n-cc">' + opts(ANX.CC.map(c => [c, cName(c)])) + '</select></div><div><label>City</label><input id="n-city" maxlength="60" placeholder="e.g. Jakarta"></div></div>' +
      '<div class="row"><div><label>Customer name</label><input id="n-cu" maxlength="80"></div><div><label>Service</label><select id="n-sv"><option>Standard</option><option>Express</option></select></div></div>' +
      '<div id="n-lines">' + lineRow + '</div><button class="btn sm" data-act="addLine" type="button" style="margin-top:8px">+ Add item</button><div id="n-prev" class="small" style="margin-top:12px"></div><div id="n-err"></div>',
      '<button class="btn" data-act="closeModal">Cancel</button><button class="btn pri" data-act="saveOrder">Create order</button>',
      bg => { const upd = () => { const d = readNew(); const el = $('#n-prev'); if (!d) return; const lines = d.lines.filter(l => ANX.sku(l.sku) && l.qty > 0).map(l => ({ hs: ANX.sku(l.sku).hs, valueMYR: ANX.sku(l.sku).priceMYR * l.qty })); const kg = d.lines.reduce((a, l) => a + (ANX.sku(l.sku) ? ANX.sku(l.sku).kg * l.qty : 0), 0); const r = lines.length ? ANX.calcDDP(d.cc, lines, kg + 0.1) : null; el.innerHTML = r && !r.error ? '<b>DDP estimate:</b> goods ' + rm(r.goods) + ' + freight ' + rm(r.freight) + ' + duty ' + rm(r.duty) + ' + tax ' + rm(r.vat) + ' + service fee ' + rm(r.fee) + ' = <b>' + rm(r.landed) + '</b> (prepaid by merchant)' : ''; }; bg.addEventListener('input', upd); bg.addEventListener('change', upd); upd(); const cc = $('#n-cc'); cc.addEventListener('change', () => { $('#n-city').placeholder = 'e.g. ' + ANX.COUNTRIES[cc.value].cities[0]; }); });
    UI.lineRow = lineRow;
  }
  function readNew() {
    if (!$('#n-cc')) return null;
    return { merchant: $('#n-m').value, channel: $('#n-ch').value, cc: $('#n-cc').value, city: $('#n-city').value, customer: $('#n-cu').value, service: $('#n-sv').value, lines: $$('.nl').map(r => ({ sku: $('.l-sku', r).value, qty: Number($('.l-qty', r).value) })) };
  }
  ACTS.addLine = () => { const d = document.createElement('div'); d.innerHTML = UI.lineRow; $('#n-lines').appendChild(d.firstChild); };
  ACTS.rmLine = (d, t) => { if ($$('.nl').length > 1) t.closest('.nl').remove(); };
  ACTS.saveOrder = () => { const r = ANX.createOrder(readNew()); if (r.errors) { $('#n-err').innerHTML = '<div class="err">' + r.errors.map(esc).join('<br>') + '</div>'; return; } closeModal(); toast('Order ' + r.order.id + ' created. Tracking ' + r.order.tn, 'ok'); location.hash = '#/orders/' + r.order.id; };
  ACTS.importModal = () => {
    const sample = 'merchant,country,customer,city,sku,qty,service,ref\nLumora Beauty,SG,Mei Tan,Jurong,SK-7009,2,Standard,WEB-1001\nLumora Beauty,SG,Mei Tan,Jurong,SH-8011,1,Standard,WEB-1001\nNusa Apparel,ID,Putri Santoso,Jakarta,TS-4004,3,Express,WEB-1002';
    modal('Import orders (CSV)', '<p class="small">Columns: merchant, country (MY SG ID TH VN PH), customer, city, sku, qty. Optional: service, ref. Rows with the same ref, merchant, country and customer become one multi-line order. Max 500 rows. Nothing is uploaded: the file is read in your browser.</p><label>Choose file</label><input type="file" id="i-file" accept=".csv,text/csv"><label>or paste CSV</label><textarea id="i-txt" rows="8" class="mono">' + esc(sample) + '</textarea><div id="i-res"></div>', '<button class="btn" data-act="closeModal">Close</button><button class="btn pri" data-act="runImport">Import</button>', () => { $('#i-file').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; if (f.size > 1e6) { $('#i-res').innerHTML = '<div class="err">File too large (max 1 MB)</div>'; return; } const r = new FileReader(); r.onload = () => { $('#i-txt').value = String(r.result); }; r.readAsText(f); }); });
  };
  ACTS.runImport = () => { const r = ANX.importCSV($('#i-txt').value); $('#i-res').innerHTML = (r.created.length ? '<div class="pill ok" style="margin:10px 0">Created ' + r.created.length + ' order(s): ' + r.created.slice(0, 6).map(esc).join(', ') + (r.created.length > 6 ? '...' : '') + '</div>' : '') + (r.errors.length ? '<div class="err">' + r.errors.slice(0, 8).map(esc).join('<br>') + (r.errors.length > 8 ? '<br>and ' + (r.errors.length - 8) + ' more' : '') + '</div>' : ''); if (r.created.length) toast('Imported ' + r.created.length + ' orders', 'ok'); };

  function ddpTable(d) {
    if (!d || d.error) return '<div class="err">' + esc(d ? d.error : 'No estimate') + '</div>';
    const cur = v => esc(d.cur) + ' ' + n2(v * d.fx);
    return '<div class="tw"><table><tbody><tr><td>Goods value</td><td class="num">' + rm(d.goods) + '</td><td class="num small">' + cur(d.goods) + '</td></tr><tr><td>Freight (hub to door line-haul)</td><td class="num">' + rm(d.freight) + '</td><td class="num small">' + cur(d.freight) + '</td></tr><tr><td>Insurance</td><td class="num">' + rm(d.insurance) + '</td><td class="num small">' + cur(d.insurance) + '</td></tr><tr><td><b>Customs value (CIF)</b></td><td class="num"><b>' + rm(d.cif) + '</b></td><td class="num small">' + cur(d.cif) + '</td></tr>' +
      d.rows.map(r => '<tr><td>Duty, HS ' + esc(r.hs) + ' @ ' + r.rate + '%' + (d.exempt ? ' (below de minimis RM ' + n0(d.deMin) + ', exempt)' : '') + '</td><td class="num">' + rm(r.duty) + '</td><td class="num small">' + cur(r.duty) + '</td></tr>').join('') +
      '<tr><td>VAT / GST / SST @ ' + d.vatRate + '%</td><td class="num">' + rm(d.vat) + '</td><td class="num small">' + cur(d.vat) + '</td></tr><tr><td>DDP service fee</td><td class="num">' + rm(d.fee) + '</td><td class="num small">' + cur(d.fee) + '</td></tr><tr class="tot"><td>Total duty, tax and fee prepaid</td><td class="num">' + rm(d.total) + '</td><td class="num">' + cur(d.total) + '</td></tr></tbody></table></div>';
  }
  function orderDetail(id) {
    const o = ANX.order(id); if (!o) return '<div class="card"><div class="empty">Order ' + esc(id) + ' not found. <a href="#/orders">Back to orders</a></div></div>';
    const idx = ANX.stageIdx(o), canAdv = ANX.isActive(o) && !o.hold && !['Manifested', 'In linehaul'].includes(o.status);
    const next = ANX.STAGES[idx + 1];
    const step = ANX.STAGES.map((st, i) => '<div class="' + (o.status === 'Cancelled' ? '' : i < idx ? 'done' : i === idx ? (o.hold ? 'hold' : 'cur') : '') + '">' + esc(st) + '</div>').join('');
    const tr = o.trip ? S().trips.find(t => t.id === o.trip) : null;
    const lines = table([{ h: 'SKU', f: l => '<span class="mono">' + esc(l.sku) + '</span>' }, { h: 'Item', f: l => esc(ANX.sku(l.sku).name) }, { h: 'HS', f: l => esc(ANX.sku(l.sku).hs) }, { h: 'Qty', cls: 'num', f: l => l.qty }, { h: 'Bin', f: l => esc(ANX.sku(l.sku).bin) }, { h: 'Value (RM)', cls: 'num', f: l => n2(ANX.sku(l.sku).priceMYR * l.qty) }], o.lines);
    const tl = o.events.slice().reverse().map(e => '<li class="' + (e.s === 'On hold' ? 'bad' : '') + '"><b>' + esc(e.s) + '</b> <small>' + dt(e.t) + (e.l ? ' / ' + esc(e.l) : '') + '</small>' + esc(e.n) + '</li>').join('');
    const act = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 12px"><button class="btn pri" data-act="adv" data-id="' + esc(o.id) + '"' + (canAdv ? '' : ' disabled') + '>' + (canAdv ? 'Advance to: ' + esc(next) : o.status === 'Manifested' ? 'Awaiting trip dispatch' : o.status === 'In linehaul' ? 'In linehaul' : 'No next step') + '</button>' +
      (o.hold ? '<button class="btn" data-act="resolve" data-id="' + esc(o.id) + '">Resolve hold</button>' : '<button class="btn" data-act="holdModal" data-id="' + esc(o.id) + '"' + (ANX.isActive(o) ? '' : ' disabled') + '>Place on hold</button>') +
      '<button class="btn bad" data-act="cancelOrder" data-id="' + esc(o.id) + '"' + (ANX.isActive(o) && idx < 6 ? '' : ' disabled') + '>Cancel order</button><button class="btn" data-act="label" data-id="' + esc(o.id) + '">Parcel label</button><a class="btn" href="#/track/' + esc(o.tn) + '">Customer tracking view</a></div>';
    return '<div class="small" style="margin-bottom:10px"><a href="#/orders">Orders</a> / ' + esc(o.id) + '</div>' + card(esc(o.id) + ' ' + statusPill(o), esc(o.merchant) + ' via ' + esc(o.channel) + (o.ref ? ' / ref ' + esc(o.ref) : ''), act + '<div class="stepper">' + step + '</div>') +
      '<div class="grid g2" style="margin-top:16px"><div class="grid">' + card('Shipment', '', '<dl class="kv"><dt>Tracking no.</dt><dd class="mono">' + esc(o.tn) + '</dd><dt>Customer</dt><dd>' + esc(o.customer) + '</dd><dt>Destination</dt><dd>' + flag(o.cc) + ' ' + esc(o.city) + ', ' + esc(cName(o.cc)) + '</dd><dt>Service</dt><dd>' + esc(o.service) + '</dd><dt>Weight</dt><dd>' + o.kg.toFixed(2) + ' kg</dd><dt>Created</dt><dd>' + dt(o.created) + '</dd><dt>Promised by</dt><dd>' + dt(o.promise) + '</dd><dt>Trip</dt><dd>' + (tr ? '<a href="#/tms">' + esc(tr.id) + '</a> (' + esc(tr.status) + ')' : '-') + '</dd>' + (o.pod ? '<dt>Proof of delivery</dt><dd>' + esc(o.pod.name) + ', ' + dt(o.pod.at) + '</dd>' : '') + (o.hold ? '<dt>Hold</dt><dd class="pill bad">' + esc(o.hold.reason) + '</dd>' : '') + '</dl>') +
      card('Items', '', lines) + card('DDP duty & tax estimate', 'Illustrative demo rates. Prepaid by merchant under DDP.', ddpTable(o.ddp)) + '</div>' + card('Event history', 'Newest first', '<ul class="tl">' + tl + '</ul>') + '</div>';
  }
  ACTS.adv = d => { const o = ANX.order(d.id); if (o && o.status === 'Out for delivery') { modal('Confirm delivery', '<label>Received by (name)</label><input id="pod-n" maxlength="60" value="' + esc(o.customer) + '">', '<button class="btn" data-act="closeModal">Cancel</button><button class="btn pri" data-act="podOk" data-id="' + esc(o.id) + '">Mark delivered</button>'); return; } res(ANX.advance(d.id)); };
  ACTS.podOk = d => { const n = $('#pod-n').value.trim(); if (!n) return; closeModal(); res(ANX.advance(d.id, false, { pod: n })); };
  ACTS.resolve = d => res(ANX.resolveHold(d.id, 'Resolved by operator'));
  ACTS.cancelOrder = d => modal('Cancel ' + d.id + '?', '<p>This releases allocated stock and removes the parcel from its trip. It cannot be undone.</p>', '<button class="btn" data-act="closeModal">Keep order</button><button class="btn bad" data-act="cancelOk" data-id="' + esc(d.id) + '">Cancel order</button>');
  ACTS.cancelOk = d => { closeModal(); res(ANX.cancel(d.id)); };
  ACTS.holdModal = d => modal('Place ' + d.id + ' on hold', '<label>Reason</label><select id="h-r">' + opts(ANX.HOLD_REASONS.map(x => [x, x])) + '</select><label>Note (optional)</label><input id="h-n" maxlength="100">', '<button class="btn" data-act="closeModal">Cancel</button><button class="btn pri" data-act="holdOk" data-id="' + esc(d.id) + '">Place hold</button>');
  ACTS.holdOk = d => { const r = $('#h-r').value, n = $('#h-n').value; closeModal(); res(ANX.setHold(d.id, r, n)); };
  ACTS.label = d => { const o = ANX.order(d.id); modal('Parcel label', '<div class="label-print"><div style="font-size:11px;letter-spacing:1px">ASEANEXUS FULFILMENT (DEMO)</div><div style="font-size:30px;font-weight:800;margin:6px 0">' + esc(o.cc) + ' / ' + esc(o.city) + '</div><div style="font-size:15px">' + esc(o.customer) + '</div><hr><div class="mono" style="font-size:18px;font-weight:700">' + esc(o.tn) + '</div><div class="small">Order ' + esc(o.id) + ' / ' + o.kg.toFixed(2) + ' kg / ' + esc(o.service) + '</div><div style="margin-top:8px;border:2px solid #000;display:inline-block;padding:2px 8px;font-weight:700">DDP - DUTIES PREPAID</div><div class="small" style="margin-top:8px">Demo label. No barcode is generated in this demo.</div></div>', '<button class="btn" data-act="closeModal">Close</button><button class="btn pri" data-act="doPrint">Print</button>'); };
  ACTS.doPrint = () => { document.body.classList.add('printing'); window.print(); document.body.classList.remove('printing'); };

  /* ---------- Tracking ---------- */
  V.track = {
    render(arg) {
      const s = S(), recent = s.orders.filter(ANX.isActive).slice(-6).reverse();
      let body = '';
      if (arg) {
        const o = ANX.order(arg);
        if (!o) body = '<div class="card"><div class="err">No parcel found for "' + esc(arg) + '". Check the tracking number (starts with ANX) or order ID (SO-...).</div></div>';
        else {
          const idx = ANX.stageIdx(o), eta = o.status === 'Delivered' ? 'Delivered ' + dt(o.pod.at) : 'Promised by ' + dt(o.promise);
          const pub = ANX.STAGES.map((st, i) => '<div class="' + (o.status === 'Cancelled' ? '' : i < idx ? 'done' : i === idx ? (o.hold ? 'hold' : 'cur') : '') + '">' + esc(st) + '</div>').join('');
          const tl = o.events.slice().reverse().map(e => '<li class="' + (e.s === 'On hold' ? 'bad' : '') + '"><b>' + esc(e.s === 'On hold' ? 'Delay' : e.s) + '</b> <small>' + dt(e.t) + (e.l ? ' / ' + esc(e.l) : '') + '</small>' + esc(e.n) + '</li>').join('');
          body = card('<span class="mono">' + esc(o.tn) + '</span> ' + statusPill(o), 'From ASEANexus hub, KLIA Aeropolis (Malaysia) to ' + esc(o.city) + ', ' + esc(cName(o.cc)) + ' / ' + esc(eta), '<div class="stepper">' + pub + '</div>' + (o.hold ? '<div class="err">This parcel is delayed: ' + esc(o.hold.reason) + '. Our team is working on it.</div>' : '') + '<div class="pill ok" style="margin:8px 0">DDP: duties and taxes prepaid. Nothing to pay on delivery.</div>') +
            '<div class="grid g2" style="margin-top:16px">' + card('Journey', '', '<ul class="tl">' + tl + '</ul>') + card('Parcel', '', '<dl class="kv"><dt>Order</dt><dd><a href="#/orders/' + esc(o.id) + '">' + esc(o.id) + '</a></dd><dt>Sender</dt><dd>' + esc(o.merchant) + '</dd><dt>Recipient</dt><dd>' + esc(o.customer) + '</dd><dt>Service</dt><dd>' + esc(o.service) + '</dd><dt>Weight</dt><dd>' + o.kg.toFixed(2) + ' kg</dd><dt>Items</dt><dd>' + o.lines.map(l => esc(ANX.sku(l.sku).name) + ' x' + l.qty).join('<br>') + '</dd></dl>') + '</div>';
        }
      }
      return demoBanner + card('Track a parcel', 'Enter a tracking number (ANX...) or order ID (SO-...).', '<div class="filters"><input id="t-q" style="min-width:300px" placeholder="e.g. ' + esc(recent[0] ? recent[0].tn : 'ANX00000000SG') + '" value="' + esc(arg || '') + '" maxlength="40"><button class="btn pri" data-act="trackGo">Track</button></div><div class="small">Recent active parcels: ' + recent.map(o => '<a class="mono" href="#/track/' + esc(o.tn) + '">' + esc(o.tn) + '</a>').join(' &nbsp; ') + '</div>') + '<div style="margin-top:16px">' + body + '</div>';
    },
    mount() { const q = $('#t-q'); if (q) q.addEventListener('keydown', e => { if (e.key === 'Enter') ACTS.trackGo(); }); }
  };
  ACTS.trackGo = () => { const v = $('#t-q').value.trim(); if (v) location.hash = '#/track/' + encodeURIComponent(v); };

  /* ---------- WMS ---------- */
  const ZONES = [['INB', 'Inbound dock & receiving', 0, 0, 45, 20, 900], ['CUS', 'Customs inspection cage', 45, 0, 15, 20, 300], ['RET', 'Returns & QC', 60, 0, 25, 20, 500], ['COLD', 'Controlled-temp storage', 85, 0, 20, 20, 400], ['ADM', 'AMR charging & admin', 105, 0, 20, 20, 400], ['BND', 'Bonded storage (racking)', 0, 20, 90, 40, 3600], ['AMR', 'AMR goods-to-person pick zone', 90, 20, 35, 40, 1400], ['AMR', 'AMR goods-to-person pick zone', 0, 60, 20, 20, 400], ['PACK', 'Pack & value-added', 20, 60, 50, 20, 1000], ['OUT', 'Sort & outbound dock', 70, 60, 55, 20, 1100]];
  function zoneUtil(z) {
    const s = S(), sum = zn => s.skus.filter(k => k.zone === zn).reduce((a, k) => a + k.onHand, 0), O = s.orders;
    const cnt = st => O.filter(o => o.status === st && !o.hold).length;
    return ({ BND: sum('BND') / 1500, AMR: sum('AMR') / 6500, COLD: sum('COLD') / 2200, INB: s.asn.filter(a => a.status === 'Expected' && a.eta < ANX.now() + 8 * H).length / 6, CUS: O.filter(o => o.hold && o.hold.reason === 'Customs inspection').length / 10, RET: 0.18, ADM: 0.3, PACK: (cnt('Picking') + cnt('Packed')) / 12, OUT: (cnt('Manifested')) / 25 }[z] || 0);
  }
  function floorMap(a) {
    const sc = 8; let s = '<svg id="floor" viewBox="0 0 1000 640" width="100%" role="img" aria-label="Warehouse floor plan, 125 by 80 metres"><rect width="1000" height="640" fill="#f7f9fc" rx="8"/>';
    const col = u => u > .85 ? '#f8c9cc' : u > .65 ? '#fde3b0' : '#d9ecff';
    ZONES.forEach(z => { const u = Math.min(1, zoneUtil(z[0])), x = z[2] * sc, y = z[3] * sc, w = z[4] * sc, h = z[5] * sc; s += '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + col(u) + '" stroke="#8aa2c8" stroke-width="2"/><title>' + esc(z[1] + ' / ' + n0(z[6]) + ' m2 / load ' + Math.round(u * 100) + '%') + '</title>' +
      (z[0] === 'BND' ? Array.from({ length: 13 }, (_, i) => '<rect x="' + (x + 14 + i * 54) + '" y="' + (y + 40) + '" width="30" height="240" fill="#a9c3ea" opacity=".7"/>').join('') : '') +
      (z[0] === 'COLD' || z[0] === 'CUS' ? '<pattern id="pt' + z[0] + '" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#7aa0d6" stroke-width="1"/></pattern><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#pt' + z[0] + ')" opacity=".5"/>' : '') +
      '<text x="' + (x + 8) + '" y="' + (y + 18) + '" font-size="' + (z[4] <= 25 ? 10.5 : 12) + '" font-weight="700" fill="#14213a">' + esc(z[4] <= 25 ? ({ CUS: 'Customs cage', RET: 'Returns & QC', COLD: 'Cold / temp', ADM: 'AMR charging', AMR: 'AMR pick' }[z[0]]) : z[1]) + '</text><text x="' + (x + 8) + '" y="' + (y + 33) + '" font-size="10.5" fill="#44546f">' + n0(z[6]) + ' m2 / load ' + Math.round(u * 100) + '%</text></g>'; });
    s += '<g id="robots"></g><text x="8" y="632" font-size="10" fill="#5b6b85">Plan 125 m x 80 m = 10,000 m2 (illustrative layout). Robots are animated for the demo; positions are not real data.</text></svg>';
    return s;
  }
  let raf = null;
  function robotLoop() {
    cancelAnimationFrame(raf);
    const g = document.getElementById('robots'); if (!g) return;
    const act = Math.round(analytics().util / 100 * 48), items = [];
    for (let i = 0; i < Math.min(48, act); i++) items.push(i);
    g.innerHTML = items.map(i => '<rect data-i="' + i + '" width="9" height="9" rx="2" fill="#0e9aa7" stroke="#fff" stroke-width="1.2"/>').join('');
    const R = $$('rect', g);
    const lanes = [[728, 168, 990, 168], [728, 212, 990, 212], [728, 256, 990, 256], [728, 300, 990, 300], [728, 344, 990, 344], [728, 388, 990, 388], [728, 432, 990, 432], [10, 484, 150, 484], [10, 520, 150, 520]];
    (function f(ts) {
      R.forEach((r, k) => { const ln = lanes[k % lanes.length], p = (Math.sin(ts / (1800 + k * 130) + k) + 1) / 2; r.setAttribute('x', (ln[0] + (ln[2] - ln[0]) * p).toFixed(1)); r.setAttribute('y', ln[1] - 4 + (k % 3)); });
      if (document.getElementById('robots')) raf = requestAnimationFrame(f);
    })(0);
  }
  V.wms = {
    render() {
      const a = analytics(), s = a.s, tab = UI.state.wmsTab, O = s.orders, t = a.t;
      const tabs = [['floor', 'Floor & zones'], ['stock', 'Inventory'], ['inbound', 'Inbound (ASN)'], ['pick', 'Picking & AMR'], ['log', 'Adjustment log']];
      const th = '<div class="tabs">' + tabs.map(x => '<a class="' + (tab === x[0] ? 'on' : '') + '" data-act="wmsTab" data-t="' + x[0] + '">' + x[1] + '</a>').join('') + '</div>';
      let body = '';
      if (tab === 'floor') {
        const zt = table([{ h: 'Zone', f: z => esc(z[1]) }, { h: 'Area m2', cls: 'num', f: z => n0(z[6]) }, { h: 'Load', f: z => { const u = Math.min(1, zoneUtil(z[0])) * 100; return '<div class="bar ' + (u > 85 ? 'bad' : u > 65 ? 'warn' : '') + '" style="width:120px"><i style="width:' + u + '%"></i></div>'; } }, { h: '%', cls: 'num', f: z => Math.round(Math.min(1, zoneUtil(z[0])) * 100) + '%' }], [...new Map(ZONES.map(z => [z[0], [z[0], z[1], 0, 0, 0, 0, ZONES.filter(q => q[0] === z[0]).reduce((x, q) => x + q[6], 0)]])).values()]);
        body = '<div class="grid g-21">' + card('Floor plan', '10,000 m2 smart bonded warehouse. Hover a zone for details.', floorMap(a), '<span class="pill mut">Zone load is derived from current stock and orders</span>') + card('Zones', 'Total 10,000 m2', zt) + '</div>';
      } else if (tab === 'stock') {
        const q = UI.state.skuF.toLowerCase(), rows = s.skus.filter(k => !q || k.sku.toLowerCase().includes(q) || k.name.toLowerCase().includes(q) || k.merchant.toLowerCase().includes(q));
        body = card('Inventory (bonded and duty-paid stock)', 'Available = on hand minus allocated. Red = at or below reorder point.', '<div class="filters"><input id="sk-q" placeholder="Search SKU, name or merchant" value="' + esc(UI.state.skuF) + '" style="min-width:260px"><span style="flex:1"></span><button class="btn pri" data-act="skuModal">+ New SKU</button></div>' +
          table([{ h: 'SKU', f: k => '<span class="mono">' + esc(k.sku) + '</span>' }, { h: 'Item', f: k => esc(k.name) }, { h: 'Merchant', f: k => esc(k.merchant) }, { h: 'HS', f: k => esc(k.hs) }, { h: 'Zone / bin', f: k => esc(k.zone) + ' / ' + esc(k.bin) }, { h: 'Customs', f: k => k.bonded ? '<span class="pill info">Bonded</span>' : '<span class="pill mut">Duty-paid</span>' }, { h: 'On hand', cls: 'num', f: k => n0(k.onHand) }, { h: 'Allocated', cls: 'num', f: k => n0(k.alloc) }, { h: 'Available', cls: 'num', f: k => '<b style="color:' + (ANX.avail(k) <= k.reorder ? 'var(--bad)' : 'inherit') + '">' + n0(ANX.avail(k)) + '</b>' }, { h: 'Reorder', cls: 'num', f: k => k.reorder }, { h: '', f: k => '<button class="btn sm" data-act="adjModal" data-sku="' + esc(k.sku) + '">Adjust</button> <button class="btn sm" data-act="asnModal" data-sku="' + esc(k.sku) + '">+ASN</button>' }], rows, { empty: 'No SKUs match' }));
      } else if (tab === 'inbound') {
        const rows = s.asn.slice().sort((x, y) => (x.status === 'Expected' ? 0 : 1) - (y.status === 'Expected' ? 0 : 1) || x.eta - y.eta).slice(0, 40);
        body = card('Inbound: advance shipping notices (ASN)', 'Receiving adds the quantity to on-hand stock. The simulator also receives due ASNs and raises replenishment ASNs.', '<div style="margin-bottom:10px"><button class="btn pri" data-act="asnModal" data-sku="">+ New ASN</button></div>' + table([{ h: 'ASN', f: x => '<span class="mono">' + esc(x.id) + '</span>' }, { h: 'SKU', f: x => esc(x.sku) + ' ' + esc(ANX.sku(x.sku).name) }, { h: 'Supplier', f: x => esc(x.supplier) }, { h: 'Qty', cls: 'num', f: x => n0(x.qty) }, { h: 'ETA', f: x => dt(x.eta) }, { h: 'Status', f: x => x.status === 'Expected' ? '<span class="pill warn">Expected</span>' : '<span class="pill ok">Received ' + n0(x.rcvQty) + '</span>' }, { h: '', f: x => x.status === 'Expected' ? '<button class="btn sm" data-act="rcv" data-id="' + esc(x.id) + '">Receive</button>' : '' }], rows));
      } else if (tab === 'pick') {
        const hrs = []; for (let i = 11; i >= 0; i--) { const e = t - i * H; hrs.push({ l: tm(e).slice(0, 2), v: O.reduce((n, o) => n + o.events.filter(x => x.s === 'Picking' && x.t > e - H && x.t <= e).length, 0) }); }
        const wave = O.filter(o => ['Allocated', 'Picking'].includes(o.status) && !o.hold).slice(-12).reverse();
        body = '<div class="grid g3">' + card('AMR fleet (48 units, simulated)', '', '<dl class="kv"><dt>Active</dt><dd>' + Math.round(a.util / 100 * 48) + '</dd><dt>Charging</dt><dd>' + Math.min(6, 48 - Math.round(a.util / 100 * 48)) + '</dd><dt>Idle</dt><dd>' + Math.max(0, 48 - Math.round(a.util / 100 * 48) - 6) + '</dd><dt>Utilisation</dt><dd>' + a.util + '%</dd><dt>Orders picking</dt><dd>' + a.picking + '</dd></dl>') +
          card('Pick releases per hour', 'Orders released to AMR, last 12 hours (model time)', charts.bars(hrs, 400, 170, '#0e9aa7')) + card('Throughput check', 'Design basis', '<div class="small">Average ' + n0(1800000 / 365 / 24) + ' parcels/hour at 1.8M/yr. Peak (x1.6): ' + n0(1800000 / 365 / 24 * 1.6) + '/hour. This demo handles a small sample volume.</div>') + '</div>' +
          '<div style="margin-top:16px">' + card('Pick queue', 'Orders allocated or being picked. Advance in the order page, or use the buttons.', table([{ h: 'Order', f: o => orderLink(o.id) }, { h: 'Items', f: o => o.lines.map(l => esc(ANX.sku(l.sku).bin) + ' x' + l.qty).join(', ') }, { h: 'Status', f: o => statusPill(o) }, { h: '', f: o => '<button class="btn sm" data-act="adv" data-id="' + esc(o.id) + '">Advance</button>' }], wave, { empty: 'Pick queue is empty' }), '<button class="btn" data-act="releaseWave">Release all allocated to AMR</button>') + '</div>';
      } else {
        body = card('Stock adjustment log', 'Cycle counts and manual corrections', table([{ h: 'When', f: x => dt(x.t) }, { h: 'SKU', f: x => esc(x.sku) }, { h: 'Change', cls: 'num', f: x => (x.delta > 0 ? '+' : '') + x.delta }, { h: 'Reason', f: x => esc(x.reason) }], s.adj.slice(0, 50), { empty: 'No manual adjustments yet' }));
      }
      return demoBanner + '<div class="grid g4" style="margin-bottom:16px">' + [['SKUs', s.skus.length], ['Units on hand', n0(s.skus.reduce((x, k) => x + k.onHand, 0))], ['Below reorder', a.lowSku.length], ['ASNs expected', s.asn.filter(x => x.status === 'Expected').length]].map(c => '<div class="card kpi"><div class="l">' + c[0] + '</div><div class="v">' + c[1] + '</div></div>').join('') + '</div>' + th + body;
    },
    mount() {
      robotLoop(); const q = $('#sk-q'); if (q) q.addEventListener('input', () => { UI.state.skuF = q.value; const p = q.selectionStart; render(); const n = $('#sk-q'); n.focus(); n.setSelectionRange(p, p); });
    }
  };
  ACTS.wmsTab = d => { UI.state.wmsTab = d.t; render(); };
  ACTS.rcv = d => res(ANX.receiveASN(d.id));
  ACTS.releaseWave = () => { let n = 0, bad = 0; S().orders.filter(o => o.status === 'Allocated' && !o.hold).forEach(o => { const r = ANX.advance(o.id); r.ok ? n++ : bad++; }); toast('Released ' + n + ' orders to AMR' + (bad ? ', ' + bad + ' failed' : ''), n ? 'ok' : 'bad'); render(); };
  ACTS.adjModal = d => { const k = ANX.sku(d.sku); modal('Adjust stock: ' + k.sku, '<p class="small">' + esc(k.name) + ' / on hand ' + k.onHand + ', allocated ' + k.alloc + '</p><label>Change (use negative to reduce)</label><input id="a-d" type="number" step="1" value="0"><label>Reason</label><select id="a-r"><option>Cycle count</option><option>Damaged</option><option>Found stock</option><option>Customs seizure</option><option>Other</option></select><div id="a-e"></div>', '<button class="btn" data-act="closeModal">Cancel</button><button class="btn pri" data-act="adjOk" data-sku="' + esc(k.sku) + '">Apply</button>'); };
  ACTS.adjOk = d => { const r = ANX.adjustStock(d.sku, Number($('#a-d').value), $('#a-r').value); if (!r.ok) { $('#a-e').innerHTML = '<div class="err">' + esc(r.msg) + '</div>'; return; } closeModal(); res(r); };
  ACTS.asnModal = d => modal('New inbound ASN', '<label>SKU</label><select id="s-k">' + opts(S().skus.map(k => [k.sku, k.sku + ' - ' + k.name]), d.sku) + '</select><div class="row"><div><label>Quantity</label><input id="s-q" type="number" min="1" step="1" value="100"></div><div><label>ETA in hours</label><input id="s-h" type="number" min="1" max="720" value="6"></div></div><label>Supplier</label><input id="s-s" maxlength="60" value="Merchant"><div id="s-e"></div>', '<button class="btn" data-act="closeModal">Cancel</button><button class="btn pri" data-act="asnOk">Create ASN</button>');
  ACTS.asnOk = () => { const r = ANX.createASN($('#s-k').value, Number($('#s-q').value), $('#s-s').value, Number($('#s-h').value) || 6); if (!r.ok) { $('#s-e').innerHTML = '<div class="err">' + esc(r.msg) + '</div>'; return; } closeModal(); res(r); };
  ACTS.skuModal = () => modal('New SKU', '<div class="row"><div><label>SKU code</label><input id="k-s" maxlength="16" placeholder="AB-1234"></div><div><label>HS code</label><select id="k-h">' + opts(S().settings.hs.map(h => [h[0], h[0] + ' ' + h[1]])) + '</select></div></div><label>Name</label><input id="k-n" maxlength="80"><div class="row"><div><label>Price (MYR)</label><input id="k-p" type="number" step="0.01" min="0.01"></div><div><label>Weight (kg)</label><input id="k-w" type="number" step="0.01" min="0.01"></div></div><div class="row"><div><label>Merchant</label><input id="k-m" maxlength="60"></div><div><label>Zone</label><select id="k-z"><option value="AMR">AMR pick zone</option><option value="BND">Bonded racking</option><option value="COLD">Controlled temp</option></select></div></div><div class="row"><div><label>Reorder point</label><input id="k-r" type="number" value="20" min="0"></div><div><label>Customs status</label><select id="k-b"><option value="1">Bonded</option><option value="0">Duty-paid</option></select></div></div><div id="k-e"></div>', '<button class="btn" data-act="closeModal">Cancel</button><button class="btn pri" data-act="skuOk">Add SKU</button>');
  ACTS.skuOk = () => { const r = ANX.addSKU({ sku: $('#k-s').value.trim().toUpperCase(), hs: $('#k-h').value, name: $('#k-n').value.trim(), priceMYR: Number($('#k-p').value), kg: Number($('#k-w').value), merchant: $('#k-m').value.trim(), zone: $('#k-z').value, reorder: Number($('#k-r').value), bonded: $('#k-b').value === '1' }); if (!r.ok) { $('#k-e').innerHTML = '<div class="err">' + esc(r.msg) + '</div>'; return; } closeModal(); res(r); };

  /* ---------- TMS ---------- */
  V.tms = {
    render() {
      const s = S(), t = ANX.now(), f = UI.state.tmsF;
      let trips = s.trips.slice().sort((a, b) => b.depart - a.depart);
      const rows = trips.filter(x => f === 'all' || (f === 'open' ? x.status !== 'Arrived' : x.status === 'Arrived')).slice(0, 40);
      const lanes = ANX.CC.map(c => { const ts = s.trips.filter(x => x.cc === c), done = ts.filter(x => x.status === 'Arrived'); return { c, n: ts.length, transit: ts.filter(x => x.status === 'In transit').length, planned: ts.filter(x => x.status === 'Planned').length, delayed: ts.filter(x => x.delay > 0).length, parcels: ts.reduce((a, x) => a + x.orders.length, 0), done: done.length }; });
      const fl = ['open', 'Open trips'], fa = ['done', 'Arrived'], fall = ['all', 'All'];
      return demoBanner + '<div class="grid g4" style="margin-bottom:16px">' + [['In transit', s.trips.filter(x => x.status === 'In transit').length], ['Planned', s.trips.filter(x => x.status === 'Planned').length], ['Delayed', s.trips.filter(x => x.delay > 0 && x.status !== 'Arrived').length], ['Parcels on manifests', s.trips.filter(x => x.status !== 'Arrived').reduce((a, x) => a + x.orders.length, 0)]].map(c => '<div class="card kpi"><div class="l">' + c[0] + '</div><div class="v">' + c[1] + '</div></div>').join('') + '</div>' +
        '<div class="grid g-21">' + card('Linehaul network', 'KLIA Aeropolis hub to ASEAN-6', networkMap(s.trips)) + card('Lane summary', 'All trips in workspace', table([{ h: 'Lane', f: r => 'KUL to ' + flag(r.c) }, { h: 'Mode', f: r => ANX.COUNTRIES[r.c].mode }, { h: 'Transit', cls: 'num', f: r => ANX.COUNTRIES[r.c].transitH + ' h' }, { h: 'Now', cls: 'num', f: r => r.transit + ' / ' + r.planned }, { h: 'Late', cls: 'num', f: r => r.delayed }], lanes) + '<div class="small" style="margin-top:6px">Now = in transit / planned. Transit times are planning values.</div>') + '</div>' +
        '<div style="margin-top:16px">' + card('Trips & manifests', 'Dispatch moves manifested parcels into linehaul. Arrive hands them to the destination gateway. The simulator does both on schedule when ON.', '<div class="tabs">' + [fl, fa, fall].map(x => '<a class="' + (f === x[0] ? 'on' : '') + '" data-act="tmsF" data-f="' + x[0] + '">' + x[1] + '</a>').join('') + '</div>' +
          table([{ h: 'Trip', f: r => '<span class="mono">' + esc(r.id) + '</span>' }, { h: 'Lane', f: r => 'KUL to ' + flag(r.cc) + ' ' + esc(cName(r.cc)) }, { h: 'Mode', f: r => esc(r.mode) + ' ' + esc(r.vehicle) }, { h: 'Departs', f: r => dt(r.departedAt || r.depart + r.delay * 60e3) }, { h: 'ETA', f: r => dt(ANX.tripEta(r)) }, { h: 'Load', f: r => '<div class="bar ' + (r.orders.length / r.cap > .9 ? 'warn' : '') + '" style="width:90px"><i style="width:' + Math.min(100, r.orders.length / r.cap * 100) + '%"></i></div><span class="small">' + r.orders.length + ' / ' + r.cap + ' parcels</span>' }, { h: 'Status', f: r => '<span class="pill ' + (r.status === 'Arrived' ? 'ok' : r.status === 'In transit' ? 'warn' : 'info') + '">' + esc(r.status) + '</span>' + (r.delay ? ' <span class="pill bad">+' + r.delay + 'm</span>' : '') }, { h: '', f: r => (r.status === 'Planned' ? '<button class="btn sm" data-act="disp" data-id="' + esc(r.id) + '">Dispatch</button> ' : '') + (r.status === 'In transit' ? '<button class="btn sm" data-act="arr" data-id="' + esc(r.id) + '">Mark arrived</button> ' : '') + (r.status !== 'Arrived' ? '<button class="btn sm" data-act="dly" data-id="' + esc(r.id) + '">Delay</button> ' : '') + '<button class="btn sm" data-act="manifest" data-id="' + esc(r.id) + '">Manifest</button>' }], rows, { empty: 'No trips in this view' })) + '</div>';
    }
  };
  ACTS.tmsF = d => { UI.state.tmsF = d.f; render(); };
  ACTS.disp = d => res(ANX.dispatchTrip(d.id));
  ACTS.arr = d => res(ANX.arriveTrip(d.id));
  ACTS.dly = d => modal('Delay ' + d.id, '<label>Delay (minutes)</label><input id="d-m" type="number" min="1" max="1440" value="60"><div id="d-e"></div>', '<button class="btn" data-act="closeModal">Cancel</button><button class="btn pri" data-act="dlyOk" data-id="' + esc(d.id) + '">Apply delay</button>');
  ACTS.dlyOk = d => { const r = ANX.delayTrip(d.id, Number($('#d-m').value)); if (!r.ok) { $('#d-e').innerHTML = '<div class="err">' + esc(r.msg) + '</div>'; return; } closeModal(); res(r); };
  ACTS.manifest = d => { const tr = S().trips.find(x => x.id === d.id); modal('Manifest ' + tr.id, '<p class="small">' + esc(tr.mode) + ' to ' + esc(cName(tr.cc)) + ' / vehicle ' + esc(tr.vehicle) + ' / ' + tr.orders.length + ' parcels</p>' + table([{ h: 'Order', f: id => orderLink(id) }, { h: 'Tracking', f: id => { const o = ANX.order(id); return o ? trackLink(o.tn) : '-'; } }, { h: 'Customer', f: id => { const o = ANX.order(id); return o ? esc(o.customer) : ''; } }, { h: 'kg', cls: 'num', f: id => { const o = ANX.order(id); return o ? o.kg.toFixed(2) : ''; } }], tr.orders.slice(0, 200), { empty: 'No parcels on this manifest yet', maxh: 320 }), '<button class="btn" data-act="closeModal">Close</button>'); };

  /* ---------- Duty engine ---------- */
  V.duty = {
    render() {
      const st = S().settings, d = UI.state.duty = UI.state.duty || { cc: 'SG', lines: [{ hs: '3304.99', v: 120 }, { hs: '', v: 0 }, { hs: '', v: 0 }], kg: 0.5, inc: 'DDP' };
      const hsOpts = [['', '- none -']].concat(st.hs.map(h => [h[0], h[0] + '  ' + h[1]]));
      return demoBanner + '<div class="grid g-12"><div>' + card('Shipment', 'HS-code based duty and tax estimate, DDP model', '<div class="f"><label>Destination</label><select id="d-cc">' + opts(ANX.CC.map(c => [c, cName(c) + ' (' + ANX.COUNTRIES[c].cur + ')']), d.cc) + '</select>' +
        d.lines.map((l, i) => '<div class="row" style="grid-template-columns:2fr 1fr;margin-top:6px"><div><label>Line ' + (i + 1) + ': HS code</label><select class="d-hs">' + opts(hsOpts, l.hs) + '</select></div><div><label>Value (MYR)</label><input class="d-v" type="number" min="0" step="0.01" value="' + l.v + '"></div></div>').join('') +
        '<label>Parcel weight (kg)</label><input id="d-kg" type="number" min="0.1" step="0.1" value="' + d.kg + '"><div class="small" style="margin-top:10px">Freight is estimated from weight and lane. Insurance and fees come from Settings.</div></div>') + '</div><div id="d-out">' + dutyOut(d) + '</div></div>';
    },
    mount() {
      const upd = () => { const d = UI.state.duty; d.cc = $('#d-cc').value; d.kg = Number($('#d-kg').value) || 0.1; d.lines = $$('.d-hs').map((e, i) => ({ hs: e.value, v: Number($$('.d-v')[i].value) || 0 })); $('#d-out').innerHTML = dutyOut(d); };
      $$('#main select,#main input').forEach(e => e.addEventListener('input', upd));
    }
  };
  function dutyOut(d) {
    const lines = d.lines.filter(l => l.hs && l.v > 0).map(l => ({ hs: l.hs, valueMYR: l.v }));
    if (!lines.length) return card('Estimate', '', '<div class="empty">Enter at least one line with an HS code and value above zero.</div>');
    const one = ANX.calcDDP(d.cc, lines, d.kg);
    const cmp = ANX.CC.map(c => ({ c, r: ANX.calcDDP(c, lines, d.kg) }));
    const mx = Math.max(...cmp.filter(x => !x.r.error).map(x => x.r.total), 1);
    return card('Estimate for ' + esc(cName(d.cc)), 'Merchant prepays everything. The recipient pays nothing on delivery.', ddpTable(one) + (one.error ? '' : '<div class="grid g3" style="margin-top:12px"><div><div class="small">Customs value (CIF)</div><b>' + rm(one.cif) + '</b></div><div><div class="small">Duty + tax effective rate</div><b>' + (one.taxes / one.goods * 100).toFixed(1) + '% of goods</b></div><div><div class="small">All-in landed cost</div><b>' + rm(one.landed) + '</b></div></div>')) +
      '<div style="margin-top:16px">' + card('Compare all ASEAN-6', 'Same shipment, total duty + tax + DDP fee', '<div class="tw"><table><thead><tr><th>Country</th><th class="num">Duty</th><th class="num">VAT/GST</th><th class="num">Fee</th><th class="num">Total (RM)</th><th></th></tr></thead><tbody>' + cmp.map(x => x.r.error ? '<tr><td>' + flag(x.c) + '</td><td colspan="5">' + esc(x.r.error) + '</td></tr>' : '<tr><td>' + flag(x.c) + ' ' + esc(cName(x.c)) + '</td><td class="num">' + n2(x.r.duty) + '</td><td class="num">' + n2(x.r.vat) + '</td><td class="num">' + n2(x.r.fee) + '</td><td class="num"><b>' + n2(x.r.total) + '</b></td><td style="width:140px"><div class="bar"><i style="width:' + x.r.total / mx * 100 + '%"></i></div></td></tr>').join('') + '</tbody></table></div>') + '</div>' +
      '<div class="small" style="margin-top:10px">Illustrative rates for demonstration. They are not official tariffs. Before real use, check each country\'s customs tariff and low-value consignment rules. Rates can be edited in Settings.</div>';
  }

  /* ---------- Settings & data ---------- */
  V.settings = {
    render() {
      const s = S(), st = s.settings;
      let size = 0; try { size = (localStorage.getItem('anx.demo.v1') || '').length; } catch (e) { /* ignore */ }
      const ct = table([{ h: 'Country', f: c => flag(c) + ' ' + esc(cName(c)) }, { h: 'VAT/GST %', f: c => '<input class="st-vat" data-c="' + c + '" type="number" step="0.1" min="0" max="50" value="' + st.vat[c] + '" style="width:80px">' }, { h: 'Duty de minimis (RM)', f: c => '<input class="st-dm" data-c="' + c + '" type="number" step="1" min="0" value="' + st.dutyDeMinMYR[c] + '" style="width:100px">' }, { h: 'FX: 1 MYR =', f: c => '<input class="st-fx" data-c="' + c + '" type="number" step="0.0001" min="0.0001" value="' + st.fx[ANX.COUNTRIES[c].cur] + '" style="width:100px"> ' + ANX.COUNTRIES[c].cur }, { h: 'Freight base RM', f: c => '<input class="st-fb" data-c="' + c + '" type="number" step="0.1" min="0" value="' + st.freightBaseMYR[c] + '" style="width:80px">' }, { h: 'Freight RM/kg', f: c => '<input class="st-fk" data-c="' + c + '" type="number" step="0.1" min="0" value="' + st.freightPerKgMYR[c] + '" style="width:80px">' }], ANX.CC);
      const ht = table([{ h: 'HS code', f: r => '<span class="mono">' + esc(r[0]) + '</span>' }, { h: 'Description', f: r => esc(r[1]) }].concat(ANX.CC.map((c, i) => ({ h: c + ' %', f: r => '<input class="st-hs" data-code="' + esc(r[0]) + '" data-i="' + i + '" type="number" step="0.1" min="0" max="200" value="' + r[2 + i] + '" style="width:64px">' }))), st.hs, { maxh: 360 });
      return demoBanner + card('Rates & fees', 'All rates are illustrative demo values. Edit them to test scenarios. Changes apply to new orders and estimates.', '<div class="f">' + ct + '<div class="row" style="margin-top:12px;grid-template-columns:repeat(3,1fr)"><div><label>Insurance % of goods</label><input id="st-ins" type="number" step="0.1" min="0" max="10" value="' + st.insurancePct + '"></div><div><label>DDP service fee % of goods</label><input id="st-fee" type="number" step="0.1" min="0" max="20" value="' + st.ddpFeePct + '"></div><div><label>Minimum DDP fee (RM)</label><input id="st-min" type="number" step="0.1" min="0" value="' + st.ddpFeeMinMYR + '"></div></div></div>') +
        '<div style="margin-top:16px">' + card('HS tariff table: duty % by destination', 'Add or change codes. Orders and SKUs use these rates.', '<div class="f">' + ht + '</div><div class="filters" style="margin-top:12px"><button class="btn" data-act="hsAdd">+ Add HS code</button><span style="flex:1"></span><button class="btn pri" data-act="saveRates">Save rates</button></div><div id="st-msg"></div>') + '</div>' +
        '<div class="grid g2" style="margin-top:16px">' + card('Your data', 'Stored only in this browser (localStorage, ' + Math.round(size / 1024) + ' KB used). Clearing browser data erases it.', '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="backup">Download backup (JSON)</button><button class="btn" data-act="restoreModal">Restore backup</button><button class="btn bad" data-act="resetModal">Reset to demo data</button></div>' + (ANX.saveError ? '<div class="err">Save error: ' + esc(ANX.saveError) + '</div>' : '')) +
        card('Audit log', 'Manual actions in this browser', '<ul class="feed" style="max-height:200px">' + (s.audit.slice(0, 40).map(a => '<li><time>' + tm(a.t) + '</time><span>' + esc(a.text) + '</span></li>').join('') || '<li>No manual actions yet</li>') + '</ul>') + '</div>';
    }
  };
  ACTS.saveRates = () => {
    const st = S().settings, bad = [], num = (el, lo, hi) => { const v = Number(el.value); if (el.value === '' || !isFinite(v) || v < lo || v > hi) { bad.push(el); return null; } return v; };
    const nv = JSON.parse(JSON.stringify(st));
    $$('.st-vat').forEach(e => { const v = num(e, 0, 50); if (v != null) nv.vat[e.dataset.c] = v; });
    $$('.st-dm').forEach(e => { const v = num(e, 0, 1e6); if (v != null) nv.dutyDeMinMYR[e.dataset.c] = v; });
    $$('.st-fx').forEach(e => { const v = num(e, 0.0001, 1e6); if (v != null) nv.fx[ANX.COUNTRIES[e.dataset.c].cur] = v; });
    $$('.st-fb').forEach(e => { const v = num(e, 0, 1e4); if (v != null) nv.freightBaseMYR[e.dataset.c] = v; });
    $$('.st-fk').forEach(e => { const v = num(e, 0, 1e4); if (v != null) nv.freightPerKgMYR[e.dataset.c] = v; });
    $$('.st-hs').forEach(e => { const v = num(e, 0, 200); const r = nv.hs.find(x => x[0] === e.dataset.code); if (v != null && r) r[2 + Number(e.dataset.i)] = v; });
    [['#st-ins', 'insurancePct', 0, 10], ['#st-fee', 'ddpFeePct', 0, 20], ['#st-min', 'ddpFeeMinMYR', 0, 1e4]].forEach(a => { const v = num($(a[0]), a[2], a[3]); if (v != null) nv[a[1]] = v; });
    if (bad.length) { bad.forEach(e => e.style.outline = '2px solid #c4262e'); $('#st-msg').innerHTML = '<div class="err">' + bad.length + ' value(s) are invalid and were not saved. Fix the red fields.</div>'; return; }
    ANX.state().settings = nv; ANX.audit('Updated rates and fees'); ANX.save(true); toast('Rates saved', 'ok'); render();
  };
  ACTS.hsAdd = () => modal('Add HS code', '<div class="row"><div><label>HS code (e.g. 8501.10)</label><input id="h-c" maxlength="10"></div><div><label>Description</label><input id="h-d" maxlength="60"></div></div><p class="small">Duty % per country (MY SG ID TH VN PH)</p><div class="row" style="grid-template-columns:repeat(6,1fr)">' + ANX.CC.map(c => '<div><label>' + c + '</label><input class="h-r" type="number" min="0" max="200" step="0.1" value="0"></div>').join('') + '</div><div id="h-e"></div>', '<button class="btn" data-act="closeModal">Cancel</button><button class="btn pri" data-act="hsOk">Add</button>');
  ACTS.hsOk = () => { const c = $('#h-c').value.trim(), dsc = $('#h-d').value.trim(), r = $$('.h-r').map(e => Number(e.value)); let err = ''; if (!/^\d{4}\.\d{2}$/.test(c)) err = 'HS code format must be NNNN.NN'; else if (ANX.hsRow(c)) err = 'HS code already exists'; else if (!dsc) err = 'Description required'; else if (r.some(v => !isFinite(v) || v < 0 || v > 200)) err = 'Duty rates must be 0 to 200'; if (err) { $('#h-e').innerHTML = '<div class="err">' + esc(err) + '</div>'; return; } ANX.state().settings.hs.push([c, dsc].concat(r)); ANX.audit('Added HS ' + c); ANX.save(true); closeModal(); toast('HS code added', 'ok'); render(); };
  ACTS.backup = () => { download('aseanexus-backup-' + new Date().toISOString().slice(0, 10) + '.json', ANX.exportJSON(), 'application/json'); toast('Backup downloaded', 'ok'); };
  ACTS.restoreModal = () => modal('Restore backup', '<p class="small">Choose a backup JSON file made by this app. It replaces all current data.</p><input type="file" id="r-f" accept=".json,application/json"><div id="r-e"></div>', '<button class="btn" data-act="closeModal">Cancel</button>', () => { $('#r-f').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; if (f.size > 8e6) { $('#r-e').innerHTML = '<div class="err">File too large</div>'; return; } const r = new FileReader(); r.onload = () => { const m = ANX.importJSON(String(r.result)); if (m) $('#r-e').innerHTML = '<div class="err">' + esc(m) + '</div>'; else { closeModal(); toast('Backup restored', 'ok'); render(); } }; r.readAsText(f); }); });
  ACTS.resetModal = () => modal('Reset to demo data?', '<p>This deletes every order, stock change and setting in this browser and reloads the original sample data.</p>', '<button class="btn" data-act="closeModal">Keep my data</button><button class="btn bad" data-act="resetOk">Reset</button>');
  ACTS.resetOk = () => { ANX.reset(); closeModal(); toast('Demo data restored', 'ok'); location.hash = '#/dashboard'; render(); };

  /* ---------- About ---------- */
  V.about = {
    render() {
      return demoBanner + '<div class="grid g2">' + card('ASEANexus Fulfilment Sdn. Bhd. (fictional)', 'Business model used in this demo', '<dl class="kv"><dt>Concept</dt><dd>Bonded cross-border e-commerce fulfilment hub at KLIA Aeropolis, Malaysia</dd><dt>Markets</dt><dd>ASEAN-6: Malaysia, Singapore, Indonesia, Thailand, Vietnam, Philippines</dd><dt>Trade model</dt><dd>DDP (Delivered Duty Paid): the merchant prepays duty and tax, the buyer pays nothing at the door</dd><dt>Facility</dt><dd>10,000 m2 smart bonded warehouse with AMR robots</dd><dt>Volume basis</dt><dd>About 1.8 million parcels per year</dd><dt>Linehaul</dt><dd>Road (Malaysia, Singapore) and air (Indonesia, Thailand, Vietnam, Philippines)</dd></dl><p class="small">The company, merchants, customers and brands in this app are fictional. Created for the MSC1313 group project practice.</p>') +
        card('What is real and what is demo', 'Please read', '<ul style="margin:0;padding-left:18px;line-height:1.7"><li><b>Working in this demo:</b> order entry and CSV import, allocation, picking, packing, manifesting, trip dispatch, customs and delivery steps, holds, cancellations, stock receiving and adjustments, duty and tax engine, tracking, rate editing, backup and restore.</li><li><b>Demo only:</b> all data lives in this one browser. There is no server, no shared database, no user accounts or roles, and no real-time sync between people.</li><li><b>Simulated:</b> volumes, robots, flight and road movements, customs inspections, delays. Nothing is connected to real customs, carriers, marketplaces or robots.</li><li><b>Rates are illustrative.</b> They are not official tariffs.</li></ul>') + '</div>' +
        '<div style="margin-top:16px">' + card('What a real production system would need', 'Gaps between this demo and a live operation', '<ul style="margin:0;padding-left:18px;line-height:1.7"><li>A backend and database (multi-user, concurrent, audited) with login, roles and permissions.</li><li>Integrations: marketplace and merchant APIs for orders, carrier and airline booking, customs declaration systems, payment for duty remittance, label and barcode printing, scanners and RF devices.</li><li>Official, versioned tariff and tax data per country with legal review of low-value rules.</li><li>A real WCS/robot interface for the AMR fleet, and IoT sensors for temperature and location.</li><li>Security work: authentication, encryption, backups, monitoring, penetration testing, data-protection compliance (e.g. PDPA).</li><li>Customs bond licensing and warehouse approvals in Malaysia.</li></ul>') + '</div>';
    }
  };
})();
