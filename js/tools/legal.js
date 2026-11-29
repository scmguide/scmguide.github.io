/* Terms, Disclaimer, Privacy and Credits. Plain language. We are not lawyers. */
'use strict';
(function () {
const P = (en, bn) => t(en, bn);
const link = (txt, url) => { const a = el('a', '', txt); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
const sec = (title, items) => { const c = el('div', 'card'); c.style.marginBottom = '12px'; c.append(el('h3', '', title)); const ul = el('ul'); items.forEach(i => ul.append(el('li', '', i))); c.append(ul); return c; };
const TERMS = [
  [['Who we are: "Global SCM Guide" is a free supply chain information toolkit. It is not a company offering shipping, customs, legal, tax, financial or professional services.', 'আমরা কারা: "Global SCM Guide" একটি বিনামূল্যের সাপ্লাই চেইন তথ্য টুলকিট। এটি শিপিং, কাস্টমস, আইন, কর, আর্থিক বা পেশাদার সেবাদাতা কোনো কোম্পানি নয়।']],
  [['Use at your own risk: everything here is general information and approximate estimates. It is not a quote, an offer, advice or a guarantee. Always check with carriers, forwarders, customs brokers and the official authorities before you decide or ship.', 'নিজ দায়িত্বে ব্যবহার: এখানকার সবকিছু সাধারণ তথ্য ও মোটামুটি অনুমান। এটি কোটেশন, অফার, পরামর্শ বা নিশ্চয়তা নয়। সিদ্ধান্ত বা চালানের আগে ক্যারিয়ার, ফরওয়ার্ডার, কাস্টমস ব্রোকার ও সরকারি কর্তৃপক্ষের সাথে যাচাই করুন।']],
  [['No warranty: the site and tools are provided "as is" and "as available". We do not promise that they are correct, complete, current, or free of errors or interruptions.', 'কোনো ওয়ারেন্টি নেই: সাইট ও টুল "যেমন আছে" ও "যখন পাওয়া যায়" ভিত্তিতে দেওয়া। সঠিক, সম্পূর্ণ, হালনাগাদ বা ত্রুটি/বিঘ্নমুক্ত হওয়ার প্রতিশ্রুতি নেই।']],
  [['Limit of liability: as far as the law allows, we are not responsible for any loss, cost, penalty, delay or damage that comes from using or relying on this site. Some places do not allow some limits, so these limits apply only as far as your local law allows.', 'দায়ের সীমা: আইনে যতটুকু অনুমোদিত, এই সাইট ব্যবহার বা এর ওপর নির্ভর করে কোনো ক্ষতি, খরচ, জরিমানা, দেরি বা লোকসানের দায় আমরা নিই না। কিছু জায়গায় কিছু সীমা অনুমোদিত নয়, তাই এই সীমা আপনার স্থানীয় আইন যতটুকু অনুমতি দেয় ততটুকু প্রযোজ্য।']],
  [['Training and records: lessons, practice questions, exams and completion records are for learning only. They are not accredited, not equal to any professional credential, and not linked to any exam body. Results run in your browser and can be changed by the user, so nobody should treat them as proof of skill.', 'প্রশিক্ষণ ও রেকর্ড: পাঠ, অনুশীলন, পরীক্ষা ও সমাপ্তির রেকর্ড শুধু শেখার জন্য। এগুলো স্বীকৃত নয়, কোনো পেশাদার সনদের সমান নয় এবং কোনো পরীক্ষা সংস্থার সাথে যুক্ত নয়। ফল আপনার ব্রাউজারে চলে ও ব্যবহারকারী বদলাতে পারে, তাই দক্ষতার প্রমাণ হিসেবে ধরা উচিত নয়।']],
  [['Our content: the original text, tools, drawings, code, questions and design on this site are copyright "Global SCM Guide", all rights reserved. You may use the tools for your own work and share links. You may not copy, resell or republish our content as your own. Files you download keep our brand, copyright line and date.', 'আমাদের কনটেন্ট: এই সাইটের মূল লেখা, টুল, চিত্র, কোড, প্রশ্ন ও ডিজাইনের কপিরাইট "Global SCM Guide"-এর, সর্বস্বত্ব সংরক্ষিত। আপনি নিজের কাজে টুল ব্যবহার ও লিংক শেয়ার করতে পারেন। আমাদের কনটেন্ট নিজের বলে কপি, বিক্রি বা পুনঃপ্রকাশ করতে পারবেন না। ডাউনলোড করা ফাইলে আমাদের ব্র্যান্ড, কপিরাইট লাইন ও তারিখ থাকে।']],
  [['Third-party material: data, icons and names from others are used under their own licences, listed on the Credits tab. Brand and credential names (for example ASCM, CIPS, ISM, ICC Incoterms) belong to their owners. We are not affiliated with them.', 'তৃতীয় পক্ষের উপাদান: অন্যদের ডেটা, আইকন ও নাম তাদের নিজস্ব লাইসেন্সে ব্যবহৃত, যা Credits ট্যাবে তালিকাভুক্ত। ব্র্যান্ড ও সনদের নাম (যেমন ASCM, CIPS, ISM, ICC Incoterms) তাদের মালিকদের। তাদের সাথে আমাদের সম্পর্ক নেই।']],
  [['Links: we link to outside sites we do not control. We are not responsible for their content or terms.', 'লিংক: আমরা বাইরের সাইটে লিংক দিই যা আমাদের নিয়ন্ত্রণে নেই। তাদের কনটেন্ট বা শর্তের দায় আমাদের নয়।']],
  [['Changes: we may change or remove tools or these pages at any time. Using the site means you accept the current version.', 'পরিবর্তন: আমরা যেকোনো সময় টুল বা এই পেজ বদলাতে বা সরাতে পারি। সাইট ব্যবহার মানে বর্তমান সংস্করণ মেনে নেওয়া।']],
  [['We are not lawyers. These pages are plain-language notes, not legal advice. Have them checked by a qualified lawyer for your country before you rely on them.', 'আমরা আইনজীবী নই। এই পেজগুলো সহজ ভাষার নোট, আইনি পরামর্শ নয়। নির্ভর করার আগে আপনার দেশের যোগ্য আইনজীবীকে দিয়ে দেখিয়ে নিন।']],
];
const DISC = [
  [['Estimates only: freight, duty, tax, distance, transit time, truck and container fit, and currency results are rough. Real values depend on carrier, season, fuel, route, rules, exact goods and exact dates.', 'শুধু অনুমান: ফ্রেইট, শুল্ক, কর, দূরত্ব, ট্রানজিট সময়, ট্রাক ও কন্টেইনারে ধারণ এবং মুদ্রার ফল মোটামুটি। আসল মান ক্যারিয়ার, মৌসুম, জ্বালানি, রুট, নিয়ম, পণ্য ও তারিখের ওপর নির্ভর করে।']],
  [['Not customs, legal, tax or financial advice. Duty and tax rates change. Confirm with the customs authority or a licensed customs broker.', 'কাস্টমস, আইন, কর বা আর্থিক পরামর্শ নয়। শুল্ক ও করের হার বদলায়। কাস্টমস কর্তৃপক্ষ বা লাইসেন্সপ্রাপ্ত কাস্টমস ব্রোকারের সাথে নিশ্চিত করুন।']],
  [['Rate assumptions in the route tool are ours, not market prices. Currency rates are indicative, not bank rates, and show their date.', 'রুট টুলের রেটের ধারণা আমাদের, বাজারের দাম নয়। মুদ্রার রেট ইঙ্গিতমূলক, ব্যাংক রেট নয়, এবং তারিখসহ দেখানো।']],
  [['Restricted goods, sanctions, conflict zones and closed borders: any watchlist here is short, from our own notes, and may be wrong or old. Check official lists before any shipment.', 'নিষিদ্ধ পণ্য, নিষেধাজ্ঞা, সংঘাত এলাকা ও বন্ধ সীমান্ত: এখানকার যেকোনো নজরতালিকা সংক্ষিপ্ত, আমাদের নিজস্ব নোট থেকে এবং ভুল বা পুরোনো হতে পারে। চালানের আগে সরকারি তালিকা দেখুন।']],
  [['Maps: outlines come from Natural Earth and show no position by us on any border or disputed area.', 'মানচিত্র: রূপরেখা Natural Earth থেকে, কোনো সীমান্ত বা বিতর্কিত এলাকায় আমাদের অবস্থান বোঝায় না।']],
  [['Safety: truck weights, sizes and driving rules are typical examples. The vehicle documents, local law and the carrier decide what is allowed.', 'নিরাপত্তা: ট্রাকের ওজন, মাপ ও চালানোর নিয়ম সাধারণ উদাহরণ। কী অনুমোদিত তা যানবাহনের কাগজ, স্থানীয় আইন ও ক্যারিয়ার ঠিক করে।']],
];
const PRIV = [
  [['We do not collect your data. There are no accounts, no forms that send data to us, no cookies, no ads and no tracking or analytics scripts.', 'আমরা আপনার তথ্য সংগ্রহ করি না। কোনো অ্যাকাউন্ট নেই, আমাদের কাছে তথ্য পাঠায় এমন ফর্ম নেই, কুকি নেই, বিজ্ঞাপন নেই, ট্র্যাকিং বা অ্যানালিটিক্স স্ক্রিপ্ট নেই।']],
  [['What you type (cargo sizes, costs, settings, quiz scores) stays in your own browser storage on your device. We cannot see it. Clearing site data removes it.', 'আপনি যা লেখেন (কার্গোর মাপ, খরচ, সেটিং, কুইজের স্কোর) তা আপনার ডিভাইসের ব্রাউজার স্টোরেজেই থাকে। আমরা দেখতে পাই না। সাইট ডেটা মুছলে তা চলে যায়।']],
  [['The pages load only files from our own site. Your browser does not call other services for rates, maps, fonts or scripts. Rates and news are saved on our site by a scheduled job.', 'পেজগুলো শুধু আমাদের নিজের সাইটের ফাইল লোড করে। রেট, মানচিত্র, ফন্ট বা স্ক্রিপ্টের জন্য আপনার ব্রাউজার অন্য সেবায় যায় না। রেট ও খবর নির্ধারিত কাজ দিয়ে আমাদের সাইটে সংরক্ষিত হয়।']],
  [['Hosting: the site is hosted on GitHub Pages. GitHub, as the host, may keep normal server logs under its own privacy statement. We do not receive or use them. If we ever add visitor counts, we will tell you here first and use a privacy-friendly option.', 'হোস্টিং: সাইট GitHub Pages-এ হোস্ট করা। হোস্ট হিসেবে GitHub নিজের গোপনীয়তা নীতি অনুযায়ী সাধারণ সার্ভার লগ রাখতে পারে। আমরা তা পাই বা ব্যবহার করি না। ভবিষ্যতে ভিজিটর গণনা যোগ করলে আগে এখানে জানাব এবং গোপনীয়তা-বান্ধব উপায় নেব।']],
  [['Links to outside sites are governed by those sites. Downloads (PDF/CSV/PNG) are made on your device.', 'বাইরের সাইটের লিংক সেই সাইটের নীতির অধীন। ডাউনলোড (PDF/CSV/PNG) আপনার ডিভাইসেই তৈরি হয়।']],
  [['Children: the site is not aimed at children and collects nothing from anyone.', 'শিশু: সাইটটি শিশুদের উদ্দেশ্যে নয় এবং কারও কাছ থেকে কিছু সংগ্রহ করে না।']],
];
/* [what, used for, licence, url] */
const CREDITS = [
  ['Natural Earth admin-0 countries 1:50m', 'World map outlines, country centre points, borders by shared outline points', 'Public domain', 'https://www.naturalearthdata.com/about/terms-of-use/'],
  ['exchange-api by fawazahmed0', 'Daily currency rates (rates.json)', 'CC0 1.0', 'https://github.com/fawazahmed0/exchange-api'],
  ['Harmonized System dataset (datasets/harmonized-system, from UN Comtrade)', 'HS 2022 chapters, headings, 6-digit descriptions (no duty rates)', 'ODC-PDDL 1.0 (as stated by the dataset). The HS itself is maintained by the World Customs Organization; use the official tariff pages for legal use.', 'https://github.com/datasets/harmonized-system'],
  ['Lucide icons (ISC) and Feather icons (MIT)', 'Some interface icon shapes may derive from these sets, credited to be safe', 'ISC (Lucide Icons and Contributors) and MIT (Cole Bemis, 2013-present)', 'https://github.com/lucide-icons/lucide/blob/main/LICENSE'],
  ['System fonts', 'No font files are bundled; your device fonts are used', 'None needed', ''],
  ['News headlines: gCaptain, Journal of Commerce, Supply Chain Dive', 'Headline text and a link back to each publisher, refreshed by a scheduled job. Full articles are not copied', 'Each publisher owns its content. Headlines link to the original.', 'https://gcaptain.com/'],
  ['Kraljic matrix idea', 'Named in the supplier lesson; explanation is ours', 'Idea credited to P. Kraljic, Harvard Business Review, 1983', ''],
  ['Names: Incoterms, ASCM, CIPS, ISM, CSCMP, PMI, FIATA and others', 'Mentioned to identify credentials and rules; our descriptions are our own', 'Trademarks of their owners. Not affiliated or endorsed.', ''],
  ['Hosting and automation: GitHub Pages and GitHub Actions', 'Free hosting and free scheduled jobs for a public repository', 'GitHub terms', 'https://docs.github.com/en/pages'],
];
const NOTICES = ['ISC License. Copyright (c) 2026 Lucide Icons and Contributors. Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies. The software is provided "as is" without warranty of any kind.', 'MIT License. Copyright (c) 2013-present Cole Bemis (Feather). Permission is hereby granted, free of charge, to any person obtaining a copy of the software and associated files, to deal in the software without restriction, subject to including this copyright and permission notice in all copies. The software is provided "as is" without warranty of any kind.'];
registerTool({
  id: 'legal', icon: 'scale',
  title: ['Terms, Disclaimer, Privacy and Credits', 'শর্ত, দাবিত্যাগ, গোপনীয়তা ও ক্রেডিট'],
  blurb: ['Plain-language rules for using Global SCM Guide, how we treat your data, and where our data comes from.', 'Global SCM Guide ব্যবহারের সহজ নিয়ম, আপনার তথ্য নিয়ে আমাদের নীতি ও ডেটার উৎস।'],
  async render(root) {
    const wrap = el('div'); const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(tabs, body); let cur = 0;
    const T = [['Terms', 'শর্তাবলী'], ['Disclaimer', 'দাবিত্যাগ'], ['Privacy', 'গোপনীয়তা'], ['Credits and licences', 'ক্রেডিট ও লাইসেন্স']];
    const paint = () => {
      tabs.replaceChildren(); T.forEach((x, i) => { const b = el('button', i === cur ? 'on' : '', P(x[0], x[1])); b.onclick = () => { cur = i; paint(); }; tabs.append(b); });
      body.replaceChildren(); const note = el('div', 'm', P('Last updated 2026-11-29. Plain-language notes by Global SCM Guide. We are not lawyers.', 'সর্বশেষ হালনাগাদ ২০২৬-১১-২৯। Global SCM Guide-এর সহজ ভাষার নোট। আমরা আইনজীবী নই।')); note.style.margin = '10px 0'; body.append(note);
      if (cur < 3) { const L = [TERMS, DISC, PRIV][cur]; body.append(sec(P(T[cur][0], T[cur][1]), L.map(x => P(x[0][0], x[0][1])))); }
      else {
        const c = el('div', 'card'); const tb = el('table', 'tbl'); const h = el('tr'); [P('Item', 'বিষয়'), P('Used for', 'ব্যবহার'), P('Licence', 'লাইসেন্স'), P('Source', 'উৎস')].forEach(x => h.append(el('th', '', x))); tb.append(h);
        CREDITS.forEach(r => { const tr = el('tr'); tr.append(el('th', '', r[0]), el('td', '', r[1]), el('td', '', r[2])); const td = el('td'); if (r[3]) td.append(link(r[3].replace(/^https?:\/\//, '').slice(0, 38), r[3])); tr.append(td); tb.append(tr); });
        const w = el('div'); w.style.overflowX = 'auto'; w.append(tb); c.append(w); body.append(c);
        const ng = el('div', 'card'); ng.style.marginTop = '12px'; ng.append(el('h3', '', P('Licence notices', 'লাইসেন্স নোটিশ'))); NOTICES.forEach(n => { const d = el('div', 'm', n); d.style.margin = '6px 0'; ng.append(d); }); body.append(ng);
        body.append(sec(P('What we use and do not use', 'আমরা যা ব্যবহার করি ও করি না'), [P('No paid service, no API key and no account that can send us a bill. Free hosting and free scheduled jobs only.', 'কোনো পেইড সেবা, API কী বা বিল পাঠাতে পারে এমন অ্যাকাউন্ট নেই। শুধু বিনামূল্যের হোস্টিং ও নির্ধারিত কাজ।'), P('No outside scripts, fonts, tiles or CDNs are loaded by the pages.', 'পেজগুলো কোনো বাইরের স্ক্রিপ্ট, ফন্ট, টাইল বা CDN লোড করে না।'), P('Courses, questions, tables, drawings and code are our own work.', 'কোর্স, প্রশ্ন, টেবিল, চিত্র ও কোড আমাদের নিজস্ব কাজ।')]));
      }
    };
    onLangChange(paint); paint(); root.append(wrap);
  }
});
})();
