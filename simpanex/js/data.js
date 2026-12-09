/* Simpanex WMS demo - seed data generator. Deterministic (seeded RNG), stored in localStorage.
   All companies, people and figures are fictional, for practice only. */
'use strict';
window.SIMPA = window.SIMPA || {};
(function () {
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R = mulberry32(20261209);
const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
const pick=arr=>arr[Math.floor(R()*arr.length)];
const pad=(n,l)=>String(n).padStart(l,'0');

const ZONES = [
 {id:'A', name:'Ambient - grocery & household', color:'#14b8a6', temp:'18-26°C', aisles:6, racks:8, levels:3},
 {id:'B', name:'Ambient bulk & promo', color:'#60a5fa', temp:'18-26°C', aisles:4, racks:6, levels:2},
 {id:'C', name:'Cold room 2-8°C', color:'#38bdf8', temp:'2-8°C', aisles:2, racks:6, levels:3},
 {id:'V', name:'High-value cage', color:'#f5b942', temp:'caged', aisles:2, racks:4, levels:2}
];
const SPECIAL = ['RCV-01','RCV-02','DCK-01','DCK-02','DCK-03','RTN-01','QC-01','JB-TRANSIT'];

const BRANDS = ['Rimba','Suri','Cahaya','Teratai','Bayu','Intan','Melur','Kenanga'];
const SKU_DEFS = [
 // [name, category, zone, unit, price MYR, lotTracked, serialTracked]
 ['Kopi Tarik Instant 3-in-1 400g','Grocery','A','pkt',9.90,1,0],
 ['Teh Bunga Jasmine 50 tea bags','Grocery','A','box',6.50,1,0],
 ['Sambal Crunch 180g jar','Grocery','A','jar',7.20,1,0],
 ['Beras Wangi 5kg','Grocery','B','bag',32.00,1,0],
 ['Minyak Masak Sawit 2kg','Grocery','B','btl',14.60,1,0],
 ['Mee Segera Kari 5x79g','Grocery','A','pkt',5.40,1,0],
 ['Kicap Lemak Manis 500ml','Grocery','A','btl',4.80,1,0],
 ['Biskut Marie Susu 300g','Grocery','A','pkt',4.10,1,0],
 ['Air Mineral 600ml x24','Grocery','B','ctn',10.90,1,0],
 ['Susu Pekat Manis 500g','Grocery','A','tin',5.90,1,0],
 ['Serbuk Cili Premium 200g','Grocery','A','pkt',6.30,1,0],
 ['Tepung Gandum 1kg','Grocery','A','bag',3.70,1,0],
 ['Syampu Herba 350ml','Personal Care','A','btl',12.90,1,0],
 ['Sabun Mandi Susu 3x100g','Personal Care','A','pkt',8.40,1,0],
 ['Ubat Gigi Pudina 150g','Personal Care','A','pcs',6.80,1,0],
 ['Losyen Badan 250ml','Personal Care','A','btl',15.50,1,0],
 ['Tisu Muka 4x90s','Household','A','ctn',11.20,1,0],
 ['Pencuci Pinggan Limau 900ml','Household','A','btl',7.60,1,0],
 ['Serbuk Pencuci 2.5kg','Household','B','bag',18.90,1,0],
 ['Pelikat Lantai Serai 2L','Household','A','btl',9.80,1,0],
 ['Earbuds E2 Wireless','Electronics','V','pcs',89.00,1,1],
 ['Power Bank 10000mAh','Electronics','V','pcs',65.00,1,1],
 ['Kabel USB-C 1.5m','Electronics','V','pcs',19.90,0,1],
 ['Kipas Meja 9 inci','Electronics','A','pcs',49.00,0,1],
 ['Susu Segar Full Cream 1L','Chilled','C','btl',7.30,1,0],
 ['Yogurt Strawberi 6x110g','Chilled','C','pkt',9.70,1,0],
 ['Keju Cheddar Block 250g','Chilled','C','pcs',13.80,1,0],
 ['Mentega Masin 227g','Chilled','C','pcs',11.40,1,0],
 ['Jus Oren Sejuk 1.5L','Chilled','C','btl',8.90,1,0],
 ['Tauhu Lembut 300g','Chilled','C','pkt',2.60,1,0]
];
const SUPPLIERS = ['Cahaya Foods Sdn. Bhd.','Rimba Care Manufacturing','Bayu Devices (Penang)','Teratai Fresh Supply','Melur Home Products','Intan Beverages Bhd.'];
const CUSTOMERS = [
 ['Pasar Mini Cempaka','Klang'],['Kedai Runcit Aman','Shah Alam'],['Farmasi Sihat Jaya','Subang Jaya'],
 ['Mini Market Cerah','Petaling Jaya'],['Kedai Serbaneka Maju','Johor Bahru'],['Pasaraya Wawasan','Ipoh'],
 ['Kedai Runcit Makmur','Seremban'],['Farmasi Keluarga','George Town'],['Pasar Mini Kenanga','Kota Bharu'],
 ['Kedai Serbaguna Timur','Kuantan'],['Mini Market Melur','Melaka'],['Pasaraya Harmoni','Kuala Lumpur']
];
const CARRIERS = ['SwiftParcel','Peninsula Freight','Islander Logistics'];
const STAFF = ['Aiman','Siti','Rajesh','Mei Lin','Hafiz','Priya','Daniel','Nurul'];

function today(){ const d=new Date(); return d.toISOString().slice(0,10); }
function dstr(offset){ const d=new Date(Date.now()+offset*864e5); return d.toISOString().slice(0,10); }
function lotCode(i){ const d=new Date(Date.now()-ri(20,200)*864e5); return 'L'+d.toISOString().slice(2,10).replace(/-/g,'')+'-'+pad(i,2); }

function build(){
  const bins=[];
  ZONES.forEach(z=>{
    for(let a=1;a<=z.aisles;a++)for(let r=1;r<=z.racks;r++)for(let l=1;l<=z.levels;l++){
      bins.push({id:`${z.id}-${pad(a,2)}-${pad(r,2)}-${l}`, zone:z.id, aisle:a, rack:r, level:l, cap:z.id==='B'?400:(z.id==='V'?60:120)});
    }
  });
  SPECIAL.forEach(s=>bins.push({id:s, zone:s.startsWith('RCV')?'RCV':(s.startsWith('DCK')?'DCK':(s.startsWith('RTN')?'RTN':(s.startsWith('QC')?'QC':'TR'))), aisle:0,rack:0,level:0, cap:99999}));

  const skus=[];
  let sIdx=0;
  // each def becomes 1 SKU with a rotating fictional brand prefix
  SKU_DEFS.forEach((def,i)=>{
    const brand=BRANDS[i%BRANDS.length];
    sIdx++;
    skus.push({
      code:'SKU-'+pad(sIdx,4),
      name:brand+' '+def[0],
      cat:def[1], zone:def[2], unit:def[3], price:def[4],
      lot:!!def[5], serial:!!def[6],
      rop:ri(40,120), // reorder point
    });
  });

  // inventory: lots spread over bins of the SKU's zone
  const inv=[]; let lotIdx=0; const serialSeq={};
  skus.forEach((sku,i)=>{
    const lotsPer = sku.zone==='C'?1:ri(1,2);
    for(let k=0;k<lotsPer;k++){
      lotIdx++;
      const zbins = bins.filter(b=>b.zone===sku.zone);
      const bin = zbins[Math.floor(R()*zbins.length)];
      const qty = sku.zone==='V'? ri(4,25) : ri(30, sku.zone==='B'?500:220);
      const lot = { lot: sku.lot? lotCode(lotIdx) : '-', sku:sku.code, bin:bin.id, qty, status:'available',
        expiry: (sku.cat==='Chilled')? dstr(ri(10,60)) : (sku.cat==='Grocery'||sku.cat==='Personal Care'? dstr(ri(90,540)) : null),
        serials: sku.serial? Array.from({length:Math.min(qty,sku.zone==='V'?qty:8)},()=> 'SN'+sku.code.slice(4)+'-'+pad((serialSeq[sku.code]=(serialSeq[sku.code]||0)+1),4)) : [] };
      if(sku.serial) lot.qty = lot.serials.length>0? Math.max(qty,lot.serials.length):qty;
      inv.push(lot);
    }
  });

  // ASNs
  const asns=[];
  for(let i=0;i<12;i++){
    const nLines=ri(2,4); const lines=[];
    for(let j=0;j<nLines;j++){ const s=pick(skus); lines.push({sku:s.code, qty:ri(40,300), recv:0}); }
    const st = i<3 ? 'scheduled' : (i<5 ? 'arrived' : (i<8 ? 'closed' : 'scheduled'));
    asns.push({ id:'ASN-'+pad(2400+i,4), supplier:pick(SUPPLIERS), eta:dstr(i<3? ri(0,4): ri(-12,-1)),
      dock: pick(['DCK-01','DCK-02','DCK-03']), status: st, lines, arrivedAt:null });
  }

  // Sales orders
  const orders=[];
  for(let i=0;i<38;i++){
    const c=pick(CUSTOMERS); const nLines=ri(1,4); const lines=[];
    for(let j=0;j<nLines;j++){ const s=pick(skus); const q=ri(5,80); lines.push({sku:s.code, qty:q, picked:0}); }
    const stPool=['new','new','allocated','allocated','packed','shipped','shipped'];
    const st=stPool[ri(0,6)];
    const units=lines.reduce((a,l)=>a+l.qty,0);
    if(st==='packed'||st==='shipped') lines.forEach(l=>l.picked=l.qty);
    orders.push({ id:'SO-'+pad(8800+i,4), cust:c[0], city:c[1], date:dstr(ri(-6,0)), status:st, lines,
      carrier: st==='shipped'? pick(CARRIERS):null, track: st==='shipped'? 'MY'+String(100000000+ri(0,899999999)):null,
      cartons: (st==='packed'||st==='shipped')? Math.max(1,Math.ceil(units/40)):0,
      weight: (st==='packed'||st==='shipped')? +(Math.max(2,units/6)).toFixed(1):0, wave:null });
  }

  // history: 30 days of KPI series
  const hist=[];
  let acc=99.1, fill=94.5, dts=6.8;
  for(let d=29; d>=0; d--){
    acc=Math.min(99.9,Math.max(97.5, acc+(R()-0.48)*0.25));
    fill=Math.min(99.5,Math.max(88, fill+(R()-0.5)*1.1));
    dts=Math.min(12,Math.max(3.5, dts+(R()-0.5)*0.7));
    hist.push({ d:dstr(-d), accuracy:+acc.toFixed(1), fill:+fill.toFixed(1), dts:+dts.toFixed(1), picks:ri(850,1900), shipped:ri(28,64) });
  }

  const counts=[];
  for(let i=0;i<6;i++){
    const lot=pick(inv.filter(x=>!x.bin.startsWith('RCV')&&!x.bin.startsWith('DCK')));
    counts.push({ id:'CC-'+pad(300+i,3), bin:lot.bin, sku:lot.sku, lot:lot.lot, book:lot.qty, counted:null, status: i<2?'done':'open', by:pick(STAFF), variance:0 });
  }

  const transfers=[];
  transfers.push({ id:'TR-1001', sku:skus[0].code, lot:inv[0].lot, from:inv[0].bin, to:'JB-TRANSIT', qty:60, status:'in-transit', wh:'JB Hub' });
  transfers.push({ id:'TR-1002', sku:skus[1].code, lot:inv[1].lot, from:inv[1].bin, to:'A-02-03-1', qty:40, status:'done', wh:'DC Shah Alam' });

  const returns=[];
  for(let i=0;i<5;i++){
    const o=pick(orders); const s=pick(skus);
    returns.push({ id:'RMA-'+pad(700+i,3), order:o.id, cust:o.cust, sku:s.code, qty:ri(2,20),
      reason:pick(['Damaged in transit','Wrong item sent','Customer overstock','Expired on arrival']),
      status: i<2?'processed':'awaiting', action:null });
  }

  const feed=[];
  const FEED0=[
    ['receipt','ASN-2408 received at DCK-02 by Siti'],['pick','Wave W-118 picks running, aisle A-03'],
    ['order','New order SO-8841 from Pasar Mini Kenanga'],['cycle','CC-301 counted in C-01-02-1, no variance'],
    ['putaway','Putaway done: Rimba Beras Wangi to B-02-04-1'],['ship','SO-8809 shipped via SwiftParcel'],
    ['transfer','TR-1001 departed for JB Hub'],['return','RMA-701 arrived at RTN-01'],
    ['alert','Susu Segar 1L lot near expiry in C-02-01-2'],['order','SO-8838 allocated, awaiting wave']
  ];
  FEED0.forEach((f,i)=>feed.push({ t: Date.now()-(FEED0.length-i)*ri(180,900)*1000, kind:f[0], text:f[1] }));

  return {
    v:1, created:Date.now(),
    wh:{ name:'DC Shah Alam', code:'SA-01', address:'Seksyen 23, Shah Alam, Selangor', hub:'JB Hub, Pasir Gudang' },
    bins, skus, inv, asns, orders, counts, transfers, returns, hist, feed,
    waves:[], pickTasks:[], seq:{ wave:118, tr:1003, cc:306, rma:705, so:8842, asn:2412 },
    sim:true, picksToday:1240, unitsShipped:4102
  };
}

SIMPA.load = function(){
  try{
    const raw=localStorage.getItem('simpanex-v1');
    if(raw){ const s=JSON.parse(raw); if(s && s.v===1) return s; }
  }catch(e){}
  return build();
};
SIMPA.save = function(s){ try{ localStorage.setItem('simpanex-v1', JSON.stringify(s)); }catch(e){} };
SIMPA.reset = function(){ localStorage.removeItem('simpanex-v1'); };
})();
