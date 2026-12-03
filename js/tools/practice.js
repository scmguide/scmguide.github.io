/* Practice lab: free ERP & TMS software to run live or download for learning. */
'use strict';
(function () {
const P = [
 {
  id:'erp', name:'Ordinexa ERP', tag:['Group business suite for multiple companies','একাধিক কোম্পানির গ্রুপ বিজনেস স্যুট'],
  live:'https://ordinexa.github.io/', zip:'/downloads/ordinexa-erp.zip', size:'57 KB', repo:'https://github.com/ordinexa/ordinexa.github.io',
  feats:[
   ['Group ERP: 4 companies (EUR, MYR, BDT, USD) across 5 product lines','গ্রুপ ERP: ৫টি প্রোডাক্ট লাইনে ৪টি কোম্পানি (EUR, MYR, BDT, USD)'],
   ['Finance (double-entry), sales, purchasing, inventory, manufacturing, HR & payroll','ফাইন্যান্স (ডাবল-এন্ট্রি), বিক্রয়, ক্রয়, ইনভেন্টরি, উৎপাদন, HR ও পেরোল'],
   ['Consolidated group reports with intercompany elimination','ইন্টারকোম্পানি বাদ দিয়ে সমন্বিত গ্রুপ রিপোর্ট'],
   ['270 days of realistic trading history - clearly labelled fictional sample data','২৭০ দিনের বাস্তবধর্মী হিসাব - স্পষ্টভাবে চিহ্নিত কাল্পনিক স্যাম্পল ডেটা']
  ]
 },
 {
  id:'tms', name:'Kargolane TMS', tag:['Transport management for a 1,000-vehicle fleet','১,০০০ গাড়ির ফ্লিটের ট্রান্সপোর্ট ম্যানেজমেন্ট'],
  live:'https://kargolane.github.io/', zip:'/downloads/kargolane-tms.zip', size:'105 KB', repo:'https://github.com/kargolane/kargolane.github.io',
  feats:[
   ['1,000 vehicles, 940 drivers, 8 depots: orders, dispatch, trips','১,০০০ গাড়ি, ৯৪০ ড্রাইভার, ৮ ডিপো: অর্ডার, ডিসপ্যাচ, ট্রিপ'],
   ['Live tracking map: simulated fleet + optional real GPS test vehicle (your phone)','লাইভ ট্র্যাকিং ম্যাপ: সিমুলেটেড ফ্লিট + ঐচ্ছিক আসল GPS টেস্ট গাড়ি (আপনার ফোন)'],
   ['Proof of delivery with signature, costing and margins per lane','স্বাক্ষরসহ ডেলিভারি প্রমাণ, লেন অনুযায়ী খরচ ও মার্জিন'],
   ['Compliance alerts, maintenance, fuel and KPI reports','কমপ্লায়েন্স সতর্কতা, মেইনটেন্যান্স, ফুয়েল ও KPI রিপোর্ট']
  ]
 }
];
registerTool({
  id:'practice', icon:'layers',
  title:['Practice lab: ERP & TMS software','প্র্যাকটিস ল্যাব: ERP ও TMS সফটওয়্যার'],
  blurb:['Two complete business systems: practise live in your browser or download free for learning.','দুটি সম্পূর্ণ বিজনেস সিস্টেম: ব্রাউজারে লাইভ প্র্যাকটিস করুন বা শেখার জন্য ফ্রি ডাউনলোড করুন।'],
  async render(root){
    const wrap=el('div');
    wrap.append(el('div','notebox',t('Both systems run completely free, with no sign-up. Open them here to practise live, or download an offline copy for personal learning. All data inside is fictional sample data, clearly labelled.','দুটি সিস্টেমই সম্পূর্ণ ফ্রি, সাইন-আপ ছাড়াই চলে। লাইভ প্র্যাকটিসের জন্য এখানেই খুলুন, অথবা ব্যক্তিগত শেখার জন্য অফলাইন কপি ডাউনলোড করুন। ভেতরের সব ডেটা স্পষ্টভাবে চিহ্নিত কাল্পনিক স্যাম্পল ডেটা।')));
    const grid=el('div','grid c2');
    P.forEach(p=>{
      const card=el('div','card');
      card.append(el('h3','',p.name), el('div','m',t(p.tag[0],p.tag[1])));
      const ul=el('ul'); ul.style.margin='8px 0 0 18px';
      p.feats.forEach(f=>ul.append(el('li','',t(f[0],f[1]))));
      card.append(ul);
      const row=el('div'); row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:12px';
      const open=el('a','hbtn p',t('Open live app','লাইভ অ্যাপ খুলুন')); open.href=p.live; open.target='_blank'; open.rel='noopener noreferrer'; open.style.textDecoration='none';
      const dl=el('a','hbtn p',t('Download ZIP','ZIP ডাউনলোড')+' ('+p.size+')'); dl.href=p.zip; dl.setAttribute('download',''); dl.style.cssText='background:#12263a;border-color:#12263a;color:#fff;text-decoration:none';
      const src=el('a','hbtn p',t('View source','সোর্স দেখুন')); src.href=p.repo; src.target='_blank'; src.rel='noopener noreferrer'; src.style.cssText='background:#fff;border:1.5px solid #12263a;color:#12263a;text-decoration:none';
      row.append(open,dl,src); card.append(row);
      grid.append(card);
    });
    wrap.append(grid);
    wrap.append(el('div','notebox',t('Real GPS: on the Kargolane tracking map you can optionally turn your own phone into one clearly marked TEST VEHICLE using the browser\'s real geolocation. The rest of the fleet stays simulated and labelled, and the telematics feed is a clearly labelled simulation. Your position is only read locally in your browser - it is never uploaded or stored.','আসল GPS: Kargolane ট্র্যাকিং ম্যাপে চাইলে আপনার ফোনকে ব্রাউজারের আসল লোকেশন দিয়ে একটি স্পষ্ট চিহ্নিত TEST VEHICLE-এ পরিণত করতে পারেন। বাকি ফ্লিট সিমুলেটেড ও চিহ্নিত থাকে, টেলিম্যাটিক্স ফিডও স্পষ্ট চিহ্নিত সিমুলেশন। আপনার অবস্থান শুধু আপনার ব্রাউজারে পড়া হয় - আপলোড বা সংরক্ষণ হয় না।')));
    const lic=el('div','card');
    lic.append(el('h3','',t('Download terms (summary)','ডাউনলোডের শর্ত (সারসংক্ষেপ)')));
    const lul=el('ul'); lul.style.margin='8px 0 0 18px';
    [['Free for personal learning, practice and evaluation on your own devices.','নিজের ডিভাইসে ব্যক্তিগত শেখা, প্র্যাকটিস ও মূল্যায়নের জন্য ফ্রি।'],
     ['No resale, no republication, no commercial redistribution. Source code: All Rights Reserved (viewable on GitHub).','পুনবিক্রয়, পুনঃপ্রকাশ বা বাণিজ্যিক বিতরণ নেই। সোর্স কোড: All Rights Reserved (GitHub-এ দেখা যায়)।'],
     ['Independent products - not affiliated with SAP or any other software vendor.','স্বাধীন প্রোডাক্ট - SAP বা অন্য কোনো সফটওয়্যার কোম্পানির সঙ্গে সম্পর্কিত নয়।'],
     ['The full notice (LICENSE-USE.txt) is inside every ZIP file.','পুরো নোটিস (LICENSE-USE.txt) প্রতিটি ZIP ফাইলের ভেতরে আছে।']
    ].forEach(x=>lul.append(el('li','',t(x[0],x[1]))));
    lic.append(lul);
    wrap.append(lic);
    root.append(wrap);
  }
});
})();
