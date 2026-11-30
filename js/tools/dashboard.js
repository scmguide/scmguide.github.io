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
const HUBS = [
 ['Shanghai','চীন',121.5,31.2],['Busan','দক্ষিণ কোরিয়া',129.0,35.1],['Singapore','সিঙ্গাপুর',103.8,1.3],['Port Klang','মালয়েশিয়া',101.4,3.0],
 ['Chattogram','বাংলাদেশ',91.8,22.3],['Colombo','শ্রীলঙ্কা',79.85,6.95],['Nhava Sheva (Mumbai)','ভারত',72.95,18.95],['Jebel Ali (Dubai)','সংযুক্ত আরব আমিরাত',55.0,25.0],
 ['Port Said / Suez','মিসর',32.3,31.3],['Genoa','ইতালি',8.9,44.4],['Rotterdam','নেদারল্যান্ডস',4.1,51.9],['New York / New Jersey','যুক্তরাষ্ট্র',-74.0,40.7],
 ['Los Angeles / Long Beach','যুক্তরাষ্ট্র',-118.2,33.7],['Santos','ব্রাজিল',-46.3,-23.95],['Durban','দক্ষিণ আফ্রিকা',31.0,-29.9]
];
const LANES = [[0,2],[2,5],[5,7],[7,8],[8,10],[8,9],[4,5],[3,5],[0,12],[10,11],[13,10],[6,7],[1,0],[14,5]];
const GROUPS = [
 ['Costs and routes','খরচ ও রুট',['landed','route','fx','freight','compare','demurrage','tripcost']],
 ['Loading and transport','লোডিং ও পরিবহন',['cbm','loadplan','pallet','truckload','ldm','roadrules','visual']],
 ['Trade and customs','ট্রেড ও কাস্টমস',['hs','incoterms','checklist','cutoff']],
 ['Planning and reference','পরিকল্পনা ও রেফারেন্স',['inventory','formulas','units','glossary','news']],
 ['Learn','শিখুন',['learn','aishort','aicourse','logisticscourse','prompts','guide','concepts','topics','cookbook']]
];
const FEATURED = [
 ['landed','container','c1'],['route','ship','c2'],['loadplan','crane','c3'],['truckload','truck','c4'],['pallet','forklift','c5'],['compare','racks','c6']
];
const NS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs, parent){ const e=document.createElementNS(NS,tag); for(const k in attrs) e.setAttribute(k,attrs[k]); if(parent) parent.append(e); return e; }
function worldMap(onPick){
  const W=1000, Hh=383, S=1000/360, px=lon=>(lon+180)*S, py=lat=>(80-lat)*S;
  const svg=svgEl('svg',{viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':t('World map with major shipping hubs and example lanes. Illustrative only.','প্রধান শিপিং হাব ও উদাহরণ লেনসহ বিশ্ব মানচিত্র। শুধু উদাহরণ।'),class:'wmap'});
  const defs=svgEl('defs',{},svg); const gr=svgEl('radialGradient',{id:'mapGlow',cx:'50%',cy:'45%',r:'65%'},defs); svgEl('stop',{offset:'0','stop-color':'#1d6f8a','stop-opacity':'.55'},gr); svgEl('stop',{offset:'1','stop-color':'#0b1f33','stop-opacity':'0'},gr);
  svgEl('rect',{width:W,height:Hh,fill:'url(#mapGlow)'},svg);
  const grat=svgEl('g',{class:'grat'},svg); for(let lon=-150;lon<=180;lon+=30) svgEl('path',{d:'M'+px(lon)+' 0V'+Hh},grat); for(let lat=60;lat>=-40;lat-=20) svgEl('path',{d:'M0 '+py(lat)+'H'+W},grat);
  svgEl('path',{d:window.SCM_LAND||'',class:'land'},svg);
  const lanes=svgEl('g',{class:'lanes'},svg);
  LANES.forEach(([a,b],i)=>{ const A=HUBS[a],B=HUBS[b]; let x1=px(A[2]),y1=py(A[3]),x2=px(B[2]),y2=py(B[3]); const mx=(x1+x2)/2,my=(y1+y2)/2-Math.min(60,Math.hypot(x2-x1,y2-y1)*.22); const p=svgEl('path',{d:'M'+x1.toFixed(1)+' '+y1.toFixed(1)+'Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1),class:'lane'},lanes); p.style.animationDelay=(i*0.35)+'s'; });
  const hubs=svgEl('g',{class:'hubs'},svg);
  HUBS.forEach((h,i)=>{ const g=svgEl('g',{class:'hub',tabindex:'0',role:'button','aria-label':h[0]+', '+t(h[1],h[1])},hubs); const x=px(h[2]),y=py(h[3]);
    svgEl('circle',{cx:x,cy:y,r:11,class:'halo'},g); svgEl('circle',{cx:x,cy:y,r:4.2,class:'dot'},g); svgEl('circle',{cx:x,cy:y,r:16,fill:'transparent'},g);
    const pick=()=>{ hubs.querySelectorAll('.hub').forEach(n=>n.classList.remove('on')); g.classList.add('on'); onPick(i); };
    g.addEventListener('click',pick); g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); pick(); } }); });
  return svg;
}
const HUBNOTE = [
 'A very large container port, the start of many Asia to Europe lanes.','A major transshipment port in North-East Asia.','One of the busiest transshipment hubs: many lines change ships here.','Malaysia\'s main container gateway, close to Singapore.',
 'Bangladesh\'s main container port. Cargo for Chattogram is often transshipped through Colombo or Singapore.','A transshipment hub for the Indian Ocean, often used for Bangladesh and India cargo.','India\'s largest container port area.','A big Gulf hub for the Middle East and East Africa.',
 'Where Asia to Europe ships enter or leave the Suez Canal.','A main Italian gateway for the Mediterranean.','Europe\'s largest port, the main entry for northern Europe.','The main US East Coast gateway.',
 'The main US West Coast gateway for Asia trade.','The largest port in Latin America.','Southern Africa\'s busiest container port.'
];
const HUBNOTE_BN = [
 'অত্যন্ত বড় কন্টেইনার বন্দর, এশিয়া-ইউরোপ বহু রুটের শুরু।','উত্তর-পূর্ব এশিয়ার বড় ট্রান্সশিপমেন্ট বন্দর।','সবচেয়ে ব্যস্ত ট্রান্সশিপমেন্ট হাবগুলোর একটি: এখানে অনেক লাইন জাহাজ বদলায়।','মালয়েশিয়ার প্রধান কন্টেইনার গেটওয়ে, সিঙ্গাপুরের কাছে।',
 'বাংলাদেশের প্রধান কন্টেইনার বন্দর। চট্টগ্রামের মাল প্রায়ই কলম্বো বা সিঙ্গাপুর হয়ে আসে।','ভারত মহাসাগরের ট্রান্সশিপমেন্ট হাব, বাংলাদেশ ও ভারতের মালে প্রায়ই ব্যবহার হয়।','ভারতের সবচেয়ে বড় কন্টেইনার বন্দর এলাকা।','মধ্যপ্রাচ্য ও পূর্ব আফ্রিকার জন্য বড় উপসাগরীয় হাব।',
 'এশিয়া-ইউরোপ জাহাজ সুয়েজ খালে ঢোকে বা বের হয় এখানে।','ভূমধ্যসাগরের প্রধান ইতালীয় গেটওয়ে।','ইউরোপের সবচেয়ে বড় বন্দর, উত্তর ইউরোপের প্রধান প্রবেশপথ।','যুক্তরাষ্ট্রের পূর্ব উপকূলের প্রধান গেটওয়ে।',
 'এশিয়া বাণিজ্যের জন্য যুক্তরাষ্ট্রের পশ্চিম উপকূলের প্রধান গেটওয়ে।','লাতিন আমেরিকার সবচেয়ে বড় বন্দর।','দক্ষিণ আফ্রিকার সবচেয়ে ব্যস্ত কন্টেইনার বন্দর।'
];
registerTool({
  id:'dashboard', icon:'dashboard',
  title:['Dashboard','ড্যাশবোর্ড'],
  blurb:['',''],
  async render(root){
    const go=id=>{ location.hash='#/'+id; };
    const wrap=el('div','dash');
    /* hero */
    const hero=el('section','hero2'); const LK=(new URLSearchParams(location.search).get('look')||'b').toLowerCase(); if(LK==='a'||LK==='b'){ hero.classList.add('look-'+LK); wrap.classList.add('look-'+LK); }
    const txt=el('div','h2txt');
    txt.append(el('div','eyebrow',t('Free · No ads · No personal data collected','ফ্রি · বিজ্ঞাপন নেই · ব্যক্তিগত তথ্য সংগ্রহ নেই')));
    txt.append(el('h2','',t('Supply chain tools and lessons for anyone, anywhere','যে কেউ, যেকোনো জায়গা থেকে: সাপ্লাই চেইনের টুল ও পাঠ')));
    txt.append(el('p','',t('Work out the full cost to your door, plan loads for containers, pallets and trucks, check road rules and learn the basics step by step. Estimates for planning, not quotes.','দরজা পর্যন্ত পুরো খরচ হিসাব করুন, কন্টেইনার, প্যালেট ও ট্রাকের লোড সাজান, সড়কের নিয়ম দেখুন এবং ধাপে ধাপে মূল বিষয় শিখুন। পরিকল্পনার অনুমান, কোটেশন নয়।')));
    const cta=el('div','ctas');
    [['landed',t('Landed cost','ল্যান্ডেড কস্ট'),'p'],['route',t('Route cost','রুট খরচ'),'g'],['learn',t('Free lessons','ফ্রি পাঠ'),'g']].forEach(([id,lab,k])=>{ const b=el('button','hbtn '+k,lab); b.onclick=()=>go(id); cta.append(b); });
    txt.append(cta);
    const mapBox=el('div','mapbox'); const info=el('div','mapinfo'); info.setAttribute('aria-live','polite');
    info.append(el('b','',t('Tap a port on the map','মানচিত্রে একটি বন্দরে ট্যাপ করুন')), el('span','',t('Illustrative major hubs and lanes. Not live ship data and not carrier schedules.','উদাহরণ হিসেবে প্রধান হাব ও লেন। লাইভ জাহাজের তথ্য বা ক্যারিয়ার সময়সূচি নয়।')));
    const draw=()=>{ mapBox.replaceChildren(worldMap(i=>{ info.replaceChildren(el('b','',HUBS[i][0]+' - '+t(['China','South Korea','Singapore','Malaysia','Bangladesh','Sri Lanka','India','UAE','Egypt','Italy','Netherlands','USA','USA','Brazil','South Africa'][i],HUBS[i][1])), el('span','',t(HUBNOTE[i],HUBNOTE_BN[i]))); const rb=el('button','hbtn g sm',t('Estimate a route cost','রুট খরচ হিসাব করুন')); rb.onclick=()=>go('route'); info.append(rb); }), info); };
    if(window.SCM_LAND) draw(); else { const sc=document.createElement('script'); sc.src='js/data/map.js?v=20261130m'; sc.onload=draw; document.head.append(sc); mapBox.append(el('div','m',t('Loading map...','মানচিত্র লোড হচ্ছে...'))); mapBox.append(info); }
    hero.append(txt,mapBox);
    wrap.append(hero);
    if(window.SCMAsk) window.SCMAsk.renderInto(wrap);
    { const ib=el('section','isoband'); ib.append(window.SCMIso()); const cap=el('div','isocap'); cap.append(el('span','',t('Original illustration: cargo moves from ship to warehouse to plane. Not live data.','নিজস্ব চিত্র: জাহাজ থেকে গুদাম ও বিমানে মাল যাচ্ছে। লাইভ তথ্য নয়।'))); const pb=el('button','',t('Pause','থামান')); pb.setAttribute('aria-pressed','false'); pb.onclick=()=>{ const p=ib.classList.toggle('paused'); pb.textContent=p?t('Play','চালান'):t('Pause','থামান'); pb.setAttribute('aria-pressed',String(p)); }; cap.append(pb); ib.append(cap); wrap.append(ib); }
    /* stats */
    const nC=(typeof WORLD_C!=='undefined')?WORLD_C.length:0, nF=(typeof FX_SNAPSHOT!=='undefined'&&FX_SNAPSHOT.rates)?Object.keys(FX_SNAPSHOT.rates).length:0, nT=TOOLS.length-1;
    if(nC&&nF){ const st=el('div','stats'); [[nT,t('tools and pages','টুল ও পেজ')],[nC,t('countries and territories','দেশ ও অঞ্চল')],[nF,t('currencies','মুদ্রা')],['2+14',t('languages (14 machine-translated)','ভাষা (১৪টি মেশিন-অনুবাদ)')]].forEach(([n,l])=>{ const c=el('div','stat'); c.append(el('b','',String(n)),el('span','',l)); st.append(c); }); wrap.append(st); }
    /* key calculators */
    /* AI course band */
    { const ab=el('section','learnband aiband'); const ai=el('span','lbi'); ai.append(window.SCMEquip('book',54)); const at=el('div','lbt'); const bd=el('span','aibadge',t('NEW · FREE COURSE','নতুন · ফ্রি কোর্স')); at.append(bd, el('h3','',t('AI-Driven Supply Chain','AI-চালিত সাপ্লাই চেইন')), el('p','',t('An original free course: how AI and data really work in supply chains. Lessons, case studies, audio, slides and practice quizzes. Self-study, not accredited. All 16 modules are released.','একটি নিজস্ব ফ্রি কোর্স: সাপ্লাই চেইনে AI ও ডেটা আসলে কীভাবে কাজ করে। পাঠ, কেস স্টাডি, অডিও, স্লাইড ও কুইজ। নিজে-শেখা, স্বীকৃত নয়। সব ১৬টি মডিউল প্রকাশিত।'))); const ag=el('button','hbtn p',t('Full course (depth)','পূর্ণ কোর্স (গভীরে)')); ag.onclick=()=>go('aicourse'); const ag2=el('button','hbtn',t('Short course (1 hour)','ছোট কোর্স (১ ঘণ্টা)')); ag2.onclick=()=>go('aishort'); const bx=el('div'); bx.style.cssText='display:flex;gap:8px;flex-wrap:wrap'; bx.append(ag2,ag); ab.append(ai,at,bx); wrap.append(ab); }
    wrap.append(el('h3','sec',t('Key calculators','মূল ক্যালকুলেটর')));
    const fg=el('div','feat');
    FEATURED.forEach(([id,ic,cl])=>{ const x=getTool(id); if(!x) return; const c=el('button','fcard '+cl); const ico=el('span','fic'); ico.append(window.SCMEquip(ic,44)); const tx=el('span','ftx'); tx.append(el('b','',t(x.title[0],x.title[1])), el('span','',t(x.blurb[0],x.blurb[1]))); const ar=el('span','far','→'); c.append(ico,tx,ar); c.onclick=()=>go(id); fg.append(c); });
    wrap.append(fg);
    /* learn band */
    const lb=el('section','learnband'); const li=el('span','lbi'); li.append(window.SCMEquip('book',54)); const lt=el('div','lbt'); lt.append(el('h3','',t('Learn supply chain, step by step','ধাপে ধাপে সাপ্লাই চেইন শিখুন')), el('p','',t('Short lessons with quizzes for procurement, planning, logistics, freight and trade, and quality. Pass an area exam (70%) to get a self-study Certificate of Completion (not accredited).','ক্রয়, পরিকল্পনা, লজিস্টিকস, ফ্রেইট ও বাণিজ্য এবং মান: ছোট পাঠ ও কুইজ। একটি এলাকা শেষ করে সম্পন্নের সার্টিফিকেট নামান (নিজে শেখা, স্বীকৃত নয়)।')));
    const lbb=el('button','hbtn p',t('Start learning','শেখা শুরু করুন')); lbb.onclick=()=>go('learn'); lb.append(li,lt,lbb); wrap.append(lb);
    /* all tools by group */
    wrap.append(el('h3','sec',t('All tools','সব টুল')));
    const used=new Set(['dashboard']); const allg=el('div','groups');
    const ICN={'Costs and routes':'ship','Loading and transport':'truck','Trade and customs':'container','Planning and reference':'racks','Learn':'book'};
    const mk=(title,ids)=>{ const list=ids.map(getTool).filter(Boolean); if(!list.length) return; const g=el('div','group'); const hd=el('div','ghd'); hd.append(window.SCMEquip(ICN[title.en]||'warehouse',26), el('b','',t(title.en,title.bn))); g.append(hd); list.forEach(x=>{ used.add(x.id); const a=el('button','trow'); const ic=el('span','tic'); ic.append(iconEl(x.icon,18)); a.append(ic, el('span','',t(x.title[0],x.title[1]))); a.onclick=()=>go(x.id); g.append(a); }); allg.append(g); };
    GROUPS.forEach(([en,bn,ids])=>mk({en,bn},ids));
    const rest=TOOLS.filter(x=>!used.has(x.id)).map(x=>x.id); if(rest.length) mk({en:'More',bn:'আরও'},rest);
    wrap.append(allg);
    const tip=TIPS[new Date().getDate()%TIPS.length];
    const tc=el('div','card tipcard'); tc.append(window.SCMEquip('forklift',40), (()=>{ const d=el('div'); d.append(el('h3','',t('Tip of the day','আজকের টিপস')), el('div','',t(tip[0],tip[1]))); return d; })());
    wrap.append(tc);
    const lk=el('div','card'); lk.style.marginTop='12px';
    lk.append(el('h3','',t('More free tools','আরও ফ্রি টুল')));
    const a=el('a','','Global SCM Guide - '+t('glossary, news and courses on the web','ওয়েবে শব্দকোষ, খবর ও কোর্স'));
    a.href='https://scmguide.github.io/'; a.target='_blank'; a.rel='noopener noreferrer';
    lk.append(a);
    wrap.append(lk);
    wrap.append(el('div','footer-note',t('Map: Natural Earth (public domain). Fonts: Fraunces and Manrope (SIL Open Font License). Equipment icons: drawn by us. ','মানচিত্র: Natural Earth (পাবলিক ডোমেইন)। ফন্ট: Fraunces ও Manrope (SIL Open Font License)। ইকুইপমেন্ট আইকন: আমাদের আঁকা। ')+DISCLAIMER()));
    root.append(wrap);
  }
});
})();
