/* Ramalex demo - forecasting & planning engine. */
'use strict';
window.RAMA = window.RAMA || {};
(function () {
const D=()=>RAMA.D;
const HIST=24, HOR=12;

/* ---------- forecast methods (fit on series, return fitted + forecast fn) ---------- */
function linreg(y){ const n=y.length; let sx=0,sy=0,sxy=0,sxx=0; for(let i=0;i<n;i++){ sx+=i; sy+=y[i]; sxy+=i*y[i]; sxx+=i*i; } const b=(n*sxy-sx*sy)/(n*sxx-sx*sx||1), a=(sy-b*sx)/n; return {a,b}; }

const METHODS = {
  sma3: { name:'Moving average (3)', fit(y){ const f=i=> i<3 ? null : (y[i-1]+y[i-2]+y[i-3])/3; return { fittedAt:f, fc:h=>Array(h).fill((y[y.length-1]+y[y.length-2]+y[y.length-3])/3) }; } },
  ses: { name:'Exp. smoothing (alpha 0.3)', fit(y){ let l=y[0]; const a=0.3; const fitted=[null]; for(let i=1;i<y.length;i++){ fitted.push(l); l=a*y[i]+(1-a)*l; } return { fittedAt:i=>fitted[i]??null, fc:h=>Array(h).fill(l) }; } },
  holt: { name:"Holt's trend (0.3 / 0.1)", fit(y){ const a=0.3,b=0.1; let l=y[0],t=(y[1]-y[0]); const fitted=[null]; for(let i=1;i<y.length;i++){ fitted.push(l+t); const pl=l; l=a*y[i]+(1-a)*(l+t); t=b*(l-pl)+(1-b)*t; } return { fittedAt:i=>fitted[i]??null, fc:h=>{ const out=[]; for(let k=1;k<=h;k++) out.push(l+k*t); return out; } }; } },
  seas: { name:'Seasonal index + trend', fit(y){
      const n=y.length; const months=RAMA.D.MONTHS;
      const cal0=(()=>{ const now=new Date(); return new Date(now.getFullYear(), now.getMonth()-HIST, 1).getMonth(); })();
      const prof=Array(12).fill(0), cnt=Array(12).fill(0);
      const lr=linreg(y);
      y.forEach((v,i)=>{ const cm=(cal0+i)%12; const base=lr.a+lr.b*i; if(base>0){ prof[cm]+=v/base; cnt[cm]++; } });
      const idx=prof.map((s,i)=> cnt[i]? s/cnt[i] : 1);
      const mean=idx.reduce((a,b)=>a+b,0)/12;
      const nidx=idx.map(v=>v/(mean||1));
      return { fittedAt:i=> (lr.a+lr.b*i)*nidx[(cal0+i)%12], fc:h=>{ const out=[]; for(let k=0;k<h;k++){ const i=n+k; out.push((lr.a+lr.b*i)*nidx[(cal0+i)%12]); } return out; } };
    } }
};

/* ---------- metrics ---------- */
function metrics(actual, fittedFn, from){
  let sape=0, n=0, err=0, sae=0;
  for(let i=from;i<actual.length;i++){ const f=fittedFn(i); if(f==null) continue; const e=actual[i]-f; err+=e; sae+=Math.abs(e); if(actual[i]>0){ sape+=Math.abs(e)/actual[i]; n++; } }
  return { mape: n? 100*sape/n : 0, mad: n? sae/n : 0, bias: err };
}
function backtest(s){
  /* hold out last 6 months of history */
  const train=s.hist.slice(0,HIST-6), test=s.hist.slice(HIST-6);
  const out={};
  Object.entries(METHODS).forEach(([k,m])=>{
    const f=m.fit(train);
    let sape=0,n=0,err=0;
    test.forEach((v,i)=>{ const fv=f.fc(6)[i]; const e=v-fv; err+=e; if(v>0){ sape+=Math.abs(e)/v; n++; } });
    out[k]={ mape: n?100*sape/n:99, bias: err };
  });
  return out;
}
function bestMethod(s){ const bt=backtest(s); let best='seas', bm=1e9; Object.entries(bt).forEach(([k,v])=>{ if(v.mape<bm){ bm=v.mape; best=k; } }); return { method:best, bt }; }

const _fc={};
function forecast(s, method){
  method=method|| (s._best || (s._best=bestMethod(s).method));
  const key=s.id+':'+method;
  if(_fc[key]) return _fc[key];
  const f=METHODS[method].fit(s.hist);
  const fc=f.fc(HOR).map(v=>Math.max(0,Math.round(v)));
  let se=0,n=0; for(let i=2;i<HIST;i++){ const fv=f.fittedAt(i); if(fv==null) continue; se+=(s.hist[i]-fv)**2; n++; }
  const sigma=Math.sqrt(se/Math.max(1,n-1));
  const m=metrics(s.hist, f.fittedAt, 2);
  const r={ method, fc, sigma, mape:m.mape, mad:m.mad, bias:m.bias };
  _fc[key]=r; return r;
}
function consensus(s, i){ const o=D().S.overrides[s.id]; return (o && o[i]!=null) ? o[i].qty : forecast(s).fc[i]; }

/* ---------- inventory policy ---------- */
const Z={90:1.282,93:1.476,94:1.555,95:1.645,96:1.751,97:1.881,98:2.054,99:2.326};
const ORDER_COST=85, HOLD_PCT=0.22;
function policy(s){
  const f=forecast(s);
  const dbar=f.fc.reduce((a,b)=>a+b,0)/HOR;
  const ltM=s.ltWeeks/4.33;
  const z=Z[s.sl]||1.645;
  const ss=Math.round(z * f.sigma * Math.sqrt(ltM));
  const rop=Math.round(dbar*ltM + ss);
  const Dyr=dbar*12;
  const eoq=Math.max(1, Math.round(Math.sqrt(2*Dyr*ORDER_COST/(s.cost*HOLD_PCT))/ 1));
  return { dbar:Math.round(dbar), ltM, z, ss, rop, eoq, Dyr:Math.round(Dyr) };
}

/* ---------- projected inventory & replenishment ---------- */
function projection(s){
  const f=forecast(s);
  const open=D().S.pos.filter(p=>p.sku===s.id && p.status==='open');
  let inv=D().stock(s);
  const rows=[];
  for(let i=0;i<HOR;i++){
    const arr=open.filter(p=>p.dueIn===i).reduce((a,p)=>a+p.qty,0);
    const dem=consensus(s,i);
    inv = inv + arr - dem;
    rows.push({ i, dem, arr, inv });
  }
  return rows;
}
function suggestions(){
  const out=[];
  D().S.skus.forEach(s=>{
    const pol=policy(s);
    const proj=projection(s);
    let run=D().stock(s);
    for(const r of proj){
      run += r.arr - r.dem;
      if(run < pol.ss && !out.some(p=>p.sku===s.id)){
        const orderIn=Math.max(0, r.i - Math.ceil(pol.ltM));
        out.push({ sku:s.id, needIn:r.i, orderIn, qty:pol.eoq, cost:Math.round(pol.eoq*s.cost), reason: run<0 ? 'Stockout projected' : 'Below safety stock' });
        run += pol.eoq;
      }
    }
  });
  return out.sort((a,b)=> a.orderIn-b.orderIn || a.needIn-b.needIn);
}

/* ---------- mutations ---------- */
function save(){ RAMA.D.save(); }
function feed(txt,k){ D().S.feed.unshift({ t:Date.now(), txt, k:k||'i' }); if(D().S.feed.length>40) D().S.feed.length=40; save(); }
function setOverride(sku, i, qty, reason){
  const o=D().S.overrides; o[sku]=o[sku]||{}; o[sku][i]={ qty:Math.max(0,Math.round(qty)), reason:reason||'', when:Date.now() };
  delete _fc[sku+':']; feed('Consensus override: '+sku+' '+RAMA.D.MY(HIST+i)+' set to '+Math.round(qty).toLocaleString('en-MY')+(reason? ' ('+reason+')':''), 'p');
}
function clearOverride(sku, i){ const o=D().S.overrides; if(o[sku]) delete o[sku][i]; feed('Override cleared: '+sku+' '+RAMA.D.MY(HIST+i), 'i'); }
function setApproval(sku, st){ D().S.approvals[sku]=st; feed('Forecast '+st+': '+sku, st==='approved'?'g':'i'); }
function acceptProposal(p){
  const s=RAMA.D.sku(p.sku);
  const id='PO-'+(2601+D().S.pos.length+Math.floor(Math.random()*7));
  D().S.pos.push({ id, sku:p.sku, qty:p.qty, dueIn:Math.max(0, p.needIn), status:'open', created:RAMA.D.MY(HIST+Math.max(0,p.orderIn)) });
  feed(id+' created: '+p.qty.toLocaleString('en-MY')+' '+s.unit+' '+s.name+', due '+RAMA.D.MY(HIST+Math.max(0,p.needIn)), 'g');
  return id;
}
function receivePO(id){
  const p=D().S.pos.find(x=>x.id===id); if(!p||p.status!=='open') return;
  p.status='received';
  const s=RAMA.D.sku(p.sku); s.locs['SA-01']=(s.locs['SA-01']||0)+p.qty;
  feed(id+' received at Shah Alam DC: +'+p.qty.toLocaleString('en-MY')+' '+s.unit+' '+s.name, 'g');
}

/* ---------- KPIs ---------- */
function kpis(){
  let wMape=0, wSum=0, invVal=0, risks=0, biasSum=0, biasN=0;
  D().S.skus.forEach(s=>{
    const f=forecast(s);
    const d=f.fc.reduce((a,b)=>a+b,0);
    wMape += f.mape*d; wSum += d;
    invVal += RAMA.D.stock(s)*s.cost;
    biasSum += f.bias; biasN++;
    if(projection(s).some(r=>r.inv<0 && r.i<3)) risks++;
  });
  const reviewed=D().S.skus.filter(s=>D().S.approvals[s.id]==='reviewed'||D().S.approvals[s.id]==='approved').length;
  const approved=D().S.skus.filter(s=>D().S.approvals[s.id]==='approved').length;
  return { mape: wSum? wMape/wSum : 0, bias: biasN? biasSum/biasN : 0, invVal, risks, reviewed, approved, total:D().S.skus.length };
}

/* ---------- simulator ---------- */
let timer=null;
const SIM_EV=[
 s=>{ const h=s.hist; h[HIST-1]=Math.round(h[HIST-1]*(1.04+Math.random()*0.05)); return ['Retail POS update: '+s.id+' demand revised up ('+s.name+')','p']; },
 s=>{ const h=s.hist; h[HIST-1]=Math.round(h[HIST-1]*(0.93-Math.random()*0.04)); return ['Slow week at JB Hub: '+s.id+' demand revised down','i']; },
 s=>{ return ['Supplier notice: '+s.sup+' confirms next '+s.name.split(' ')[0]+' shipment on schedule','g']; },
 s=>{ return ['Promo approved: '+s.brand+' '+s.cat+' display at Pasaraya Wawasan (2 weeks)','p']; },
 s=>{ return ['Weather note: hot spell in Klang Valley - beverage uplift expected','i']; },
 s=>{ const h=s.hist; h[HIST-1]=Math.round(h[HIST-1]*0.8); return ['Port congestion at Port Klang: '+s.sup+' flags possible 1-week delay','r']; }
];
function tick(){
  const S=D().S; if(!S.sim) return;
  const s=S.skus[Math.floor(Math.random()*S.skus.length)];
  const ev=SIM_EV[Math.floor(Math.random()*SIM_EV.length)](s);
  feed(ev[0], ev[1]);
  if(RAMA.V) RAMA.V.simNote(ev[0]);
}
function setSim(on){ D().S.sim=on; save(); if(on&&!timer) timer=setInterval(tick,6000); if(!on&&timer){ clearInterval(timer); timer=null; } }
function start(){ if(D().S.sim&&!timer) timer=setInterval(tick,6000); }

RAMA.E={ METHODS, forecast, bestMethod, backtest, consensus, policy, projection, suggestions, setOverride, clearOverride, setApproval, acceptProposal, receivePO, kpis, feed, setSim, start, tick };
})();
