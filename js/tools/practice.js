/* Practice lab: free ERP & TMS software to run live or download for learning. */
'use strict';
(function () {
const P = [
 {
  id:'erp', name:'SAP S/4HANA-style ERP', code:'Ordinexa', tag:['Mirrors SAP S/4HANA, the ERP suite large groups run finance, sales, purchasing, inventory, manufacturing and HR on - the same end-to-end flow here.','SAP S/4HANA-এর মিরর - বড় গ্রুপগুলো যে ERP স্যুটে ফাইন্যান্স, বিক্রয়, ক্রয়, ইনভেন্টরি, উৎপাদন ও HR চালায় - এখানে একই পুরো ফ্লো।'],
  live:'https://ordinexa.github.io/', 
  feats:[
   ['Group ERP: 4 companies (EUR, MYR, BDT, USD) across 5 product lines','গ্রুপ ERP: ৫টি প্রোডাক্ট লাইনে ৪টি কোম্পানি (EUR, MYR, BDT, USD)'],
   ['Finance (double-entry), sales, purchasing, inventory, manufacturing, HR & payroll','ফাইন্যান্স (ডাবল-এন্ট্রি), বিক্রয়, ক্রয়, ইনভেন্টরি, উৎপাদন, HR ও পেরোল'],
   ['Consolidated group reports with intercompany elimination','ইন্টারকোম্পানি বাদ দিয়ে সমন্বিত গ্রুপ রিপোর্ট'],
   ['270 days of realistic trading history - clearly labelled fictional sample data','২৭০ দিনের বাস্তবধর্মী হিসাব - স্পষ্টভাবে চিহ্নিত কাল্পনিক স্যাম্পল ডেটা']
  ]
 },
 {
  id:'tms', name:'SAP TM / Oracle OTM-style TMS', code:'Kargolane', tag:['Mirrors SAP TM and Oracle OTM, the systems large fleets use to plan, dispatch, track and cost transport.','SAP TM ও Oracle OTM-এর মিরর - বড় ফ্লিটগুলো যে সিস্টেমে পরিবহন পরিকল্পনা, ডিসপ্যাচ, ট্র্যাকিং ও খরচ করে।'],
  live:'https://kargolane.github.io/', 
  feats:[
   ['1,000 vehicles, 940 drivers, 8 depots: orders, dispatch, trips','১,০০০ গাড়ি, ৯৪০ ড্রাইভার, ৮ ডিপো: অর্ডার, ডিসপ্যাচ, ট্রিপ'],
   ['Live tracking map: simulated fleet + optional real GPS test vehicle (your phone)','লাইভ ট্র্যাকিং ম্যাপ: সিমুলেটেড ফ্লিট + ঐচ্ছিক আসল GPS টেস্ট গাড়ি (আপনার ফোন)'],
   ['Proof of delivery with signature, costing and margins per lane','স্বাক্ষরসহ ডেলিভারি প্রমাণ, লেন অনুযায়ী খরচ ও মার্জিন'],
   ['Compliance alerts, maintenance, fuel and KPI reports','কমপ্লায়েন্স সতর্কতা, মেইনটেন্যান্স, ফুয়েল ও KPI রিপোর্ট']
  ]
 },
 {
  id:'ctl', name:'Kinaxis-style control tower', code:'ASEANexus', tag:['Mirrors Kinaxis RapidResponse-style control towers: one live view of orders, stock and shipments across a network.','Kinaxis RapidResponse-ধাঁচের কন্ট্রোল টাওয়ারের মিরর: পুরো নেটওয়ার্কের অর্ডার, স্টক ও চালানের এক লাইভ ভিউ।'],
  live:'aseanexus/',
  feats:[
   ['Control tower: KPIs, alerts, live feed, linehaul lane map','কন্ট্রোল টাওয়ার: KPI, অ্যালার্ট, লাইভ ফিড, লাইনহল লেন ম্যাপ'],
   ['Orders (OMS), warehouse (WMS), transport (TMS), parcel tracking','অর্ডার (OMS), ওয়্যারহাউস (WMS), ট্রান্সপোর্ট (TMS), পার্সেল ট্র্যাকিং'],
   ['DDP duty and tax engine for ASEAN-6 with editable HS-code rates','ASEAN-6 এর জন্য DDP ডিউটি ও ট্যাক্স ইঞ্জিন, এডিটযোগ্য HS-কোড রেট'],
   ['Fictional company and sample data, clearly labelled. Data stays in your browser','কাল্পনিক কোম্পানি ও স্যাম্পল ডেটা, স্পষ্ট চিহ্নিত। ডেটা আপনার ব্রাউজারেই থাকে']
  ]
 },
 {
  id:'og', name:'AspenTech / Quintiq-style O&G planning', code:'Oil & Gas tools', tag:['Mirrors AspenTech and DELMIA Quintiq, the planning standards in oil and gas - five tools with Malaysian examples.','AspenTech ও DELMIA Quintiq-এর মিরর - তেল ও গ্যাসে পরিকল্পনার মান - মালয়েশিয়ান উদাহরণসহ পাঁচটি টুল।'],
  live:'oil-gas/',
  feats:[
   ['Long-lead back-scheduler and critical spares calculator (ABC + VED)','লং-লিড ব্যাক-শিডিউলার ও ক্রিটিক্যাল স্পেয়ার্স ক্যালকুলেটর (ABC + VED)'],
   ['Malaysia vendor licence checker and mill test certificate walkthrough','মালয়েশিয়া ভেন্ডর লাইসেন্স চেকার ও মিল টেস্ট সার্টিফিকেট ওয়াকথ্রু'],
   ['LNG shipment scheduling demo: run a plant for 60 days','LNG চালান শিডিউলিং ডেমো: ৬০ দিন প্ল্যান্ট চালান'],
   ['Fictional sample data, clearly labelled','কাল্পনিক স্যাম্পল ডেটা, স্পষ্ট চিহ্নিত']
  ]
 },
 {
  id:'wms', name:'Manhattan / Blue Yonder-style WMS', code:'Simpanex', tag:['Mirrors Manhattan Active and Blue Yonder, the warehouse systems big DCs run receiving, putaway, picking, packing and counts on.','Manhattan Active ও Blue Yonder-এর মিরর - বড় ডিসিগুলো যে ওয়্যারহাউস সিস্টেমে রিসিভিং, পুটঅ্যাওয়ে, পিকিং, প্যাকিং ও কাউন্ট চালায়।'],
  live:'simpanex/',
  feats:[
   ['ASN receiving, putaway to bins, lot & serial tracking','ASN রিসিভিং, বিনে পুটঅ্যাওয়ে, লট ও সিরিয়াল ট্র্যাকিং'],
   ['Waves, FEFO picking, pack bench and carrier shipping','ওয়েভ, FEFO পিকিং, প্যাক বেঞ্চ ও ক্যারিয়ার শিপিং'],
   ['Cycle counts, transfers, returns, live floor map, KPI dashboard','সাইকেল কাউন্ট, ট্রান্সফার, রিটার্ন, লাইভ ফ্লোর ম্যাপ, KPI ড্যাশবোর্ড'],
   ['Fictional Malaysian DC (Shah Alam) - simulated live activity','কাল্পনিক মালয়েশিয়ান ডিসি (শাহ আলম) - সিমুলেটেড লাইভ কার্যক্রম']
  ]
 },
 {
  id:'dp', name:'SAP IBP / Kinaxis-style demand planning', code:'Ramalex', tag:['Mirrors SAP IBP and Kinaxis, the systems planners use for statistical forecasting, safety stock and S&OP.','SAP IBP ও Kinaxis-এর মিরর - প্ল্যানাররা যে সিস্টেমে পরিসংখ্যানগত ফোরকাস্ট, সেফটি স্টক ও S&OP চালায়।'],
  live:'ramalex/',
  feats:[
   ['4 statistical forecast methods with 6-month backtest auto-pick (MAPE)','৪টি পরিসংখ্যানগত ফোরকাস্ট পদ্ধতি, ৬ মাসের ব্যাকটেস্ট অটো-পিক (MAPE)'],
   ['Consensus overrides with reasons, draft to approved workflow','কারণসহ কনসেনসাস ওভাররাইড, ড্রাফট থেকে অ্যাপ্রুভড ওয়ার্কফ্লো'],
   ['Safety stock, ROP, EOQ, replenishment proposals to PO receiving','সেফটি স্টক, ROP, EOQ, রিপ্লেনিশমেন্ট প্রস্তাব থেকে PO রিসিভিং'],
   ['Fictional Malaysian FMCG company (Shah Alam) - simulated live market feed','কাল্পনিক মালয়েশিয়ান FMCG কোম্পানি (শাহ আলম) - সিমুলেটেড লাইভ মার্কেট ফিড']
  ]
 }
];
registerTool({
  id:'practice', icon:'layers',
  title:['Practice lab: ERP, TMS & more','প্র্যাকটিস ল্যাব: ERP, TMS ও আরও'],
  blurb:['Six complete practice apps, each mirroring a widely used enterprise system (SAP, Oracle, Kinaxis, Manhattan, Blue Yonder, AspenTech). Click Open to use each one live in its own tab.','ছয়টি সম্পূর্ণ প্র্যাকটিস অ্যাপ, প্রতিটি পরিচিত এন্টারপ্রাইজ সিস্টেমের (SAP, Oracle, Kinaxis, Manhattan, Blue Yonder, AspenTech) মিরর। Open চাপলে প্রতিটি আলাদা ট্যাবে লাইভ চলে।'],
  async render(root){
    const wrap=el('div');
    wrap.append(el('div','notebox',t('All systems run free, with no sign-up. Open them to practise live. All data inside is fictional sample data, clearly labelled.','সব সিস্টেমই ফ্রি, সাইন-আপ ছাড়াই চলে। লাইভ প্র্যাকটিসের জন্য Open চাপুন। ভেতরের সব ডেটা স্পষ্টভাবে চিহ্নিত কাল্পনিক স্যাম্পল ডেটা।')));
    const grid=el('div','grid c2');
    P.forEach(p=>{
      const card=el('div','card');
      card.append(el('h3','',p.name), el('div','pcode', t('Practice app: ','প্র্যাকটিস অ্যাপ: ')+p.code), el('div','m',t(p.tag[0],p.tag[1])));
      const ul=el('ul'); ul.style.margin='8px 0 0 18px';
      p.feats.forEach(f=>ul.append(el('li','',t(f[0],f[1]))));
      card.append(ul);
      const row=el('div'); row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:12px';
      const open=el('a','hbtn p',t('Open','খুলুন')); open.href=p.live; open.target='_blank'; open.rel='noopener noreferrer'; open.style.textDecoration='none';
      row.append(open); card.append(row);
      grid.append(card);
    });
    wrap.append(grid);
    wrap.append(el('div','notebox',t('Real GPS: on the Kargolane tracking map you can optionally turn your own phone into one clearly marked TEST VEHICLE using the browser\'s real geolocation. The rest of the fleet stays simulated and labelled, and the telematics feed is a clearly labelled simulation. Your position is only read locally in your browser - it is never uploaded or stored.','আসল GPS: Kargolane ট্র্যাকিং ম্যাপে চাইলে আপনার ফোনকে ব্রাউজারের আসল লোকেশন দিয়ে একটি স্পষ্ট চিহ্নিত TEST VEHICLE-এ পরিণত করতে পারেন। বাকি ফ্লিট সিমুলেটেড ও চিহ্নিত থাকে, টেলিম্যাটিক্স ফিডও স্পষ্ট চিহ্নিত সিমুলেশন। আপনার অবস্থান শুধু আপনার ব্রাউজারে পড়া হয় - আপলোড বা সংরক্ষণ হয় না।')));
    wrap.append(el('div','notebox',t('Open-only: the software is not offered for download. Source code: All Rights Reserved. Independent products, not affiliated with SAP or any other software vendor.','শুধু Open: সফটওয়্যার ডাউনলোডের জন্য দেওয়া হয় না। সোর্স কোড: All Rights Reserved। স্বাধীন প্রোডাক্ট, SAP বা অন্য কোনো সফটওয়্যার কোম্পানির সঙ্গে সম্পর্কিত নয়।')));
    root.append(wrap);
  }
});
})();
