/* Simpanex WMS demo - inventory, orders, waves. */
'use strict';
(function () {
const U=SIMPA.U, E=SIMPA.E;
const {el, badge, toast, modal, table, row, num, fmtDate, money}=U;
const R=SIMPA.routes;

/* inventory */
R.inventory=function(main){
  const S=E.get();
  let filter='', zone='all';
  const head=el('div','sechead'); head.append(el('h2','','Stock by SKU'));
  const search=el('input'); search.placeholder='Filter by name or code'; search.style.cssText='border:1px solid var(--line);border-radius:8px;padding:7px 10px;font-size:13px;width:220px';
  const zsel=el('select'); zsel.style.cssText='border:1px solid var(--line);border-radius:8px;padding:7px 10px;font-size:13px';
  ['all','A','B','C','V'].forEach(z=>zsel.append(el('option','',z==='all'?'All zones':'Zone '+z)));
  head.append(search, zsel);
  main.append(head);
  const host=el('div'); main.append(host);
  const paint=()=>{
    host.replaceChildren();
    const q=filter.toLowerCase();
    const rows=S.skus.filter(sk=>{
      if(zone!=='all'&&sk.zone!==zone) return false;
      return !q || (sk.code+' '+sk.name).toLowerCase().includes(q);
    }).map(sk=>{
      const on=E.onHand(sk.code);
      const lots=S.inv.filter(l=>l.sku===sk.code && l.qty>0 && !['RCV','DCK','TR'].includes((E.bin(l.bin)||{}).zone));
      const r=row([
        {node:el('span','mono',sk.code)}, sk.name, sk.cat, 'Zone '+sk.zone,
        {v:num(on),num:true}, {v:num(sk.rop),num:true},
        {node: on<sk.rop? badge('low'): badge('ok')},
        {v: money(sk.price),num:true}
      ], true);
      if(on<sk.rop) r.querySelectorAll('td')[6].querySelector('.b').className='b y';
      r.onclick=()=>skuModal(sk.code);
      return r;
    });
    host.append(table([{label:'SKU'},{label:'Item'},{label:'Category'},{label:'Zone'},{label:'On hand',num:1},{label:'ROP',num:1},{label:'Stock'},{label:'Unit value',num:1}], rows, {empty:'No SKUs match'}));
  };
  search.oninput=()=>{ filter=search.value; paint(); };
  zsel.onchange=()=>{ zone=zsel.value; paint(); };
  paint();
  const n=el('div','note','Rows show total on hand across bins. Tap a SKU for lot and serial detail, expiry (FEFO) and bin breakdown. Amber "low" = below reorder point.');
  n.style.marginTop='12px'; main.append(n);
};
function skuModal(code){
  const S=E.get(); const sk=E.sku(code);
  const lots=S.inv.filter(l=>l.sku===code);
  const body=el('div');
  body.append(table([{label:'Lot'},{label:'Bin'},{label:'Qty',num:1},{label:'Expiry'},{label:'Serials'},{label:'Status'}],
    lots.map(l=>row([{node:el('span','mono',l.lot)}, {node:el('span','mono',l.bin)}, {v:num(l.qty),num:true}, l.expiry? fmtDate(l.expiry):'-', l.serials&&l.serials.length? String(l.serials.length)+' tracked':'-', {node:badge(l.status)}])), {empty:'No stock'}));
  modal(sk.code+' - '+sk.name, 'Category '+sk.cat+' · zone '+sk.zone+' · '+money(sk.price)+' per '+sk.unit, body, [['Close','',()=>{}]]);
}

/* orders */
R.orders=function(main){
  const S=E.get();
  main.append(el('div','note','Customer orders flow new -> allocated -> (wave) picking -> packed -> shipped. Allocate checks stock; short stock flags the order and hits the fill rate.'));
  const head=el('div','sechead'); head.append(el('h2','','Sales orders'));
  const allocAll=el('button','btn sm','Allocate all new'); allocAll.type='button';
  allocAll.onclick=()=>{ let n=0; S.orders.filter(o=>o.status==='new').forEach(o=>{ if(E.allocate(o.id)) n++; }); toast(n+' orders allocated','ok'); };
  head.append(allocAll);
  main.append(head);
  const rows=S.orders.slice(0,40).map(o=>{
    const val=o.lines.reduce((a,l)=>a+l.qty*(E.sku(l.sku)||{price:0}).price,0);
    const r=row([{node:el('span','mono',o.id)}, o.cust, o.city, fmtDate(o.date),
      {v:num(o.lines.reduce((a,l)=>a+l.qty,0)),num:true},
      {v:'RM '+num(val.toFixed(0)), num:true},
      {node:badge(o.status)}], true);
    r.onclick=()=>orderModal(o.id);
    return r;
  });
  main.append(table([{label:'Order'},{label:'Customer'},{label:'City'},{label:'Date'},{label:'Units',num:1},{label:'Value',num:1},{label:'Status'}], rows, {empty:'No orders'}));
};
function orderModal(id){
  const S=E.get(); const o=S.orders.find(x=>x.id===id);
  const body=el('div');
  body.append(table([{label:'SKU'},{label:'Item'},{label:'Ordered',num:1},{label:'Picked',num:1}],
    o.lines.map(ln=>row([{node:el('span','mono',ln.sku)}, E.sku(ln.sku).name, {v:num(ln.qty),num:true}, {v:num(ln.picked||0),num:true}]))));
  if(o.track) body.append(el('p','small','Carrier: '+o.carrier+' · tracking '+o.track));
  const actions=[];
  if(o.status==='new') actions.push(['Allocate','pri',()=>{ E.allocate(id); toast(id+' allocated','ok'); }]);
  modal(id+' - '+o.cust, o.city+' · '+o.date+' · status '+o.status+(o.wave?' · wave '+o.wave:''), body, actions);
}

/* waves */
R.waves=function(main){
  const S=E.get();
  main.append(el('div','note','Group allocated orders into a wave. The system builds FEFO pick lines (earliest expiry first) in bin order, so the picker walks each aisle once.'));
  const alloc=S.orders.filter(o=>o.status==='allocated');
  const head=el('div','sechead'); head.append(el('h2','','Waves'));
  const b=el('button','btn pri sm','Create wave from '+alloc.length+' allocated order(s)'); b.type='button'; b.disabled=!alloc.length;
  b.onclick=()=>{ const w=E.createWave(alloc.map(o=>o.id)); if(w) toast('Wave '+w+' created','ok'); };
  head.append(b); main.append(head);
  const rows=S.waves.slice().reverse().map(w=>{
    const ts=E.waveTasks(w.id); const done=ts.filter(t=>t.done).length;
    const r=row([{node:el('span','mono',w.id)}, String(w.orders.length), {v:String(ts.length),num:true}, {v:done+'/'+ts.length,num:true}, w.created, {node:badge(w.status)}], true);
    r.onclick=()=>waveModal(w.id);
    return r;
  });
  main.append(table([{label:'Wave'},{label:'Orders'},{label:'Pick lines',num:1},{label:'Progress',num:1},{label:'Created'},{label:'Status'}], rows, {empty:'No waves yet. Allocate orders first.'}));
};
function waveModal(wid){
  const ts=E.waveTasks(wid);
  const body=el('div');
  body.append(table([{label:'Bin'},{label:'SKU'},{label:'Lot'},{label:'Order'},{label:'Qty',num:1},{label:'Picked',num:1},{label:''}],
    ts.map(t=>row([{node:el('span','mono',t.bin)}, {node:el('span','mono',t.sku)}, {node:el('span','mono',t.lot)}, t.order, {v:num(t.qty),num:true}, {v:num(t.picked),num:true}, {node:badge(t.short?'short':(t.done?'done':'open'))}]))));
  modal('Wave '+wid, ts.length+' pick lines - work them in Pick, pack & ship', body, [['Open pick queue','pri',()=>{ location.hash='#/pickpack'; }]]);
}
})();
