/* Simpanex WMS demo - router, shell, dashboard, inbound, putaway. */
'use strict';
(function () {
const U=SIMPA.U, E=SIMPA.E;
const {el, badge, toast, modal, spark, bars, table, row, fmtTime, fmtDate, num, icon}=U;
SIMPA.routes = SIMPA.routes || {};
const NAV=[
 ['sec','Overview'],
 ['dashboard','Dashboard','dash'],
 ['map','Floor map','map'],
 ['sec','Inbound'],
 ['inbound','Receiving & ASN','inbound'],
 ['putaway','Putaway','putaway'],
 ['sec','Inventory'],
 ['inventory','Stock by SKU','inv'],
 ['counting','Cycle counts','count'],
 ['transfers','Transfers','transfer'],
 ['sec','Outbound'],
 ['orders','Orders','orders'],
 ['waves','Waves','wave'],
 ['pickpack','Pick, pack & ship','pick'],
 ['returns','Returns','ret']
];
function badgeFor(id){
  const S=E.get();
  if(id==='inbound') return S.asns.filter(a=>['scheduled','arrived','receiving'].includes(a.status)).length;
  if(id==='putaway') return E.putawayTasks().length;
  if(id==='orders') return S.orders.filter(o=>o.status==='new').length;
  if(id==='pickpack') return S.pickTasks.filter(t=>!t.done).length;
  if(id==='counting') return S.counts.filter(c=>c.status==='open').length;
  if(id==='returns') return S.returns.filter(r=>r.status==='awaiting').length;
  return 0;
}
function paintNav(active){
  const nav=document.getElementById('nav'); nav.replaceChildren();
  NAV.forEach(n=>{
    if(n[0]==='sec'){ nav.append(el('div','nsec',n[1])); return; }
    const b=el('button', n[0]===active?'on':'');
    b.append(icon(n[2]), el('span','',n[1]));
    const bd=badgeFor(n[0]); if(bd>0) b.append(el('span','bdg',String(bd)));
    b.onclick=()=>{ location.hash='#/'+n[0]; document.getElementById('side').classList.remove('open'); };
    nav.append(b);
  });
}
function route(){
  const id=(location.hash.replace(/^#\//,'')||'dashboard');
  const fn=SIMPA.routes[id]||SIMPA.routes.dashboard;
  const navItem=NAV.find(n=>n[0]===id);
  document.getElementById('ttl').textContent = navItem? navItem[1] : 'Dashboard';
  paintNav(id);
  const main=document.getElementById('main'); main.replaceChildren();
  fn(main);
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);

/* dashboard */
SIMPA.routes.dashboard=function(main){
  const S=E.get(); const k=E.kpis();
  const hist=S.hist;
  const tiles=el('div','cards c4');
  const tile=(label, val, sub, sparkVals, color)=>{
    const c=el('div','card kpi'); c.append(el('div','k',label), el('div','v',val), el('div','d',sub));
    if(sparkVals) c.append(spark(sparkVals,color));
    return c;
  };
  tiles.append(
    tile('Inventory accuracy', k.accuracy+'%', 'cycle counts, exact vs book', hist.slice(-14).map(x=>x.accuracy), '#0d9488'),
    tile('Order fill rate', k.fill+'%', 'units picked / ordered', hist.slice(-14).map(x=>x.fill), '#2563eb'),
    tile('Dock-to-stock', k.dts+' h', 'avg receipt to putaway', hist.slice(-14).map(x=>x.dts), '#d97706'),
    tile('Picked today', num(k.picksToday), num(k.unitsShipped)+' units shipped', hist.slice(-14).map(x=>x.picks), '#7c3aed')
  );
  main.append(tiles);

  const g=el('div','grid2'); g.style.marginTop='14px';
  const left=el('div','cards'); left.style.gap='14px';
  const kc=el('div','card');
  kc.append(el('h3','','Operations snapshot'), el('p','sub','Live position at '+S.wh.name+' ('+S.wh.code+')'));
  const snap=el('div','cards c4'); snap.style.gap='8px';
  const chip=(v,l)=>{ const d=el('div','card flat'); d.style.padding='10px'; d.style.border='1px solid var(--line)'; d.append(el('div','v',String(v)), el('div','k',l)); d.querySelector('.v').style.cssText='font-size:20px;font-weight:700'; d.querySelector('.k').style.cssText='font-size:11px;color:var(--mut);text-transform:uppercase;letter-spacing:.5px'; return d; };
  snap.append(chip(k.openOrders,'open orders'), chip(k.asnBacklog,'ASNs open'), chip(num(k.staged),'units at receiving'), chip(k.lowStock,'SKUs below ROP'));
  kc.append(snap);
  const picks=el('div','card'); picks.append(el('h3','','Units picked - last 14 days'), bars(hist.slice(-14).map(x=>x.picks)));
  left.append(kc, picks);
  const right=el('div','card');
  right.append(el('h3','','Live activity'), el('p','sub','Warehouse events as they happen (simulated)'));
  const fd=el('div','feed'); fd.id='livefeed';
  S.feed.slice(-25).reverse().forEach(f=>fd.append(feedItem(f)));
  right.append(fd);
  g.append(left,right);
  main.append(g);
  const n=el('div','note','Practice app: every action below works - receive ASNs, put away to bins, create waves, pick, pack, ship, count, transfer and process returns. Data is fictional and stored only in this browser.');
  n.style.marginTop='14px'; main.append(n);
};
function feedItem(f){
  const colors={receipt:'#14b8a6',pick:'#7c3aed',order:'#2563eb',ship:'#16a34a',cycle:'#d97706',transfer:'#60a5fa',return:'#dc2626',putaway:'#0d9488',alert:'#dc2626'};
  const d=el('div','fitem');
  const dot=el('span','dot'); dot.style.background=colors[f.kind]||'#94a3b8';
  d.append(dot, el('span','',f.text), el('span','tm',fmtTime(f.t)));
  return d;
}
SIMPA.feedItem=feedItem;

/* inbound */
SIMPA.routes.inbound=function(main){
  const S=E.get();
  main.append(el('div','note','Advanced Shipping Notices (ASN) arrive from suppliers. Dock the truck, receive quantities against the ASN, then stock waits at RCV-01 for putaway.'));
  const btns=el('div','sechead'); btns.append(el('h2','','Advanced Shipping Notices'));
  main.append(btns);
  const rows=S.asns.slice().sort((a,b)=>a.id<b.id?1:-1).map(a=>{
    const r=row([
      {node:el('span','mono',a.id)}, a.supplier, fmtDate(a.eta), a.dock,
      {v:num(a.lines.reduce((x,l)=>x+l.qty,0)), num:true},
      {v: a.status==='scheduled'?'-':num(a.lines.reduce((x,l)=>x+l.recv,0)), num:true},
      {node:badge(a.status)}
    ], true);
    r.onclick=()=>asnModal(a.id);
    return r;
  });
  main.append(table([{label:'ASN'},{label:'Supplier'},{label:'ETA'},{label:'Dock'},{label:'Expected',num:1},{label:'Received',num:1},{label:'Status'}], rows, {empty:'No ASNs'}));
};
function asnModal(id){
  const S=E.get(); const a=S.asns.find(x=>x.id===id);
  const sk=c=>E.sku(c);
  const body=el('div');
  body.append(table([{label:'SKU'},{label:'Item'},{label:'Expected',num:1},{label:'Received',num:1}], a.lines.map((ln,i)=>{
    const inp=el('input','qty'); inp.type='number'; inp.min='0'; inp.max=ln.qty; inp.value= a.status==='arrived'? ln.qty : ln.recv; inp.dataset.i=i;
    return row([{node:el('span','mono',ln.sku)}, sk(ln.sku).name, {v:num(ln.qty),num:true}, {node: a.status==='arrived'? inp : el('span','',String(ln.recv))}]);
  })));
  const actions=[];
  if(a.status==='scheduled') actions.push(['Dock truck','pri',()=>{ E.asnArrive(id); toast(id+' docked at '+a.dock,'ok'); }]);
  if(a.status==='arrived') actions.push(['Confirm receipt','pri',()=>{
    const qtys=[...body.querySelectorAll('input.qty')].map(i=>+i.value);
    E.asnReceive(id, qtys); toast(id+' received to RCV-01','ok');
  }]);
  modal(id+' - '+a.supplier, 'ETA '+a.eta+' · dock '+a.dock+' · status '+a.status, body, actions);
}

/* putaway */
SIMPA.routes.putaway=function(main){
  main.append(el('div','note','Staged stock at RCV-01 is assigned the least-filled bin in the item\'s zone (FEFO-friendly zones: ambient A/B, cold C, high-value cage V). Confirm each putaway to move it into stock.'));
  const tasks=E.putawayTasks();
  const rows=tasks.map((l,i)=>{
    const sk=E.sku(l.sku);
    const b=el('button','btn pri sm','Confirm putaway'); b.type='button';
    b.onclick=()=>{ E.doPutaway(i); toast(sk.name+' put away','ok'); };
    return row([{node:el('span','mono',l.lot)}, sk.name, {node:el('span','mono',l.bin)}, {v:num(l.qty),num:true}, sk.zone+' - '+zoneName(sk.zone), {node:b}]);
  });
  main.append(table([{label:'Lot'},{label:'Item'},{label:'Staging'},{label:'Qty',num:1},{label:'Target zone'},{label:''}], rows, {empty:'Nothing staged at receiving. Dock and receive an ASN first.'}));
};
function zoneName(z){ const S=E.get(); const zn=(S.bins.find(b=>b.zone===z)||{}).id? {A:'Ambient',B:'Ambient bulk',C:'Cold 2-8C',V:'High-value cage'}[z]:z; return zn||z; }
SIMPA.zoneName=zoneName;

/* boot */
window.addEventListener('DOMContentLoaded',()=>{
  E.load(); E.startSim();
  const s=E.get();
  // nav title + sim button + clock + reset + search
  const simBtn=document.getElementById('simbtn');
  const paintSim=()=>{ simBtn.textContent= s.sim? 'Simulator: on' : 'Simulator: off'; simBtn.classList.toggle('pri', s.sim); };
  simBtn.onclick=()=>{ E.setSim(!s.sim); paintSim(); toast('Simulator '+(s.sim?'on':'off')); };
  paintSim();
  document.getElementById('resetbtn').onclick=()=>{ if(confirm('Reset all demo data to a fresh warehouse?')){ SIMPA.reset(); location.reload(); } };
  document.getElementById('menubtn').onclick=()=>document.getElementById('side').classList.toggle('open');
  setInterval(()=>{ const d=new Date(); const c1=document.getElementById('clk1'), c2=document.getElementById('clk2'); if(c1) c1.textContent=d.toLocaleDateString('en-MY',{weekday:'short',day:'numeric',month:'short'}); if(c2) c2.textContent=d.toTimeString().slice(0,8); },1000);
  document.getElementById('gsearch').onsubmit=e=>{
    e.preventDefault(); const q=document.getElementById('gq').value.trim(); if(!q) return;
    const S2=E.get(); const hits=[];
    S2.skus.filter(x=>(x.code+' '+x.name).toLowerCase().includes(q.toLowerCase())).slice(0,6).forEach(x=>hits.push(x.code+' - '+x.name+' ('+E.onHand(x.code)+' on hand)'));
    S2.asns.filter(x=>x.id.toLowerCase().includes(q.toLowerCase())).forEach(x=>hits.push(x.id+' - '+x.supplier+' ['+x.status+']'));
    S2.orders.filter(x=>x.id.toLowerCase().includes(q.toLowerCase())).forEach(x=>hits.push(x.id+' - '+x.cust+' ['+x.status+']'));
    S2.bins.filter(x=>x.id.toLowerCase().includes(q.toLowerCase())).slice(0,3).forEach(x=>hits.push('Bin '+x.id));
    modal('Search: '+q, hits.length? hits.length+' result(s)':'No match', (()=>{ const d=el('div'); (hits.length?hits:['Nothing found for "'+q+'"']).forEach(h=>d.append(el('p','small',h))); return d; })(), [['Close','',()=>{}]]);
  };
  // live refresh for feed-heavy pages: re-render on engine change (cheap, small app)
  let pending=false;
  E.onChange(()=>{ if(pending) return; pending=true; setTimeout(()=>{ pending=false; if(!document.querySelector('.mback')) route(); },150); });
  route();
});
})();
