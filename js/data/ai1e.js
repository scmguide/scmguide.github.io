/* AI-Driven Supply Chain: deep chapters for modules 2-4. Original wording. Bangla is our own translation and may contain mistakes. */
'use strict';
(function () {
const L = (en, bn) => ({ en, bn });
const D = window.AIDEEP = window.AIDEEP || {};
const mc = (q, o, a, why) => ({ k: 'mcq', q, o, a, why });
const tf = (q, a, why) => ({ k: 'tf', q, a, why });
const fl = (q, a, why) => ({ k: 'fill', q, a, why });

D.m2 = { id: 'm2', n: L('2. Supply chain data basics', '২. সাপ্লাই চেইন ডেটার মূল কথা'), svg: 'pipeline',
  intro: L('Four chapters: where data comes from, the five quality checks, cleaning step by step, and keeping data safe and well governed.', 'চারটি অধ্যায়: ডেটা কোথা থেকে আসে, মানের পাঁচ যাচাই, ধাপে ধাপে পরিষ্কার করা, এবং ডেটা নিরাপদ ও সুশাসিত রাখা।'),
  chapters: [
  { t: L('1. Where supply chain data comes from', '১. সাপ্লাই চেইনের ডেটা কোথা থেকে আসে'),
    blocks: [
     ['p', L('Every forecast, alert or dashboard starts as records someone or something created. To trust an output you must know where the input came from, how often it is updated and who owns it.', 'প্রতিটি পূর্বাভাস, সতর্কতা বা ড্যাশবোর্ড শুরু হয় এমন রেকর্ড দিয়ে যা কেউ বা কোনো যন্ত্র তৈরি করেছে। ফল বিশ্বাস করতে হলে জানতে হবে ইনপুট কোথা থেকে এসেছে, কত ঘন ঘন হালনাগাদ হয় এবং কার মালিকানায়।')],
     ['h', L('Three groups of sources', 'তিন দলের উৎস')],
     ['tbl', [L('Group', 'দল'), L('Examples', 'উদাহরণ'), L('Typical problem', 'সাধারণ সমস্যা')], [
       [L('Inside the company', 'প্রতিষ্ঠানের ভেতরে'), L('Orders, invoices, stock counts, warehouse scans, production logs', 'অর্ডার, ইনভয়েস, স্টক গণনা, গুদামের স্ক্যান, উৎপাদন লগ'), L('Different systems, different names', 'ভিন্ন সিস্টেম, ভিন্ন নাম')],
       [L('Partners', 'অংশীদার'), L('Supplier delivery dates, carrier tracking, port notices', 'সরবরাহকারীর ডেলিভারি তারিখ, ক্যারিয়ার ট্র্যাকিং, বন্দরের নোটিশ'), L('Late, partial or in another format', 'দেরি, আংশিক বা ভিন্ন ফরম্যাটে')],
       [L('Outside', 'বাইরের'), L('Weather, holidays, fuel prices, exchange rates, public statistics', 'আবহাওয়া, ছুটি, জ্বালানির দাম, বিনিময় হার, সরকারি পরিসংখ্যান'), L('Licence terms and revisions', 'লাইসেন্সের শর্ত ও সংশোধন')]]],
     ['h', L('The systems that hold the data', 'যে সিস্টেমে ডেটা থাকে')],
     ['ul', [
       L('ERP (enterprise resource planning): orders, finance, purchasing, master data.', 'ERP (এন্টারপ্রাইজ রিসোর্স প্ল্যানিং): অর্ডার, অর্থ, ক্রয়, মাস্টার ডেটা।'),
       L('WMS (warehouse management system): bin locations, picks, receipts.', 'WMS (ওয়্যারহাউস ম্যানেজমেন্ট সিস্টেম): বিন লোকেশন, পিক, প্রাপ্তি।'),
       L('TMS (transport management system): shipments, carriers, freight cost.', 'TMS (ট্রান্সপোর্ট ম্যানেজমেন্ট সিস্টেম): শিপমেন্ট, ক্যারিয়ার, ফ্রেইট খরচ।'),
       L('Spreadsheets and email: still common, and the hardest to keep consistent.', 'স্প্রেডশিট ও ইমেইল: এখনও প্রচলিত, এবং সামঞ্জস্য রাখা সবচেয়ে কঠিন।')]],
     ['h', L('Master data and transaction data', 'মাস্টার ডেটা ও লেনদেনের ডেটা')],
     ['def', L('Master data', 'মাস্টার ডেটা'), L('Slow-changing records that describe things: items, suppliers, customers, locations, units of measure.', 'ধীরে বদলানো রেকর্ড যা বিষয় বর্ণনা করে: আইটেম, সরবরাহকারী, গ্রাহক, স্থান, মাপের একক।')],
     ['def', L('Transaction data', 'লেনদেনের ডেটা'), L('Events that happen: an order placed, a pallet received, a truck departed. Each refers to master data records by an ID.', 'যে ঘটনা ঘটে: অর্ডার দেওয়া, প্যালেট পাওয়া, ট্রাক ছাড়া। প্রতিটি মাস্টার ডেটার রেকর্ডকে একটি ID দিয়ে উল্লেখ করে।')],
     ['p', L('Shared identifiers matter. GS1 defines the Global Trade Item Number (GTIN) so that each trade item can be identified the same way by every partner, and the United Nations code UN/LOCODE gives ports and other trade locations a standard code. Using such codes removes many matching errors.', 'শেয়ার্ড শনাক্তকারী গুরুত্বপূর্ণ। GS1 Global Trade Item Number (GTIN) নির্ধারণ করে যাতে প্রতিটি পণ্য সব অংশীদারের কাছে একইভাবে শনাক্ত হয়, আর জাতিসংঘের কোড UN/LOCODE বন্দর ও অন্যান্য বাণিজ্যিক স্থানকে প্রমিত কোড দেয়। এসব কোড ব্যবহারে অনেক মেলানোর ভুল কমে।')],
     ['ex', L('Worked example: list the sources for one forecast', 'কাজের উদাহরণ: একটি পূর্বাভাসের উৎসের তালিকা'), [
       L('Goal: forecast weekly sales of rain jackets.', 'লক্ষ্য: রেইন জ্যাকেটের সাপ্তাহিক বিক্রির পূর্বাভাস।'),
       L('Inside: past orders and stock levels from the ERP, by item ID and week.', 'ভেতরের: ERP থেকে আগের অর্ডার ও স্টকের মাত্রা, আইটেম ID ও সপ্তাহ ধরে।'),
       L('Partner: the supplier\'s confirmed delivery dates, since stock cannot be sold before it arrives.', 'অংশীদার: সরবরাহকারীর নিশ্চিত ডেলিভারি তারিখ, কারণ পণ্য আসার আগে বিক্রি করা যায় না।'),
       L('Outside: monthly rainfall and public holidays, from a public weather service.', 'বাইরের: সরকারি আবহাওয়া সেবা থেকে মাসিক বৃষ্টিপাত ও সরকারি ছুটি।'),
       L('For each source write: owner, update frequency, format, and the key used to join it (item ID, week).', 'প্রতিটি উৎসের জন্য লিখুন: মালিক, হালনাগাদের ঘনত্ব, ফরম্যাট এবং জোড়ার চাবি (আইটেম ID, সপ্তাহ)।')]]],
    qs: [
     mc(L('A record that describes an item, supplier or location, and changes slowly, is:', 'যে রেকর্ড আইটেম, সরবরাহকারী বা স্থান বর্ণনা করে এবং ধীরে বদলায় তা:'), [L('Master data', 'মাস্টার ডেটা'), L('Transaction data', 'লেনদেনের ডেটা'), L('A forecast', 'পূর্বাভাস')], 0, L('Master data describes things.', 'মাস্টার ডেটা বিষয় বর্ণনা করে।')),
     mc(L('Which system mainly holds bin locations and picks?', 'কোন সিস্টেমে প্রধানত বিন লোকেশন ও পিক থাকে?'), [L('WMS', 'WMS'), L('TMS', 'TMS'), L('A weather service', 'আবহাওয়া সেবা')], 0, L('The warehouse management system.', 'ওয়্যারহাউস ম্যানেজমেন্ট সিস্টেম।')),
     tf(L('Weather and public holidays are outside data sources.', 'আবহাওয়া ও সরকারি ছুটি বাইরের ডেটা উৎস।'), true, L('They come from outside the company.', 'এগুলো প্রতিষ্ঠানের বাইরে থেকে আসে।')),
     tf(L('A GTIN is a code that identifies a trade item in the same way for every partner.', 'GTIN এমন কোড যা প্রতিটি অংশীদারের কাছে পণ্যকে একইভাবে শনাক্ত করে।'), true, L('GS1 defines the GTIN for this purpose.', 'GS1 এই উদ্দেশ্যে GTIN নির্ধারণ করে।')),
     fl(L('An order placed or a pallet received is ______ data.', 'অর্ডার দেওয়া বা প্যালেট পাওয়া ______ ডেটা।'), ['transaction', 'লেনদেনের', 'লেনদেন'], L('Events are transaction data.', 'ঘটনা হলো লেনদেনের ডেটা।')),
     fl(L('Three letters for the system that runs orders, finance and purchasing:', 'অর্ডার, অর্থ ও ক্রয় চালানো সিস্টেমের তিন অক্ষর:'), ['erp', 'ইআরপি'], L('ERP.', 'ERP।')),
     mc(L('For every data source before using it you should write down:', 'ব্যবহারের আগে প্রতিটি ডেটা উৎসের জন্য যা লিখবেন:'), [L('Owner, update frequency, format and join key', 'মালিক, হালনাগাদের ঘনত্ব, ফরম্যাট ও জোড়ার চাবি'), L('Only the file size', 'শুধু ফাইলের আকার'), L('Nothing', 'কিছু না')], 0, L('You must know where it comes from and how it joins.', 'কোথা থেকে আসে ও কীভাবে জোড়া যায় জানতে হবে।'))] },
  { t: L('2. Data quality: the five checks', '২. ডেটার মান: পাঁচটি যাচাই'),
    blocks: [
     ['p', L('Poor data quality is the most common reason analytics projects disappoint. Use five simple checks on any table before you build anything on it.', 'খারাপ ডেটার মান অ্যানালিটিক্স প্রকল্প হতাশ করার সবচেয়ে সাধারণ কারণ। কিছু বানানোর আগে যেকোনো টেবিলে পাঁচটি সহজ যাচাই করুন।')],
     ['tbl', [L('Check', 'যাচাই'), L('Question', 'প্রশ্ন'), L('Example fault', 'ভুলের উদাহরণ')], [
       [L('Complete', 'সম্পূর্ণ'), L('Are required fields filled?', 'প্রয়োজনীয় ঘর ভরা?'), L('30% of orders have no delivery date', '৩০% অর্ডারে ডেলিভারি তারিখ নেই')],
       [L('Accurate', 'নির্ভুল'), L('Does it match reality?', 'বাস্তবের সাথে মেলে?'), L('Stock says 40, shelf holds 25', 'স্টকে ৪০, তাকে ২৫')],
       [L('Consistent', 'সামঞ্জস্যপূর্ণ'), L('Same thing, same name and unit everywhere?', 'একই জিনিস সবখানে একই নাম ও এককে?'), L('"kg" in one file, "lb" in another', 'এক ফাইলে "kg", অন্যে "lb"')],
       [L('Timely', 'সময়োপযোগী'), L('Is it recent enough for the decision?', 'সিদ্ধান্তের জন্য যথেষ্ট নতুন?'), L('Stock counts are a month old', 'স্টক গণনা এক মাসের পুরনো')],
       [L('Unique', 'অনন্য'), L('Is each thing listed once?', 'প্রতিটি জিনিস একবারই আছে?'), L('The same supplier appears three times', 'একই সরবরাহকারী তিনবার')]]],
     ['ex', L('Worked example: measuring completeness', 'কাজের উদাহরণ: সম্পূর্ণতা মাপা'), [
       L('Take 2,000 order lines. Count the lines with a blank delivery date: 300.', '২,০০০ অর্ডার লাইন নিন। ডেলিভারি তারিখ ফাঁকা লাইন গুনুন: ৩০০।'),
       L('Missing share = 300 / 2,000 = 0.15 = 15%.', 'অনুপস্থিত অংশ = ৩০০ / ২,০০০ = ০.১৫ = ১৫%।'),
       L('Completeness = 100% - 15% = 85%.', 'সম্পূর্ণতা = ১০০% - ১৫% = ৮৫%।'),
       L('Decide a threshold in advance, for example 95%. At 85% you fix the source before forecasting delivery delays.', 'আগে থেকে সীমা ঠিক করুন, যেমন ৯৫%। ৮৫%-এ পূর্বাভাসের আগে উৎস ঠিক করুন।')]],
     ['ex', L('Worked example: finding duplicates', 'কাজের উদাহরণ: ডুপ্লিকেট খোঁজা'), [
       L('Items "Carton A4 paper" and "A4 paper carton" are the same product with two IDs.', '"Carton A4 paper" ও "A4 paper carton" একই পণ্য, দুটি ID।'),
       L('Each shows sales of 50 a week. Real demand is 100 a week.', 'প্রতিটিতে সপ্তাহে ৫০ বিক্রি। আসল চাহিদা সপ্তাহে ১০০।'),
       L('A forecast on either one alone is half the truth. Merge them under one item ID, then forecast.', 'একটিতে আলাদা পূর্বাভাস সত্যের অর্ধেক। এক আইটেম ID-তে মিলিয়ে তারপর পূর্বাভাস দিন।')]],
     ['note', L('Another trap: a stockout month shows sales of 0, but demand was not zero. Mark such weeks "out of stock" so a model does not learn false low demand.', 'আরেক ফাঁদ: স্টক-আউটের মাসে বিক্রি ০ দেখায়, কিন্তু চাহিদা শূন্য ছিল না। এমন সপ্তাহকে "স্টক নেই" চিহ্নিত করুন যাতে মডেল ভুল কম চাহিদা না শেখে।')]],
    qs: [
     mc(L('Which check asks "is each thing listed once"?', 'কোন যাচাই জিজ্ঞাসা করে "প্রতিটি জিনিস একবারই আছে?"'), [L('Unique', 'অনন্য'), L('Timely', 'সময়োপযোগী'), L('Complete', 'সম্পূর্ণ')], 0, L('Duplicates fail the uniqueness check.', 'ডুপ্লিকেট অনন্যতা যাচাইয়ে ব্যর্থ।')),
     mc(L('2,000 lines, 300 blank dates. Completeness?', '২,০০০ লাইন, ৩০০টি তারিখ ফাঁকা। সম্পূর্ণতা?'), [L('85%', '৮৫%'), L('15%', '১৫%'), L('70%', '৭০%')], 0, L('100% minus 15% missing.', '১০০% - ১৫% অনুপস্থিত।')),
     tf(L('A month with zero sales because of a stockout means demand was zero.', 'স্টক-আউটের কারণে শূন্য বিক্রির মাস মানে চাহিদা শূন্য ছিল।'), false, L('Demand was hidden by lack of stock; mark the week.', 'স্টক না থাকায় চাহিদা ঢাকা পড়েছিল; সপ্তাহটি চিহ্নিত করুন।')),
     tf(L('"kg" in one file and "lb" in another is a consistency problem.', 'এক ফাইলে "kg" আর অন্যে "lb" সামঞ্জস্যের সমস্যা।'), true, L('Units must be the same.', 'একক একই হতে হবে।')),
     fl(L('Stock counts a month old fail the ______ check.', 'এক মাসের পুরনো স্টক গণনা ______ যাচাইয়ে ব্যর্থ।'), ['timely', 'সময়োপযোগী'], L('They are not recent enough.', 'যথেষ্ট নতুন নয়।')),
     fl(L('Two item IDs for one product: merge them to fix the ______ problem.', 'এক পণ্যের দুটি আইটেম ID: ______ সমস্যা ঠিক করতে মেলান।'), ['duplicate', 'duplicates', 'unique', 'uniqueness', 'ডুপ্লিকেট'], L('Duplicates.', 'ডুপ্লিকেট।')),
     mc(L('Why set a quality threshold in advance?', 'আগে থেকে মানের সীমা ঠিক করা হয় কেন?'), [L('So you know when to fix the source before using the data', 'ব্যবহারের আগে কখন উৎস ঠিক করবেন তা জানতে'), L('To slow the project', 'প্রকল্প ধীর করতে'), L('It is a legal rule', 'আইনি নিয়ম')], 0, L('A rule agreed beforehand avoids arguments later.', 'আগে ঠিক করা নিয়ম পরে তর্ক এড়ায়।'))] },
  { t: L('3. From raw records to a usable table', '৩. কাঁচা রেকর্ড থেকে ব্যবহারযোগ্য টেবিল'),
    blocks: [
     ['p', L('Most of the effort in any data project is preparing the table, not building the model. Here is a repeatable recipe.', 'যেকোনো ডেটা প্রকল্পে বেশিরভাগ পরিশ্রম টেবিল প্রস্তুতে যায়, মডেল বানাতে নয়। এখানে একটি পুনরাবৃত্তিযোগ্য রেসিপি।')],
     ['ol', [
       L('Decide the grain: one row per item per week (not per order line).', 'গ্রেইন ঠিক করুন: প্রতি আইটেম প্রতি সপ্তাহে একটি সারি (অর্ডার লাইন প্রতি নয়)।'),
       L('Standardise units: convert to one unit of measure (units, kg, cartons).', 'একক প্রমিত করুন: এক মাপের এককে আনুন (একক, কেজি, কার্টন)।'),
       L('Standardise keys: one item ID, one date format, one currency.', 'চাবি প্রমিত করুন: এক আইটেম ID, এক তারিখ ফরম্যাট, এক মুদ্রা।'),
       L('Remove duplicates and fix obvious typing errors.', 'ডুপ্লিকেট সরান ও স্পষ্ট টাইপের ভুল ঠিক করুন।'),
       L('Handle missing values on purpose: fill, mark or drop, and write down which.', 'অনুপস্থিত মান ইচ্ছাকৃতভাবে সামলান: পূরণ, চিহ্নিত বা বাদ, এবং কোনটি করলেন লিখে রাখুন।'),
       L('Join the sources on the keys.', 'চাবি ধরে উৎসগুলো জুড়ুন।'),
       L('Check: totals before and after must reconcile.', 'যাচাই: আগের ও পরের মোট মিলতে হবে।')]],
     ['ex', L('Worked example: aggregate orders to weekly sales', 'কাজের উদাহরণ: অর্ডারকে সাপ্তাহিক বিক্রিতে সংক্ষেপ'), [
       L('Raw rows for item X1 in week 12: 20 units, 15 units, 5 units on three orders.', 'আইটেম X1-এর সপ্তাহ ১২-এর কাঁচা সারি: তিনটি অর্ডারে ২০, ১৫, ৫ একক।'),
       L('Aggregate by item and week: 20 + 15 + 5 = 40 units for X1, week 12.', 'আইটেম ও সপ্তাহ ধরে সংক্ষেপ: ২০ + ১৫ + ৫ = X1, সপ্তাহ ১২-তে ৪০ একক।'),
       L('Convert a second file that reports cartons: 2 cartons of 12 units = 24 units.', 'কার্টনে দেওয়া দ্বিতীয় ফাইল রূপান্তর: ২ কার্টন × ১২ একক = ২৪ একক।'),
       L('Reconcile: the sum of all weekly rows must equal the sum of all raw order lines. If not, find the gap before going on.', 'মিলান: সব সাপ্তাহিক সারির যোগ সব কাঁচা অর্ডার লাইনের যোগের সমান হতে হবে। না হলে এগোনোর আগে ফাঁক খুঁজুন।')]],
     ['ex', L('Worked example: handling a missing value', 'কাজের উদাহরণ: অনুপস্থিত মান সামলানো'), [
       L('Week 20 has no sales value for item X1 because the system was down.', 'সিস্টেম বন্ধ থাকায় আইটেম X1-এর সপ্তাহ ২০-এর বিক্রির মান নেই।'),
       L('Option A: fill with the average of neighbouring weeks (38 and 42 give 40). Option B: mark as missing and let the method skip it. Option C: drop the week.', 'বিকল্প A: পাশের সপ্তাহের গড় (৩৮ ও ৪২ = ৪০)। বিকল্প B: অনুপস্থিত চিহ্নিত করে পদ্ধতিকে বাদ দিতে দিন। বিকল্প C: সপ্তাহটি বাদ।'),
       L('Pick one, write it in a notes sheet, and use the same rule every time.', 'একটি বাছুন, নোটে লিখুন, এবং প্রতিবার একই নিয়ম ব্যবহার করুন।')]]],
    qs: [
     mc(L('"One row per item per week" is a choice of:', '"প্রতি আইটেম প্রতি সপ্তাহে একটি সারি" কীসের পছন্দ:'), [L('Grain', 'গ্রেইন'), L('Colour', 'রং'), L('Currency', 'মুদ্রা')], 0, L('The grain says what one row means.', 'গ্রেইন বলে একটি সারির অর্থ কী।')),
     mc(L('Orders 20, 15 and 5 units for one item and week. Weekly total?', 'এক আইটেম ও সপ্তাহে অর্ডার ২০, ১৫, ৫ একক। সাপ্তাহিক মোট?'), [L('40', '৪০'), L('20', '২০'), L('35', '৩৫')], 0, L('20 + 15 + 5 = 40.', '২০ + ১৫ + ৫ = ৪০।')),
     tf(L('Totals before and after cleaning should reconcile.', 'পরিষ্কারের আগের ও পরের মোট মেলা উচিত।'), true, L('A mismatch means rows were lost or doubled.', 'না মিললে সারি হারিয়েছে বা দ্বিগুণ হয়েছে।')),
     tf(L('Missing values should be silently ignored.', 'অনুপস্থিত মান নিঃশব্দে উপেক্ষা করা উচিত।'), false, L('Handle them on purpose and write down the rule.', 'ইচ্ছাকৃতভাবে সামলান ও নিয়ম লিখুন।')),
     fl(L('2 cartons of 12 units equal ______ units.', '১২ এককের ২ কার্টন = ______ একক।'), ['24', '২৪'], L('2 x 12 = 24.', '২ × ১২ = ২৪।')),
     fl(L('Neighbouring weeks of 38 and 42 give a fill value of ______.', 'পাশের সপ্তাহ ৩৮ ও ৪২ হলে পূরণের মান ______।'), ['40', '৪০'], L('(38 + 42) / 2 = 40.', '(৩৮ + ৪২) / ২ = ৪০।')),
     mc(L('Which comes first in the recipe?', 'রেসিপিতে প্রথমে কী?'), [L('Decide the grain', 'গ্রেইন ঠিক করা'), L('Train the model', 'মডেল ট্রেনিং'), L('Make the dashboard', 'ড্যাশবোর্ড বানানো')], 0, L('Everything else depends on what one row means.', 'বাকি সব নির্ভর করে একটি সারির অর্থের উপর।'))] },
  { t: L('4. Keeping data safe, fair and well governed', '৪. ডেটা নিরাপদ, ন্যায্য ও সুশাসিত রাখা'),
    blocks: [
     ['p', L('Data about customers, drivers or staff is personal data. Rules differ by country, so this chapter gives principles, not legal advice. Check the law that applies to you.', 'গ্রাহক, চালক বা কর্মীর ডেটা ব্যক্তিগত ডেটা। দেশ ভেদে নিয়ম আলাদা, তাই এই অধ্যায়ে নীতি দেওয়া হলো, আইনি পরামর্শ নয়। আপনার প্রযোজ্য আইন দেখে নিন।')],
     ['h', L('Five working principles', 'পাঁচটি কাজের নীতি')],
     ['ol', [
       L('Collect only what you need. Extra data is extra risk.', 'যতটুকু দরকার ততটুকুই সংগ্রহ করুন। বাড়তি ডেটা মানে বাড়তি ঝুঁকি।'),
       L('Know the purpose before you collect, and use data only for that purpose.', 'সংগ্রহের আগে উদ্দেশ্য জানুন এবং শুধু সেই উদ্দেশ্যে ব্যবহার করুন।'),
       L('Control access: only people who need a table can open it.', 'প্রবেশ নিয়ন্ত্রণ করুন: যাদের দরকার শুধু তারাই টেবিল খুলবে।'),
       L('Keep it only as long as needed, then delete it.', 'যতদিন দরকার ততদিন রাখুন, তারপর মুছুন।'),
       L('Name an owner for every important table, who answers questions and fixes errors.', 'প্রতিটি গুরুত্বপূর্ণ টেবিলের একজন মালিক ঠিক করুন, যিনি প্রশ্নের উত্তর দেন ও ভুল ঠিক করেন।')]],
     ['def', L('Data governance', 'ডেটা গভর্ন্যান্স'), L('The set of roles, rules and routines that decide who may create, change, see and delete data, and who is accountable for its quality.', 'ভূমিকা, নিয়ম ও রুটিনের সমষ্টি, যা ঠিক করে কে ডেটা তৈরি, বদল, দেখা ও মোছার অনুমতি পাবে এবং মানের দায় কার।')],
     ['ex', L('Worked example: should this field be collected?', 'কাজের উদাহরণ: এই ঘর কি সংগ্রহ করা উচিত?'), [
       L('A delivery app asks drivers for a home address. The task is routing deliveries to customers.', 'একটি ডেলিভারি অ্যাপ চালকের কাছে বাসার ঠিকানা চায়। কাজ হলো গ্রাহকের কাছে ডেলিভারির রুট।'),
       L('Is it needed for the purpose? No. The depot location is enough.', 'উদ্দেশ্যের জন্য দরকার? না। ডিপোর অবস্থানই যথেষ্ট।'),
       L('Decision: do not collect the home address. If tracking a vehicle is needed, track it only during working hours and tell the driver.', 'সিদ্ধান্ত: বাসার ঠিকানা সংগ্রহ করবেন না। গাড়ি ট্র্যাক করা দরকার হলে শুধু কাজের সময় করুন এবং চালককে জানান।')]],
     ['note', L('Public references: the NIST AI Risk Management Framework discusses data quality and privacy as part of trustworthy AI. This course does not give legal advice.', 'প্রকাশ্য সূত্র: NIST AI Risk Management Framework বিশ্বাসযোগ্য AI-এর অংশ হিসেবে ডেটার মান ও গোপনীয়তা আলোচনা করে। এই কোর্স আইনি পরামর্শ দেয় না।')]],
    qs: [
     mc(L('Best rule for collecting personal data:', 'ব্যক্তিগত ডেটা সংগ্রহের সেরা নিয়ম:'), [L('Collect only what you need for a stated purpose', 'ঘোষিত উদ্দেশ্যের জন্য যতটুকু দরকার ততটুকু'), L('Collect everything in case', 'যদি লাগে এই ভেবে সব'), L('Collect nothing ever', 'কখনোই কিছু নয়')], 0, L('Extra data is extra risk.', 'বাড়তি ডেটা বাড়তি ঝুঁকি।')),
     mc(L('Who should open a sensitive table?', 'সংবেদনশীল টেবিল কে খুলবে?'), [L('Only people who need it', 'শুধু যাদের দরকার'), L('Everyone in the company', 'কোম্পানির সবাই'), L('Anyone with the link', 'লিংক থাকলে যে কেউ')], 0, L('Control access.', 'প্রবেশ নিয়ন্ত্রণ।')),
     tf(L('Every important table should have a named owner.', 'প্রতিটি গুরুত্বপূর্ণ টেবিলের একজন নির্দিষ্ট মালিক থাকা উচিত।'), true, L('An owner answers questions and fixes errors.', 'মালিক প্রশ্নের উত্তর দেন ও ভুল ঠিক করেন।')),
     tf(L('This course gives legal advice on data protection law.', 'এই কোর্স ডেটা সুরক্ষা আইনে আইনি পরামর্শ দেয়।'), false, L('It gives principles only; check the law that applies to you.', 'শুধু নীতি; আপনার প্রযোজ্য আইন দেখুন।')),
     fl(L('Rules and roles that decide who may change data are called data ______.', 'কে ডেটা বদলাতে পারবে তা ঠিক করা নিয়ম ও ভূমিকাকে বলে ডেটা ______।'), ['governance', 'গভর্ন্যান্স'], L('Data governance.', 'ডেটা গভর্ন্যান্স।')),
     fl(L('Keep data only as ______ as needed.', 'ডেটা রাখুন শুধু যতদিন ______ ততদিন (একটি শব্দ: long)।'), ['long', 'দরকার'], L('Keep it only as long as needed, then delete it.', 'যতদিন দরকার ততদিন, তারপর মুছুন।')),
     mc(L('A delivery app does not need drivers\' home addresses for routing. You should:', 'রুটিংয়ে চালকের বাসার ঠিকানা লাগে না। আপনার উচিত:'), [L('Not collect them', 'সংগ্রহ না করা'), L('Collect and sell them', 'সংগ্রহ করে বিক্রি'), L('Collect and publish them', 'সংগ্রহ করে প্রকাশ')], 0, L('Not needed for the purpose, so do not collect.', 'উদ্দেশ্যের জন্য লাগে না, তাই সংগ্রহ নয়।'))] }
  ],
  reality: L('Reality check: cleaning data is slow, unglamorous and decides most of the result. Plan time for it, write down every rule you apply, and recheck quality when a source or system changes.', 'বাস্তব যাচাই: ডেটা পরিষ্কার ধীর, চমকহীন, কিন্তু ফলের বেশিরভাগ ঠিক করে। এর জন্য সময় রাখুন, প্রতিটি প্রযুক্ত নিয়ম লিখে রাখুন এবং উৎস বা সিস্টেম বদলালে মান আবার দেখুন।'),
  cs: L('Illustrative case (made-up numbers): a retailer finds 4,100 items but only 3,300 real products, because of duplicate IDs from two systems. After merging, forecast error on the merged items falls from 31% to 19% with no change in method. A written owner and a monthly duplicate check keep the gain. The lesson: data fixes often beat model upgrades.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি খুচরা প্রতিষ্ঠান ৪,১০০ আইটেম পায়, অথচ আসল পণ্য ৩,৩০০, কারণ দুই সিস্টেমের ডুপ্লিকেট ID। মেলানোর পর পদ্ধতি না বদলেই মিলানো আইটেমে পূর্বাভাসের ভুল ৩১% থেকে ১৯% নামে। লিখিত মালিক ও মাসিক ডুপ্লিকেট যাচাই লাভ ধরে রাখে। শিক্ষা: ডেটা ঠিক করা প্রায়ই মডেল উন্নয়নের চেয়ে ভালো।'),
  src: [['GS1, Global Trade Item Number (GTIN), read 2026-11-29 (standards body page; we cite the idea only)', 'https://www.gs1.org/standards/id-keys/gtin'], ['UNECE, UN/LOCODE, read 2026-11-29 (UN code for trade and transport locations)', 'https://unece.org/trade/uncefact/unlocode'], ['NIST AI Risk Management Framework, read 2026-11-29', 'https://www.nist.gov/itl/ai-risk-management-framework']]
};

D.m3 = { id: 'm3', n: L('3. Forecasting demand', '৩. চাহিদার পূর্বাভাস'), svg: 'forecast',
  intro: L('Five chapters: what a forecast is, simple methods step by step, measuring error, where machine learning helps, and using forecasts in planning.', 'পাঁচটি অধ্যায়: পূর্বাভাস কী, ধাপে ধাপে সহজ পদ্ধতি, ভুল মাপা, ML কোথায় সাহায্য করে, এবং পরিকল্পনায় পূর্বাভাসের ব্যবহার।'),
  chapters: [
  { t: L('1. What a forecast is and its building blocks', '১. পূর্বাভাস কী ও তার গঠন'),
    blocks: [
     ['p', L('A forecast is an estimate of future demand, such as units that customers will want next week. It is never exact. Its job is to help you decide how much to make, buy and move, before the demand is known.', 'পূর্বাভাস হলো ভবিষ্যৎ চাহিদার অনুমান, যেমন আগামী সপ্তাহে গ্রাহক কত একক চাইবে। এটি কখনো নিখুঁত নয়। এর কাজ চাহিদা জানার আগেই কত বানাবেন, কিনবেন ও সরাবেন তা ঠিক করতে সাহায্য করা।')],
     ['h', L('Demand is not sales', 'চাহিদা আর বিক্রি এক নয়')],
     ['p', L('Sales are what you managed to sell. Demand is what customers wanted. If you ran out of stock, sales understate demand. Good forecasting starts from demand, so adjust for stockouts (module 2).', 'বিক্রি হলো যা আপনি বিক্রি করতে পেরেছেন। চাহিদা হলো যা গ্রাহক চেয়েছিল। স্টক ফুরালে বিক্রি চাহিদাকে কম দেখায়। ভালো পূর্বাভাস চাহিদা থেকে শুরু হয়, তাই স্টক-আউট সমন্বয় করুন (মডিউল ২)।')],
     ['h', L('Four building blocks of a demand pattern', 'চাহিদার প্যাটার্নের চারটি অংশ')],
     ['tbl', [L('Block', 'অংশ'), L('Meaning', 'অর্থ'), L('Example', 'উদাহরণ')], [
       [L('Level', 'স্তর'), L('The typical size of demand', 'চাহিদার সাধারণ আকার'), L('About 100 units a week', 'সপ্তাহে প্রায় ১০০ একক')],
       [L('Trend', 'প্রবণতা'), L('A steady rise or fall', 'স্থির বাড়া বা কমা'), L('Up 2 units every week', 'প্রতি সপ্তাহে ২ একক বাড়ছে')],
       [L('Seasonality', 'মৌসুমিতা'), L('A repeating pattern by week, month or year', 'সপ্তাহ, মাস বা বছর ধরে পুনরাবৃত্ত প্যাটার্ন'), L('Ice cream peaks every summer', 'প্রতি গ্রীষ্মে আইসক্রিমের চূড়া')],
       [L('Noise', 'নয়েজ'), L('Random ups and downs nobody can predict', 'এলোমেলো ওঠানামা যা কেউ অনুমান করতে পারে না'), L('One odd big order', 'হঠাৎ একটি অদ্ভুত বড় অর্ডার')]]],
     ['h', L('Horizon and level of detail', 'সময়সীমা ও বিস্তারের স্তর')],
     ['ul', [
       L('Short horizon (days to weeks): replenishment and transport planning.', 'ছোট সময়সীমা (দিন থেকে সপ্তাহ): পুনর্ভরণ ও পরিবহন পরিকল্পনা।'),
       L('Medium horizon (months): production, purchasing and staffing.', 'মাঝারি সময়সীমা (মাস): উৎপাদন, ক্রয় ও লোকবল।'),
       L('Long horizon (years): capacity, new sites and budgets.', 'দীর্ঘ সময়সীমা (বছর): সক্ষমতা, নতুন সাইট ও বাজেট।'),
       L('Group items (a product family) for a steadier forecast, and split down to items only when you must.', 'আরও স্থির পূর্বাভাসের জন্য আইটেম গুচ্ছ (পণ্য পরিবার) করুন এবং দরকার হলেই আইটেমে ভাঙুন।')]],
     ['ex', L('Worked example: spotting the blocks', 'কাজের উদাহরণ: অংশ চেনা'), [
       L('Weekly sales over 8 weeks: 100, 102, 104, 106, 108, 110, 112, 114.', '৮ সপ্তাহের সাপ্তাহিক বিক্রি: ১০০, ১০২, ১০৪, ১০৬, ১০৮, ১১০, ১১২, ১১৪।'),
       L('Each week is 2 more than the last: a clear upward trend of +2 a week.', 'প্রতি সপ্তাহ আগেরটির চেয়ে ২ বেশি: স্পষ্ট ঊর্ধ্বমুখী প্রবণতা, সপ্তাহে +২।'),
       L('A simple next-week estimate that respects the trend: 114 + 2 = 116, not the flat average of 109.', 'প্রবণতা মানা সহজ আগামী সপ্তাহের অনুমান: ১১৪ + ২ = ১১৬, গড় ১০৯ নয়।')]]],
    qs: [
     mc(L('Sales fell because stock ran out. Sales compared to demand are:', 'স্টক ফুরানোয় বিক্রি কমল। চাহিদার তুলনায় বিক্রি:'), [L('Lower than demand', 'চাহিদার চেয়ে কম'), L('Equal to demand', 'চাহিদার সমান'), L('Higher than demand', 'চাহিদার চেয়ে বেশি')], 0, L('You cannot sell what you do not have.', 'যা নেই তা বিক্রি করা যায় না।')),
     mc(L('A repeating pattern every summer is:', 'প্রতি গ্রীষ্মে পুনরাবৃত্ত প্যাটার্ন হলো:'), [L('Seasonality', 'মৌসুমিতা'), L('Noise', 'নয়েজ'), L('Level', 'স্তর')], 0, L('Seasonality repeats by calendar.', 'মৌসুমিতা ক্যালেন্ডার ধরে ফেরে।')),
     tf(L('A forecast is expected to be exact.', 'পূর্বাভাস নিখুঁত হবে বলে আশা করা হয়।'), false, L('It is an estimate with an error.', 'এটি ভুলসহ অনুমান।')),
     tf(L('Grouping items into a family often gives a steadier forecast.', 'আইটেমকে পরিবারে গুচ্ছ করলে প্রায়ই পূর্বাভাস স্থির হয়।'), true, L('Random ups and downs cancel out in groups.', 'গুচ্ছে এলোমেলো ওঠানামা কাটাকাটি হয়।')),
     fl(L('Sales 100, 102, 104, 106. Trend per week: +______.', 'বিক্রি ১০০, ১০২, ১০৪, ১০৬। সপ্তাহপ্রতি প্রবণতা: +______।'), ['2', '২'], L('Each week adds 2.', 'প্রতি সপ্তাহে ২ বাড়ে।')),
     fl(L('Random ups and downs nobody can predict are called ______.', 'যে এলোমেলো ওঠানামা কেউ অনুমান করতে পারে না তার নাম ______।'), ['noise', 'নয়েজ'], L('Noise.', 'নয়েজ।')),
     mc(L('Which horizon suits daily replenishment?', 'দৈনিক পুনর্ভরণে কোন সময়সীমা মানায়?'), [L('Short, days to weeks', 'ছোট, দিন থেকে সপ্তাহ'), L('Long, years', 'দীর্ঘ, বছর'), L('None', 'কোনোটিই নয়')], 0, L('Short horizon for short decisions.', 'ছোট সিদ্ধান্তে ছোট সময়সীমা।'))] },
  { t: L('2. Simple methods, step by step', '২. সহজ পদ্ধতি, ধাপে ধাপে'),
    blocks: [
     ['p', L('Always start with simple methods. They are cheap, fast, easy to explain and set the bar that any complex model must beat. We write A for actual demand and F for forecast.', 'সবসময় সহজ পদ্ধতি দিয়ে শুরু করুন। এগুলো সস্তা, দ্রুত, ব্যাখ্যা সহজ এবং যেকোনো জটিল মডেলকে এই মান ছাড়াতে হয়। আমরা আসল চাহিদাকে A এবং পূর্বাভাসকে F লিখি।')],
     ['h', L('Method 1: naive', 'পদ্ধতি ১: নেইভ')],
     ['p', L('Forecast = last period\'s actual. If last week sold 120, next week is 120. It is a fair baseline for stable items.', 'পূর্বাভাস = গত সময়ের আসল। গত সপ্তাহে ১২০ বিক্রি হলে আগামী সপ্তাহ ১২০। স্থির আইটেমের জন্য এটি ভালো বেসলাইন।')],
     ['h', L('Method 2: seasonal naive', 'পদ্ধতি ২: সিজনাল নেইভ')],
     ['p', L('Forecast = the actual from the same period last year. If December last year sold 300, forecast 300 for this December (adjust if you know something changed).', 'পূর্বাভাস = গত বছরের একই সময়ের আসল। গত ডিসেম্বরে ৩০০ বিক্রি হলে এই ডিসেম্বরে ৩০০ (কিছু বদলালে সমন্বয় করুন)।')],
     ['h', L('Method 3: moving average', 'পদ্ধতি ৩: মুভিং অ্যাভারেজ')],
     ['ex', L('Worked example: 3-period moving average', 'কাজের উদাহরণ: ৩-সময়ের মুভিং অ্যাভারেজ'), [
       L('Last three months: 100, 120, 110.', 'শেষ তিন মাস: ১০০, ১২০, ১১০।'),
       L('Add them: 100 + 120 + 110 = 330.', 'যোগ: ১০০ + ১২০ + ১১০ = ৩৩০।'),
       L('Divide by 3: 330 / 3 = 110. The forecast for next month is 110.', '৩ দিয়ে ভাগ: ৩৩০ / ৩ = ১১০। আগামী মাসের পূর্বাভাস ১১০।'),
       L('When the next actual arrives (say 130), drop the oldest: (120 + 110 + 130) / 3 = 120.', 'পরের আসল (ধরুন ১৩০) এলে সবচেয়ে পুরনোটি বাদ: (১২০ + ১১০ + ১৩০) / ৩ = ১২০।')]],
     ['p', L('A longer window gives a smoother but slower-reacting forecast. A shorter window reacts faster but follows noise.', 'দীর্ঘ জানালা মসৃণ কিন্তু ধীর প্রতিক্রিয়ার পূর্বাভাস দেয়। ছোট জানালা দ্রুত সাড়া দেয় কিন্তু নয়েজের পিছনে চলে।')],
     ['h', L('Method 4: simple exponential smoothing', 'পদ্ধতি ৪: সিম্পল এক্সপোনেনশিয়াল স্মুদিং')],
     ['def', L('Formula', 'সূত্র'), L('New forecast = alpha x latest actual + (1 - alpha) x old forecast. Alpha is between 0 and 1. A larger alpha reacts faster to recent change.', 'নতুন পূর্বাভাস = আলফা × সর্বশেষ আসল + (১ - আলফা) × পুরনো পূর্বাভাস। আলফা ০ থেকে ১-এর মধ্যে। বড় আলফা সাম্প্রতিক বদলে দ্রুত সাড়া দেয়।')],
     ['ex', L('Worked example: smoothing with alpha 0.3', 'কাজের উদাহরণ: আলফা ০.৩ দিয়ে স্মুদিং'), [
       L('Old forecast for this week: 100. Actual this week: 120. Alpha = 0.3.', 'এই সপ্তাহের পুরনো পূর্বাভাস: ১০০। এই সপ্তাহের আসল: ১২০। আলফা = ০.৩।'),
       L('New forecast = 0.3 x 120 + 0.7 x 100 = 36 + 70 = 106.', 'নতুন পূর্বাভাস = ০.৩ × ১২০ + ০.৭ × ১০০ = ৩৬ + ৭০ = ১০৬।'),
       L('Next week the actual is 110: 0.3 x 110 + 0.7 x 106 = 33 + 74.2 = 107.2.', 'পরের সপ্তাহে আসল ১১০: ০.৩ × ১১০ + ০.৭ × ১০৬ = ৩৩ + ৭৪.২ = ১০৭.২।'),
       L('The forecast moves part of the way toward each new actual, never all the way.', 'পূর্বাভাস প্রতিটি নতুন আসলের দিকে আংশিক সরে, পুরোটা নয়।')]],
     ['note', L('Simple smoothing has no trend or season. For items with strong patterns, use a method that models them (see the free textbook cited at the end of the module).', 'সিম্পল স্মুদিংয়ে প্রবণতা বা মৌসুম নেই। শক্তিশালী প্যাটার্নের আইটেমে সেগুলো মডেল করা পদ্ধতি ব্যবহার করুন (মডিউলের শেষে দেওয়া ফ্রি পাঠ্যবই দেখুন)।')]],
    gen: true,
    qs: [
     mc(L('Months 100, 120, 110. Three-month moving average?', 'মাস ১০০, ১২০, ১১০। তিন মাসের মুভিং অ্যাভারেজ?'), [L('110', '১১০'), L('100', '১০০'), L('330', '৩৩০')], 0, L('330 / 3 = 110.', '৩৩০ / ৩ = ১১০।')),
     mc(L('Old forecast 100, actual 120, alpha 0.3. New forecast?', 'পুরনো পূর্বাভাস ১০০, আসল ১২০, আলফা ০.৩। নতুন পূর্বাভাস?'), [L('106', '১০৬'), L('120', '১২০'), L('110', '১১০')], 0, L('0.3 x 120 + 0.7 x 100 = 106.', '০.৩ × ১২০ + ০.৭ × ১০০ = ১০৬।')),
     tf(L('A larger alpha makes exponential smoothing react faster to recent change.', 'বড় আলফা এক্সপোনেনশিয়াল স্মুদিংকে সাম্প্রতিক বদলে দ্রুত সাড়া দেওয়ায়।'), true, L('More weight goes to the latest actual.', 'সর্বশেষ আসলে বেশি ওজন পড়ে।')),
     tf(L('A longer moving-average window reacts faster than a shorter one.', 'দীর্ঘ মুভিং-অ্যাভারেজ জানালা ছোটটির চেয়ে দ্রুত সাড়া দেয়।'), false, L('Longer is smoother but slower.', 'দীর্ঘ মসৃণ কিন্তু ধীর।')),
     fl(L('Forecast equal to last period\'s actual is the ______ method.', 'গত সময়ের আসলের সমান পূর্বাভাস ______ পদ্ধতি।'), ['naive', 'নেইভ'], L('The naive method.', 'নেইভ পদ্ধতি।')),
     fl(L('Same month last year as this year\'s forecast is called seasonal ______.', 'এ বছরের পূর্বাভাস হিসেবে গত বছরের একই মাসকে বলে সিজনাল ______।'), ['naive', 'নেইভ'], L('Seasonal naive.', 'সিজনাল নেইভ।')),
     mc(L('Why start with simple methods?', 'সহজ পদ্ধতি দিয়ে শুরু কেন?'), [L('They set the bar a complex model must beat', 'এগুলো এমন মান ঠিক করে যা জটিল মডেলকে ছাড়াতে হয়'), L('They are always the most accurate', 'এগুলো সবসময় সবচেয়ে নির্ভুল'), L('They need no data', 'ডেটা লাগে না')], 0, L('A baseline keeps complexity honest.', 'বেসলাইন জটিলতাকে সৎ রাখে।'))] },
  { t: L('3. Measuring forecast error', '৩. পূর্বাভাসের ভুল মাপা'),
    blocks: [
     ['p', L('If you do not measure error you cannot improve a forecast or compare two methods. Use a few measures together, because each shows a different thing.', 'ভুল না মাপলে পূর্বাভাস উন্নত বা দুই পদ্ধতির তুলনা করা যায় না। কয়েকটি মাপ একসাথে ব্যবহার করুন, কারণ প্রতিটি আলাদা কিছু দেখায়।')],
     ['tbl', [L('Measure', 'মাপ'), L('Formula (error e = F - A)', 'সূত্র (ভুল e = F - A)'), L('Tells you', 'যা বলে')], [
       [L('Bias (mean error)', 'বায়াস (গড় ভুল)'), L('Average of e', 'e-এর গড়'), L('Too high (+) or too low (-) on average', 'গড়ে বেশি (+) না কম (-)')],
       [L('MAE', 'MAE'), L('Average of |e|', '|e|-এর গড়'), L('Typical miss in units', 'এককে সাধারণ ভুল')],
       [L('MAPE', 'MAPE'), L('Average of |e| / A x 100', '|e| / A × ১০০-এর গড়'), L('Typical miss in percent', 'শতকরা সাধারণ ভুল')],
       [L('WAPE', 'WAPE'), L('Sum of |e| / sum of A x 100', '|e|-এর যোগ / A-এর যোগ × ১০০'), L('Percent error weighted by volume', 'পরিমাণ অনুযায়ী ওজনযুক্ত শতকরা ভুল')]]],
     ['ex', L('Worked example: four measures on three weeks', 'কাজের উদাহরণ: তিন সপ্তাহে চার মাপ'), [
       L('Actual A: 100, 120, 110. Forecast F: 110, 125, 118.', 'আসল A: ১০০, ১২০, ১১০। পূর্বাভাস F: ১১০, ১২৫, ১১৮।'),
       L('Errors e = F - A: +10, +5, +8. Absolute errors: 10, 5, 8.', 'ভুল e = F - A: +১০, +৫, +৮। অ্যাবসলিউট ভুল: ১০, ৫, ৮।'),
       L('Bias = (10 + 5 + 8) / 3 = 7.67. The forecast runs high on average.', 'বায়াস = (১০ + ৫ + ৮) / ৩ = ৭.৬৭। পূর্বাভাস গড়ে বেশি।'),
       L('MAE = (10 + 5 + 8) / 3 = 7.67 units.', 'MAE = (১০ + ৫ + ৮) / ৩ = ৭.৬৭ একক।'),
       L('Percent errors: 10/100 = 10%, 5/120 = 4.17%, 8/110 = 7.27%. MAPE = (10 + 4.17 + 7.27) / 3 = 7.1%.', 'শতকরা ভুল: ১০/১০০ = ১০%, ৫/১২০ = ৪.১৭%, ৮/১১০ = ৭.২৭%। MAPE = (১০ + ৪.১৭ + ৭.২৭) / ৩ = ৭.১%।'),
       L('WAPE = 23 / 330 x 100 = 7.0%.', 'WAPE = ২৩ / ৩৩০ × ১০০ = ৭.০%।')]],
     ['note', L('Watch out: MAPE is unreliable when actual demand is near zero, because dividing by a tiny number explodes. For slow-moving items use MAE or WAPE.', 'সাবধান: আসল চাহিদা শূন্যের কাছে হলে MAPE নির্ভরযোগ্য নয়, কারণ ছোট সংখ্যায় ভাগ করলে মান ফেটে বড় হয়। ধীরগতির আইটেমে MAE বা WAPE ব্যবহার করুন।')],
     ['h', L('How to use the measures', 'মাপগুলো কীভাবে ব্যবহার করবেন')],
     ['ul', [
       L('Compare your model with the naive baseline on the same hidden weeks.', 'একই গোপন সপ্তাহে আপনার মডেলকে নেইভ বেসলাইনের সাথে তুলনা করুন।'),
       L('A large bias means a systematic fault: fix it first, because it creates steady overstock or stockouts.', 'বড় বায়াস মানে নিয়মিত ত্রুটি: আগে ঠিক করুন, কারণ এটি স্থায়ী অতিরিক্ত স্টক বা স্টক-আউট ঘটায়।'),
       L('Report error by item group, because an average can hide one bad group.', 'আইটেম গ্রুপ ধরে ভুল জানান, কারণ গড় একটি খারাপ গ্রুপ লুকাতে পারে।')]]],
    gen: true,
    qs: [
     mc(L('Actual 120, forecast 108. Absolute percentage error?', 'আসল ১২০, পূর্বাভাস ১০৮। অ্যাবসলিউট পারসেন্টেজ এরর?'), [L('10%', '১০%'), L('11.1%', '১১.১%'), L('12%', '১২%')], 0, L('12 / 120 x 100 = 10%.', '১২ / ১২০ × ১০০ = ১০%।')),
     mc(L('Errors (F - A) of +10, +5, +8 give a bias that is:', '+১০, +৫, +৮ ভুলে বায়াস:'), [L('Positive: forecast too high on average', 'ধনাত্মক: গড়ে পূর্বাভাস বেশি'), L('Negative: forecast too low', 'ঋণাত্মক: পূর্বাভাস কম'), L('Zero', 'শূন্য')], 0, L('All errors are above zero.', 'সব ভুল শূন্যের উপরে।')),
     tf(L('MAPE is reliable when actual demand is close to zero.', 'আসল চাহিদা শূন্যের কাছে হলে MAPE নির্ভরযোগ্য।'), false, L('Dividing by a tiny actual makes the percent explode.', 'ছোট আসলে ভাগ করলে শতকরা ফেটে বড় হয়।')),
     tf(L('A large bias should be fixed first.', 'বড় বায়াস আগে ঠিক করা উচিত।'), true, L('It causes steady overstock or stockouts.', 'এটি স্থায়ী অতিরিক্ত স্টক বা স্টক-আউট ঘটায়।')),
     fl(L('Errors 10, 5, 8: the MAE is about ______ units (one decimal).', 'ভুল ১০, ৫, ৮: MAE প্রায় ______ একক (এক দশমিক)।'), ['7.7', '7.67', '৭.৭', '৭.৬৭'], L('23 / 3 = 7.67.', '২৩ / ৩ = ৭.৬৭।')),
     fl(L('Sum of absolute errors 23, sum of actuals 330: WAPE is about ______ % (nearest whole number).', 'অ্যাবসলিউট ভুলের যোগ ২৩, আসলের যোগ ৩৩০: WAPE প্রায় ______ % (নিকটতম পূর্ণসংখ্যা)।'), ['7', '৭'], L('23 / 330 = 6.97%, about 7%.', '২৩ / ৩৩০ = ৬.৯৭%, প্রায় ৭%।')),
     mc(L('Which measure suits slow-moving items with near-zero demand?', 'প্রায়-শূন্য চাহিদার ধীরগতি আইটেমে কোন মাপ মানায়?'), [L('MAE or WAPE', 'MAE বা WAPE'), L('MAPE', 'MAPE'), L('None', 'কোনোটিই নয়')], 0, L('They avoid dividing by tiny numbers.', 'ছোট সংখ্যায় ভাগ এড়ায়।'))] },
  { t: L('4. Where machine learning helps', '৪. যেখানে মেশিন লার্নিং সাহায্য করে'),
    blocks: [
     ['p', L('Machine learning (ML) is useful when many things drive demand at once and a simple method cannot capture them. It is not a free upgrade: it needs more data, more care and more checking.', 'যখন অনেক কিছু একসাথে চাহিদা চালায় এবং সহজ পদ্ধতি ধরতে পারে না, তখন মেশিন লার্নিং (ML) কাজের। এটি বিনা মূল্যের আপগ্রেড নয়: বেশি ডেটা, বেশি যত্ন ও বেশি যাচাই লাগে।')],
     ['h', L('Typical extra drivers (features)', 'সাধারণ বাড়তি চালিকা (ফিচার)')],
     ['ul', [
       L('Price and promotions, including competitor prices if known.', 'দাম ও প্রমোশন, জানা থাকলে প্রতিযোগীর দামসহ।'),
       L('Calendar: holidays, paydays, school terms, local events.', 'ক্যালেন্ডার: ছুটি, বেতনের দিন, স্কুল সেশন, স্থানীয় অনুষ্ঠান।'),
       L('Weather and other outside signals.', 'আবহাওয়া ও অন্যান্য বাইরের সংকেত।'),
       L('Item details: category, size, launch date, substitutes.', 'আইটেমের বিবরণ: বিভাগ, আকার, লঞ্চের তারিখ, বিকল্প।')]],
     ['h', L('Hard cases ML can help with', 'কঠিন ক্ষেত্র যেখানে ML সাহায্য করতে পারে')],
     ['ul', [
       L('Promotions: demand jumps and then dips after the promotion ends.', 'প্রমোশন: চাহিদা লাফায়, প্রমোশন শেষে কমে যায়।'),
       L('New products with no history: learn from similar products.', 'ইতিহাসহীন নতুন পণ্য: একই ধরনের পণ্য থেকে শেখা।'),
       L('Intermittent demand: many zero weeks and a few spikes. Special methods are needed.', 'বিরতিযুক্ত চাহিদা: অনেক শূন্য সপ্তাহ ও কয়েকটি লাফ। বিশেষ পদ্ধতি লাগে।')]],
     ['h', L('How to adopt ML safely: a 5-step path', 'নিরাপদে ML নেওয়ার ৫ ধাপ')],
     ['ol', [
       L('Record today\'s baseline error (naive and your current method) on hidden weeks.', 'গোপন সপ্তাহে আজকের বেসলাইন ভুল (নেইভ ও বর্তমান পদ্ধতি) লিখে রাখুন।'),
       L('Train the ML model on older data and test on the newest weeks.', 'পুরনো ডেটায় ML মডেল ট্রেনিং দিন, নতুনতম সপ্তাহে পরীক্ষা করুন।'),
       L('Compare by item group. Adopt ML only where the gain is clear.', 'আইটেম গ্রুপ ধরে তুলনা করুন। যেখানে লাভ স্পষ্ট শুধু সেখানেই ML নিন।'),
       L('Run it in parallel for a few cycles. Planners may override it and note why.', 'কয়েক চক্র সমান্তরালে চালান। প্ল্যানাররা বদলাতে পারে ও কারণ লিখে রাখে।'),
       L('Monitor error every month and retrain on a schedule.', 'প্রতি মাসে ভুল নজরে রাখুন ও নির্ধারিত সময়ে আবার প্রশিক্ষণ দিন।')]],
     ['ex', L('Worked example: gain by group (made-up numbers)', 'কাজের উদাহরণ: গ্রুপ ধরে লাভ (বানানো সংখ্যা)'), [
       L('Steady items (90% of items): naive error 12%, ML error 11.5%. The gain is tiny, so keep the simple method.', 'স্থির আইটেম (৯০%): নেইভ ভুল ১২%, ML ভুল ১১.৫%। লাভ সামান্য, তাই সহজ পদ্ধতি রাখুন।'),
       L('Promotion items (10% of items): naive error 40%, ML error 26%. A clear gain, so use ML here.', 'প্রমোশন আইটেম (১০%): নেইভ ভুল ৪০%, ML ভুল ২৬%। স্পষ্ট লাভ, তাই এখানে ML।'),
       L('Result: ML is used on only the 10% where it pays, which keeps cost and risk low.', 'ফল: ML শুধু ১০% জায়গায় যেখানে লাভ, তাই খরচ ও ঝুঁকি কম।')]]],
    qs: [
     mc(L('ML is most useful for forecasting when:', 'পূর্বাভাসে ML সবচেয়ে কাজের যখন:'), [L('Many drivers act at once, such as promotions and holidays', 'প্রমোশন ও ছুটির মতো অনেক চালিকা একসাথে কাজ করে'), L('Demand never changes', 'চাহিদা কখনো বদলায় না'), L('There is no data', 'ডেটা নেই')], 0, L('ML can combine many signals.', 'ML অনেক সংকেত মেলাতে পারে।')),
     mc(L('Before adopting ML you should first record:', 'ML নেওয়ার আগে প্রথমে লিখে রাখুন:'), [L('The baseline error on hidden weeks', 'গোপন সপ্তাহে বেসলাইন ভুল'), L('The vendor\'s brochure', 'বিক্রেতার ব্রোশিওর'), L('Nothing', 'কিছু না')], 0, L('You need something to beat.', 'ছাড়ানোর মতো একটি মান লাগে।')),
     tf(L('ML should be adopted for every item, whatever the gain.', 'লাভ যাই হোক, প্রতিটি আইটেমে ML নেওয়া উচিত।'), false, L('Adopt it only where the gain is clear.', 'শুধু যেখানে লাভ স্পষ্ট।')),
     tf(L('Planners may override an ML forecast and should note why.', 'প্ল্যানাররা ML পূর্বাভাস বদলাতে পারে এবং কারণ লিখে রাখা উচিত।'), true, L('Human review with a recorded reason.', 'কারণসহ মানুষের পর্যালোচনা।')),
     fl(L('Many zero weeks and a few spikes is called ______ demand.', 'অনেক শূন্য সপ্তাহ ও কয়েকটি লাফকে বলে ______ চাহিদা।'), ['intermittent', 'বিরতিযুক্ত'], L('Intermittent demand.', 'বিরতিযুক্ত চাহিদা।')),
     fl(L('Naive error 40%, ML error 26%: the gain is ______ percentage points.', 'নেইভ ভুল ৪০%, ML ভুল ২৬%: লাভ ______ শতাংশ পয়েন্ট।'), ['14', '১৪'], L('40 - 26 = 14.', '৪০ - ২৬ = ১৪।')),
     mc(L('Where did ML pay in the worked example?', 'কাজের উদাহরণে ML কোথায় লাভজনক ছিল?'), [L('Promotion items', 'প্রমোশন আইটেম'), L('Steady items', 'স্থির আইটেম'), L('Nowhere', 'কোথাও নয়')], 0, L('Error fell from 40% to 26%.', 'ভুল ৪০% থেকে ২৬% হয়েছে।'))] },
  { t: L('5. Using forecasts in planning', '৫. পরিকল্পনায় পূর্বাভাসের ব্যবহার'),
    blocks: [
     ['p', L('A forecast only matters if it changes a decision. This chapter links the number to action.', 'পূর্বাভাস তখনই গুরুত্বপূর্ণ যখন তা সিদ্ধান্ত বদলায়। এই অধ্যায় সংখ্যাকে কাজের সাথে জোড়ে।')],
     ['h', L('A range, not a single number', 'একক সংখ্যা নয়, একটি পরিসর')],
     ['p', L('Give a range: "about 100, likely between 85 and 115". Plan stock and capacity for the range, and set safety stock from the error (module 4).', 'পরিসর দিন: "প্রায় ১০০, সম্ভবত ৮৫ থেকে ১১৫"। পরিসর ধরে স্টক ও সক্ষমতা পরিকল্পনা করুন এবং ভুল থেকে সেফটি স্টক ঠিক করুন (মডিউল ৪)।')],
     ['h', L('The monthly planning loop', 'মাসিক পরিকল্পনার চক্র')],
     ['ol', [
       L('Update data and the statistical forecast.', 'ডেটা ও পরিসংখ্যানগত পূর্বাভাস হালনাগাদ করুন।'),
       L('Sales and marketing add known events (promotions, new customers, lost customers).', 'সেলস ও মার্কেটিং জানা ঘটনা যোগ করে (প্রমোশন, নতুন গ্রাহক, হারানো গ্রাহক)।'),
       L('Supply checks whether capacity and suppliers can deliver.', 'সাপ্লাই যাচাই করে সক্ষমতা ও সরবরাহকারী দিতে পারবে কিনা।'),
       L('Agree one plan, and record who changed what and why.', 'একটি পরিকল্পনায় একমত হন এবং কে কী কেন বদলেছে লিখে রাখুন।'),
       L('Review last month\'s error and learn from it.', 'গত মাসের ভুল পর্যালোচনা করে শিখুন।')]],
     ['p', L('Be careful with manual adjustments. A manual change helps when it adds real information, such as a confirmed promotion. It hurts when it is wishful thinking. Track forecast value added: did the change make the error smaller?', 'হাতে করা সমন্বয়ে সাবধান। যখন সত্যিকারের তথ্য যোগ হয়, যেমন নিশ্চিত প্রমোশন, তখন তা সাহায্য করে। ইচ্ছাপূরণ হলে ক্ষতি করে। মাপুন: পরিবর্তনে কি ভুল কমেছে?')],
     ['ex', L('Worked example: forecast value added', 'কাজের উদাহরণ: পূর্বাভাসে যোগ হওয়া মূল্য'), [
       L('Statistical forecast for 4 weeks: 100 each week. Sales adds a promotion and raises week 3 to 160.', 'চার সপ্তাহের পরিসংখ্যানগত পূর্বাভাস: প্রতি সপ্তাহ ১০০। সেলস প্রমোশন যোগ করে সপ্তাহ ৩ ১৬০ করে।'),
       L('Actual week 3 was 150. Statistical error = 50. Adjusted error = 10.', 'সপ্তাহ ৩-এর আসল ১৫০। পরিসংখ্যানগত ভুল = ৫০। সমন্বিত ভুল = ১০।'),
       L('The adjustment added value: it cut the error by 40 units. Keep a record, and trust adjustments that keep doing this.', 'সমন্বয় মূল্য যোগ করেছে: ভুল ৪০ একক কমেছে। রেকর্ড রাখুন, যে সমন্বয় বারবার এমন করে তাতে আস্থা রাখুন।')]]],
    qs: [
     mc(L('A better way to present a forecast is:', 'পূর্বাভাস উপস্থাপনের ভালো উপায়:'), [L('A range such as 85 to 115', '৮৫ থেকে ১১৫-এর মতো পরিসর'), L('A single exact number only', 'শুধু একটি সুনির্দিষ্ট সংখ্যা'), L('No number', 'কোনো সংখ্যা নয়')], 0, L('A range reflects real uncertainty.', 'পরিসর প্রকৃত অনিশ্চয়তা দেখায়।')),
     mc(L('Statistical error 50, adjusted error 10. The adjustment cut error by:', 'পরিসংখ্যানগত ভুল ৫০, সমন্বিত ভুল ১০। সমন্বয় ভুল কমিয়েছে:'), [L('40 units', '৪০ একক'), L('10 units', '১০ একক'), L('50 units', '৫০ একক')], 0, L('50 - 10 = 40.', '৫০ - ১০ = ৪০।')),
     tf(L('Every manual adjustment improves a forecast.', 'প্রতিটি হাতে করা সমন্বয় পূর্বাভাস উন্নত করে।'), false, L('Wishful changes can hurt; measure forecast value added.', 'ইচ্ছাপূরণ ক্ষতি করতে পারে; যোগ হওয়া মূল্য মাপুন।')),
     tf(L('Record who changed a forecast and why.', 'কে কেন পূর্বাভাস বদলেছে তা লিখে রাখুন।'), true, L('It lets you learn which changes help.', 'এতে কোন বদল সাহায্য করে তা শেখা যায়।')),
     fl(L('A confirmed promotion is an example of real ______ added to a forecast.', 'নিশ্চিত প্রমোশন পূর্বাভাসে যোগ হওয়া সত্যিকারের ______-এর উদাহরণ।'), ['information', 'তথ্য'], L('It adds information the statistics do not have.', 'এটি এমন তথ্য যোগ করে যা পরিসংখ্যানে নেই।')),
     fl(L('Last step of the planning loop: review last month\'s ______.', 'পরিকল্পনা চক্রের শেষ ধাপ: গত মাসের ______ পর্যালোচনা।'), ['error', 'ভুল'], L('Learn from the error.', 'ভুল থেকে শিখুন।')),
     mc(L('Who checks whether capacity and suppliers can deliver the plan?', 'সক্ষমতা ও সরবরাহকারী পরিকল্পনা দিতে পারবে কিনা কে যাচাই করে?'), [L('Supply', 'সাপ্লাই'), L('The customer', 'গ্রাহক'), L('Nobody', 'কেউ না')], 0, L('Supply checks feasibility.', 'সাপ্লাই সম্ভাব্যতা যাচাই করে।'))] }
  ],
  reality: L('Reality check: no method predicts a shock with no history. Keep spare capacity or safety stock for surprises, measure error every month, and do not let a better-looking chart replace a better decision.', 'বাস্তব যাচাই: ইতিহাসহীন ধাক্কা কোনো পদ্ধতি অনুমান করতে পারে না। চমকের জন্য বাড়তি সক্ষমতা বা সেফটি স্টক রাখুন, প্রতি মাসে ভুল মাপুন, এবং ভালো দেখতে চার্টকে ভালো সিদ্ধান্তের বিকল্প হতে দেবেন না।'),
  cs: L('Illustrative case (made-up numbers): a chain forecasts 5,000 shop-product pairs weekly. A simple average works for most items. A trained model gives a clear gain only for the 10% of items with promotions and holidays. The team uses the model there, keeps the simple method elsewhere, and tracks error by group every month. After a quarter the overall error falls from 24% to 19% and planning time falls too.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি চেইন সাপ্তাহিক ৫,০০০ দোকান-পণ্য জোড়ার পূর্বাভাস দেয়। বেশিরভাগ আইটেমে সাধারণ গড়ই চলে। প্রশিক্ষিত মডেল শুধু প্রমোশন ও ছুটির ১০% আইটেমে স্পষ্ট লাভ দেয়। টিম সেখানে মডেল, অন্যত্র সহজ পদ্ধতি ব্যবহার করে ও প্রতি মাসে গ্রুপ ধরে ভুল মাপে। এক ত্রৈমাসিক পর মোট ভুল ২৪% থেকে ১৯% হয় এবং পরিকল্পনার সময়ও কমে।'),
  src: [['Hyndman and Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (free online; licence CC BY-NC-SA 4.0; reference only, our text is original), read 2026-11-29', 'https://otexts.com/fpp3/toolbox.html'], ['Introduction to Supply Chain Management, open textbook, University of Arkansas Pressbooks (CC BY-NC 4.0; reference only), read 2026-11-29', 'https://uark.pressbooks.pub/210h3scmtbbultra25/'], ['MIT OpenCourseWare 15.762J Supply Chain Planning (CC BY-NC-SA; reference only, nothing copied), read 2026-11-29', 'https://ocw.mit.edu/courses/15-762j-supply-chain-planning-spring-2011/']]
};
})();
