/* Simpanex WMS demo - engine: state, warehouse actions, KPIs, simulator. */
'use strict';
window.SIMPA = window.SIMPA || {};
(function () {
let S = null;
const listeners = new Set();

function load(){ S = SIMPA.load(); }
function save(){ SIMPA.save(S); }
function get(){ return S; }
function onChange(fn){ listeners.add(fn); }
function emit(){ save(); listeners.forEach(fn=>{ try{ fn(); }catch(e){} }); }

const pad=(n,l)=>String(n).padStart(l,'0');
function sku(code){ return S.skus.find(s=>s.code===code); }
function bin(id){ return S.bins.find(b=>b.id===id); }
function now(){ const d=new Date(); return d.toTimeString().slice(0,8); }
function feed(kind, text){ S.feed.push({t:Date.now(), kind, text}); if(S.feed.length>120) S.feed.splice(0,S.feed.length-120); }
function invFind(skuCode, lotCode, binId){ return S.inv.find(l=>l.sku===skuCode && l.lot===lotCode && l.bin===binId); }
function addStock(skuCode, lotCode, binId, qty, expiry){
  const l = invFind(skuCode, lotCode, binId);
  if(l){ l.qty += qty; return l; }
  const nl = { sku:skuCode, lot:lotCode, bin:binId, qty, status:'available', expiry:expiry||null, serials:[] };
  S.inv.push(nl); return nl;
}
function takeStock(lotRef, qty){
  if(lotRef.qty < qty) return false;
  lotRef.qty -= qty;
  return true;
}
function onHand(skuCode){ return S.inv.filter(l=>l.sku===skuCode && !['RCV','DCK','TR'].includes(bin(l.bin)?bin(l.bin).zone:'')).reduce((a,l)=>a+l.qty,0); }
function availBins(zoneId){ return S.bins.filter(b=>b.zone===zoneId); }
function freeBin(zoneId){
  // least-filled bin of the zone
  const bs = availBins(zoneId);
  const fill = id => S.inv.filter(l=>l.bin===id).reduce((a,l)=>a+l.qty,0);
  return bs.slice().sort((a,b)=> fill(a.id)-fill(b.id) || (a.id<b.id?-1:1))[0];
}

/* ---- inbound ---- */
function asnArrive(id){
  const a=S.asns.find(x=>x.id===id); if(!a||a.status!=='scheduled') return false;
  a.status='arrived'; a.arrivedAt=now(); feed('receipt', `${id} (${a.supplier}) docked at ${a.dock}`); emit(); return true;
}
function asnReceive(id, recvQtys){
  const a=S.asns.find(x=>x.id===id); if(!a||a.status!=='arrived') return false;
  a.lines.forEach((ln,i)=>{ ln.recv = Math.max(0, Math.min(ln.qty, (recvQtys&&recvQtys[i]!=null? +recvQtys[i] : ln.qty))); });
  // stage at receiving
  a.lines.forEach(ln=>{ if(ln.recv>0) addStock(ln.sku, 'RCV-'+a.id.slice(4)+'-'+ln.sku.slice(4), 'RCV-01', ln.recv, null); });
  a.status='receiving';
  const short = a.lines.some(l=>l.recv<l.qty);
  feed('receipt', `${id} received${short?' with shortage':''}: ${a.lines.reduce((x,l)=>x+l.recv,0)} units staged at RCV-01`);
  emit(); return true;
}
function putawayTasks(){
  // staged stock = putaway work
  return S.inv.filter(l=>bin(l.bin) && bin(l.bin).zone==='RCV' && l.qty>0);
}
function doPutaway(lotIdx){
  const l = putawayTasks()[lotIdx]; if(!l) return false;
  const sk = sku(l.sku);
  const target = freeBin(sk.zone);
  addStock(l.sku, l.lot, target.id, l.qty, l.expiry);
  l.qty = 0;
  feed('putaway', `Putaway: ${sk.name} -> ${target.id}`);
  // close ASN when nothing staged for it
  emit(); return true;
}
function asnCloseIfDone(){
  S.asns.forEach(a=>{
    if(a.status==='receiving'){
      const staged = S.inv.some(l=>l.lot.startsWith('RCV-'+a.id.slice(4)) && l.qty>0);
      if(!staged){ a.status='closed'; feed('receipt', `${a.id} closed, dock-to-stock recorded`); const h=S.hist[S.hist.length-1]; h.dts=+Math.max(3, h.dts+(Math.random()-0.55)).toFixed(1); }
    }
  });
}

/* ---- orders & waves ---- */
function allocatable(o){ return o.lines.every(ln=> onHand(ln.sku) >= ln.qty); }
function allocate(id){
  const o=S.orders.find(x=>x.id===id); if(!o||o.status!=='new') return false;
  o.status='allocated'; feed('order', `${id} allocated${allocatable(o)?'':' (partial - short stock)'} for ${o.cust}`); emit(); return true;
}
function createWave(orderIds){
  const os=S.orders.filter(o=>orderIds.includes(o.id) && o.status==='allocated');
  if(!os.length) return null;
  const wid='W-'+(S.seq.wave++);
  const tasks=[];
  os.forEach(o=>{
    o.status='picking'; o.wave=wid;
    o.lines.forEach(ln=>{
      // pick from the bin with stock, FEFO (earliest expiry first)
      const lots=S.inv.filter(l=>l.sku===ln.sku && l.qty>0 && ['A','B','C','V'].includes(bin(l.bin)?bin(l.bin).zone:''))
        .sort((a,b)=> (a.expiry||'9999') < (b.expiry||'9999') ? -1:1);
      let need=ln.qty;
      lots.forEach(l=>{ if(need<=0) return; const q=Math.min(need,l.qty); tasks.push({ id:tasks.length+1, wave:wid, order:o.id, sku:ln.sku, lot:l.lot, bin:l.bin, qty:q, picked:0, done:false }); need-=q; });
      if(need>0) tasks.push({ id:tasks.length+1, wave:wid, order:o.id, sku:ln.sku, lot:'SHORT', bin:'-', qty:need, picked:0, done:true, short:true });
    });
  });
  S.waves.push({ id:wid, created:now(), orders:os.map(o=>o.id), status:'open' });
  S.pickTasks.push(...tasks);
  feed('pick', `Wave ${wid} created: ${os.length} orders, ${tasks.length} pick lines`);
  emit(); return wid;
}
function waveTasks(wid){ return S.pickTasks.filter(t=>t.wave===wid); }
function confirmPick(taskId, qty){
  const t=S.pickTasks.find(x=>x.id===taskId); if(!t||t.done||t.short) return false;
  const lotRef=S.inv.find(l=>l.sku===t.sku && l.lot===t.lot && l.bin===t.bin);
  if(!lotRef) return false;
  qty=Math.max(0, Math.min(t.qty, qty==null? t.qty : +qty));
  if(!takeStock(lotRef, qty)) return false;
  t.picked=qty; t.done=true;
  S.picksToday+=qty;
  const o=S.orders.find(x=>x.id===t.order);
  o.lines.filter(l=>l.sku===t.sku).forEach(l=> l.picked=Math.min(l.qty,(l.picked||0)+qty));
  feed('pick', `Picked ${qty} x ${sku(t.sku).name} from ${t.bin} (${t.wave})`);
  // order fully picked?
  const ot=S.pickTasks.filter(x=>x.order===t.order);
  if(ot.every(x=>x.done)){ o.status='packed-ready'; feed('order', `${o.id} fully picked, to pack bench`); }
  const wt=S.pickTasks.filter(x=>x.wave===t.wave);
  if(wt.every(x=>x.done)){ const w=S.waves.find(x=>x.id===t.wave); if(w){w.status='done'; feed('pick', `Wave ${t.wave} complete`);} }
  emit(); return true;
}
function packOrder(id, cartons, weight){
  const o=S.orders.find(x=>x.id===id); if(!o||o.status!=='packed-ready') return false;
  o.status='packed'; o.cartons=+cartons||1; o.weight=+weight||5;
  feed('order', `${id} packed: ${o.cartons} ctn, ${o.weight} kg`); emit(); return true;
}
function shipOrder(id, carrier){
  const o=S.orders.find(x=>x.id===id); if(!o||o.status!=='packed') return false;
  o.status='shipped'; o.carrier=carrier; o.track='MY'+String(Math.floor(1e8+Math.random()*9e8));
  const units=o.lines.reduce((a,l)=>a+(l.picked||0),0);
  S.unitsShipped+=units;
  const h=S.hist[S.hist.length-1]; h.shipped+=1;
  // fill rate update: picked vs ordered
  const ord=o.lines.reduce((a,l)=>a+l.qty,0); const f=units/ord;
  h.fill=+Math.min(99.9, Math.max(85, h.fill*0.98 + f*100*0.02)).toFixed(1);
  feed('ship', `${id} shipped via ${carrier} (${o.track}), ${units} units`); emit(); return true;
}

/* ---- cycle counting ---- */
function newCount(binId){
  const l=S.inv.find(x=>x.bin===binId && x.qty>0);
  const id='CC-'+pad(S.seq.cc++,3);
  if(l){ S.counts.push({ id, bin:binId, sku:l.sku, lot:l.lot, book:l.qty, counted:null, status:'open', by:'You', variance:0 }); }
  else { S.counts.push({ id, bin:binId, sku:null, lot:null, book:0, counted:null, status:'open', by:'You', variance:0 }); }
  feed('cycle', `Count ${id} scheduled for ${binId}`); emit(); return id;
}
function submitCount(id, counted){
  const c=S.counts.find(x=>x.id===id); if(!c||c.status!=='open') return false;
  c.counted=Math.max(0,+counted); c.variance=c.counted-c.book; c.status='done';
  if(c.sku){
    const l=S.inv.find(x=>x.sku===c.sku && x.lot===c.lot && x.bin===c.bin);
    if(l && c.variance!==0){ l.qty=Math.max(0,l.qty+c.variance); }
  }
  const h=S.hist[S.hist.length-1];
  const done=S.counts.filter(x=>x.status==='done'); const exact=done.filter(x=>x.variance===0).length;
  h.accuracy=+(100*exact/Math.max(1,done.length)).toFixed(1);
  feed('cycle', `${id} counted ${c.counted}${c.variance? ' (variance '+(c.variance>0?'+':'')+c.variance+')':' - exact'}`); emit(); return true;
}

/* ---- transfers ---- */
function newTransfer(skuCode, lotCode, fromBin, qty, toWhere){
  const l=invFind(skuCode,lotCode,fromBin); if(!l||l.qty<qty||qty<=0) return false;
  l.qty-=qty;
  const id='TR-'+(S.seq.tr++);
  S.transfers.push({ id, sku:skuCode, lot:lotCode, from:fromBin, to: toWhere==='JB'?'JB-TRANSIT':toWhere, qty, status:'in-transit', wh: toWhere==='JB'?'JB Hub':'DC Shah Alam' });
  feed('transfer', `${id}: ${qty} x ${sku(skuCode).name} ${fromBin} -> ${toWhere==='JB'?'JB Hub':toWhere}`);
  emit(); return id;
}
function receiveTransfer(id){
  const t=S.transfers.find(x=>x.id===id); if(!t||t.status!=='in-transit') return false;
  const sk=sku(t.sku);
  const target = t.to==='JB-TRANSIT' ? 'JB-TRANSIT' : t.to;
  addStock(t.sku, t.lot, target, t.qty, null);
  t.status='done';
  feed('transfer', `${id} received at ${t.wh}`); emit(); return true;
}

/* ---- returns ---- */
function processReturn(id, action){
  const r=S.returns.find(x=>x.id===id); if(!r||r.status!=='awaiting') return false;
  r.status='processed'; r.action=action;
  if(action==='restock'){ addStock(r.sku, 'RTN-'+r.id.slice(4), 'RTN-01', r.qty, null); }
  feed('return', `${id} ${action==='restock'?'restocked to RTN-01':(action==='qc'?'sent to QC-01':'scrapped')}: ${r.qty} x ${sku(r.sku).name}`); emit(); return true;
}

/* ---- KPIs ---- */
function kpis(){
  const h=S.hist[S.hist.length-1];
  const openOrders=S.orders.filter(o=>!['shipped'].includes(o.status)).length;
  const staged=putawayTasks().reduce((a,l)=>a+l.qty,0);
  const asnBacklog=S.asns.filter(a=>['scheduled','arrived','receiving'].includes(a.status)).length;
  const lowStock=S.skus.filter(sk=>onHand(sk.code)<sk.rop).length;
  const doneCounts=S.counts.filter(c=>c.status==='done');
  const accuracy=doneCounts.length? +(100*doneCounts.filter(c=>c.variance===0).length/doneCounts.length).toFixed(1) : h.accuracy;
  return { accuracy, fill:h.fill, dts:h.dts, openOrders, staged, asnBacklog, lowStock, picksToday:S.picksToday, unitsShipped:S.unitsShipped };
}

/* ---- simulator ---- */
let simTimer=null;
const SIM_ACTS=[
 ()=>{ // a pick somewhere
   const t=S.pickTasks.find(x=>!x.done);
   if(t && Math.random()<0.7){ confirmPick(t.id, t.qty); return true; } return false;
 },
 ()=>{ // new order arrives
   const c=CUST(); const lines=[]; const n=1+Math.floor(Math.random()*3);
   for(let i=0;i<n;i++){ const sk=S.skus[Math.floor(Math.random()*S.skus.length)]; lines.push({sku:sk.code, qty:5+Math.floor(Math.random()*60), picked:0}); }
   const id='SO-'+pad(S.seq.so++,4);
   S.orders.unshift({ id, cust:c[0], city:c[1], date:new Date().toISOString().slice(0,10), status:'new', lines, carrier:null, track:null, cartons:0, weight:0, wave:null });
   feed('order', `New order ${id} from ${c[0]} (${c[1]})`); return true;
 },
 ()=>{ // scheduled ASN docks
   const a=S.asns.find(x=>x.status==='scheduled');
   if(a){ asnArriveSilent(a.id); return true; } return false;
 },
 ()=>{ // random putaway by team
   const pt=putawayTasks(); if(pt.length && Math.random()<0.6){ const i=Math.floor(Math.random()*pt.length); doPutaway(i); return true; } return false;
 },
 ()=>{ // allocate an order
   const o=S.orders.find(x=>x.status==='new');
   if(o && Math.random()<0.6){ o.status='allocated'; feed('order', `${o.id} allocated by system`); return true; } return false;
 },
 ()=>{ // pack/ship drift
   const p=S.orders.find(x=>x.status==='packed-ready');
   if(p && Math.random()<0.4){ p.status='packed'; p.cartons=1+Math.floor(Math.random()*4); p.weight=+(p.cartons*6.5).toFixed(1); feed('order', `${p.id} packed (${p.cartons} ctn)`); return true; }
   const s=S.orders.find(x=>x.status==='packed');
   if(s && Math.random()<0.4){ shipSilent(s.id); return true; }
   return false;
 }
];
function CUST(){ const list=[['Pasar Mini Cempaka','Klang'],['Kedai Runcit Aman','Shah Alam'],['Farmasi Sihat Jaya','Subang Jaya'],['Pasaraya Wawasan','Ipoh'],['Kedai Serbaneka Maju','Johor Bahru'],['Mini Market Melur','Melaka']]; return list[Math.floor(Math.random()*list.length)]; }
function asnArriveSilent(id){ const a=S.asns.find(x=>x.id===id); a.status='arrived'; a.arrivedAt=now(); feed('receipt', `${id} (${a.supplier}) docked at ${a.dock}`); }
function shipSilent(id){ const o=S.orders.find(x=>x.id===id); o.status='shipped'; o.carrier=['SwiftParcel','Peninsula Freight','Islander Logistics'][Math.floor(Math.random()*3)]; o.track='MY'+String(Math.floor(1e8+Math.random()*9e8)); const units=o.lines.reduce((a,l)=>a+(l.picked||0),0); S.unitsShipped+=units; feed('ship', `${id} shipped via ${o.carrier}`); }
function simTick(){
  if(!S.sim) return;
  for(let tries=0; tries<3; tries++){ const act=SIM_ACTS[Math.floor(Math.random()*SIM_ACTS.length)]; if(act()) break; }
  asnCloseIfDone();
  emit();
}
function setSim(on){ S.sim=!!on; save(); if(on&&!simTimer){ simTimer=setInterval(simTick, 6000); } if(!on&&simTimer){ clearInterval(simTimer); simTimer=null; } emit(); }
function startSim(){ if(S.sim && !simTimer){ simTimer=setInterval(simTick, 6000); } }

SIMPA.E = { load, get, save, onChange, emit, sku, bin, feed, onHand, freeBin,
  asnArrive, asnReceive, putawayTasks, doPutaway, asnCloseIfDone,
  allocatable, allocate, createWave, waveTasks, confirmPick, packOrder, shipOrder,
  newCount, submitCount, newTransfer, receiveTransfer, processReturn,
  kpis, setSim, startSim, now };
})();
