/* Free topic lessons by area. Own wording, own examples, own questions. Teaches topics, not any credential. */
'use strict';
(function () {
const L = (en, bn) => ({ en, bn });
/* Lesson: t, src (official topic list), pts (key ideas), ex (worked example), qs [question, options, answer index, why] */
const AREAS = [
 { id: 'proc', n: L('Procurement', 'প্রকিউরমেন্ট'),
   src: [['CIPS Level 4 Diploma module list (topic names only)', 'https://www.cips.org/qualifications/diploma-in-procurement-supply'], ['ISM CPSM overview (topic areas only)', 'https://www.ismworld.org/certification-and-training/certification/cpsm/']],
   lessons: [
  { t: L('1. Why procurement matters: scope and value', '১. প্রকিউরমেন্ট কেন গুরুত্বপূর্ণ: পরিধি ও মূল্য'),
    pts: [L('Procurement covers need, supplier choice, price, contract, delivery and supplier review, not only placing orders.', 'প্রকিউরমেন্টে চাহিদা, সরবরাহকারী বাছাই, দাম, চুক্তি, ডেলিভারি ও মূল্যায়ন পড়ে, শুধু অর্ডার দেওয়া নয়।'), L('Bought-in goods and services are often the biggest cost line, so a small saving has a large effect on profit.', 'কেনা পণ্য ও সেবা প্রায়ই সবচেয়ে বড় খরচ, তাই ছোট সাশ্রয়ও লাভে বড় প্রভাব ফেলে।'), L('Value is not only low price: quality, risk, speed and service count too.', 'মূল্য মানে শুধু কম দাম নয়: মান, ঝুঁকি, গতি ও সেবাও গণ্য।')],
    ex: L('A firm buys goods worth 1,000,000 a year and negotiates 5% off: saving 50,000. If its profit margin is 5% of sales, it would need 1,000,000 of extra sales to earn the same 50,000 profit.', 'একটি প্রতিষ্ঠান বছরে ১০,০০,০০০ টাকার পণ্য কেনে এবং ৫% কম দামে পায়: সাশ্রয় ৫০,০০০। তার মুনাফা বিক্রির ৫% হলে একই ৫০,০০০ লাভের জন্য ১০,০০,০০০ বাড়তি বিক্রি লাগত।'),
    qs: [[L('Spend is 2,000,000 and you save 3%. What is the saving?', 'খরচ ২০,০০,০০০, সাশ্রয় ৩%। সাশ্রয় কত?'), ['40,000', '60,000', '600,000'], 1, L('2,000,000 x 0.03 = 60,000.', '২০,০০,০০০ x ০.০৩ = ৬০,০০০।')],
         [L('Which is a part of procurement?', 'কোনটি প্রকিউরমেন্টের অংশ?'), ['Only paying invoices', 'Supplier selection and review', 'Only warehouse picking'], 1, L('Procurement runs from need to supplier review.', 'প্রকিউরমেন্ট চাহিদা থেকে সরবরাহকারী মূল্যায়ন পর্যন্ত।')]] },
  { t: L('2. Defining the business need and the specification', '২. ব্যবসায়িক চাহিদা ও স্পেসিফিকেশন'),
    pts: [L('Start with the need (what problem, how much, by when), then write a specification so suppliers quote the same thing.', 'আগে চাহিদা (কী সমস্যা, কত, কখন), তারপর স্পেসিফিকেশন লিখুন যাতে সবাই একই জিনিসের দাম দেয়।'), L('A spec can describe performance (what it must do), design (exact dimensions) or a brand/standard. Performance specs leave suppliers room to offer better ideas.', 'স্পেক পারফরম্যান্স (কী করবে), ডিজাইন (সঠিক মাপ) বা ব্র্যান্ড/স্ট্যান্ডার্ড হতে পারে। পারফরম্যান্স স্পেকে সরবরাহকারী নতুন সমাধান দিতে পারে।'), L('Check demand with real numbers before buying.', 'কেনার আগে বাস্তব সংখ্যায় চাহিদা যাচাই করুন।')],
    ex: L('40 staff use 500 sheets of paper a month each: 20,000 sheets. One ream is 500 sheets, so the need is 40 reams a month. The spec says size A4, weight 80 gsm, packed in 500-sheet reams.', '৪০ জন প্রতি মাসে ৫০০ পাতা কাগজ ব্যবহার করে: ২০,০০০ পাতা। এক রিমে ৫০০ পাতা, তাই মাসে ৪০ রিম লাগে। স্পেক: A4, ৮০ gsm, ৫০০ পাতার রিম।'),
    qs: [[L('120 users x 250 sheets a month, 500 sheets per ream. Reams needed?', '১২০ জন x মাসে ২৫০ পাতা, রিমে ৫০০। কত রিম?'), ['30', '60', '120'], 1, L('120 x 250 = 30,000 sheets; 30,000 / 500 = 60.', '১২০ x ২৫০ = ৩০,০০০; ৩০,০০০ / ৫০০ = ৬০।')],
         [L('Why write a clear specification?', 'স্পষ্ট স্পেসিফিকেশন কেন?'), ['So all quotes compare like for like', 'To raise prices', 'To avoid contracts'], 0, L('Same description means comparable quotes.', 'একই বর্ণনা মানে তুলনাযোগ্য কোটেশন।')]] },
  { t: L('3. Commercial contracts: the basics', '৩. বাণিজ্যিক চুক্তি: মূল কথা'),
    pts: [L('A contract usually needs an offer, acceptance, something of value exchanged, and intention to be bound. Rules differ by country.', 'চুক্তিতে সাধারণত অফার, গ্রহণ, মূল্য বিনিময় ও বাধ্য থাকার ইচ্ছা লাগে। দেশভেদে নিয়ম আলাদা।'), L('Common clauses: price and how it can change, delivery date, quality and acceptance, payment terms, late-delivery remedy, termination, dispute handling.', 'সাধারণ ধারা: দাম ও তার পরিবর্তন, ডেলিভারির তারিখ, মান ও গ্রহণ, পেমেন্ট, দেরির প্রতিকার, চুক্তি বাতিল, বিরোধ নিষ্পত্তি।'), L('KPIs in a contract (for example on-time %) make performance measurable.', 'চুক্তিতে KPI (যেমন সময়মতো %) কাজের মান মাপার উপায় দেয়।'), L('General education only, not legal advice. Ask a lawyer for real contracts.', 'শুধু সাধারণ শিক্ষা, আইনি পরামর্শ নয়। আসল চুক্তির জন্য আইনজীবীর সাথে কথা বলুন।')],
    ex: L('Order value 20,000. Clause: 0.5% of order value per day late, capped at 10%. 5 days late: 5 x 0.5% = 2.5% = 500. The cap is reached at 20 days, which is 2,000.', 'অর্ডার মূল্য ২০,০০০। ধারা: দেরির প্রতিদিন ০.৫%, সর্বোচ্চ ১০%। ৫ দিন দেরি: ৫ x ০.৫% = ২.৫% = ৫০০। ২০ দিনে সর্বোচ্চে পৌঁছায়, ২,০০০।'),
    qs: [[L('Order 50,000, late fee 1% a day, 4 days late. Fee?', 'অর্ডার ৫০,০০০, দেরির জরিমানা দিনে ১%, ৪ দিন দেরি। জরিমানা?'), ['500', '2,000', '4,000'], 1, L('4 x 1% x 50,000 = 2,000.', '৪ x ১% x ৫০,০০০ = ২,০০০।')],
         [L('A KPI clause is mainly used to:', 'KPI ধারা মূলত কেন?'), ['Measure supplier performance', 'Change the currency', 'Skip delivery'], 0, L('KPIs make performance measurable.', 'KPI কাজের মান মাপার যোগ্য করে।')]] },
  { t: L('4. Ethical and responsible sourcing', '৪. নৈতিক ও দায়িত্বশীল সোর্সিং'),
    pts: [L('Buyers check that suppliers treat workers fairly, obey law, avoid bribery and limit environmental harm.', 'ক্রেতা দেখে সরবরাহকারী শ্রমিকের সাথে ন্যায্য আচরণ করে, আইন মানে, ঘুষ এড়ায় ও পরিবেশের ক্ষতি কমায় কিনা।'), L('Tools: supplier code of conduct, questionnaires, audits, corrective action plans, clear escalation if breaches are found.', 'টুল: সরবরাহকারী আচরণবিধি, প্রশ্নমালা, অডিট, সংশোধন পরিকল্পনা, লঙ্ঘন পেলে স্পষ্ট ব্যবস্থা।'), L('Simple risk score = likelihood x impact; check the highest scores first.', 'সহজ ঝুঁকি স্কোর = সম্ভাবনা x প্রভাব; সর্বোচ্চ স্কোর আগে দেখুন।')],
    ex: L('Supplier A: likelihood of a labour problem 4 (of 5), impact 5: score 20. Supplier B: 2 x 3 = 6. Audit A first.', 'সরবরাহকারী A: শ্রম সমস্যার সম্ভাবনা ৪ (৫-এর মধ্যে), প্রভাব ৫: স্কোর ২০। B: ২ x ৩ = ৬। আগে A অডিট করুন।'),
    qs: [[L('Likelihood 3, impact 4. Risk score?', 'সম্ভাবনা ৩, প্রভাব ৪। ঝুঁকি স্কোর?'), ['7', '12', '34'], 1, L('3 x 4 = 12.', '৩ x ৪ = ১২।')],
         [L('Which is an ethical sourcing tool?', 'কোনটি নৈতিক সোর্সিং টুল?'), ['Supplier code of conduct', 'Pallet label', 'Bill of lading'], 0, L('A code sets the rules suppliers agree to.', 'আচরণবিধি সরবরাহকারীর মানার নিয়ম ঠিক করে।')]] },
  { t: L('5. Commercial negotiation', '৫. বাণিজ্যিক দরদাম'),
    pts: [L('Prepare: know your goal, your walk-away point and your best alternative (often called BATNA).', 'প্রস্তুতি: লক্ষ্য, ছাড়ার সীমা ও সেরা বিকল্প (প্রায়ই BATNA বলা হয়) জানুন।'), L('A deal is possible only if the buyer maximum and seller minimum overlap. That overlap is the zone of possible agreement (ZOPA).', 'ক্রেতার সর্বোচ্চ ও বিক্রেতার সর্বনিম্ন মিললেই চুক্তি সম্ভব। এই মিল অংশ ZOPA।'), L('Trade things: price for volume, payment speed or longer contract.', 'জিনিস বিনিময় করুন: দামের বদলে পরিমাণ, দ্রুত পেমেন্ট বা দীর্ঘ চুক্তি।')],
    ex: L('Buyer will pay at most 100 per unit; seller will accept at least 90. Zone: 90 to 100. If the seller needs 105, there is no zone and the buyer must use an alternative or change other terms.', 'ক্রেতা সর্বোচ্চ ১০০ দেবে; বিক্রেতা কমপক্ষে ৯০ নেবে। জোন: ৯০ থেকে ১০০। বিক্রেতার ১০৫ লাগলে জোন নেই, ক্রেতাকে বিকল্প নিতে বা অন্য শর্ত বদলাতে হবে।'),
    qs: [[L('Buyer max 80, seller min 70. Zone?', 'ক্রেতা সর্বোচ্চ ৮০, বিক্রেতা সর্বনিম্ন ৭০। জোন?'), ['70 to 80', 'None', '80 to 90'], 0, L('The ranges overlap from 70 to 80.', '৭০ থেকে ৮০ পর্যন্ত মিল আছে।')],
         [L('Buyer max 80, seller min 85. Zone?', 'ক্রেতা সর্বোচ্চ ৮০, বিক্রেতা সর্বনিম্ন ৮৫। জোন?'), ['80 to 85', 'None', '85 to 90'], 1, L('Seller needs more than buyer can pay.', 'বিক্রেতার চাহিদা ক্রেতার সামর্থ্যের বেশি।')]] },
  { t: L('6. Supplier relationships and segmentation', '৬. সরবরাহকারী সম্পর্ক ও শ্রেণিবিভাগ'),
    pts: [L('Not every supplier needs the same effort. A well-known 2x2 idea (Kraljic, 1983) sorts items by profit impact and supply risk: routine, leverage, bottleneck, strategic.', 'সব সরবরাহকারীকে একই মনোযোগ লাগে না। পরিচিত ২x২ ধারণা (Kraljic, ১৯৮৩) লাভে প্রভাব ও সরবরাহ ঝুঁকি দিয়ে ভাগ করে: রুটিন, লিভারেজ, বটলনেক, স্ট্র্যাটেজিক।'), L('Leverage: many suppliers, big spend, so compete them. Strategic: few suppliers, big impact, so build partnership.', 'লিভারেজ: অনেক সরবরাহকারী, বড় খরচ, তাই প্রতিযোগিতা। স্ট্র্যাটেজিক: কম সরবরাহকারী, বড় প্রভাব, তাই অংশীদারিত্ব।'), L('A weighted scorecard turns quality, delivery and price into one number.', 'ওজনযুক্ত স্কোরকার্ড মান, ডেলিভারি ও দামকে একটি সংখ্যায় আনে।')],
    ex: L('Weights: quality 40%, delivery 30%, price 30%. Scores out of 10: 8, 6, 9. Total = 0.4x8 + 0.3x6 + 0.3x9 = 3.2 + 1.8 + 2.7 = 7.7.', 'ওজন: মান ৪০%, ডেলিভারি ৩০%, দাম ৩০%। স্কোর (১০-এর মধ্যে): ৮, ৬, ৯। মোট = ০.৪x৮ + ০.৩x৬ + ০.৩x৯ = ৩.২ + ১.৮ + ২.৭ = ৭.৭।'),
    qs: [[L('Weights 50/50, scores 6 and 8. Total?', 'ওজন ৫০/৫০, স্কোর ৬ ও ৮। মোট?'), ['7', '14', '6'], 0, L('0.5x6 + 0.5x8 = 7.', '০.৫x৬ + ০.৫x৮ = ৭।')],
         [L('Many suppliers, large spend: which box?', 'অনেক সরবরাহকারী, বড় খরচ: কোন বক্স?'), ['Leverage', 'Bottleneck', 'Strategic'], 0, L('Many sources and big spend means buying power.', 'অনেক উৎস ও বড় খরচ মানে দরদামের ক্ষমতা।')]] },
  { t: L('7. Whole life cost of assets', '৭. সম্পদের পুরো জীবনের খরচ'),
    pts: [L('Purchase price is only a part. Add running cost, maintenance, training and disposal, then subtract resale value.', 'কেনার দাম একটি অংশ মাত্র। চলার খরচ, রক্ষণাবেক্ষণ, প্রশিক্ষণ ও নিষ্পত্তি যোগ করুন, পুনর্বিক্রয় মূল্য বাদ দিন।'), L('This lesson ignores the time value of money to stay simple; real decisions often discount future costs.', 'সহজ রাখতে এই পাঠে সময়ের সাথে টাকার মূল্য ধরা হয়নি; বাস্তবে ভবিষ্যৎ খরচে ডিসকাউন্ট ধরা হয়।')],
    ex: L('Machine A: price 10,000, running 2,000 a year, 5 years, resale 1,000: 10,000 + 10,000 - 1,000 = 19,000. Machine B: price 14,000, running 1,200 a year, resale 2,000: 14,000 + 6,000 - 2,000 = 18,000. B is cheaper over its life despite the higher price.', 'মেশিন A: দাম ১০,০০০, বছরে চলার খরচ ২,০০০, ৫ বছর, পুনর্বিক্রয় ১,০০০: ১০,০০০ + ১০,০০০ - ১,০০০ = ১৯,০০০। মেশিন B: দাম ১৪,০০০, বছরে ১,২০০, পুনর্বিক্রয় ২,০০০: ১৪,০০০ + ৬,০০০ - ২,০০০ = ১৮,০০০। দাম বেশি হলেও B পুরো জীবনে সস্তা।'),
    qs: [[L('Price 5,000, running 500 a year for 4 years, resale 500. Whole life cost?', 'দাম ৫,০০০, বছরে ৫০০ x ৪ বছর, পুনর্বিক্রয় ৫০০। পুরো জীবনের খরচ?'), ['6,500', '7,000', '7,500'], 0, L('5,000 + 2,000 - 500 = 6,500.', '৫,০০০ + ২,০০০ - ৫০০ = ৬,৫০০।')],
         [L('Which is subtracted in whole life cost?', 'পুরো জীবনের খরচে কী বাদ যায়?'), ['Resale value', 'Maintenance', 'Purchase price'], 0, L('Resale value reduces the net cost.', 'পুনর্বিক্রয় মূল্য নিট খরচ কমায়।')]] },
 ] },
 { id: 'plan', n: L('Planning and inventory', 'পরিকল্পনা ও ইনভেন্টরি'), soon: true, lessons: [] },
 { id: 'log', n: L('Logistics and warehouse', 'লজিস্টিকস ও গুদাম'), soon: true, lessons: [] },
 { id: 'trade', n: L('Freight and trade', 'ফ্রেইট ও বাণিজ্য'), soon: true, lessons: [] },
 { id: 'qual', n: L('Quality', 'মান'), soon: true, lessons: [] },
];
registerTool({
  id: 'topics', icon: 'book',
  title: ['Free Topic Lessons by Area', 'এলাকাভিত্তিক ফ্রি বিষয়-পাঠ'],
  blurb: ['Original lessons with worked examples and practice questions. Procurement is ready; more areas follow.', 'কাজের উদাহরণ ও অনুশীলনসহ নিজস্ব পাঠ। প্রকিউরমেন্ট তৈরি; আরও এলাকা আসছে।'],
  async render(root) {
    const wrap = el('div'); let cur = 0;
    const warn = el('div', 'card'); warn.append(el('div', '', t('These lessons teach the topics. They do not give you any credential, and they are not affiliated with or endorsed by CIPS, ISM, ASCM or any other body. Everything here is our own wording, examples and questions. Topic names come from official public syllabus pages listed under each area. Read the issuer pages for the real exam content.', 'এই পাঠগুলো বিষয় শেখায়। এতে কোনো সনদ পাওয়া যায় না, এবং CIPS, ISM, ASCM বা অন্য কোনো সংস্থার সাথে সম্পর্ক বা অনুমোদন নেই। সবকিছু আমাদের নিজস্ব ভাষা, উদাহরণ ও প্রশ্ন। বিষয়ের নাম প্রতিটি এলাকার নিচে দেওয়া সরকারি সিলেবাস পেজ থেকে। আসল পরীক্ষার বিষয়ের জন্য ইস্যুকারীর পেজ পড়ুন।'))); warn.style.marginBottom = '12px'; wrap.append(warn);
    const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(tabs, body);
    const paint = () => {
      tabs.replaceChildren(); AREAS.forEach((a, i) => { const b = el('button', i === cur ? 'on' : '', t(a.n.en, a.n.bn) + (a.soon ? ' (' + t('soon', 'শীঘ্রই') + ')' : '')); b.onclick = () => { cur = i; paint(); }; tabs.append(b); });
      body.replaceChildren(); const a = AREAS[cur];
      if (a.soon) { body.append(el('div', 'empty', t('Coming in a later batch.', 'পরের ব্যাচে আসছে।'))); return; }
      const sc = el('div', 'm'); sc.append(document.createTextNode(t('Topic sources: ', 'বিষয়ের উৎস: '))); a.src.forEach(s => { const x = el('a', '', s[0]); x.href = s[1]; x.target = '_blank'; x.rel = 'noopener noreferrer'; sc.append(x, document.createTextNode('  ')); }); sc.style.marginBottom = '12px'; body.append(sc);
      a.lessons.forEach(ls => {
        const c = el('div', 'card'); c.style.marginBottom = '12px'; c.append(el('h3', '', t(ls.t.en, ls.t.bn)));
        const ul = el('ul'); ls.pts.forEach(p => ul.append(el('li', '', t(p.en, p.bn)))); c.append(ul);
        const ex = el('div', 'm', t('Worked example: ', 'কাজের উদাহরণ: ') + t(ls.ex.en, ls.ex.bn)); ex.style.margin = '8px 0'; c.append(ex);
        c.append(el('b', '', t('Practice', 'অনুশীলন')));
        ls.qs.forEach(q => { const d = el('div'); d.style.margin = '8px 0'; d.append(el('div', '', t(q[0].en, q[0].bn))); const fb = el('div', 'm');
          q[1].forEach((o, k) => { const b = el('button', 'btn', o); b.style.cssText = 'margin-right:6px;margin-top:4px;padding:6px 12px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer'; b.onclick = () => { fb.textContent = (k === q[2] ? t('Correct. ', 'সঠিক। ') : t('Not quite. ', 'ঠিক নয়। ')) + t(q[3].en, q[3].bn); }; d.append(b); }); d.append(fb); c.append(d); });
        body.append(c);
      });
      const ex = el('div', 'card'); ex.style.marginTop = '12px'; ex.append(el('h3', '', t('Area exam (self-check)', 'এলাকা পরীক্ষা (নিজে যাচাই)')));
      ex.append(el('div', 'm', t('All practice questions of this area in one go. It runs in your browser, so it can be cheated and proves nothing to others. Pass mark for the record: 70%.', 'এই এলাকার সব অনুশীলন প্রশ্ন একসাথে। এটি আপনার ব্রাউজারে চলে, তাই ঠকানো যায় এবং অন্যের কাছে কিছু প্রমাণ করে না। রেকর্ডের জন্য পাস নম্বর: ৭০%।')));
      const qsAll = []; a.lessons.forEach(ls => ls.qs.forEach(q => qsAll.push(q))); const ans = {}; const res = el('div'); res.style.marginTop = '8px';
      qsAll.forEach((q, qi) => { const d = el('div'); d.style.margin = '8px 0'; d.append(el('div', '', (qi + 1) + '. ' + t(q[0].en, q[0].bn))); q[1].forEach((o, k) => { const lb = el('label', '', ' ' + o); lb.style.marginRight = '12px'; const r = document.createElement('input'); r.type = 'radio'; r.name = 'ex' + qi; r.onchange = () => { ans[qi] = k; }; lb.prepend(r); d.append(lb); }); ex.append(d); });
      const fin = el('button', 'pill', t('Finish exam', 'পরীক্ষা শেষ')); fin.onclick = () => {
        let ok = 0; qsAll.forEach((q, i) => { if (ans[i] === q[2]) ok++; }); const pct = Math.round(100 * ok / qsAll.length); res.replaceChildren();
        res.append(el('div', '', t('Score: ', 'স্কোর: ') + ok + ' / ' + qsAll.length + ' (' + pct + '%)'));
        if (pct >= 70) { const nm = document.createElement('input'); nm.type = 'text'; nm.maxLength = 80; nm.placeholder = t('Your name for the record', 'রেকর্ডের জন্য আপনার নাম'); nm.style.cssText = 'padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);margin:6px 6px 0 0';
          store.get('cert_inputs', {}).then(v => { if (v && v.name) nm.value = v.name; });
          const mk = k => { const b = el('button', 'pill', t('Certificate of Completion ' + k.toUpperCase(), 'Certificate of Completion ' + k.toUpperCase())); b.style.marginRight = '6px'; b.onclick = async () => { if (!nm.value.trim()) { nm.focus(); return; } const v = await store.get('cert_inputs', {}); v.name = nm.value.trim(); store.set('cert_inputs', v); window.SCMCert.download({ name: nm.value.trim(), course: a.n.en + ' (self-study lessons)', score: ok + ' / ' + qsAll.length + ' (' + pct + '%)', extra: '', date: window.SCMCert.today() }, k); }; return b; };
          res.append(el('div', 'm', t('Passed the self-check. You can make a self-study Certificate of Completion. The name stays on this device.', 'স্ব-যাচাই পাস। আপনি নিজে-পড়ার Certificate of Completion বানাতে পারেন। নাম এই ডিভাইসেই থাকে।')), nm, mk('png'), mk('pdf'));
        } else res.append(el('div', 'm', t('Below 70%. Re-read the lessons and try again.', '৭০%-এর নিচে। পাঠ আবার পড়ে চেষ্টা করুন।')));
      };
      ex.append(fin, res); body.append(ex);
    };
    onLangChange(paint); paint(); root.append(wrap);
  }
});
})();
