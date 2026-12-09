/* Ramalex demo - shell, router, dashboard, forecast views. */
'use strict';
window.RAMA = window.RAMA || {};
(function () {
const U=()=>RAMA.U, E=()=>RAMA.E, D=()=>RAMA.D;
const { el, money, money0, num, esc, icon, badge, toast, modal, spark, bars, fchart, table, row, fmtTime } = RAMA.U;
const HIST=24, HOR=12;

const NAV=[
 ['OVERVIEW'],
 ['dash','Dashboard','dash'],
 ['FORECAST'],
 ['forecast','Demand & Forecast','fc'],
 ['sop','S&OP Plan','sop'],
 ['SUPPLY'],
 ['replenish','Replenishment','repl'],
 ['po','Purchase Orders','po'],
 ['inventory','Inventory','inv']
];
const TITLES={ dash:'Dashboard', forecast:'Demand & Forecast', sop:'S&OP Plan', replenish:'Replenishment', po:'Purchase Orders', inventory:'Inventory', sku:'SKU Detail' };

function route(){
  const h=location.hash.replace(/^#\/?/,'');
  const [page,arg]=h.split('/');
  const p=page||'dash';
  document.getElementById('ttl').textContent=TITLES[p]||'Dashboard';
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on', b.dataset.r===p));
  const main=document.getElementById('main'); main.replaceChildren();
  ({ dash:vDash, forecast:vForecast, sku:vSku, replenish:vReplenish, po:vPO, inventory:vInventory, sop:vSOP }[p]||vDash)(main, arg);
  document.getElementById('side').classList.remove('open');
}
function go(h){ if(location.hash===h) route(); else location.hash=h; }

/* ---------------- dashboard ---------------- */
function vDash(main){
  const S=D().S, k=E().kpis();
  const kc=el('div','kcards');
  const card=(label,val,sub,extra)=>{ const c=el('div','kpi'); c.append(el('div','l',label),el('div','v',val)); if(sub) c.append(el('div','s',sub)); if(extra) c.append(extra); return c; };
  kc.append(
    card('Forecast accuracy', (100-k.mape).toFixed(1)+'%', '1 - WMAPE, weighted across '+k.total+' SKUs', spark(S.skus[0].hist.slice(-12),'#8b5cf6')),
    card('Forecast bias', (k.bias>=0?'+':'')+num(Math.round(k.bias)), 'units/month, avg across SKUs', bars(S.skus[1].hist.slice(-12),'#2563eb')),
    card('Inventory value', money0(Math.round(k.invVal)), 'all three locations', bars(S.skus.map(s=>s.hist[23]),'#0d9488')),
    card('Stockout risk', String(k.risks), 'SKUs below zero within 3 months'),
    card('Plan approval', k.approved+' / '+k.total, 'SKUs approved for the S&OP cycle')
  );
  main.append(kc);

  const grid=el('div','grid2');
  const left=el('div'), right=el('div');
  /* aggregate demand chart */
  const totH=Array(HIST).fill(0), totF=Array(HOR).fill(0);
  let sig=0;
  S.skus.forEach(s=>{ const f=E().forecast(s); s.hist.forEach((v,i)=>totH[i]+=v); f.fc.forEach((v,i)=>totF[i]+=v); sig+=f.sigma*f.sigma; });
  const c1=el('section','card');
  c1.append(el('div','ch','Total demand - all SKUs'), el('div','cs','History and statistical forecast, units per month'));
  c1.append(fchart(totH, totF, Math.sqrt(sig), D().MONTHS));
  left.append(c1);
  /* risk list */
  const risks=S.skus.map(s=>({ s, proj:E().projection(s) })).map(x=>({ s:x.s, first:x.proj.find(r=>r.inv<0), min:Math.min(...x.proj.map(r=>r.inv)) })).filter(x=>x.first).sort((a,b)=>a.first.i-b.first.i);
  const c2=el('section','card');
  c2.append(el('div','ch','Stockout watch'), el('div','cs','First month the projection goes below zero'));
  if(!risks.length) c2.append(el('div','empty','No stockouts projected in the next 12 months.'));
  if(risks.length){ const tw=el('div','tblwrap'); const tt=el('table','tbl'); const hr=el('tr'); ['SKU','Product','Stockout month',''].forEach(h=>hr.append(el('th','',h))); tt.append(hr); risks.slice(0,6).forEach(x=>{ const r=row([ {node:el('b','',x.s.id)}, x.s.name, D().MY(HIST+x.first.i), {node:badge('stockout')} ], true); r.onclick=()=>go('#/sku/'+x.s.id); tt.append(r); }); tw.append(tt); c2.append(tw); }
  left.append(c2);
  /* feed */
  const c3=el('section','card');
  c3.append(el('div','ch','Market activity'), el('div','cs','Simulated live feed for practice'));
  const fl=el('div','feed');
  S.feed.slice(0,9).forEach(f=>{ const d=el('div','fev'); d.append(el('span','dot '+f.k), el('span','ft',f.txt), el('span','time',fmtTime(f.t))); fl.append(d); });
  c3.append(fl);
  right.append(c3);
  /* top movers */
  const c4=el('section','card');
  c4.append(el('div','ch','Fastest growing'), el('div','cs','Trend in the fitted forecast, units/month'));
  const mv=S.skus.map(s=>({ s, f:E().forecast(s) })).sort((a,b)=>(b.f.fc[11]-b.f.fc[0])-(a.f.fc[11]-a.f.fc[0])).slice(0,5);
  const tw2=el('div','tblwrap'); const t2=el('table','tbl'); const hr2=el('tr'); ['SKU','Product','12-mo change','MAPE'].forEach(h=>hr2.append(el('th','',h))); t2.append(hr2);
  mv.forEach(x=>{ const d=x.f.fc[11]-x.f.fc[0]; const r=row([ {node:el('b','',x.s.id)}, x.s.name, {v:(d>=0?'+':'')+num(d)}, {v:x.f.mape.toFixed(1)+'%'} ], true); r.onclick=()=>go('#/sku/'+x.s.id); t2.append(r); });
  tw2.append(t2); c4.append(tw2);
  right.append(c4);
  grid.append(left,right);
  main.append(grid);
  main.append(el('div','callout','Practice app: every control works - pick forecast methods, edit the consensus plan, accept replenishment proposals, receive POs and approve the S&OP cycle. Data is fictional and stored only in this browser.'));
}

/* ---------------- forecast list ---------------- */
function vForecast(main){
  const S=D().S;
  const head=el('section','card');
  head.append(el('div','ch','Demand & forecast by SKU'), el('div','cs','Statistical method auto-picked by 6-month backtest (lowest MAPE). Click a row to open the SKU.'));
  const t=el('table','tbl');
  const hr=el('tr'); ['SKU','Product','Brand','Method','MAPE','Bias','Next month','Trend','Status'].forEach(h=>hr.append(el('th','',h))); t.append(hr);
  S.skus.forEach(s=>{
    const f=E().forecast(s);
    const st=S.approvals[s.id]||'draft';
    const r=row([ {node:el('b','',s.id)}, s.name, s.brand, E().METHODS[f.method].name, {v:f.mape.toFixed(1)+'%'}, {v:(f.bias>=0?'+':'')+num(Math.round(f.bias))}, {node:el('b','',num(E().consensus(s,0)))}, {node:spark(s.hist.slice(-12),'#8b5cf6')}, {node:badge(st)} ], true);
    r.onclick=()=>go('#/sku/'+s.id);
    t.append(r);
  });
  const tw=el('div','tblwrap'); tw.append(t); head.append(tw);
  main.append(head);
}

/* ---------------- SKU detail ---------------- */
function vSku(main, id){
  const s=D().sku(id);
  if(!s){ main.append(el('div','empty','SKU not found.')); return; }
  const S=D().S;
  const f=E().forecast(s);
  const pol=E().policy(s);
  const bc=E().bestMethod(s);
  const top=el('section','card');
  top.append(el('div','ch', s.id+' - '+s.name), el('div','cs', s.brand+' · '+s.cat+' · '+money(s.cost)+'/'+s.unit+' · Supplier: '+s.sup+' · Lead time '+s.ltWeeks+' wks · Service level '+s.sl+'%'));
  /* method picker */
  const pickRow=el('div','btnrow');
  pickRow.append(el('span','cs','Forecast method:'));
  Object.entries(E().METHODS).forEach(([k,m])=>{
    const b=el('button','btn sm'+(f.method===k?' p':''), m.name); b.type='button';
    b.onclick=()=>{ s._best=k; renderSku(); };
    pickRow.append(b);
  });
  const auto=el('button','btn sm g','Auto (best: '+E().METHODS[bc.method].name+')'); auto.type='button'; auto.onclick=()=>{ delete s._best; renderSku(); };
  pickRow.append(auto);
  top.append(pickRow);
  /* chart with overrides */
  const ovs=Object.entries(S.overrides[s.id]||{}).map(([i,o])=>({ i:+i, qty:o.qty }));
  top.append(fchart(s.hist, f.fc, f.sigma, D().MONTHS, ovs));
  const met=el('div','kpis');
  [['In-sample MAPE',f.mape.toFixed(1)+'%'],['Backtest MAPE (auto pick)',bc.bt[f.method]?bc.bt[f.method].mape.toFixed(1)+'%':'-'],['Sigma (residuals)',num(Math.round(f.sigma))],['Bias (units)',(f.bias>=0?'+':'')+num(Math.round(f.bias))]].forEach(([l,v])=>{ const d=el('div','kpi sm'); d.append(el('div','l',l),el('div','v',v)); met.append(d); });
  top.append(met);
  main.append(top);

  /* horizon grid with consensus editing */
  const g=el('section','card');
  const st=S.approvals[s.id]||'draft';
  const gh=el('div','ch','Consensus plan - next 12 months');
  g.append(gh, el('div','cs','Orange cells carry a planner override with a reason. Click a cell to change the consensus number.'));
  const appr=el('div','btnrow');
  appr.append(el('span','cs','Status:'), badge(st));
  if(st==='draft'){ const b=el('button','btn sm','Mark reviewed'); b.type='button'; b.onclick=()=>{ E().setApproval(s.id,'reviewed'); toast(s.id+' marked reviewed'); renderSku(); }; appr.append(b); }
  if(st==='reviewed'){ const b=el('button','btn sm p','Approve'); b.type='button'; b.onclick=()=>{ E().setApproval(s.id,'approved'); toast(s.id+' approved'); renderSku(); }; appr.append(b); }
  if(st==='approved'){ const b=el('button','btn sm g','Reopen'); b.type='button'; b.onclick=()=>{ E().setApproval(s.id,'draft'); renderSku(); }; appr.append(b); }
  g.append(appr);
  const t=el('table','tbl fcgrid');
  const r1=el('tr'); r1.append(el('th','','')); D().MONTHS.slice(HIST).forEach(m=>r1.append(el('th','num',m))); t.append(r1);
  const rStat=el('tr'); rStat.append(el('td','', 'Statistical')); f.fc.forEach(v=>rStat.append(el('td','num', num(v)))); t.append(rStat);
  const rCon=el('tr'); rCon.append(el('td','', 'Consensus'));
  for(let i=0;i<HOR;i++){
    const td=el('td','num editable');
    const ov=S.overrides[s.id]&&S.overrides[s.id][i];
    td.textContent=num(E().consensus(s,i));
    if(ov) td.classList.add('ov');
    td.title=ov? 'Override: '+ov.reason : 'Click to override';
    td.onclick=()=>editCell(s,i);
    rCon.append(td);
  }
  t.append(rCon);
  const tw=el('div','tblwrap'); tw.append(t); g.append(tw);
  main.append(g);

  /* policy + projection */
  const p=el('section','card');
  p.append(el('div','ch','Inventory policy & projection'), el('div','cs','Safety stock = z x sigma x sqrt(lead time). ROP = mean demand over lead time + safety stock. EOQ = sqrt(2DS/h), h = 22% of unit cost per year, order cost RM 85.'));
  const pm=el('div','kpis');
  [['Avg forecast / mo',num(pol.dbar)],['Safety stock',num(pol.ss)],['Reorder point',num(pol.rop)],['EOQ',num(pol.eoq)],['Stock on hand',num(D().stock(s))]].forEach(([l,v])=>{ const d=el('div','kpi sm'); d.append(el('div','l',l),el('div','v',v)); pm.append(d); });
  p.append(pm);
  const proj=E().projection(s);
  const pt=el('table','tbl');
  const ph=el('tr'); ['Month','Consensus demand','PO arrivals','Projected on-hand','Status'].forEach(h=>ph.append(el('th','',h))); pt.append(ph);
  proj.forEach(r=>{
    const stt = r.inv<0 ? badge('stockout') : (r.inv<pol.ss ? badge('watch') : badge('ok'));
    pt.append(row([ D().MY(HIST+r.i), {v:num(r.dem),num:1}, {v:r.arr?num(r.arr):'-',num:1}, {node:el('b','',num(r.inv))}, {node:stt} ]));
  });
  const pw=el('div','tblwrap'); pw.append(pt); p.append(pw);
  main.append(p);

  function editCell(sku, i){
    const body=el('div');
    const cur=E().consensus(sku,i);
    body.append(el('label','','Consensus for '+D().MY(HIST+i)+' (statistical: '+num(f.fc[i])+')'));
    const inp=el('input'); inp.type='number'; inp.min='0'; inp.value=cur; body.append(inp);
    body.append(el('label','','Reason (shown to reviewers)'));
    const rs=el('input'); rs.maxLength=80; rs.placeholder='e.g. Hari Raya promo confirmed with Pasaraya Wawasan'; body.append(rs);
    modal('Override consensus', sku.id+' - '+sku.name, body, [
      ['Save','p',()=>{ const v=+inp.value; if(!(v>=0)){ toast('Enter a valid number','e'); return false; } E().setOverride(sku.id,i,v,rs.value.trim()); toast('Consensus updated'); renderSku(); }],
      ['Clear override','g',()=>{ E().clearOverride(sku.id,i); renderSku(); }],
      ['Cancel','',()=>{}]
    ]);
    setTimeout(()=>inp.focus(),50);
  }
  function renderSku(){ const m=document.getElementById('main'); m.replaceChildren(); vSku(m,id); }
}

RAMA.V = RAMA.V||{};
RAMA.V.simNote = txt => { const fl=document.querySelector('.feed'); if(!fl) return; const d=el('div','fev'); d.append(el('span','dot p'), el('span','ft',txt), el('span','time','now')); fl.prepend(d); while(fl.children.length>9) fl.lastChild.remove(); };

/* ---------------- boot ---------------- */
function boot(){
  const nav=document.getElementById('nav');
  NAV.forEach(n=>{
    if(n.length===1){ nav.append(el('div','nsec',n[0])); return; }
    const b=el('button'); b.dataset.r=n[0]; b.append(icon(n[2],17), el('span','',n[1]));
    if(n[0]==='forecast'){ const k=E().kpis(); const bd=el('span','bdg',String(k.total-k.approved)); b.append(bd); }
    if(n[0]==='replenish'){ const bd=el('span','bdg',String(E().suggestions().length)); b.append(bd); }
    b.onclick=()=>go('#/'+n[0]);
    nav.append(b);
  });
  const simBtn=document.getElementById('simbtn');
  const paintSim=()=>{ simBtn.textContent='Simulator: '+(D().S.sim?'on':'off'); };
  simBtn.onclick=()=>{ E().setSim(!D().S.sim); paintSim(); toast('Simulator '+(D().S.sim?'on':'off')); };
  paintSim();
  document.getElementById('resetbtn').onclick=()=>{ modal('Reset demo data','All overrides, approvals and POs you created will be discarded.', el('div','cs','The seed dataset is regenerated exactly as first loaded.'), [['Reset','p',()=>{ D().reset(); location.hash='#/dash'; route(); toast('Demo data reset'); }],['Cancel','',()=>{}]]); };
  document.getElementById('menubtn').onclick=()=>document.getElementById('side').classList.toggle('open');
  document.getElementById('gsearch').onsubmit=e=>{
    e.preventDefault();
    const q=document.getElementById('gq').value.trim().toLowerCase(); if(!q) return;
    const s=D().S.skus.find(x=>x.id.toLowerCase().includes(q)||x.name.toLowerCase().includes(q)||x.brand.toLowerCase().includes(q));
    if(s){ go('#/sku/'+s.id); } else {
      const p=D().S.pos.find(x=>x.id.toLowerCase()===q);
      if(p) go('#/po'); else toast('No match for "'+q+'"','e');
    }
    document.getElementById('gq').value='';
  };
  const clk=()=>{ const d=new Date(); const a=document.getElementById('clk1'), b=document.getElementById('clk2'); a.textContent=d.toLocaleDateString('en-MY',{weekday:'short',day:'numeric',month:'short'}); b.textContent=d.toTimeString().slice(0,8); };
  clk(); setInterval(clk,1000);
  window.addEventListener('hashchange',route);
  route();
  E().start();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
