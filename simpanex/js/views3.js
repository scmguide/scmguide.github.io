/* Simpanex WMS demo - pick/pack/ship, cycle counting, transfers, returns, floor map. */
'use strict';
(function () {
const U=SIMPA.U, E=SIMPA.E;
const {el, badge, toast, modal, table, row, num, fmtDate}=U;
const R=SIMPA.routes;

/* pick, pack & ship */
R.pickpack=function(main){
  const S=E.get();
  const openTasks=S.pickTasks.filter(t=>!t.done);
  const readyPack=S.orders.filter(o=>o.status==='packed-ready');
  const readyShip=S.orders.filter(o=>o.status==='packed');
  main.append(el('div','note','Work the queue left to right: confirm picks (short-pick records a variance), pack cartons at the bench, then ship with a carrier. The simulator keeps other operators working too.'));
  const cols=el('div','ppcols');
  // pick column
  const c1=el('div','card'); c1.append(el('h3','','1. Pick queue'), el('p','sub',openTasks.length+' open pick lines'));
  if(!openTasks.length) c1.append(el('div','empty','Queue empty. Create a wave first.'));
  openTasks.slice(0,10).forEach(t=>{
    const d=el('div','pcard');
    d.append(el('h4','',E.sku(t.sku).name), el('div','small mut', t.bin+' · lot '+t.lot+' · '+t.order+' · '+t.wave));
    const f=el('div','frow'); f.style.marginTop='8px';
    const inp=el('input','qty'); inp.type='number'; inp.min='0'; inp.max=t.qty; inp.value=t.qty; inp.setAttribute('aria-label','Picked quantity');
    const b=el('button','btn pri sm','Confirm pick'); b.type='button';
    b.onclick=()=>{ if(E.confirmPick(t.id,+inp.value)) toast('Picked '+inp.value+' from '+t.bin,'ok'); else toast('Pick failed - stock moved?','err'); };
    f.append(inp,b);
    d.append(f, el('div','small mut','Need: '+t.qty));
    c1.append(d);
  });
  if(openTasks.length>10) c1.append(el('div','small mut','+'+(openTasks.length-10)+' more lines'));
  // pack column
  const c2=el('div','card'); c2.append(el('h3','','2. Pack bench'), el('p','sub',readyPack.length+' orders ready'));
  if(!readyPack.length) c2.append(el('div','empty','Nothing waiting to pack.'));
  readyPack.slice(0,8).forEach(o=>{
    const d=el('div','pcard');
    d.append(el('h4','',o.id+' - '+o.cust), el('div','small mut', o.lines.reduce((a,l)=>a+(l.picked||0),0)+' units picked'));
    const f=el('div','frow'); f.style.marginTop='8px';
    const ct=el('input','qty'); ct.type='number'; ct.min='1'; ct.value=Math.max(1,Math.ceil(o.lines.reduce((a,l)=>a+(l.picked||0),0)/40)); ct.setAttribute('aria-label','Cartons');
    const wt=el('input','qty'); wt.type='number'; wt.min='1'; wt.value=Math.max(2,o.lines.reduce((a,l)=>a+(l.picked||0),0)/6|0); wt.setAttribute('aria-label','Weight kg');
    const b=el('button','btn pri sm','Pack'); b.type='button';
    b.onclick=()=>{ if(E.packOrder(o.id,+ct.value,+wt.value)) toast(o.id+' packed','ok'); };
    f.append(ct,wt,b); d.append(f);
    c2.append(d);
  });
  // ship column
  const c3=el('div','card'); c3.append(el('h3','','3. Ship'), el('p','sub',readyShip.length+' packed orders at dock'));
  if(!readyShip.length) c3.append(el('div','empty','No packed orders waiting.'));
  readyShip.slice(0,8).forEach(o=>{
    const d=el('div','pcard');
    d.append(el('h4','',o.id+' - '+o.cust), el('div','small mut', o.cartons+' ctn · '+o.weight+' kg · '+o.city));
    const f=el('div','frow'); f.style.marginTop='8px';
    const sel=el('select'); ['SwiftParcel','Peninsula Freight','Islander Logistics'].forEach(c=>sel.append(el('option','',c)));
    const b=el('button','btn pri sm','Ship'); b.type='button';
    b.onclick=()=>{ if(E.shipOrder(o.id, sel.value)) toast(o.id+' shipped','ok'); };
    f.append(sel,b); d.append(f);
    c3.append(d);
  });
  cols.append(c1,c2,c3);
  main.append(cols);
};

/* cycle counting */
R.counting=function(main){
  const S=E.get();
  main.append(el('div','note','Cycle counting keeps book stock honest without stopping operations. Count the bin, enter what you physically see; any variance posts an adjustment and moves the accuracy KPI.'));
  const head=el('div','sechead'); head.append(el('h2','','Cycle counts'));
  const b=el('button','btn pri sm','Schedule count for a random bin'); b.type='button';
  b.onclick=()=>{ const S2=E.get(); const lots=S2.inv.filter(l=>l.qty>0 && ['A','B','C','V'].includes((E.bin(l.bin)||{}).zone)); const l=lots[Math.floor(Math.random()*lots.length)]; const id=E.newCount(l.bin); toast('Count '+id+' scheduled for '+l.bin,'ok'); };
  head.append(b); main.append(head);
  const rows=S.counts.slice().reverse().map(c=>{
    let cell;
    if(c.status==='open'){
      const w=el('span'); const inp=el('input','qty'); inp.type='number'; inp.min='0'; inp.value=c.book; inp.setAttribute('aria-label','Counted quantity');
      const sb=el('button','btn pri sm','Submit'); sb.type='button';
      sb.onclick=()=>{ E.submitCount(c.id,+inp.value); toast(c.id+' submitted','ok'); };
      w.append(inp,' ',sb); cell={node:w};
    } else cell={v:String(c.counted), num:true};
    return row([{node:el('span','mono',c.id)}, {node:el('span','mono',c.bin)}, c.sku? E.sku(c.sku).name:'(empty bin)', {v:String(c.book),num:true}, cell,
      {v:c.status==='done'? (c.variance>0?'+':'')+c.variance : '-', num:true}, {node:badge(c.status)}]);
  });
  main.append(table([{label:'Count'},{label:'Bin'},{label:'Item'},{label:'Book qty',num:1},{label:'Counted',num:1},{label:'Variance',num:1},{label:'Status'}], rows, {empty:'No counts yet'}));
};

/* transfers */
R.transfers=function(main){
  const S=E.get();
  main.append(el('div','note','Move stock between bins or to the JB Hub (Pasar Gudang). Inter-site transfers travel as in-transit until received.'));
  const head=el('div','sechead'); head.append(el('h2','','Stock transfers'));
  const b=el('button','btn pri sm','New transfer'); b.type='button'; b.onclick=transferModal;
  head.append(b); main.append(head);
  const rows=S.transfers.slice().reverse().map(t=>{
    const actions=el('span');
    if(t.status==='in-transit' && t.to!=='JB-TRANSIT'){ const rb=el('button','btn pri sm','Receive'); rb.type='button'; rb.onclick=()=>{ E.receiveTransfer(t.id); toast(t.id+' received','ok'); }; actions.append(rb); }
    else if(t.status==='in-transit'){ const rb=el('button','btn pri sm','Mark arrived'); rb.type='button'; rb.onclick=()=>{ E.receiveTransfer(t.id); toast(t.id+' arrived at JB Hub','ok'); }; actions.append(rb); }
    return row([{node:el('span','mono',t.id)}, E.sku(t.sku).name, {node:el('span','mono',t.from)}, {node:el('span','mono',t.to)}, {v:num(t.qty),num:true}, t.wh, {node:badge(t.status)}, {node:actions}]);
  });
  main.append(table([{label:'Transfer'},{label:'Item'},{label:'From'},{label:'To'},{label:'Qty',num:1},{label:'Site'},{label:'Status'},{label:''}], rows, {empty:'No transfers'}));
};
function transferModal(){
  const S=E.get();
  const lots=S.inv.filter(l=>l.qty>0 && ['A','B','C','V'].includes((E.bin(l.bin)||{}).zone));
  const body=el('div','frm');
  const lsel=el('select'); lots.slice(0,200).forEach((l,i)=>lsel.append(el('option','',E.sku(l.sku).name+' · '+l.lot+' · '+l.bin+' · '+l.qty+' avail')));
  const q=el('input','qty'); q.type='number'; q.min='1'; q.value=20;
  const dsel=el('select'); dsel.append(el('option','','JB Hub (inter-site)')); ['A-01-01-1','A-02-02-2','B-01-01-1'].forEach(bn=>dsel.append(el('option','',bn)));
  body.append(wrapL('Stock (item, lot, bin)',lsel), wrapL('Quantity',q), wrapL('Destination',dsel));
  modal('New transfer','Picks stock out of the source bin now; receiving completes the move.', body, [
    ['Create transfer','pri',()=>{
      const l=lots[lsel.selectedIndex]; const dest=dsel.value.startsWith('JB')?'JB':dsel.value;
      const id=E.newTransfer(l.sku, l.lot, l.bin, Math.min(+q.value, l.qty), dest);
      if(id){ toast(id+' created','ok'); } else { toast('Transfer failed','err'); }
    }],
    ['Cancel','',()=>{}]
  ]);
}
function wrapL(label, node){ const d=el('div'); d.append(el('label','',label), node); return d; }

/* returns */
R.returns=function(main){
  const S=E.get();
  main.append(el('div','note','Customer returns land at RTN-01. Decide each one: restock (back to available), send to QC (quarantine), or scrap. Restocked units show as lot RTN-xxxx.'));
  const rows=S.returns.slice().reverse().map(r=>{
    let act={v:r.action||'-'};
    if(r.status==='awaiting'){
      const w=el('span');
      ['restock','qc','scrap'].forEach(a=>{ const b=el('button','btn sm',a==='qc'?'To QC':(a==='scrap'?'Scrap':'Restock')); b.type='button'; b.style.marginRight='4px'; b.onclick=()=>{ E.processReturn(r.id,a); toast(r.id+' '+a,'ok'); }; w.append(b); });
      act={node:w};
    }
    return row([{node:el('span','mono',r.id)}, r.order, r.cust, E.sku(r.sku).name, {v:num(r.qty),num:true}, r.reason, {node:badge(r.status)}, act]);
  });
  main.append(table([{label:'RMA'},{label:'Order'},{label:'Customer'},{label:'Item'},{label:'Qty',num:1},{label:'Reason'},{label:'Status'},{label:'Action'}], rows, {empty:'No returns'}));
};
})();
