/* Simpanex WMS demo - UI helpers. */
'use strict';
window.SIMPA = window.SIMPA || {};
(function () {
const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!==undefined&&text!==null) e.textContent=text; return e; };
const money=n=> 'RM '+Number(n).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
const num=n=> Number(n).toLocaleString('en-MY');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const ICONS={
 dash:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
 inbound:'<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/>',
 putaway:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
 inv:'<path d="M4 6h16v12H4z"/><path d="M4 10h16"/><path d="M9 14h6"/>',
 orders:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
 wave:'<path d="M2 12q4-6 8 0t8 0"/><path d="M2 18q4-6 8 0t8 0"/><path d="M2 6q4-6 8 0t8 0"/>',
 pick:'<path d="m5 11 4-7"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.3 11 2.7 9a2 2 0 0 0 1.9 1.4h8.2a2 2 0 0 0 1.9-1.4l2.7-9"/>',
 count:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
 transfer:'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
 ret:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
 map:'<path d="M9 20 3 17V4l6 3"/><path d="m9 20 6-3"/><path d="m9 7 6-3"/><path d="m9 7v13"/><path d="m15 4 6 3v13l-6-3"/><path d="m15 4v13"/>'
};
const icon=(n,size)=>{ const s=document.createElementNS('http://www.w3.org/2000/svg','svg'); s.setAttribute('viewBox','0 0 24 24'); s.setAttribute('width',size||18); s.setAttribute('height',size||18); s.setAttribute('fill','none'); s.setAttribute('stroke','currentColor'); s.setAttribute('stroke-width','1.8'); s.setAttribute('stroke-linecap','round'); s.setAttribute('stroke-linejoin','round'); s.innerHTML=ICONS[n]||ICONS.dash; return s; };

function badge(status){
  const map={ scheduled:'gr', arrived:'b2', receiving:'y', closed:'g', new:'b2', allocated:'t', picking:'y',
    'packed-ready':'y', packed:'v', shipped:'g', open:'y', done:'g', 'in-transit':'b2', awaiting:'y', processed:'g',
    available:'g', hold:'r', damaged:'r' };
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
  s.innerHTML=`<polyline points="${pts}" fill="none" stroke="${color||'#14b8a6'}" stroke-width="1.8" stroke-linecap="round"/>`;
  return s;
}
function bars(values, color){
  const w=150,h=44; const mx=Math.max(...values,1);
  const bw=w/values.length;
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('viewBox',`0 0 ${w} ${h}`); s.setAttribute('width','100%'); s.setAttribute('height',h); s.setAttribute('preserveAspectRatio','none');
  s.innerHTML=values.map((v,i)=>`<rect x="${(i*bw+1).toFixed(1)}" y="${(h-(v/mx)*(h-2)).toFixed(1)}" width="${(bw-2).toFixed(1)}" height="${((v/mx)*(h-2)).toFixed(1)}" rx="1.5" fill="${color||'#14b8a6'}"/>`).join('');
  return s;
}
function table(headers, rows, opts){
  const wrap=el('div','tblwrap');
  const t=el('table','tbl');
  const tr=el('tr'); headers.forEach(h=>{ const th=el('th','',h.label||h); if(h.num) th.className='num'; tr.append(th); }); t.append(tr);
  rows.forEach(r=>t.append(r));
  t.append(...[]);
  wrap.append(t);
  if(opts&&opts.empty && !rows.length) wrap.append(el('div','empty',opts.empty));
  return wrap;
}
function row(cells, clickable){
  const tr=el('tr'); if(clickable) tr.className='clickable';
  cells.forEach(c=>{
    const td=el('td');
    if(c&&c.node){ td.append(c.node); } else if(typeof c==='object'&&c!==null){ if(c.num) td.className='num'; td.textContent=c.v; }
    else td.textContent=c;
    tr.append(td);
  });
  return tr;
}
const fmtTime=t=>{ const d=new Date(t); return d.toTimeString().slice(0,5); };
const fmtDate=d=>{ if(!d) return '-'; const x=new Date(d+'T00:00:00'); return x.toLocaleDateString('en-MY',{day:'numeric',month:'short'}); };

SIMPA.U={ el, money, num, esc, icon, badge, toast, modal, spark, bars, table, row, fmtTime, fmtDate };
})();
