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
    const who = el('div', 'card'); who.style.marginTop = '12px'; who.append(el('h3', '', t('Who it is for', 'কাদের জন্য')),
      el('p', '', t('Students, small traders, importers and exporters, and new supply chain and procurement professionals, in Malaysia and anywhere else.', 'শিক্ষার্থী, ছোট ব্যবসায়ী, আমদানিকারক ও রপ্তানিকারক এবং নতুন সাপ্লাই চেইন ও প্রকিউরমেন্ট পেশাজীবী, মালয়েশিয়ায় ও যেকোনো দেশে।')));
    const get = el('div', 'card'); get.style.marginTop = '12px'; get.append(el('h3', '', t('What you get here', 'এখানে কী পাবেন')));
    const ul = el('ul'); [['Free calculators: landed cost, CBM, load planning, freight, demurrage, inventory, currency and units, with downloadable results.', 'ফ্রি ক্যালকুলেটর: ল্যান্ডেড কস্ট, CBM, লোড প্ল্যান, ফ্রেইট, ডেমারেজ, ইনভেন্টরি, মুদ্রা ও ইউনিট, ডাউনলোডযোগ্য ফলাফলসহ।'], ['Plain lessons and practice exams in Bangla and English.', 'বাংলা ও ইংরেজিতে সহজ পাঠ ও অনুশীলন পরীক্ষা।'], ['Glossary, Incoterms, checklists and guides.', 'শব্দকোষ, ইনকোটার্মস, চেকলিস্ট ও গাইড।'], ['No ads, no accounts, no data collection.', 'বিজ্ঞাপন নেই, অ্যাকাউন্ট নেই, তথ্য সংগ্রহ নেই।']].forEach(x => ul.append(el('li', '', t(x[0], x[1])))); get.append(ul);
    const why = el('div', 'card'); why.style.marginTop = '12px'; why.append(el('h3', '', t('Why I built this site', 'কেন এই সাইট বানিয়েছি')),
      el('p', '', t('Good supply chain tools and lessons are often paid, hidden in spreadsheets or only in English. I built Global SCM Guide to give students, small traders and new professionals free calculators and plain lessons in Bangla and English, with no ads and no data collection. Everything here is an estimate or a study aid: check with customs, carriers and your own advisers.', 'ভালো সাপ্লাই চেইন টুল ও পাঠ প্রায়ই পেইড, স্প্রেডশিটে লুকানো বা শুধু ইংরেজিতে। শিক্ষার্থী, ছোট ব্যবসায়ী ও নতুন পেশাজীবীদের জন্য বাংলা ও ইংরেজিতে ফ্রি ক্যালকুলেটর ও সহজ পাঠ দিতে Global SCM Guide বানিয়েছি, কোনো বিজ্ঞাপন বা তথ্য সংগ্রহ ছাড়া। এখানকার সবকিছু আনুমানিক বা শেখার সহায়ক: কাস্টমস, ক্যারিয়ার ও নিজের উপদেষ্টার সাথে যাচাই করুন।')));
    const ct = el('div', 'card'); ct.style.marginTop = '12px'; ct.append(el('h3', '', t('Connect', 'যোগাযোগ')));
    const a = el('a', '', t('LinkedIn profile', 'লিংকডইন প্রোফাইল')); a.href = 'https://www.linkedin.com/in/m-akibur-rahman'; a.target = '_blank'; a.rel = 'noopener noreferrer'; ct.append(a);
    ct.append(el('div', 'm', t('Opens LinkedIn, an outside site with its own privacy rules. This site sends nothing about you.', 'লিংকডইন একটি বাইরের সাইট, তাদের নিজস্ব গোপনীয়তা নিয়ম আছে। এই সাইট আপনার কোনো তথ্য পাঠায় না।')));
    wrap.append(hero, why, who, get, ct); root.append(wrap);
  }
});
})();
