/* Ramalex demo - seed data generator. Deterministic (seeded RNG), stored in localStorage.
   All companies, brands and figures are fictional, for practice only. */
'use strict';
window.RAMA = window.RAMA || {};
(function () {
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R = mulberry32(20261209);
const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
const pick=arr=>arr[Math.floor(R()*arr.length)];
const pad=(n,l)=>String(n).padStart(l,'0');

/* month axis: 24 months of history ending last month, 12-month horizon */
const HIST=24, HOR=12;
function monthAxis(){
  const now=new Date(); const first=new Date(now.getFullYear(), now.getMonth()-HIST, 1);
  const names=[];
  for(let i=0;i<HIST+HOR;i++){ const d=new Date(first.getFullYear(), first.getMonth()+i, 1); names.push(d.toLocaleDateString('en-MY',{month:'short',year:'2-digit'})); }
  return names; // index 0..23 history, 24..35 horizon
}
const MONTHS = monthAxis();
const MY = i => MONTHS[i];

/* seasonality profiles (index = calendar month 0..11) */
const SEASON = {
  festive:[0.92,1.0,1.35,1.42,1.1,0.95,0.9,0.92,0.95,1.0,1.08,1.25],   // Hari Raya Mar-Apr, year-end
  festiveBN:'Hari Raya and year-end peaks',
  school:[1.15,0.95,0.9,0.9,0.95,1.0,1.05,1.0,0.95,0.95,1.0,1.2],       // school terms / year-end
  steady:[1,1,1,1,1,1,1,1,1,1,1,1],
  summer:[0.95,0.95,1.0,1.05,1.15,1.2,1.15,1.1,1.0,0.95,0.9,0.9],       // hot-season drinks
  cold:[1.05,1.1,1.05,1.0,0.95,0.9,0.9,0.95,1.0,1.05,1.1,1.1]
};

const BRANDS = ['Rimba','Suri','Cahaya','Teratai','Bayu','Intan','Melur','Kenanga'];
/* [name, brand, category, unit, unit cost RM, base demand/mo, trend %/mo, season key, promo lift, supplier idx, lead time weeks, service level %] */
const SKU_DEFS = [
 ['Kopi Tarik Instant 3-in-1 400g','Rimba','Beverages','pkt',5.60,4200,0.8,'festive',0.5,0,6,95],
 ['Teh Bunga Jasmine 50 bags','Suri','Beverages','box',3.40,2600,0.4,'festive',0.4,1,6,95],
 ['Air Mineral 600ml x24','Intan','Beverages','ctn',6.20,6800,1.2,'summer',0.35,5,3,97],
 ['Jus Oren Sejuk 1.5L','Intan','Beverages','btl',4.90,1900,0.6,'summer',0.4,5,3,95],
 ['Susu Pekat Manis 500g','Cahaya','Dairy','tin',3.10,3400,0.2,'festive',0.45,0,8,95],
 ['Susu Segar Full Cream 1L','Teratai','Dairy','btl',5.20,5200,1.5,'steady',0.2,3,1,98],
 ['Yogurt Strawberi 6x110g','Teratai','Dairy','pkt',5.40,2100,0.9,'school',0.3,3,1,97],
 ['Mee Segera Kari 5x79g','Rimba','Grocery','pkt',3.20,7600,0.5,'steady',0.4,0,6,95],
 ['Beras Wangi 5kg','Suri','Grocery','bag',21.00,1500,0.3,'festive',0.35,1,10,95],
 ['Minyak Masak Sawit 2kg','Suri','Grocery','btl',9.80,3100,-0.2,'steady',0.3,1,8,95],
 ['Kicap Lemak Manis 500ml','Melur','Grocery','btl',2.90,2800,0.2,'festive',0.5,4,6,95],
 ['Sambal Crunch 180g jar','Melur','Grocery','jar',4.30,1200,2.2,'steady',0.6,4,6,93],
 ['Serbuk Cili Premium 200g','Melur','Grocery','pkt',3.60,1600,0.1,'steady',0.3,4,6,93],
 ['Biskut Marie Susu 300g','Kenanga','Snacks','pkt',2.40,3900,0.4,'school',0.35,2,4,95],
 ['Kerepek Pisang Salut 150g','Kenanga','Snacks','pkt',1.90,4500,1.8,'festive',0.55,2,4,95],
 ['Kacang Panggang Madu 200g','Kenanga','Snacks','pkt',3.10,900,2.8,'steady',0.5,2,4,93],
 ['Syampu Herba 350ml','Bayu','Personal Care','btl',7.80,2200,0.6,'steady',0.3,2,8,95],
 ['Sabun Mandi Susu 3x100g','Bayu','Personal Care','pkt',4.60,2700,0.2,'steady',0.25,2,8,95],
 ['Ubat Gigi Pudina 150g','Suri','Personal Care','pcs',4.10,2400,0.3,'steady',0.25,1,6,95],
 ['Tisu Muka 4x90s','Melur','Household','ctn',6.40,2000,0.5,'school',0.3,4,6,95],
 ['Pencuci Pinggan Limau 900ml','Melur','Household','btl',4.20,2300,0.1,'steady',0.3,4,6,95],
 ['Serbuk Pencuci 2.5kg','Rimba','Household','bag',11.50,1100,-0.4,'steady',0.25,0,10,94],
 ['Pelikat Lantai Serai 2L','Melur','Household','btl',5.80,850,0.8,'steady',0.3,4,8,94],
 ['Losyen Badan 250ml','Bayu','Personal Care','btl',9.60,700,3.1,'cold',0.5,2,8,93]
];
const SUPPLIERS = [
 ['Cahaya Foods Sdn. Bhd.','Klang, Selangor'],
 ['Suri Agro Industries','Banting, Selangor'],
 ['Bayu Care Manufacturing','Penang'],
 ['Teratai Fresh Dairy','Kajang, Selangor'],
 ['Melur Home Products','Shah Alam, Selangor'],
 ['Intan Beverages Bhd.','Johor Bahru, Johor']
];
const LOCS = [ ['SA-01','Shah Alam DC',0.62], ['JB-01','JB Hub',0.24], ['PEN-01','Penang Branch',0.14] ];

function seedState(){
  const now=new Date(); const first=new Date(now.getFullYear(), now.getMonth()-HIST, 1);
  const skus = SKU_DEFS.map((d,i)=>{
    const sku='RMX-'+pad(101+i,3);
    const hist=[];
    for(let m=0;m<HIST;m++){
      const cal=new Date(first.getFullYear(), first.getMonth()+m, 1).getMonth();
      const seas=SEASON[d[7]][cal];
      const trend=Math.pow(1+d[6]/100, m);
      let v=d[5]*seas*trend;
      const noise=1+(R()*2-1)*0.14;
      v*=noise;
      if(R()<0.14) v*= (1+d[8]);           // promo month
      if(R()<0.05) v*= 0.55;               // supply gap month
      hist.push(Math.round(v));
    }
    const stock=Math.round(d[5]* (1.8 + R()*3.4));
    const locs={}; let left=stock;
    LOCS.forEach((L,li)=>{ const q = li===LOCS.length-1 ? left : Math.round(stock*L[2]); locs[L[0]]=q; left-=q; });
    return { id:sku, name:d[0], brand:d[1], cat:d[2], unit:d[3], cost:d[4], base:d[5], trend:d[6], season:d[7],
      promo:d[8], sup:SUPPLIERS[d[9]][0], ltWeeks:d[10], sl:d[11], hist, locs };
  });
  const pos=[];
  for(let k=0;k<5;k++){ const s=skus[ri(0,skus.length-1)]; const due=ri(0,2); pos.push({ id:'PO-'+pad(2601+k,4), sku:s.id, qty:Math.round(s.base*(0.5+R()*0.6)), dueIn:due, status:'open', created:MY(HIST-1) }); }
  return { v:1, skus, pos, overrides:{}, approvals:{}, feed:[
    { t:Date.now()-3600e3, txt:'Monthly forecast cycle started for '+MY(HIST), k:'i' },
    { t:Date.now()-3200e3, txt:'Promo uplift applied: Kerepek Pisang Salut (Hari Raya display)', k:'p' },
    { t:Date.now()-2600e3, txt:'PO-2601 confirmed by Cahaya Foods Sdn. Bhd.', k:'g' },
    { t:Date.now()-1800e3, txt:'Stockout risk flagged: Susu Segar Full Cream 1L at JB Hub', k:'r' }
  ], sim:true, created:Date.now() };
}

const KEY='ramalex-v1';
let S;
try{ S=JSON.parse(localStorage.getItem(KEY)); }catch(e){ S=null; }
if(!S || S.v!==1){ S=seedState(); save(); }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function reset(){ S=seedState(); save(); }

RAMA.D={ get S(){ return S; }, save, reset, MONTHS, MY, HIST, HOR, LOCS, SUPPLIERS, SEASON, sku:id=>S.skus.find(x=>x.id===id), stock:s=>Object.values(s.locs).reduce((a,b)=>a+b,0) };
})();
