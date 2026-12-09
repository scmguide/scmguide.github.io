/* Country Resources: only facts read from an official or government source, each with its link and the date it was read. No rates. */
'use strict';
(function () {
const ASOF = '2026-12-01';
const U = { cus: 'https://bangladeshcustoms.gov.bd/procedures/p_import', irc: 'https://www.bangladeshtradeportal.gov.bd/index.php?id=61&r=searchProcedure%2Fview1', tg: 'https://www.trade.gov/country-commercial-guides/bangladesh-import-requirements-and-documentation' };
const BD = [
 { h: ['How import clearance works', 'আমদানি ক্লিয়ারেন্স কীভাবে হয়'], items: [
  { en: 'Shipping agents send the Import General Manifest (IGM) electronically to Customs. The C&F agent (or the importer) then files the Bill of Entry from their own premises through ASYCUDA World, in the Single Administrative Document (SAD) format. Customs assesses duties and taxes, the importer or C&F agent pays, Customs issues the release order, and goods are cleared after port formalities.', bn: 'শিপিং এজেন্ট ইলেকট্রনিকভাবে ইমপোর্ট জেনারেল ম্যানিফেস্ট (IGM) কাস্টমসে জমা দেয়। এরপর C&F এজেন্ট (বা আমদানিকারক নিজে) নিজের অফিস থেকে ASYCUDA World-এর মাধ্যমে SAD ফরম্যাটে বিল অব এন্ট্রি জমা দেন। কাস্টমস শুল্ক ও কর নির্ধারণ করে, আমদানিকারক/C&F এজেন্ট পরিশোধ করেন, কাস্টমস রিলিজ অর্ডার দেয় এবং বন্দরের আনুষ্ঠানিকতা শেষে মাল ছাড় হয়।', src: U.cus, name: 'Bangladesh Customs (NBR): import procedure' },
  { en: 'Documents Customs lists for all imports: Letter of Credit, invoice, Bill of Lading / AWB / truck or railway receipt, packing list, certificate of origin (except coal and export-oriented garment industries), insurance policy or cover note, and VAT/BIN certificate.', bn: 'সব আমদানিতে কাস্টমস যে ডকুমেন্ট চায়: এলসি, ইনভয়েস, বিল অব লেডিং / AWB / ট্রাক বা রেল রিসিপ্ট, প্যাকিং লিস্ট, সার্টিফিকেট অব অরিজিন (কয়লা ও রপ্তানিমুখী পোশাক শিল্প বাদে), বীমা পলিসি বা কভার নোট এবং ভ্যাট/BIN সার্টিফিকেট।', src: U.cus, name: 'Bangladesh Customs (NBR): import procedure' },
  { en: 'Extra documents apply to some goods, for example a BSTI certificate for items under mandatory certification, radioactivity test reports for food, pre-shipment inspection for some products, and intellectual property certificates for registered branded goods. The page cites the Import Policy Order 2015-2018: check that the current order has not changed this.', bn: 'কিছু পণ্যে বাড়তি ডকুমেন্ট লাগে, যেমন বাধ্যতামূলক সার্টিফিকেশনের পণ্যে BSTI সার্টিফিকেট, খাদ্যে তেজস্ক্রিয়তা পরীক্ষার রিপোর্ট, কিছু পণ্যে প্রি-শিপমেন্ট ইন্সপেকশন, নিবন্ধিত ব্র্যান্ডের পণ্যে বৌদ্ধিক সম্পত্তির সার্টিফিকেট। পেজটি ইমপোর্ট পলিসি অর্ডার ২০১৫-২০১৮ উল্লেখ করেছে: বর্তমান আদেশে বদল হয়েছে কিনা যাচাই করুন।', src: U.cus, name: 'Bangladesh Customs (NBR): import procedure' },
  { en: 'Samples valued up to US$100 and weighing up to 5 kg can be cleared the same day (Dhaka air freight, manual system) if the consignee authorizes duty and tax to be billed to the shipper on the Air Waybill. Above that, formal clearance through ASYCUDA World is needed.', bn: 'US$১০০ পর্যন্ত মূল্যের ও ৫ কেজি পর্যন্ত ওজনের স্যাম্পল (ঢাকা এয়ার ফ্রেইট, ম্যানুয়াল সিস্টেম) একই দিনে ছাড় হতে পারে, যদি প্রাপক AWB-তে শুল্ক ও কর প্রেরকের বিলে চার্জ করার অনুমতি দেন। এর বেশি হলে ASYCUDA World-এর মাধ্যমে আনুষ্ঠানিক ক্লিয়ারেন্স লাগে।', src: U.cus, name: 'Bangladesh Customs (NBR): import procedure' } ] },
 { h: ['Importer registration (IRC)', 'আমদানিকারক নিবন্ধন (IRC)'], items: [
  { en: 'Commercial importers and private industrial consumers (except those in export processing zones) must register with the Chief Controller of Imports and Exports (CCI&E), Ministry of Commerce, which issues the Import Registration Certificate (IRC). Trade.gov (published 2026-03-19) says an IRC is generally issued within three working days of receiving the application.', bn: 'বাণিজ্যিক আমদানিকারক ও বেসরকারি শিল্প ভোক্তাদের (রপ্তানি প্রক্রিয়াকরণ অঞ্চল বাদে) বাণিজ্য মন্ত্রণালয়ের প্রধান আমদানি-রপ্তানি নিয়ন্ত্রকের (CCI&E) কাছে নিবন্ধন করতে হয়, যারা IRC ইস্যু করে। Trade.gov (প্রকাশ ২০২৬-০৩-১৯) অনুযায়ী আবেদন পাওয়ার পর সাধারণত তিন কর্মদিবসের মধ্যে IRC ইস্যু হয়।', src: U.tg, name: 'trade.gov: Bangladesh import requirements' },
  { en: 'The IRC is renewed annually. The CCI&E procedure page lists these documents: passport-size photograph, valid trade license, chamber of commerce or trade association membership certificate, bank financial solvency certificate, citizenship certificate, treasury challan, TIN certificate, and (by company type) partnership deed or certificate of incorporation with memorandum and articles. Its legal basis is shown as Import Policy Order 2015-2018, so confirm the current requirements and fees with CCI&E.', bn: 'IRC প্রতি বছর নবায়ন করতে হয়। CCI&E-এর প্রক্রিয়া পেজে এই ডকুমেন্টগুলো তালিকাভুক্ত: পাসপোর্ট সাইজ ছবি, বৈধ ট্রেড লাইসেন্স, চেম্বার/ট্রেড অ্যাসোসিয়েশনের সদস্যপদ সনদ, ব্যাংকের আর্থিক সচ্ছলতার সনদ, নাগরিকত্ব সনদ, ট্রেজারি চালান, TIN সনদ এবং (প্রতিষ্ঠানের ধরন অনুযায়ী) অংশীদারি চুক্তি বা ইনকর্পোরেশন সনদ ও মেমোরান্ডাম-আর্টিকেলস। আইনি ভিত্তি হিসেবে ইমপোর্ট পলিসি অর্ডার ২০১৫-২০১৮ দেখানো আছে, তাই বর্তমান শর্ত ও ফি CCI&E থেকে নিশ্চিত করুন।', src: U.irc, name: 'Bangladesh Trade Portal: IRC procedure (CCI&E)' } ] }
];
const LINKS = [
 ['Bangladesh Customs (NBR)', 'https://bangladeshcustoms.gov.bd/', 'বাংলাদেশ কাস্টমস (NBR)'],
 ['National Board of Revenue: VAT FAQ', 'https://nbr.gov.bd/faq/vat-faq/en', 'জাতীয় রাজস্ব বোর্ড: ভ্যাট FAQ'],
 ['Bangladesh Trade Portal', 'https://www.bangladeshtradeportal.gov.bd/', 'বাংলাদেশ ট্রেড পোর্টাল'],
 ['Chief Controller of Imports and Exports (IRC)', 'https://olm.ccie.gov.bd/search/certificate', 'প্রধান আমদানি-রপ্তানি নিয়ন্ত্রক (IRC)'],
 ['Chittagong Port Authority', 'https://cpa.gov.bd/', 'চট্টগ্রাম বন্দর কর্তৃপক্ষ'],
 ['Bangladesh Bank: Foreign Exchange Transaction Guideline (import, LC)', 'https://www.bb.org.bd/aboutus/regulationguideline/foreignexchange/fegv1cont.php', 'বাংলাদেশ ব্যাংক: ফরেন এক্সচেঞ্জ গাইডলাইন (আমদানি, এলসি)'],
 ['trade.gov: Bangladesh import requirements', U.tg, 'trade.gov: বাংলাদেশের আমদানি শর্ত']
];

const MYSRC = 'https://www.customs.gov.my/images/03-import/import/panduan_ringkas_prosedur_import_2023.pdf';
const MYN = 'Royal Malaysian Customs (JKDM): Brief Guide for Importers (2023)';
const MYSST = 'https://mysst.customs.gov.my/background/';
const MY = [
 { h: ['How import clearance works in Malaysia', 'মালয়েশিয়ায় আমদানি ক্লিয়ারেন্স কীভাবে হয়'], items: [
  { en: 'Every import into Malaysia must be declared to Customs. The declaration is made by an appointed Customs agent, by the importer under the AEO self-declaration programme, or by a direct user.', bn: 'মালয়েশিয়ায় প্রতিটি আমদানি কাস্টমসে ঘোষণা করতে হয়। ঘোষণা দেন নিযুক্ত কাস্টমস এজেন্ট, AEO স্ব-ঘোষণা প্রোগ্রামের আমদানিকারক, অথবা ডাইরেক্ট ইউজার।', src: MYSRC, name: MYN },
  { en: 'Classify the goods first. The importer needs the correct tariff (HS) code to know which duty or tax applies. Check it in the Customs HS Explorer, ask the Customs classification branch, or check the relevant free trade agreement on the MITI FTA site.', bn: 'আগে পণ্যের শ্রেণিবিন্যাস করুন। কোন শুল্ক বা কর লাগবে জানতে সঠিক ট্যারিফ (HS) কোড লাগে। Customs HS Explorer-এ দেখুন, কাস্টমসের ক্লাসিফিকেশন শাখার পরামর্শ নিন, অথবা MITI FTA সাইটে সংশ্লিষ্ট মুক্ত বাণিজ্য চুক্তি দেখুন।', src: MYSRC, name: MYN },
  { en: 'Check whether the goods are controlled or prohibited, and whether an import permit or approval from another government agency is needed. Get it before the goods are imported.', bn: 'পণ্য নিয়ন্ত্রিত বা নিষিদ্ধ কি না, এবং অন্য কোনো সরকারি সংস্থার ইমপোর্ট পারমিট বা অনুমোদন লাগবে কি না দেখুন। পণ্য আমদানির আগেই তা নিন।', src: MYSRC, name: MYN },
  { en: 'The declaration is made electronically on Customs Form No. 1 (K1). The import permit is submitted with it. Supporting documents Customs may ask for: Bill of Lading or Airway Bill, invoice, packing list, and a Certificate of Origin where it applies.', bn: 'ঘোষণা ইলেকট্রনিকভাবে কাস্টমস ফরম নং ১ (K1)-এ দিতে হয়। ইমপোর্ট পারমিট সঙ্গে জমা দিতে হয়। কাস্টমস যেসব সহায়ক ডকুমেন্ট চাইতে পারে: বিল অফ লেডিং বা এয়ারওয়ে বিল, ইনভয়েস, প্যাকিং লিস্ট, এবং প্রযোজ্য হলে সার্টিফিকেট অফ অরিজিন।', src: MYSRC, name: MYN },
  { en: 'Customs may inspect the goods physically. Import duty, excise duty and sales tax are paid on goods that are subject to them.', bn: 'কাস্টমস পণ্য সরাসরি পরীক্ষা করতে পারে। যেসব পণ্যে প্রযোজ্য, সেগুলোতে আমদানি শুল্ক, আবগারি শুল্ক ও বিক্রয় কর দিতে হয়।', src: MYSRC, name: MYN },
  { en: 'Sales tax is charged on taxable goods imported into Malaysia.', bn: 'মালয়েশিয়ায় আমদানি করা করযোগ্য পণ্যে বিক্রয় কর (sales tax) ধার্য হয়।', src: MYSST, name: 'MySST: Background (Royal Malaysian Customs)' }
 ] }
];
const MYLINKS = [
 ['Royal Malaysian Customs (JKDM)', 'https://www.customs.gov.my/', 'Royal Malaysian Customs (JKDM)'],
 ['Customs HS Explorer (tariff finder)', 'http://mysstext.customs.gov.my/tariff/', 'Customs HS Explorer (ট্যারিফ ফাইন্ডার)'],
 ['MySST: sales and service tax', 'https://mysst.customs.gov.my/', 'MySST: বিক্রয় ও সার্ভিস কর'],
 ['Brief Guide for Importers (PDF, Malay)', MYSRC, 'আমদানিকারকদের সংক্ষিপ্ত গাইড (PDF, মালয়)'],
 ['MITI: free trade agreements', 'https://fta.miti.gov.my/', 'MITI: মুক্ত বাণিজ্য চুক্তি'],
 ['MATRADE', 'https://www.matrade.gov.my/', 'MATRADE'],
 ['Port Klang Authority', 'https://www.pka.gov.my/', 'Port Klang Authority']
];
const link = (u, txt) => { const a = el('a', '', txt); a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
registerTool({ id: 'country', icon: 'globe',
  title: ['Country Resources: Malaysia and Bangladesh', 'কান্ট্রি রিসোর্স: মালয়েশিয়া ও বাংলাদেশ'],
  blurb: ['Import steps, documents and official links for Malaysia first, then Bangladesh. Every fact shows its source and the date it was read. No rates.', 'মালয়েশিয়া ও বাংলাদেশের আমদানির ধাপ, ডকুমেন্ট ও অফিসিয়াল লিংক। প্রতিটি তথ্যের সোর্স ও পড়ার তারিখ দেখানো। কোনো হার নেই।'],
  async render(root) {
    const w = el('div');
    w.append(el('div', 'notebox', t(`Malaysia facts were read from the linked Royal Malaysian Customs pages on 2026-12-07 and Bangladesh facts on ${ASOF}. Rules change: always open the source and confirm with Customs (JKDM for Malaysia, Bangladesh Customs and NBR) and your customs agent. Duty, VAT and tax rates are not listed here on purpose: use the Landed Cost tool with rates you confirm for your HS code.`, `মালয়েশিয়ার তথ্য রয়েল মালয়েশিয়ান কাস্টমসের পেজ থেকে ২০২৬-১২-০৭ এবং বাংলাদেশের তথ্য ${ASOF} তারিখে লিংক করা সরকারি পেজ থেকে পড়া। নিয়ম বদলায়: সবসময় সোর্স খুলে দেখুন এবং কাস্টমস (মালয়েশিয়ায় JKDM, বাংলাদেশে বাংলাদেশ কাস্টমস ও NBR) ও আপনার কাস্টমস এজেন্টের সাথে নিশ্চিত করুন। শুল্ক, ভ্যাট ও করের হার ইচ্ছা করেই এখানে নেই: আপনার HS কোডের নিশ্চিত হার দিয়ে Landed Cost টুল ব্যবহার করুন।`)));
    const hm = el('h2', '', t('Malaysia', 'মালয়েশিয়া')); hm.style.margin = '18px 0 4px'; w.append(hm);
    MY.forEach(sec => { const h = el('h3', '', t(sec.h[0], sec.h[1])); h.style.margin = '14px 0 8px'; w.append(h);
      sec.items.forEach(it => { const c = el('div', 'card'); c.style.marginBottom = '10px'; c.append(el('div', '', t(it.en, it.bn)));
        const s = el('div', 'm'); s.style.marginTop = '6px'; s.append(document.createTextNode(t('Source: ', 'সোর্স: ')), link(it.src, it.name), document.createTextNode(` · ${t('read', 'পড়া')} 2026-12-07`)); c.append(s); w.append(c); }); });
    const hl = el('h3', '', t('Official links: Malaysia', 'অফিসিয়াল লিংক: মালয়েশিয়া')); hl.style.margin = '18px 0 8px'; w.append(hl);
    const mc = el('div', 'card'); MYLINKS.forEach(([n, u, bn]) => { const d = el('div'); d.style.margin = '4px 0'; d.append(link(u, t(n, bn))); mc.append(d); }); w.append(mc);
    const hb = el('h2', '', t('Bangladesh', 'বাংলাদেশ')); hb.style.margin = '28px 0 4px'; w.append(hb);
    BD.forEach(sec => { const h = el('h3', '', t(sec.h[0], sec.h[1])); h.style.margin = '18px 0 8px'; w.append(h);
      sec.items.forEach(it => { const c = el('div', 'card'); c.style.marginBottom = '10px'; c.append(el('div', '', t(it.en, it.bn)));
        const s = el('div', 'm'); s.style.marginTop = '6px'; s.append(document.createTextNode(t('Source: ', 'সোর্স: ')), link(it.src, it.name), document.createTextNode(` · ${t('read', 'পড়া')} ${ASOF}`)); c.append(s); w.append(c); }); });
    const h = el('h3', '', t('Official links', 'অফিসিয়াল লিংক')); h.style.margin = '18px 0 8px'; w.append(h);
    const c = el('div', 'card'); LINKS.forEach(([n, u, bn]) => { const d = el('div'); d.style.margin = '4px 0'; d.append(link(u, t(n, bn))); c.append(d); }); w.append(c);
    w.append(el('div', 'warnbox', t('Information only, not legal or customs advice. Pages on government sites may be out of date or moved.', 'শুধু তথ্য, আইনি বা কাস্টমস পরামর্শ নয়। সরকারি সাইটের পেজ পুরনো হতে বা সরে যেতে পারে।')));
    root.append(w); } });
})();
