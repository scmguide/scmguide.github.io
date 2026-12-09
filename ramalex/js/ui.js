/* Ramalex demo - UI helpers. */
'use strict';
window.RAMA = window.RAMA || {};
(function () {
const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!==undefined&&text!==null) e.textContent=text; return e; };
const money=n=> 'RM '+Number(n).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
const money0=n=> 'RM '+Number(n).toLocaleString('en-MY',{maximumFractionDigits:0});
const num=n=> Number(n).toLocaleString('en-MY');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const ICONS={
 dash:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
 fc:'<path d="M3 20l5-7 4 3 5-8 4 4"/><path d="M17 4h4v4"/>',
 repl:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 8v4l3 2"/>',
 inv:'<path d="M4 6h16v12H4z"/><path d="M4 10h16"/><path d="M9 14h6"/>',
 sop:'<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3.5 6h.01"/><path d="M3.5 12h.01"/><path d="M3.5 18h.01"/>',
 po:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
 alert:'<path d="M12 3 2 21h20L12 3z"/><path d="M12 10v5"/><path d="M12 18h.01"/>'
};
const icon=(n,size)=>{ const s=document.createElementNS('http://www.w3.org/2000/svg','svg'); s.setAttribute('viewBox','0 0 24 24'); s.setAttribute('width',size||18); s.setAttribute('height',size||18); s.setAttribute('fill','none'); s.setAttribute('stroke','currentColor'); s.setAttribute('stroke-width','1.8'); s.setAttribute('stroke-linecap','round'); s.setAttribute('stroke-linejoin','round'); s.innerHTML=ICONS[n]||ICONS.dash; return s; };

