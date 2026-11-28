/* Dashboard: hero + tool cards + daily tip. */
'use strict';
(function () {
const TIPS = [
 ['A cheap FOB price can lose once freight and duty are added. Always compare landed cost, not price.','সস্তা FOB দামও ফ্রেইট আর শুল্ক যোগ করলে হেরে যেতে পারে। সবসময় দাম নয়, ল্যান্ডেড কস্ট তুলনা করুন।'],
 ['Check the HS code before you negotiate price - duty can be 0% or 30% on almost the same product.','দাম নিয়ে কথা বলার আগে HS কোড দেখুন - প্রায় একই পণ্যে শুল্ক ০% বা ৩০% হতে পারে।'],
 ['Book freight before the goods are ready, not after - late booking costs more than early.','মাল রেডি হওয়ার আগেই ফ্রেইট বুক করুন - দেরিতে বুকিং বেশি খরচ।'],
 ['Free days at the port are negotiable when you book. Ask for more before you ship, not after you arrive.','বন্দরে ফ্রি দিন বুকিংয়ের সময় দর-কষাকষি করা যায়। মাল আসার পর নয়, চালানের আগে চান।'],
 ['Keep the commercial invoice, packing list and B/L consistent - mismatches are the top cause of customs delays.','ইনভয়েস, প্যাকিং লিস্ট ও B/L মিলিয়ে রাখুন - অমিলই কাস্টমস দেরির প্রধান কারণ।'],
 ['1 CBM counts as 167 kg by air. Light bulky cartons are charged by volume, not scale weight.','বিমানে ১ CBM = ১৬৭ কেজি ধরা হয়। হালকা বড় কার্টুনে ওজন নয়, আয়তনের দাম লাগে।'],
 ['Reorder point = demand during lead time + safety stock. Set it once, avoid every stockout.','রিঅর্ডার পয়েন্ট = লিড টাইমের চাহিদা + সেফটি স্টক। একবার ঠিক করুন, স্টক-আউট ভুলুন।']
];
registerTool({
  id:'dashboard', icon:'dashboard',
  title:['Dashboard','ড্যাশবোর্ড'],
  blurb:['',''],
  async render(root){
    const wrap=el('div');
    const hero=el('div','hero scene');
    const txt=el('div');
    txt.append(el('h2','',t('Free global supply chain toolkit','ফ্রি গ্লোবাল সাপ্লাই চেইন টুলকিট')));
    txt.append(el('p','',t('For any country: route cost estimates by sea, air, rail and road, landed cost, currency rates, containers, pallets and trucks, road rules, checklists, inventory, formulas and free lessons. Private, free, no ads.','যেকোনো দেশের জন্য: সমুদ্র, আকাশ, রেল ও সড়কে রুট খরচ অনুমান, ল্যান্ডেড কস্ট, মুদ্রার রেট, কন্টেইনার, প্যালেট ও ট্রাক, সড়ক নিয়ম, চেকলিস্ট, ইনভেন্টরি, ফর্মুলা ও ফ্রি পাঠ। ব্যক্তিগত, ফ্রি, বিজ্ঞাপন নেই।')));
    const tg=el('div','tags'); ['Any country','Sea','Air','Rail','Road','Currencies','Lessons'].forEach(x=>tg.append(el('span','',x))); txt.append(tg);
    const nC=(typeof WORLD_C!=='undefined')?WORLD_C.length:0, nF=(typeof FX_SNAPSHOT!=='undefined'&&FX_SNAPSHOT.rates)?Object.keys(FX_SNAPSHOT.rates).length:0, nT=TOOLS.length;
    if(nC&&nF){const st=el('p','m',t('At a glance: '+nT+' tools and pages, '+nC+' countries and territories in the route tool, '+nF+' currencies, English and Bangla. Free, no ads, no data collected.','এক নজরে: '+nT+'টি টুল ও পেজ, রুট টুলে '+nC+'টি দেশ ও অঞ্চল, '+nF+'টি মুদ্রা, ইংরেজি ও বাংলা। বিনামূল্যে, বিজ্ঞাপন নেই, কোনো ডেটা সংগ্রহ নেই।'));st.style.cssText='margin-top:10px;font-weight:600';txt.append(st);}
    const art=el('div','art'); art.append(window.SCMArt.quay());
    hero.append(txt,art);
    wrap.append(hero);
    const grid=el('div','grid c3');
    TOOLS.filter(x=>x.id!=='dashboard').forEach(x=>{
      const c=el('div','tool-card');
      const tic=el('span','tic'); tic.append(iconEl(x.icon,22)); c.append(tic);
      const tx=el('div'); tx.append(el('b','',t(x.title[0],x.title[1])), el('div','m',t(x.blurb[0],x.blurb[1])));
      c.append(tx); c.onclick=()=>location.hash='#/'+x.id;
      grid.append(c);
    });
    wrap.append(grid);
    const tip=TIPS[new Date().getDate()%TIPS.length];
    const tc=el('div','card'); tc.style.marginTop='16px';
    tc.append(el('h3','',t('Tip of the day','আজকের টিপস')), el('div','',t(tip[0],tip[1])));
    wrap.append(tc);
    const lk=el('div','card'); lk.style.marginTop='12px';
    lk.append(el('h3','',t('More free tools','আরও ফ্রি টুল')));
    const a=el('a','','SCM Guide - '+t('glossary, news and courses on the web','ওয়েবে শব্দকোষ, খবর ও কোর্স'));
    a.href='https://scmguide.github.io/'; a.target='_blank'; a.rel='noopener noreferrer';
    lk.append(a);
    wrap.append(lk);
    wrap.append(el('div','footer-note',DISCLAIMER()));
    root.append(wrap);
  }
});
})();
