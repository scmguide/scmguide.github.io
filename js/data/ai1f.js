/* AI-Driven Supply Chain: deep chapters for module 4. Original wording. Bangla is our own translation and may contain mistakes. */
'use strict';
(function () {
const L = (en, bn) => ({ en, bn });
const D = window.AIDEEP = window.AIDEEP || {};
const mc = (q, o, a, why) => ({ k: 'mcq', q, o, a, why });
const tf = (q, a, why) => ({ k: 'tf', q, a, why });
const fl = (q, a, why) => ({ k: 'fill', q, a, why });

D.m4 = { id: 'm4', n: L('4. Inventory with analytics', '৪. অ্যানালিটিক্সসহ ইনভেন্টরি'), svg: 'saw',
  intro: L('Five chapters: why stock costs money, reorder point and safety stock, order quantity (EOQ), ABC and XYZ classes, and where analytics adds value.', 'পাঁচটি অধ্যায়: স্টকে কেন টাকা লাগে, রিঅর্ডার পয়েন্ট ও সেফটি স্টক, অর্ডারের পরিমাণ (EOQ), ABC ও XYZ শ্রেণি, এবং অ্যানালিটিক্স কোথায় মূল্য যোগ করে।'),
  chapters: [
  { t: L('1. Why inventory exists and what it costs', '১. ইনভেন্টরি কেন থাকে ও তার খরচ কী'),
    blocks: [
     ['p', L('Inventory is a buffer between supply and demand. Too little causes stockouts and lost sales. Too much ties up cash and risks damage and obsolescence. Inventory management is the search for the right balance.', 'ইনভেন্টরি সরবরাহ ও চাহিদার মাঝে একটি বাফার। খুব কম হলে স্টক-আউট ও বিক্রি হারায়। খুব বেশি হলে নগদ আটকে যায় এবং নষ্ট বা অচল হওয়ার ঝুঁকি। ইনভেন্টরি ব্যবস্থাপনা হলো সঠিক ভারসাম্য খোঁজা।')],
     ['h', L('Four reasons to hold stock', 'স্টক রাখার চারটি কারণ')],
     ['ul', [
       L('Cycle stock: you order in batches, so stock rises and falls between orders.', 'সাইকেল স্টক: ব্যাচে অর্ডার হয়, তাই অর্ডারের মাঝে স্টক বাড়ে-কমে।'),
       L('Safety stock: protection against demand and lead-time surprises.', 'সেফটি স্টক: চাহিদা ও লিড টাইমের চমকের বিরুদ্ধে সুরক্ষা।'),
       L('Pipeline stock: goods in transit, already paid for but not yet usable.', 'পাইপলাইন স্টক: পথে থাকা পণ্য, দাম দেওয়া কিন্তু এখনও ব্যবহারের অযোগ্য।'),
       L('Anticipation stock: built up before a known peak such as a festival.', 'প্রত্যাশা স্টক: উৎসবের মতো জানা চূড়ার আগে জমানো।')]],
     ['h', L('The costs', 'খরচগুলো')],
     ['tbl', [L('Cost', 'খরচ'), L('What it includes', 'কী অন্তর্ভুক্ত')], [
       [L('Holding cost', 'হোল্ডিং খরচ'), L('Cost of money tied up, storage space, insurance, handling, damage and obsolescence', 'আটকে থাকা টাকার খরচ, জায়গা, বীমা, হ্যান্ডলিং, ক্ষতি ও অচল হওয়া')],
       [L('Ordering cost', 'অর্ডারিং খরচ'), L('Cost of placing and receiving one order, whatever its size', 'একটি অর্ডার দেওয়া ও গ্রহণের খরচ, আকার যাই হোক')],
       [L('Shortage cost', 'ঘাটতির খরচ'), L('Lost sales, rush shipping, unhappy customers, line stoppages', 'হারানো বিক্রি, জরুরি পরিবহন, অসন্তুষ্ট গ্রাহক, লাইন বন্ধ')]]],
     ['h', L('Two simple health measures', 'দুটি সহজ স্বাস্থ্য মাপ')],
     ['def', L('Inventory turns', 'ইনভেন্টরি টার্নস'), L('Cost of goods sold in a year divided by average inventory value. Higher turns mean stock sells faster.', 'এক বছরের বিক্রীত পণ্যের খরচ ÷ গড় ইনভেন্টরি মূল্য। বেশি টার্ন মানে স্টক দ্রুত বিক্রি হয়।')],
     ['def', L('Days of inventory', 'ইনভেন্টরির দিন'), L('365 divided by turns. It shows how many days of sales you hold.', '৩৬৫ ÷ টার্নস। কত দিনের বিক্রি রেখেছেন তা দেখায়।')],
     ['ex', L('Worked example: turns and days', 'কাজের উদাহরণ: টার্নস ও দিন'), [
       L('Cost of goods sold in a year: 600,000. Average inventory value: 100,000.', 'এক বছরের বিক্রীত পণ্যের খরচ: ৬,০০,০০০। গড় ইনভেন্টরি মূল্য: ১,০০,০০০।'),
       L('Turns = 600,000 / 100,000 = 6.', 'টার্নস = ৬,০০,০০০ / ১,০০,০০০ = ৬।'),
       L('Days of inventory = 365 / 6 = 60.8, about 61 days.', 'ইনভেন্টরির দিন = ৩৬৫ / ৬ = ৬০.৮, প্রায় ৬১ দিন।'),
       L('If average inventory falls to 80,000 with the same sales, turns = 7.5 and days = 49. The business frees 20,000 of cash.', 'একই বিক্রিতে গড় ইনভেন্টরি ৮০,০০০ হলে টার্নস = ৭.৫ ও দিন = ৪৯। ব্যবসা ২০,০০০ নগদ মুক্ত করে।')]],
     ['ex', L('Worked example: yearly holding cost per unit', 'কাজের উদাহরণ: প্রতি এককে বার্ষিক হোল্ডিং খরচ'), [
       L('An item costs 100 to buy. The firm\'s holding rate is 20% a year (an assumption each firm must set for itself).', 'একটি আইটেমের দাম ১০০। প্রতিষ্ঠানের হোল্ডিং হার বছরে ২০% (প্রতিটি প্রতিষ্ঠানকে নিজের ধরে নিতে হয়)।'),
       L('Holding cost per unit per year = 100 x 20% = 20.', 'প্রতি একক বছরে হোল্ডিং খরচ = ১০০ × ২০% = ২০।'),
       L('Keeping 50 units on average for a year costs 50 x 20 = 1,000.', 'গড়ে ৫০ একক এক বছর রাখলে খরচ ৫০ × ২০ = ১,০০০।')]]],
    qs: [
     mc(L('Goods in transit, paid for but not yet usable, are:', 'পথে থাকা পণ্য, দাম দেওয়া কিন্তু ব্যবহারের অযোগ্য:'), [L('Pipeline stock', 'পাইপলাইন স্টক'), L('Safety stock', 'সেফটি স্টক'), L('Cycle stock', 'সাইকেল স্টক')], 0, L('Pipeline stock is in transit.', 'পাইপলাইন স্টক পথে থাকে।')),
     mc(L('COGS 600,000, average inventory 100,000. Turns?', 'COGS ৬,০০,০০০, গড় ইনভেন্টরি ১,০০,০০০। টার্নস?'), [L('6', '৬'), L('600', '৬০০'), L('0.17', '০.১৭')], 0, L('600,000 / 100,000 = 6.', '৬,০০,০০০ / ১,০০,০০০ = ৬।')),
     tf(L('Higher inventory turns mean stock sells faster.', 'বেশি ইনভেন্টরি টার্নস মানে স্টক দ্রুত বিক্রি হয়।'), true, L('More turns per year, less time on the shelf.', 'বছরে বেশি টার্ন, তাকে কম সময়।')),
     tf(L('Ordering cost depends on the size of the order.', 'অর্ডারিং খরচ অর্ডারের আকারের উপর নির্ভর করে।'), false, L('It is the cost of placing and receiving one order, whatever its size.', 'এটি একটি অর্ডার দেওয়া ও গ্রহণের খরচ, আকার যাই হোক।')),
     fl(L('Turns 6: days of inventory = 365 / 6, about ______ days (whole number).', 'টার্নস ৬: ইনভেন্টরির দিন = ৩৬৫ / ৬, প্রায় ______ দিন (পূর্ণসংখ্যা)।'), ['61', '৬১'], L('365 / 6 = 60.8.', '৩৬৫ / ৬ = ৬০.৮।')),
     fl(L('Unit cost 100, holding rate 20%: holding cost per unit per year = ______.', 'একক দাম ১০০, হোল্ডিং হার ২০%: প্রতি একক বছরে হোল্ডিং খরচ = ______।'), ['20', '২০'], L('100 x 0.20 = 20.', '১০০ × ০.২০ = ২০।')),
     mc(L('Stock built up before a festival is:', 'উৎসবের আগে জমানো স্টক:'), [L('Anticipation stock', 'প্রত্যাশা স্টক'), L('Pipeline stock', 'পাইপলাইন স্টক'), L('Obsolete stock', 'অচল স্টক')], 0, L('Built ahead of a known peak.', 'জানা চূড়ার আগে তৈরি।'))] },
  { t: L('2. Reorder point and safety stock, step by step', '২. রিঅর্ডার পয়েন্ট ও সেফটি স্টক, ধাপে ধাপে'),
    blocks: [
     ['p', L('A reorder point (ROP) policy says: when stock on hand plus on order falls to the ROP, place a new order. The ROP must cover demand during the lead time, plus a safety margin.', 'রিঅর্ডার পয়েন্ট (ROP) নীতি বলে: হাতে থাকা ও অর্ডার-করা স্টক ROP-তে নামলে নতুন অর্ডার দিন। ROP-কে লিড টাইমের চাহিদা এবং একটি নিরাপত্তা সীমা ঢাকতে হবে।')],
     ['def', L('Lead time', 'লিড টাইম'), L('The time from placing an order to having the goods ready to sell or use.', 'অর্ডার দেওয়া থেকে পণ্য বিক্রি বা ব্যবহারের জন্য প্রস্তুত হওয়া পর্যন্ত সময়।')],
     ['h', L('Step 1: the simple version (no uncertainty)', 'ধাপ ১: সহজ সংস্করণ (অনিশ্চয়তা ছাড়া)')],
     ['p', L('ROP = average daily demand x lead time in days. If demand is 20 a day and lead time is 9 days, ROP = 180.', 'ROP = গড় দৈনিক চাহিদা × লিড টাইম (দিন)। দৈনিক চাহিদা ২০ ও লিড টাইম ৯ দিন হলে ROP = ১৮০।')],
     ['h', L('Step 2: add safety stock', 'ধাপ ২: সেফটি স্টক যোগ')],
     ['def', L('Safety stock formula (teaching version)', 'সেফটি স্টক সূত্র (শেখার সংস্করণ)'), L('Safety stock = z x standard deviation of daily demand x square root of lead time in days. z comes from the service level you choose: about 1.28 for 90%, 1.65 for 95%, 1.96 for 97.5%, 2.33 for 99%. It assumes demand is roughly normal and lead time is fixed.', 'সেফটি স্টক = z × দৈনিক চাহিদার স্ট্যান্ডার্ড ডেভিয়েশন × লিড টাইমের (দিন) বর্গমূল। z আপনার বাছা সার্ভিস লেভেল থেকে আসে: ৯০%-এ প্রায় ১.২৮, ৯৫%-এ ১.৬৫, ৯৭.৫%-এ ১.৯৬, ৯৯%-এ ২.৩৩। ধরা হয় চাহিদা মোটামুটি স্বাভাবিক বণ্টনের এবং লিড টাইম স্থির।')],
     ['ex', L('Worked example: reorder point with safety stock', 'কাজের উদাহরণ: সেফটি স্টকসহ রিঅর্ডার পয়েন্ট'), [
       L('Average demand 20 a day, standard deviation 6 a day, lead time 9 days, service level 95% so z = 1.65.', 'গড় চাহিদা দিনে ২০, স্ট্যান্ডার্ড ডেভিয়েশন দিনে ৬, লিড টাইম ৯ দিন, সার্ভিস লেভেল ৯৫% তাই z = ১.৬৫।'),
       L('Square root of 9 = 3.', '৯-এর বর্গমূল = ৩।'),
       L('Safety stock = 1.65 x 6 x 3 = 29.7, about 30 units.', 'সেফটি স্টক = ১.৬৫ × ৬ × ৩ = ২৯.৭, প্রায় ৩০ একক।'),
       L('Demand during lead time = 20 x 9 = 180.', 'লিড টাইমের চাহিদা = ২০ × ৯ = ১৮০।'),
       L('ROP = 180 + 30 = 210. Order when stock on hand plus on order reaches 210.', 'ROP = ১৮০ + ৩০ = ২১০। হাতে ও অর্ডারে স্টক ২১০-এ পৌঁছালে অর্ডার দিন।')]],
     ['ex', L('Worked example: what a longer lead time does', 'কাজের উদাহরণ: দীর্ঘ লিড টাইমের প্রভাব'), [
       L('Same item, but the supplier now takes 16 days. Square root of 16 = 4.', 'একই আইটেম, কিন্তু সরবরাহকারী এখন ১৬ দিন নেয়। ১৬-এর বর্গমূল = ৪।'),
       L('Safety stock = 1.65 x 6 x 4 = 39.6, about 40. Lead-time demand = 20 x 16 = 320. ROP = 360.', 'সেফটি স্টক = ১.৬৫ × ৬ × ৪ = ৩৯.৬, প্রায় ৪০। লিড টাইমের চাহিদা = ২০ × ১৬ = ৩২০। ROP = ৩৬০।'),
       L('A slower supplier raises the ROP from 210 to 360, so more cash is tied up. This is the cost of long lead times.', 'ধীর সরবরাহকারী ROP ২১০ থেকে ৩৬০ করে, তাই বেশি নগদ আটকে। এটাই দীর্ঘ লিড টাইমের খরচ।')]],
     ['note', L('Limits: the formula assumes steady demand and reliable lead time. Check against real stockouts, and use your own measured demand and lead-time variation, not guesses.', 'সীমা: সূত্র ধরে নেয় স্থির চাহিদা ও নির্ভরযোগ্য লিড টাইম। বাস্তব স্টক-আউটের সাথে মিলিয়ে দেখুন, এবং অনুমান নয়, নিজের মাপা চাহিদা ও লিড টাইমের ওঠানামা ব্যবহার করুন।')]],
    gen: true,
    qs: [
     mc(L('Demand 20 a day, lead time 9 days, safety stock 30. Reorder point?', 'দৈনিক চাহিদা ২০, লিড টাইম ৯ দিন, সেফটি স্টক ৩০। রিঅর্ডার পয়েন্ট?'), [L('210', '২১০'), L('180', '১৮০'), L('150', '১৫০')], 0, L('20 x 9 + 30 = 210.', '২০ × ৯ + ৩০ = ২১০।')),
     mc(L('z = 1.65, standard deviation 6, lead time 9 days. Safety stock is about:', 'z = ১.৬৫, স্ট্যান্ডার্ড ডেভিয়েশন ৬, লিড টাইম ৯ দিন। সেফটি স্টক প্রায়:'), [L('30', '৩০'), L('89', '৮৯'), L('10', '১০')], 0, L('1.65 x 6 x 3 = 29.7.', '১.৬৫ × ৬ × ৩ = ২৯.৭।')),
     tf(L('A longer lead time raises both safety stock and the reorder point.', 'দীর্ঘ লিড টাইম সেফটি স্টক ও রিঅর্ডার পয়েন্ট দুটোই বাড়ায়।'), true, L('More days to cover, with more uncertainty.', 'ঢাকার দিন বেশি, অনিশ্চয়তাও বেশি।')),
     tf(L('The safety stock formula works well even when demand is wildly unstable.', 'চাহিদা অতি অস্থির হলেও সেফটি স্টক সূত্র ভালো কাজ করে।'), false, L('It assumes roughly steady, normal demand.', 'এটি মোটামুটি স্থির, স্বাভাবিক চাহিদা ধরে।')),
     fl(L('Demand 15 a day, lead time 6 days, no safety stock: reorder point = ______.', 'দৈনিক চাহিদা ১৫, লিড টাইম ৬ দিন, সেফটি স্টক নেই: রিঅর্ডার পয়েন্ট = ______।'), ['90', '৯০'], L('15 x 6 = 90.', '১৫ × ৬ = ৯০।')),
     fl(L('A 95% service level uses z = ______.', '৯৫% সার্ভিস লেভেলে z = ______।'), ['1.65', '১.৬৫', '1.645'], L('About 1.65.', 'প্রায় ১.৬৫।')),
     mc(L('Safety stock exists to protect against:', 'সেফটি স্টক কীসের বিরুদ্ধে সুরক্ষা:'), [L('Demand and lead-time surprises', 'চাহিদা ও লিড টাইমের চমক'), L('Tax changes', 'কর পরিবর্তন'), L('Staff holidays only', 'শুধু কর্মীর ছুটি')], 0, L('It is a buffer for variation.', 'এটি ওঠানামার বাফার।'))] },
  { t: L('3. How much to order: the EOQ model', '৩. কত অর্ডার করবেন: EOQ মডেল'),
    blocks: [
     ['p', L('The economic order quantity (EOQ) balances two opposite costs: ordering often costs more in order fees, ordering rarely costs more in holding. The EOQ is the order size where the two are equal and the total is lowest.', 'ইকোনমিক অর্ডার কোয়ান্টিটি (EOQ) দুটি বিপরীত খরচ ভারসাম্যে আনে: ঘন ঘন অর্ডারে অর্ডার ফি বেশি, কম অর্ডারে হোল্ডিং বেশি। EOQ হলো সেই অর্ডার আকার যেখানে দুটি সমান ও মোট সবচেয়ে কম।')],
     ['def', L('EOQ formula', 'EOQ সূত্র'), L('EOQ = square root of (2 x D x S / H). D is yearly demand in units, S is cost per order, H is holding cost per unit per year.', 'EOQ = (২ × D × S / H)-এর বর্গমূল। D বার্ষিক চাহিদা (একক), S প্রতি অর্ডারের খরচ, H প্রতি একক বছরে হোল্ডিং খরচ।')],
     ['ex', L('Worked example: compute the EOQ', 'কাজের উদাহরণ: EOQ হিসাব'), [
       L('D = 12,000 units a year. S = 50 per order. H = 3 per unit per year.', 'D = বছরে ১২,০০০ একক। S = প্রতি অর্ডারে ৫০। H = প্রতি একক বছরে ৩।'),
       L('2 x 12,000 x 50 = 1,200,000. Divide by H: 1,200,000 / 3 = 400,000.', '২ × ১২,০০০ × ৫০ = ১২,০০,০০০। H দিয়ে ভাগ: ১২,০০,০০০ / ৩ = ৪,০০,০০০।'),
       L('Square root of 400,000 = 632.5. Order about 632 units.', '৪,০০,০০০-এর বর্গমূল = ৬৩২.৫। প্রায় ৬৩২ একক অর্ডার করুন।'),
       L('Orders per year = 12,000 / 632 = 19. That is about one order every 2.7 weeks.', 'বছরে অর্ডার = ১২,০০০ / ৬৩২ = ১৯। প্রায় প্রতি ২.৭ সপ্তাহে একটি।')]],
     ['ex', L('Worked example: check the total cost', 'কাজের উদাহরণ: মোট খরচ যাচাই'), [
       L('Total yearly cost = ordering cost + holding cost = (D / Q) x S + (Q / 2) x H.', 'মোট বার্ষিক খরচ = অর্ডারিং খরচ + হোল্ডিং খরচ = (D / Q) × S + (Q / ২) × H।'),
       L('At Q = 632: (12,000 / 632) x 50 = 949, and (632 / 2) x 3 = 948. Total = 1,897.', 'Q = ৬৩২-এ: (১২,০০০ / ৬৩২) × ৫০ = ৯৪৯, এবং (৬৩২ / ২) × ৩ = ৯৪৮। মোট = ১,৮৯৭।'),
       L('At Q = 300: 40 orders x 50 = 2,000, plus 150 x 3 = 450. Total = 2,450.', 'Q = ৩০০-এ: ৪০ অর্ডার × ৫০ = ২,০০০, সঙ্গে ১৫০ × ৩ = ৪৫০। মোট = ২,৪৫০।'),
       L('At Q = 1,200: 10 orders x 50 = 500, plus 600 x 3 = 1,800. Total = 2,300.', 'Q = ১,২০০-এ: ১০ অর্ডার × ৫০ = ৫০০, সঙ্গে ৬০০ × ৩ = ১,৮০০। মোট = ২,৩০০।'),
       L('The EOQ gives the lowest total, and the two parts are nearly equal there (949 and 948).', 'EOQ সবচেয়ে কম মোট দেয়, আর সেখানে দুই অংশ প্রায় সমান (৯৪৯ ও ৯৪৮)।')]],
     ['h', L('When EOQ needs care', 'কখন EOQ-তে সতর্কতা লাগে')],
     ['ul', [
       L('Real order sizes are limited by pack size, pallet size and supplier minimums. Round to the nearest practical quantity.', 'আসল অর্ডার আকার প্যাক, প্যালেট ও সরবরাহকারীর ন্যূনতমে সীমিত। নিকটতম ব্যবহারিক পরিমাণে গোল করুন।'),
       L('It assumes steady demand and fixed costs. Quantity discounts, perishable goods and uneven demand need a different approach.', 'এটি স্থির চাহিদা ও নির্দিষ্ট খরচ ধরে। পরিমাণ ছাড়, পচনশীল পণ্য ও অসম চাহিদায় ভিন্ন পদ্ধতি লাগে।'),
       L('The total cost curve is flat near the EOQ, so a small rounding does little harm.', 'EOQ-এর কাছে মোট খরচের রেখা সমতল, তাই সামান্য গোল করায় ক্ষতি কম।')]]],
    qs: [
     mc(L('D = 12,000, S = 50, H = 3. EOQ is about:', 'D = ১২,০০০, S = ৫০, H = ৩। EOQ প্রায়:'), [L('632', '৬৩২'), L('400', '৪০০'), L('1,200', '১,২০০')], 0, L('Square root of 400,000 = 632.', '৪,০০,০০০-এর বর্গমূল = ৬৩২।')),
     mc(L('At the EOQ, ordering cost and holding cost are:', 'EOQ-তে অর্ডারিং খরচ ও হোল্ডিং খরচ:'), [L('About equal', 'প্রায় সমান'), L('Zero', 'শূন্য'), L('Always different', 'সবসময় ভিন্ন')], 0, L('The lowest total is where they balance.', 'ভারসাম্যেই মোট সবচেয়ে কম।')),
     tf(L('Quantity discounts and perishable goods fit the basic EOQ model exactly.', 'পরিমাণ ছাড় ও পচনশীল পণ্য মূল EOQ মডেলে ঠিকঠাক মানায়।'), false, L('They need a different approach.', 'এগুলোতে ভিন্ন পদ্ধতি লাগে।')),
     tf(L('You should round the EOQ to a practical pack or pallet quantity.', 'EOQ-কে ব্যবহারিক প্যাক বা প্যালেট পরিমাণে গোল করা উচিত।'), true, L('The cost curve is flat near the EOQ.', 'EOQ-এর কাছে খরচের রেখা সমতল।')),
     fl(L('EOQ = square root of (2 x D x S / H). H stands for ______ cost per unit per year.', 'EOQ = (২ × D × S / H)-এর বর্গমূল। H হলো প্রতি একক বছরে ______ খরচ।'), ['holding', 'হোল্ডিং'], L('H is holding cost.', 'H হলো হোল্ডিং খরচ।')),
     fl(L('D = 800, S = 25, H = 1: EOQ = square root of 40,000 = ______.', 'D = ৮০০, S = ২৫, H = ১: EOQ = ৪০,০০০-এর বর্গমূল = ______।'), ['200', '২০০'], L('2 x 800 x 25 / 1 = 40,000; square root is 200.', '২ × ৮০০ × ২৫ / ১ = ৪০,০০০; বর্গমূল ২০০।')),
     mc(L('Ordering 40 times a year at 50 per order costs:', 'বছরে ৪০ বার ৫০ প্রতি অর্ডারে খরচ:'), [L('2,000', '২,০০০'), L('90', '৯০'), L('200', '২০০')], 0, L('40 x 50 = 2,000.', '৪০ × ৫০ = ২,০০০।'))] },
  { t: L('4. ABC and XYZ: put effort where it pays', '৪. ABC ও XYZ: যেখানে লাভ সেখানে পরিশ্রম'),
    blocks: [
     ['p', L('You cannot manage 8,000 items equally. Classify them, then give each class the right level of attention.', 'আপনি ৮,০০০ আইটেমকে সমানভাবে সামলাতে পারেন না। শ্রেণিবদ্ধ করুন, তারপর প্রতিটি শ্রেণিকে উপযুক্ত মনোযোগ দিন।')],
     ['h', L('ABC: by value', 'ABC: মূল্য অনুযায়ী')],
     ['p', L('Rank items by annual usage value (yearly units x unit cost). Add up the cumulative share. A teaching rule: A is the top items making about 80% of value, B the next about 15%, C the last about 5%. Cut-offs vary by company.', 'বার্ষিক ব্যবহার-মূল্য (বছরের একক × একক দাম) অনুযায়ী আইটেম সাজান। জমা অংশ যোগ করুন। শেখার নিয়ম: A হলো শীর্ষ আইটেম যা প্রায় ৮০% মূল্য দেয়, B পরের প্রায় ১৫%, C শেষ প্রায় ৫%। সীমা কোম্পানিভেদে বদলায়।')],
     ['ex', L('Worked example: classify 10 items', 'কাজের উদাহরণ: ১০ আইটেম শ্রেণিবদ্ধ'), [
       L('Annual value (thousands), already ranked: 500, 200, 100, 60, 50, 30, 25, 15, 10, 10. Total = 1,000.', 'বার্ষিক মূল্য (হাজারে), সাজানো: ৫০০, ২০০, ১০০, ৬০, ৫০, ৩০, ২৫, ১৫, ১০, ১০। মোট = ১,০০০।'),
       L('Cumulative share: 50%, 70%, 80%, 86%, 91%, 94%, 96.5%, 98%, 99%, 100%.', 'জমা অংশ: ৫০%, ৭০%, ৮০%, ৮৬%, ৯১%, ৯৪%, ৯৬.৫%, ৯৮%, ৯৯%, ১০০%।'),
       L('A = the first 3 items (reach 80%). B = items 4 to 6 (reach 94%). C = the last 4 items.', 'A = প্রথম ৩ আইটেম (৮০% পর্যন্ত)। B = আইটেম ৪ থেকে ৬ (৯৪% পর্যন্ত)। C = শেষ ৪ আইটেম।'),
       L('So 30% of items carry 80% of the value. Count and review A items often, and keep C items simple.', 'তাই ৩০% আইটেম ৮০% মূল্য বহন করে। A আইটেম প্রায়ই গুনুন ও দেখুন, C আইটেম সহজ রাখুন।')]],
     ['h', L('XYZ: by how steady demand is', 'XYZ: চাহিদা কতটা স্থির তা অনুযায়ী')],
     ['def', L('Coefficient of variation (CV)', 'কোএফিশিয়েন্ট অব ভেরিয়েশন (CV)'), L('CV = standard deviation of demand divided by average demand. Low CV means steady demand.', 'CV = চাহিদার স্ট্যান্ডার্ড ডেভিয়েশন ÷ গড় চাহিদা। কম CV মানে স্থির চাহিদা।')],
     ['p', L('Teaching cut-offs: X is CV below 0.5 (steady), Y is 0.5 to 1 (varying), Z is above 1 (erratic). Firms choose their own cut-offs.', 'শেখার সীমা: X হলো CV ০.৫-এর নিচে (স্থির), Y ০.৫ থেকে ১ (ওঠানামা), Z ১-এর বেশি (অনিয়মিত)। প্রতিষ্ঠান নিজের সীমা বাছে।')],
     ['ex', L('Worked example: one item\'s XYZ class', 'কাজের উদাহরণ: একটি আইটেমের XYZ শ্রেণি'), [
       L('Average weekly demand 100, standard deviation 30. CV = 30 / 100 = 0.3. That is class X.', 'গড় সাপ্তাহিক চাহিদা ১০০, স্ট্যান্ডার্ড ডেভিয়েশন ৩০। CV = ৩০ / ১০০ = ০.৩। এটি শ্রেণি X।'),
       L('Another item: average 20, standard deviation 30. CV = 1.5, class Z.', 'অন্য আইটেম: গড় ২০, স্ট্যান্ডার্ড ডেভিয়েশন ৩০। CV = ১.৫, শ্রেণি Z।'),
       L('An AX item (high value, steady) suits automatic replenishment. A CZ item (low value, erratic) may be bought only on order.', 'AX আইটেম (উচ্চ মূল্য, স্থির) স্বয়ংক্রিয় পুনর্ভরণে মানায়। CZ আইটেম (কম মূল্য, অনিয়মিত) শুধু অর্ডার পেলে কেনা যেতে পারে।')]]],
    qs: [
     mc(L('In ABC analysis, class A items are:', 'ABC বিশ্লেষণে A শ্রেণির আইটেম:'), [L('The few items carrying most of the value', 'অল্প আইটেম যা বেশিরভাগ মূল্য বহন করে'), L('The cheapest items', 'সবচেয়ে সস্তা আইটেম'), L('Items with no demand', 'চাহিদাহীন আইটেম')], 0, L('A is high value.', 'A হলো উচ্চ মূল্য।')),
     mc(L('Average demand 100, standard deviation 30. CV and class?', 'গড় চাহিদা ১০০, স্ট্যান্ডার্ড ডেভিয়েশন ৩০। CV ও শ্রেণি?'), [L('0.3, X', '০.৩, X'), L('3.3, Z', '৩.৩, Z'), L('0.7, Y', '০.৭, Y')], 0, L('30 / 100 = 0.3, below 0.5.', '৩০ / ১০০ = ০.৩, ০.৫-এর নিচে।')),
     tf(L('XYZ classes are about how steady demand is.', 'XYZ শ্রেণি চাহিদা কতটা স্থির সে বিষয়ে।'), true, L('Low CV is steady.', 'কম CV মানে স্থির।')),
     tf(L('ABC cut-offs of 80/15/5 are fixed by international law.', 'ABC-এর ৮০/১৫/৫ সীমা আন্তর্জাতিক আইনে নির্ধারিত।'), false, L('They are common teaching values; firms choose their own.', 'এগুলো প্রচলিত শেখার মান; প্রতিষ্ঠান নিজের বাছে।')),
     fl(L('Average 20, standard deviation 30: CV = ______.', 'গড় ২০, স্ট্যান্ডার্ড ডেভিয়েশন ৩০: CV = ______।'), ['1.5', '১.৫'], L('30 / 20 = 1.5.', '৩০ / ২০ = ১.৫।')),
     fl(L('In the 10-item example, ______ items (a number) make up class A.', '১০ আইটেমের উদাহরণে শ্রেণি A-তে ______টি (সংখ্যা) আইটেম।'), ['3', '৩'], L('The first three reach 80%.', 'প্রথম তিনটি ৮০% পর্যন্ত যায়।')),
     mc(L('Which item suits automatic replenishment?', 'কোন আইটেম স্বয়ংক্রিয় পুনর্ভরণে মানায়?'), [L('AX: high value, steady', 'AX: উচ্চ মূল্য, স্থির'), L('CZ: low value, erratic', 'CZ: কম মূল্য, অনিয়মিত'), L('Neither', 'কোনোটিই নয়')], 0, L('Steady demand is predictable.', 'স্থির চাহিদা অনুমানযোগ্য।'))] },
  { t: L('5. Where analytics and AI add value in inventory', '৫. ইনভেন্টরিতে অ্যানালিটিক্স ও AI কোথায় মূল্য যোগ করে'),
    blocks: [
     ['p', L('The formulas in this module are the foundation. Analytics improves the inputs and keeps the settings up to date. AI helps with scale and pattern finding, but good stock records come first.', 'এই মডিউলের সূত্রগুলো ভিত্তি। অ্যানালিটিক্স ইনপুট উন্নত করে ও সেটিং হালনাগাদ রাখে। AI স্কেল ও প্যাটার্ন খুঁজতে সাহায্য করে, কিন্তু আগে ভালো স্টক রেকর্ড লাগে।')],
     ['h', L('Five practical uses', 'পাঁচটি ব্যবহারিক ব্যবহার')],
     ['ol', [
       L('Better demand forecasts feed smaller safety stock (module 3).', 'ভালো চাহিদার পূর্বাভাস ছোট সেফটি স্টকে সাহায্য করে (মডিউল ৩)।'),
       L('Automatic update of lead-time averages and variation from real receipts.', 'আসল প্রাপ্তি থেকে লিড টাইমের গড় ও ওঠানামা স্বয়ংক্রিয় হালনাগাদ।'),
       L('Alerts for items likely to stock out or become excess, ranked by money at risk.', 'স্টক-আউট বা অতিরিক্ত হওয়ার সম্ভাবনার আইটেমের সতর্কতা, ঝুঁকির টাকা অনুযায়ী সাজানো।'),
       L('Spotting odd transactions: negative stock, huge adjustments, repeated write-offs.', 'অদ্ভুত লেনদেন ধরা: ঋণাত্মক স্টক, বিশাল সমন্বয়, বারবার রাইট-অফ।'),
       L('Rebalancing stock across locations by predicted demand.', 'পূর্বাভাসিত চাহিদা অনুযায়ী স্থানগুলোর মধ্যে স্টক পুনর্বণ্টন।')]],
     ['h', L('Stock record accuracy comes first', 'স্টক রেকর্ডের নির্ভুলতা আগে')],
     ['def', L('Record accuracy', 'রেকর্ডের নির্ভুলতা'), L('The share of items or locations where the system quantity matches the physical count.', 'সিস্টেমের পরিমাণ ও বাস্তব গণনা মিলে যাওয়া আইটেম বা স্থানের অংশ।')],
     ['ex', L('Worked example: a count check', 'কাজের উদাহরণ: গণনা যাচাই'), [
       L('Count 100 bins. In 85 the system and the physical count agree. Accuracy = 85 / 100 = 85%.', '১০০ বিন গুনুন। ৮৫টিতে সিস্টেম ও বাস্তব গণনা মেলে। নির্ভুলতা = ৮৫ / ১০০ = ৮৫%।'),
       L('Fifteen bins are wrong, so the system may think stock is there when it is not.', 'পনেরোটি বিন ভুল, তাই সিস্টেম মনে করতে পারে স্টক আছে অথচ নেই।'),
       L('Run cycle counts (count a few items every day, A items most often) and find the cause of errors, such as wrong receipts or picking mistakes.', 'সাইকেল কাউন্ট চালান (প্রতিদিন কয়েকটি আইটেম গুনুন, A আইটেম সবচেয়ে বেশি) এবং ভুলের কারণ খুঁজুন, যেমন ভুল প্রাপ্তি বা পিকের ভুল।'),
       L('Only after accuracy is high (many firms aim above 95%) will a forecast or model help much.', 'নির্ভুলতা বেশি হওয়ার পরেই (অনেক প্রতিষ্ঠান ৯৫%-এর বেশি লক্ষ্য রাখে) পূর্বাভাস বা মডেল বেশি সাহায্য করবে।')]],
     ['h', L('A quarterly policy review', 'ত্রৈমাসিক নীতি পর্যালোচনা')],
     ['ol', [
       L('Re-run ABC and XYZ.', 'ABC ও XYZ আবার চালান।'),
       L('Recompute demand averages, variation and lead times from the last months.', 'শেষ কয়েক মাসের চাহিদার গড়, ওঠানামা ও লিড টাইম আবার হিসাব করুন।'),
       L('Recompute safety stock, ROP and EOQ.', 'সেফটি স্টক, ROP ও EOQ আবার হিসাব করুন।'),
       L('Compare service level reached with the target, and stock value with last quarter.', 'অর্জিত সার্ভিস লেভেল লক্ষ্যের সাথে এবং স্টক মূল্য গত ত্রৈমাসিকের সাথে তুলনা করুন।'),
       L('Write down what you changed and why.', 'কী বদলালেন ও কেন লিখে রাখুন।')]]],
    qs: [
     mc(L('Which should come first before using a forecast model for stock?', 'স্টকের জন্য পূর্বাভাস মডেল ব্যবহারের আগে প্রথমে কী?'), [L('Accurate stock records', 'নির্ভুল স্টক রেকর্ড'), L('A bigger screen', 'বড় স্ক্রিন'), L('More suppliers', 'আরও সরবরাহকারী')], 0, L('A model cannot fix wrong counts.', 'মডেল ভুল গণনা ঠিক করতে পারে না।')),
     mc(L('85 of 100 bins match the count. Accuracy?', '১০০ বিনের ৮৫টি গণনার সাথে মেলে। নির্ভুলতা?'), [L('85%', '৮৫%'), L('15%', '১৫%'), L('100%', '১০০%')], 0, L('85 / 100.', '৮৫ / ১০০।')),
     tf(L('Cycle counts count a few items every day, with A items counted most often.', 'সাইকেল কাউন্টে প্রতিদিন কয়েকটি আইটেম গোনা হয়, A আইটেম সবচেয়ে বেশি।'), true, L('This spreads the work and protects high-value items.', 'এতে কাজ ছড়ায় ও উচ্চ মূল্যের আইটেম সুরক্ষিত থাকে।')),
     tf(L('AI removes the need for accurate stock records.', 'AI নির্ভুল স্টক রেকর্ডের প্রয়োজন দূর করে।'), false, L('Wrong records give wrong results, even with AI.', 'ভুল রেকর্ডে AI-তেও ভুল ফল।')),
     fl(L('Alerts are best ranked by the ______ at risk.', 'সতর্কতা সবচেয়ে ভালো সাজানো হয় ঝুঁকির ______ অনুযায়ী।'), ['money', 'টাকা', 'value', 'মূল্য'], L('Focus on the money at risk.', 'ঝুঁকির টাকায় মনোযোগ দিন।')),
     fl(L('Count 200 bins, 190 match. Accuracy = ______ %.', '২০০ বিন গুনলেন, ১৯০টি মেলে। নির্ভুলতা = ______ %।'), ['95', '৯৫'], L('190 / 200 = 95%.', '১৯০ / ২০০ = ৯৫%।')),
     mc(L('How often should safety stock and ROP be reviewed?', 'সেফটি স্টক ও ROP কত ঘন ঘন পর্যালোচনা করা উচিত?'), [L('On a regular schedule such as every quarter', 'নিয়মিত সময়সূচিতে, যেমন প্রতি ত্রৈমাসিক'), L('Never', 'কখনো না'), L('Only after a disaster', 'শুধু বিপর্যয়ের পরে')], 0, L('Demand and lead times change.', 'চাহিদা ও লিড টাইম বদলায়।'))] }
  ],
  reality: L('Reality check: the best formula fails on wrong stock records or wrong lead times. Fix the counts first, use your own measured numbers, and review the settings regularly.', 'বাস্তব যাচাই: ভুল স্টক রেকর্ড বা ভুল লিড টাইমে সেরা সূত্রও ব্যর্থ। আগে গণনা ঠিক করুন, নিজের মাপা সংখ্যা ব্যবহার করুন এবং নিয়মিত সেটিং পর্যালোচনা করুন।'),
  cs: L('Illustrative case (made-up numbers): a spare-parts store has 200 items. Count accuracy is 85%. The team first runs cycle counts on A items and reaches 96% in three months. Then it recomputes safety stock from real lead times and cuts total stock by 12% while stockouts fall from 6% to 4%. The lesson: records first, formulas second, regular review third.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি যন্ত্রাংশের দোকানে ২০০ আইটেম। গণনার নির্ভুলতা ৮৫%। টিম প্রথমে A আইটেমে সাইকেল কাউন্ট চালিয়ে তিন মাসে ৯৬% পায়। তারপর আসল লিড টাইম থেকে সেফটি স্টক আবার হিসাব করে মোট স্টক ১২% কমায়, আর স্টক-আউট ৬% থেকে ৪% নামে। শিক্ষা: আগে রেকর্ড, তারপর সূত্র, তারপর নিয়মিত পর্যালোচনা।'),
  src: [['Rossetti, Analysis of Inventory Systems (free online textbook; reference for reorder-point and EOQ ideas; our text and numbers are original), read 2026-11-29', 'https://rossetti.github.io/RossettiInventoryBook/'], ['Introduction to Supply Chain Management, open textbook, University of Arkansas Pressbooks (CC BY-NC 4.0; reference only), read 2026-11-29', 'https://uark.pressbooks.pub/210h3scmtbbultra25/'], ['MIT OpenCourseWare 15.762J Supply Chain Planning (CC BY-NC-SA; reference only, nothing copied), read 2026-11-29', 'https://ocw.mit.edu/courses/15-762j-supply-chain-planning-spring-2011/'], ['The safety-stock formula is a teaching version that assumes roughly normal demand and fixed lead time. Check any real policy against your own data.', 'https://rossetti.github.io/RossettiInventoryBook/']]
};
})();
