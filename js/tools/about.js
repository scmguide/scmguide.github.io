/* About the creator. Linked from the footer only. Facts come from the creator's own CV; no contact details by design. */
'use strict';
(function () {
registerTool({
  id: 'about', icon: 'book',
  title: ['About the creator', 'নির্মাতার পরিচয়'],
  blurb: ['Who built Global SCM Guide and why.', 'কে ও কেন Global SCM Guide বানিয়েছেন।'],
  async render(root) {
    const wrap = el('div');
    const hero = el('div', 'card'); hero.append(el('h2', '', 'Md Akibur Rahman'), el('div', 'm', t('Supply Chain and Procurement', 'সাপ্লাই চেইন ও প্রকিউরমেন্ট')));
    hero.append(el('p', '', t('Supply chain and procurement professional with 5+ years in sourcing, import purchasing, inventory and warehouse coordination. I work on getting the right goods, from the right supplier, at a fair landed cost, on time.', 'সোর্সিং, আমদানি ক্রয়, ইনভেন্টরি ও ওয়্যারহাউস সমন্বয়ে ৫+ বছরের অভিজ্ঞতাসম্পন্ন সাপ্লাই চেইন ও প্রকিউরমেন্ট পেশাজীবী। সঠিক সরবরাহকারী থেকে সঠিক পণ্য, ন্যায্য ল্যান্ডেড কস্টে, সময়মতো আনাই আমার কাজ।')));
    const sk = el('div', 'card'); sk.style.marginTop = '12px'; sk.append(el('h3', '', t('Core skills', 'মূল দক্ষতা')));
    const row = el('div'); ['Sourcing', 'Procurement', 'Import and logistics', 'Incoterms (FOB, CIF, EXW)', 'Supplier negotiation', 'Inventory control', 'Excel', 'Oracle ERP'].forEach(s => { const c = el('span', 'pill', s); c.style.cssText = 'display:inline-block;margin:3px 6px 3px 0;cursor:default'; row.append(c); }); sk.append(row);
    const hl = el('div', 'card'); hl.style.marginTop = '12px'; hl.append(el('h3', '', t('Highlights', 'উল্লেখযোগ্য কাজ')));
    const ul = el('ul');
    [['Ran end-to-end sourcing of vehicle accessories and parts from Asia and Europe: ordering, forwarder coordination and warehouse receipt.', 'এশিয়া ও ইউরোপ থেকে গাড়ির অ্যাক্সেসরিজ ও যন্ত্রাংশের সম্পূর্ণ সোর্সিং: অর্ডার, ফরওয়ার্ডার সমন্বয় ও গুদামে গ্রহণ।'],
     ['Sourced and negotiated generator and equipment supply from Europe, China and India, including bids for government and private tenders.', 'ইউরোপ, চীন ও ভারত থেকে জেনারেটর ও যন্ত্রপাতি সোর্সিং ও দরদাম, সরকারি ও বেসরকারি টেন্ডার সহ।'],
     ['Coordinated sales, service, supply chain and warehouse teams, and built a back-office team.', 'বিক্রয়, সার্ভিস, সাপ্লাই চেইন ও ওয়্যারহাউস টিমের সমন্বয় এবং ব্যাক-অফিস টিম গঠন।'],
     ['Supported product and sample development for European buyers in garments.', 'গার্মেন্টসে ইউরোপীয় ক্রেতাদের জন্য পণ্য ও স্যাম্পল ডেভেলপমেন্টে সহায়তা।']].forEach(h => ul.append(el('li', '', t(h[0], h[1])))); hl.append(ul);
    const why = el('div', 'card'); why.style.marginTop = '12px'; why.append(el('h3', '', t('Why I built this site', 'কেন এই সাইট বানিয়েছি')),
      el('p', '', t('Good supply chain tools and lessons are often paid, hidden in spreadsheets or only in English. I built Global SCM Guide to give students, small traders and new professionals free calculators and plain lessons in Bangla and English, with no ads and no data collection. Everything here is an estimate or a study aid: check with customs, carriers and your own advisers.', 'ভালো সাপ্লাই চেইন টুল ও পাঠ প্রায়ই পেইড, স্প্রেডশিটে লুকানো বা শুধু ইংরেজিতে। শিক্ষার্থী, ছোট ব্যবসায়ী ও নতুন পেশাজীবীদের জন্য বাংলা ও ইংরেজিতে ফ্রি ক্যালকুলেটর ও সহজ পাঠ দিতে Global SCM Guide বানিয়েছি, কোনো বিজ্ঞাপন বা তথ্য সংগ্রহ ছাড়া। এখানকার সবকিছু আনুমানিক বা শেখার সহায়ক: কাস্টমস, ক্যারিয়ার ও নিজের উপদেষ্টার সাথে যাচাই করুন।')));
    const ct = el('div', 'card'); ct.style.marginTop = '12px'; ct.append(el('h3', '', t('Connect', 'যোগাযোগ')));
    const a = el('a', '', t('LinkedIn profile', 'লিংকডইন প্রোফাইল')); a.href = 'https://www.linkedin.com/in/m-akibur-rahman'; a.target = '_blank'; a.rel = 'noopener noreferrer'; ct.append(a);
    ct.append(el('div', 'm', t('Opens LinkedIn, an outside site with its own privacy rules. This site sends nothing about you.', 'লিংকডইন একটি বাইরের সাইট, তাদের নিজস্ব গোপনীয়তা নিয়ম আছে। এই সাইট আপনার কোনো তথ্য পাঠায় না।')));
    wrap.append(hero, sk, hl, why, ct); root.append(wrap);
  }
});
})();
