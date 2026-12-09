/* Ramalex demo - replenishment, purchase orders, inventory, S&OP views. */
'use strict';
window.RAMA = window.RAMA || {};
(function () {
const E=()=>RAMA.E, D=()=>RAMA.D;
const { el, money, money0, num, icon, badge, toast, modal, table, row, fmtTime, bars } = RAMA.U;
const HIST=24, HOR=12;

/* ---------------- replenishment ---------------- */
function vReplenish(main){
  const S=D().S;
  const sug=E().suggestions();
  const c1=el('section','card');
  c1.append(el('div','ch','Replenishment proposals'), el('div','cs','Raised when the 12-month projection falls below safety stock. Order-by month already nets out supplier lead time.'));
  if(!sug.length) c1.append(el('div','empty','No proposals - projected stock stays above safety stock for all SKUs.'));
  else {
    const t=el('table','tbl');
    const hr=el('tr'); ['SKU','Product','Order by','Need by','Qty','Est. cost','Reason',''].forEach(h=>hr.append(el('th','',h))); t.append(hr);
    sug.forEach((p,i)=>{
      const s=D().sku(p.sku);
      const b=el('button','btn sm p','Accept'); b.type='button';
      b.onclick=()=>{ const id=E().acceptProposal(p); toast(id+' created'); rerender(); };
      t.append(row([ {node:el('b','',p.sku)}, s.name, D().MY(HIST+Math.max(0,p.orderIn)), D().MY(HIST+Math.max(0,p.needIn)), {v:num(p.qty)+' '+s.unit,num:1}, {v:money0(p.cost),num:1}, p.reason, {node:b} ]));
    });
    const tw=el('div','tblwrap'); tw.append(t); c1.append(tw);
    const all=el('button','btn p','Accept all proposals'); all.type='button';
    all.onclick=()=>{ sug.forEach(p=>E().acceptProposal(p)); toast(sug.length+' POs created'); rerender(); };
    c1.append(all);
  }
  main.append(c1);
  /* policy table */
  const c2=el('section','card');
  c2.append(el('div','ch','Policy parameters'), el('div','cs','Computed from the statistical forecast. Safety stock = z x sigma x sqrt(LT); ROP = d x LT + SS; EOQ = sqrt(2DS/h).'));
  const t2=el('table','tbl');
  const hr2=el('tr'); ['SKU','Product','Avg/mo','Sigma','Safety stock','ROP','EOQ','On hand','Cover (wks)','Status'].forEach(h=>hr2.append(el('th','',h))); t2.append(hr2);
  S.skus.forEach(s=>{
    const pol=E().policy(s); const soh=D().stock(s);
    const cover=pol.dbar? soh/(pol.dbar/4.33) : 99;
    const risk=E().projection(s).some(r=>r.inv<0);
    const st=risk?'risk':(soh<pol.rop?'watch':'ok');
    const r=row([ {node:el('b','',s.id)}, s.name, {v:num(pol.dbar),num:1}, {v:num(Math.round(E().forecast(s).sigma)),num:1}, {v:num(pol.ss),num:1}, {v:num(pol.rop),num:1}, {v:num(pol.eoq),num:1}, {v:num(soh),num:1}, {v:cover.toFixed(1),num:1}, {node:badge(st)} ], true);
    r.onclick=()=>{ location.hash='#/sku/'+s.id; };
    t2.append(r);
  });
  const tw2=el('div','tblwrap'); tw2.append(t2); c2.append(tw2);
  main.append(c2);
  function rerender(){ const m=document.getElementById('main'); m.replaceChildren(); vReplenish(m); }
}

/* ---------------- purchase orders ---------------- */
function vPO(main){
  const S=D().S;
  const c=el('section','card');
  c.append(el('div','ch','Purchase orders'), el('div','cs','Created from replenishment proposals. Receive an open PO to add stock at Shah Alam DC.'));
  const t=el('table','tbl');
  const hr=el('tr'); ['PO','SKU','Product','Qty','Value','Placed','Due','Status',''].forEach(h=>hr.append(el('th','',h))); t.append(hr);
  S.pos.slice().reverse().forEach(p=>{
    const s=D().sku(p.sku);
    const b=el('button','btn sm'+(p.status==='open'?' p':' g'), p.status==='open'?'Receive':'Received'); b.type='button'; b.disabled=p.status!=='open';
    b.onclick=()=>{ E().receivePO(p.id); toast(p.id+' received - stock updated'); const m=document.getElementById('main'); m.replaceChildren(); vPO(m); };
    t.append(row([ {node:el('b','',p.id)}, p.sku, s.name, {v:num(p.qty)+' '+s.unit,num:1}, {v:money0(p.qty*s.cost),num:1}, p.created, D().MY(HIST+Math.max(0,p.dueIn)), {node:badge(p.status)}, {node:b} ]));
  });
  const tw=el('div','tblwrap'); tw.append(t); c.append(tw);
  main.append(c);
}

/* ---------------- inventory ---------------- */
function vInventory(main){
  const S=D().S;
  const c=el('section','card');
  c.append(el('div','ch','Stock by location'), el('div','cs','Shah Alam DC, JB Hub and Penang Branch. Values at unit cost. Click a row for the SKU projection.'));
  const t=el('table','tbl');
  const hr=el('tr'); ['SKU','Product'].concat(D().LOCS.map(L=>L[1])).concat(['Total','Value','Cover (wks)']).forEach(h=>hr.append(el('th','',h))); t.append(hr);
  let tv=0;
  S.skus.forEach(s=>{
    const tot=D().stock(s); const val=tot*s.cost; tv+=val;
    const pol=E().policy(s); const cover=pol.dbar? tot/(pol.dbar/4.33):99;
    const r=row([ {node:el('b','',s.id)}, s.name ].concat(D().LOCS.map(L=>({v:num(s.locs[L[0]]||0),num:1}))).concat([ {node:el('b','',num(tot))}, {v:money0(Math.round(val)),num:1}, {v:cover.toFixed(1),num:1} ]), true);
    r.onclick=()=>{ location.hash='#/sku/'+s.id; };
    t.append(r);
  });
  const tw=el('div','tblwrap'); tw.append(t); c.append(tw);
  c.append(el('div','cs','Total inventory value: '+money0(Math.round(tv))));
  main.append(c);
}

/* ---------------- S&OP ---------------- */
function vSOP(main){
  const S=D().S, k=E().kpis();
  const c=el('section','card');
  const pct=Math.round(100*k.approved/k.total);
  c.append(el('div','ch','S&OP cycle - '+D().MY(HIST)+' to '+D().MY(HIST+HOR-1)),
    el('div','cs','Consensus demand, confirmed supply and projected inventory across all SKUs. Review and approve each SKU in Demand & Forecast; the cycle can be signed off when every SKU is approved.'));
  const pr=el('div','prog'); const bar=el('div','bar'); bar.style.width=pct+'%'; pr.append(bar);
  const pb=el('div','btnrow');
  pb.append(el('span','cs','Approval: '+k.approved+'/'+k.total+' SKUs ('+pct+'%)'));
  const bAll=el('button','btn sm p','Sign off S&OP cycle'); bAll.type='button'; bAll.disabled=k.approved<k.total;
  bAll.onclick=()=>{ E().feed('S&OP cycle signed off for '+D().MY(HIST)+' - '+D().MY(HIST+HOR-1),'g'); toast('S&OP cycle signed off'); };
  pb.append(bAll);
  c.append(pr, pb);
  const t=el('table','tbl');
  const hr=el('tr'); ['Month','Consensus','PO arrivals','Projected on-hand','Inv. value','Cover (wks)','Status'].forEach(h=>hr.append(el('th','',h))); t.append(hr);
  const invs={}; let invTot=0, totDbar=0;
  S.skus.forEach(s=>{ invs[s.id]=D().stock(s); invTot+=invs[s.id]; totDbar+=E().policy(s).dbar; });
  const avgCost=S.skus.reduce((a,s)=>a+s.cost,0)/S.skus.length;
  for(let i=0;i<HOR;i++){
    let dem=0, arr=0;
    S.skus.forEach(s=>{
      dem+=E().consensus(s,i);
      const a=S.pos.filter(p=>p.sku===s.id&&p.status==='open'&&p.dueIn===i).reduce((x,p)=>x+p.qty,0);
      arr+=a; invs[s.id]+= a - E().consensus(s,i);
    });
    invTot+=arr-dem;
    const val=S.skus.reduce((a,s)=>a+Math.max(0,invs[s.id])*s.cost,0);
    const cover=totDbar? Math.max(0,invTot)/(totDbar/4.33):99;
    const st=invTot<0?'stockout':(cover<2?'watch':'ok');
    t.append(row([ D().MY(HIST+i), {v:num(dem),num:1}, {v:num(arr),num:1}, {v:num(invTot),num:1}, {v:money0(Math.round(val)),num:1}, {v:cover.toFixed(1),num:1}, {node:badge(st)} ]));
  }
  const tw=el('div','tblwrap'); tw.append(t); c.append(tw);
  main.append(c);
  /* per-SKU approval summary */
  const c2=el('section','card');
  c2.append(el('div','ch','SKU sign-off'), el('div','cs','Draft → reviewed → approved.'));
  const t2=el('table','tbl');
  const hr2=el('tr'); ['SKU','Product','Planner status','Overrides',''].forEach(h=>hr2.append(el('th','',h))); t2.append(hr2);
  S.skus.forEach(s=>{
    const st=S.approvals[s.id]||'draft';
    const ov=Object.keys(S.overrides[s.id]||{}).length;
    const r=row([ {node:el('b','',s.id)}, s.name, {node:badge(st)}, {v:String(ov),num:1}, {node:el('span','cs', st==='approved'?'Ready':'Open in forecast')} ], true);
    r.onclick=()=>{ location.hash='#/sku/'+s.id; };
    t2.append(r);
  });
  const tw2=el('div','tblwrap'); tw2.append(t2); c2.append(tw2);
  main.append(c2);
}

window.vReplenish=vReplenish; window.vPO=vPO; window.vInventory=vInventory; window.vSOP=vSOP;
})();
