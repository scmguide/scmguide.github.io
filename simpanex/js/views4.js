/* Simpanex WMS demo - floor map. */
'use strict';
(function () {
const U=SIMPA.U, E=SIMPA.E;
const {el, badge, toast, table, row, num, fmtDate}=U;
const R=SIMPA.routes;
const NS='http://www.w3.org/2000/svg';
const ZONE_LAYOUT={
 A:{x:40,  y:40,  w:560, h:300, label:'Zone A - Ambient'},
 B:{x:640, y:40,  w:330, h:300, label:'Zone B - Bulk'},
 C:{x:40,  y:380, w:260, h:190, label:'Zone C - Cold 2-8°C'},
 V:{x:340, y:380, w:170, h:190, label:'Zone V - Cage'}
};
const ZONE_COLOR={A:'#14b8a6',B:'#60a5fa',C:'#38bdf8',V:'#f5b942'};
function svgEl(tag,attrs){ const e=document.createElementNS(NS,tag); Object.entries(attrs||{}).forEach(([k,v])=>e.setAttribute(k,v)); return e; }

R.map=function(main){
  const S=E.get();
  main.append(el('div','note','Live floor plan of DC Shah Alam. Bin colour shows occupancy; tap a bin for its contents. Dots are operators and reach trucks moving (simulated live). Docks at the bottom, receiving on the left.'));
  const wrap=el('div','mapwrap');
  const scroll=el('div','mapscroll');
  const svg=svgEl('svg',{viewBox:'0 0 1010 660', width:'1010', height:'660', role:'img','aria-label':'Warehouse floor map with zones A, B, C and V, docks and live movers'});
  // floor
  svg.append(svgEl('rect',{x:0,y:0,width:1010,height:660,fill:'#0d1b2a'}));
  // aisles grid lines
  for(let gx=40; gx<=980; gx+=40) svg.append(svgEl('line',{x1:gx,y1:40,x2:gx,y2:580,stroke:'rgba(255,255,255,.04)','stroke-width':1}));
  const occ={}; S.inv.forEach(l=>{ occ[l.bin]=(occ[l.bin]||0)+l.qty; });
  Object.entries(ZONE_LAYOUT).forEach(([z,L])=>{
    svg.append(svgEl('rect',{x:L.x,y:L.y,width:L.w,height:L.h,rx:8,fill:'rgba(255,255,255,.03)',stroke:ZONE_COLOR[z],'stroke-width':1.4,'stroke-opacity':.6}));
    const t=svgEl('text',{x:L.x+10,y:L.y+20,fill:'#9fb8cc','font-size':12,'font-weight':'600'}); t.textContent=L.label; svg.append(t);
    const zoneBins=S.bins.filter(b=>b.zone===z);
    const zn=(S.bins.find(b=>b.zone===z)||{});
    const aisles=Math.max(...zoneBins.map(b=>b.aisle));
    const perAisle=zoneBins.filter(b=>b.aisle===1).length;
    const bw=(L.w-24)/aisles-4, bh=(L.h-44)/perAisle-3;
    zoneBins.forEach(b=>{
      const bx=L.x+12+(b.aisle-1)*((L.w-24)/aisles)+2;
      const by=L.y+32+(b.rack-1)*((zn?1:1))*0 + perAisleOffset(b, L, perAisle);
      const fill=occ[b.id]||0; const ratio=Math.min(1, fill/(b.cap||120));
      const r=svgEl('rect',{x:bx.toFixed(1), y:by.toFixed(1), width:bw.toFixed(1), height:Math.max(6,bh).toFixed(1), rx:2,
        fill: fill? ZONE_COLOR[z]:'rgba(255,255,255,.06)', 'fill-opacity': fill? (0.25+ratio*0.65).toFixed(2):'1', class:'binrow'});
      r.append(svgEl('title',{})); r.querySelector('title').textContent=b.id+(fill? ' · '+fill+' units':' · empty');
      r.addEventListener('click',()=>showBin(b.id));
      svg.append(r);
    });
  });
  // docks + receiving
  ['RCV-01','RCV-02'].forEach((d,i)=>{ svg.append(svgEl('rect',{x:40+i*120,y:600,width:100,height:34,rx:6,fill:'#123a33',stroke:'#14b8a6','stroke-width':1.2})); const t=svgEl('text',{x:50+i*120,y:621,fill:'#7fd9cf','font-size':11}); t.textContent=d; svg.append(t); });
  ['DCK-01','DCK-02','DCK-03'].forEach((d,i)=>{ svg.append(svgEl('rect',{x:330+i*130,y:600,width:110,height:34,rx:6,fill:'#132a44',stroke:'#60a5fa','stroke-width':1.2})); const t=svgEl('text',{x:340+i*130,y:621,fill:'#9cc3f0','font-size':11}); t.textContent=d; svg.append(t); });
  ['RTN-01','QC-01'].forEach((d,i)=>{ svg.append(svgEl('rect',{x:740+i*110,y:600,width:90,height:34,rx:6,fill:'#3a1d1d',stroke:'#dc2626','stroke-width':1.2})); const t=svgEl('text',{x:750+i*110,y:621,fill:'#e79c9c','font-size':11}); t.textContent=d; svg.append(t); });
  // movers
  const movers=[];
  for(let i=0;i<6;i++){
    const m=svgEl('circle',{r:6, fill: i%2? '#f5b942':'#14b8a6', class:'mover'});
    const tx=svgEl('text',{'font-size':9, fill:'#0b1f33','text-anchor':'middle','font-weight':'700'});
    tx.textContent=['A','S','R','M','H','P'][i];
    const g=svgEl('g',{}); g.append(m,tx); svg.append(g);
    movers.push({g,m,tx,x:0,y:0});
  }
  const moveMovers=()=>{
    movers.forEach(o=>{
      o.x=60+Math.random()*880; o.y=60+Math.random()*500;
      o.g.style.transition='transform 5.5s linear';
      o.g.style.transform=`translate(${o.x}px,${o.y}px)`;
      o.tx.setAttribute('y',3);
    });
  };
  moveMovers();
  const iv=setInterval(()=>{ if(!document.body.contains(svg)){ clearInterval(iv); return; } if(E.get().sim) moveMovers(); }, 6000);
  scroll.append(svg);
  const side=el('div','mapside'); side.id='binside';
  side.append(el('h3','','Bin detail'), el('p','sub','Tap any bin on the map.'));
  const lg=el('div','legend');
  lg.innerHTML='<span><i style="background:#14b8a6"></i>Zone A ambient</span><span><i style="background:#60a5fa"></i>B bulk</span><span><i style="background:#38bdf8"></i>C cold</span><span><i style="background:#f5b942"></i>V cage</span><span><i style="background:rgba(255,255,255,.15)"></i>empty</span>';
  wrap.append(scroll, side);
  main.append(wrap, lg);
};
function perAisleOffset(b, L, perAisle){
  const idx=(b.rack-1)* (maxLevel(b)) + (b.level-1);
  return idx*((L.h-44)/perAisle)+2;
}
function maxLevel(b){ return 3; } // visual slot count per aisle comes from bin count; rack*level flattened
function showBin(binId){
  const S=E.get(); const side=document.getElementById('binside'); if(!side) return;
  side.replaceChildren();
  const lots=S.inv.filter(l=>l.bin===binId && l.qty>0);
  side.append(el('h3','','Bin '+binId));
  const b=E.bin(binId);
  side.append(el('p','sub', (b? 'Zone '+b.zone+' · aisle '+b.aisle+' · rack '+b.rack+' · level '+b.level : '') + ' · capacity '+(b?num(b.cap):'-')));
  if(!lots.length) side.append(el('div','empty','Bin is empty.'));
  else side.append(table([{label:'Item'},{label:'Lot'},{label:'Qty',num:1},{label:'Expiry'}],
    lots.map(l=>row([E.sku(l.sku).name, {node:el('span','mono',l.lot)}, {v:num(l.qty),num:true}, l.expiry? fmtDate(l.expiry):'-'])), {}));
  const cb=el('button','btn sm','Schedule cycle count here'); cb.type='button'; cb.style.marginTop='10px';
  cb.onclick=()=>{ const id=E.newCount(binId); toast('Count '+id+' scheduled for '+binId,'ok'); };
  side.append(cb);
}
})();