function badge(status){
  const map={ draft:'gr', reviewed:'y', approved:'g', open:'y', received:'g', ok:'g', watch:'y', risk:'r', stockout:'r', high:'r', medium:'y', low:'g' };
  return el('span','b '+(map[status]||'gr'), status);
}
function toast(msg, kind){
  let box=document.getElementById('toasts');
  if(!box){ box=el('div'); box.id='toasts'; document.body.append(box); }
  const t=el('div','toast '+(kind||''), msg); box.append(t);
  setTimeout(()=>{ t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(()=>t.remove(),350); }, 2600);
}
function modal(title, sub, bodyEl, actions){
  const back=el('div','mback');
  const m=el('div','modal');
  const x=el('button','x','✕'); x.type='button'; x.onclick=()=>back.remove();
  m.append(x, el('h3','',title));
  if(sub) m.append(el('div','msub',sub));
  m.append(bodyEl);
  const foot=el('div','mfoot');
  (actions||[]).forEach(([label, cls, fn])=>{
    const b=el('button','btn '+cls, label); b.type='button';
    b.onclick=()=>{ const r=fn(); if(r!==false) back.remove(); };
    foot.append(b);
  });
  if(actions&&actions.length) m.append(foot);
  back.append(m); document.body.append(back);
  return back;
}
function spark(values, color){
  const w=96,h=26; const mx=Math.max(...values), mn=Math.min(...values);
  const pts=values.map((v,i)=>`${(i/(values.length-1))*w},${h-2-((v-mn)/Math.max(1e-9,mx-mn))*(h-4)}`).join(' ');
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('viewBox',`0 0 ${w} ${h}`); s.setAttribute('class','spark'); s.setAttribute('width',w); s.setAttribute('height',h);
  s.innerHTML=`<polyline points="${pts}" fill="none" stroke="${color||'#8b5cf6'}" stroke-width="1.8" stroke-linecap="round"/>`;
  return s;
}
function bars(values, color){
  const w=150,h=44; const mx=Math.max(...values,1);
  const bw=w/values.length;
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('viewBox',`0 0 ${w} ${h}`); s.setAttribute('width','100%'); s.setAttribute('height',h); s.setAttribute('preserveAspectRatio','none');
  s.innerHTML=values.map((v,i)=>`<rect x="${(i*bw+1).toFixed(1)}" y="${(h-(v/mx)*(h-2)).toFixed(1)}" width="${(bw-2).toFixed(1)}" height="${((v/mx)*(h-2)).toFixed(1)}" rx="1.5" fill="${color||'#8b5cf6'}"/>`).join('');
  return s;
}
/* forecast chart: history line + forecast line + 80% confidence band */
function fchart(hist, fcst, sigma, labels, overrides){
  const W=660, H=210, PL=58, PB=22, PT=10, PR=8;
  const all=hist.concat(fcst.map((f,i)=>f+1.28*sigma), fcst.map((f,i)=>Math.max(0,f-1.28*sigma)));
  const mx=Math.max(...all)*1.05, mn=0;
  const X=i=> PL + (i/(hist.length+fcst.length-1))*(W-PL-PR);
  const Y=v=> PT + (1-(v-mn)/Math.max(1e-9,mx-mn))*(H-PT-PB);
  const pts=(arr,off)=>arr.map((v,i)=>`${X(off+i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const bandTop=fcst.map((f,i)=>`${X(hist.length+i).toFixed(1)},${Y(f+1.28*sigma).toFixed(1)}`);
  const bandBot=fcst.map((f,i)=>`${X(hist.length+i).toFixed(1)},${Y(Math.max(0,f-1.28*sigma)).toFixed(1)}`).reverse();
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('viewBox',`0 0 ${W} ${H}`); s.setAttribute('class','fchart');
  let grid='';
  for(let g=0;g<=4;g++){ const v=mn+(mx-mn)*g/4; grid+=`<line x1="${PL}" x2="${W-PR}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e3e9ef" stroke-width="1"/><text x="${PL-6}" y="${Y(v)+4}" text-anchor="end" class="gy">${num(Math.round(v))}</text>`; }
  let xlab='';
  const step=Math.ceil((hist.length+fcst.length)/9);
  labels.forEach((L,i)=>{ if(i%step) return; xlab+=`<text x="${X(i)}" y="${H-6}" text-anchor="middle" class="gx">${esc(L)}</text>`; });
  const ovPts=(overrides||[]).map(o=>`<circle cx="${X(hist.length+o.i)}" cy="${Y(o.qty)}" r="4" fill="#d97706" stroke="#fff" stroke-width="1.5"/>`).join('');
  s.innerHTML=grid+xlab
    +`<polygon points="${bandTop.concat(bandBot).join(' ')}" fill="#8b5cf6" opacity="0.13"/>`
    +`<line x1="${X(hist.length)}" x2="${X(hist.length)}" y1="${PT}" y2="${H-PB}" stroke="#94a3b8" stroke-dasharray="4 4"/>`
    +`<polyline points="${pts(hist,0)}" fill="none" stroke="#12305e" stroke-width="2.2" stroke-linecap="round"/>`
    +`<polyline points="${pts(fcst,hist.length)}" fill="none" stroke="#8b5cf6" stroke-width="2.4" stroke-dasharray="6 4" stroke-linecap="round"/>`
    +ovPts
    +`<text x="${X(hist.length/2)}" y="${PT+12}" text-anchor="middle" class="gl">History (24 mo)</text>`
    +`<text x="${X(hist.length+fcst.length/2)}" y="${PT+12}" text-anchor="middle" class="gl f">Forecast (12 mo, 80% band)</text>`;
  return s;
}
function table(headers, rows, opts){
  const wrap=el('div','tblwrap');
  const t=el('table','tbl');
  const tr=el('tr'); headers.forEach(h=>{ const th=el('th','',h.label||h); if(h.num) th.className='num'; tr.append(th); }); t.append(tr);
  rows.forEach(r=>t.append(r));
  wrap.append(t);
  if(opts&&opts.empty && !rows.length) wrap.append(el('div','empty',opts.empty));
  return wrap;
}
function row(cells, clickable){
  const tr=el('tr'); if(clickable) tr.className='clickable';
  cells.forEach(c=>{
    const td=el('td');
    if(c&&c.node){ td.append(c.node); } else if(typeof c==='object'&&c!==null){ if(c.num) td.className='num'; if(c.cls) td.className=c.cls; td.textContent=c.v; }
    else td.textContent=c;
    tr.append(td);
  });
  return tr;
}
const fmtTime=t=>{ const d=new Date(t); return d.toTimeString().slice(0,5); };

RAMA.U={ el, money, money0, num, esc, icon, badge, toast, modal, spark, bars, fchart, table, row, fmtTime };
})();
