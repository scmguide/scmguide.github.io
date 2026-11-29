/* AI-Driven Supply Chain: deep chapters for modules 5-6. Original wording. Bangla is our own translation and may contain mistakes. */
'use strict';
(function () {
const L = (en, bn) => ({ en, bn });
const D = window.AIDEEP = window.AIDEEP || {};
const mc = (q, o, a, why) => ({ k: 'mcq', q, o, a, why });
const tf = (q, a, why) => ({ k: 'tf', q, a, why });
const fl = (q, a, why) => ({ k: 'fill', q, a, why });

D.m5 = { id: 'm5', n: L('5. Procurement and supplier risk', '৫. প্রকিউরমেন্ট ও সরবরাহকারী ঝুঁকি'), svg: 'spend',
  intro: L('Four chapters: spend analysis, supplier scoring and total cost, supplier risk, and contracts with responsible use.', 'চারটি অধ্যায়: খরচ বিশ্লেষণ, সরবরাহকারী স্কোরিং ও মোট খরচ, সরবরাহকারী ঝুঁকি, এবং চুক্তি ও দায়িত্বশীল ব্যবহার।'),
  chapters: [
  { t: L('1. Spend analysis, step by step', '১. খরচ বিশ্লেষণ, ধাপে ধাপে'),
    blocks: [
     ['p', L('Procurement turns a company\'s money into goods and services. Spend analysis is the first job: find out what is bought, from whom, at what price, and whether it follows the agreed contracts. Public procurement bodies such as NIGP describe it as collecting, cleaning, classifying and analysing spend data.', 'প্রকিউরমেন্ট প্রতিষ্ঠানের টাকাকে পণ্য ও সেবায় বদলায়। খরচ বিশ্লেষণ প্রথম কাজ: কী কেনা হয়, কার কাছে থেকে, কত দামে, এবং তা চুক্তি মানছে কিনা তা জানা। NIGP-এর মতো সরকারি ক্রয় সংস্থা একে খরচের ডেটা সংগ্রহ, পরিষ্কার, শ্রেণিবদ্ধ ও বিশ্লেষণ বলে বর্ণনা করে।')],
     ['h', L('Five steps', 'পাঁচ ধাপ')],
     ['ol', [
       L('Collect: invoices, purchase orders and card spend from every system.', 'সংগ্রহ: সব সিস্টেম থেকে ইনভয়েস, পারচেজ অর্ডার ও কার্ডের খরচ।'),
       L('Clean: fix supplier names ("ABC Ltd" and "A.B.C. Limited" are one supplier) and currencies.', 'পরিষ্কার: সরবরাহকারীর নাম ঠিক করুন ("ABC Ltd" ও "A.B.C. Limited" একই) এবং মুদ্রা।'),
       L('Classify: put each line in a category (packaging, freight, IT). AI text classifiers help with thousands of lines.', 'শ্রেণিবদ্ধ: প্রতিটি লাইন বিভাগে রাখুন (প্যাকেজিং, ফ্রেইট, IT)। হাজার হাজার লাইনে AI টেক্সট ক্লাসিফায়ার সাহায্য করে।'),
       L('Analyse: rank categories and suppliers, compare prices for the same item, find spend outside contracts.', 'বিশ্লেষণ: বিভাগ ও সরবরাহকারী র‍্যাঙ্ক করুন, একই আইটেমের দাম তুলনা করুন, চুক্তির বাইরের খরচ খুঁজুন।'),
       L('Act: choose where to tender, consolidate suppliers or renegotiate, and record the saving you expect.', 'পদক্ষেপ: কোথায় টেন্ডার, সরবরাহকারী একত্র বা দর-কষাকষি করবেন ঠিক করুন এবং প্রত্যাশিত সাশ্রয় লিখে রাখুন।')]],
     ['ex', L('Worked example: a Pareto of spend', 'কাজের উদাহরণ: খরচের পারেতো'), [
       L('Annual spend (thousands): packaging 400, freight 250, IT 150, office 100, other 100. Total 1,000.', 'বার্ষিক খরচ (হাজারে): প্যাকেজিং ৪০০, ফ্রেইট ২৫০, IT ১৫০, অফিস ১০০, অন্যান্য ১০০। মোট ১,০০০।'),
       L('Shares: 40%, 25%, 15%, 10%, 10%. Running total: 40%, 65%, 80%, 90%, 100%.', 'অংশ: ৪০%, ২৫%, ১৫%, ১০%, ১০%। জমা: ৪০%, ৬৫%, ৮০%, ৯০%, ১০০%।'),
       L('Three categories make 80% of spend. Start the savings work there.', 'তিনটি বিভাগ ৮০% খরচ করে। সাশ্রয়ের কাজ সেখান থেকে শুরু করুন।'),
       L('A 5% price cut on packaging saves 400 x 5% = 20 (thousand).', 'প্যাকেজিংয়ে ৫% দাম কমলে সাশ্রয় ৪০০ × ৫% = ২০ (হাজার)।')]],
     ['ex', L('Worked example: price spread on one item', 'কাজের উদাহরণ: একটি আইটেমের দামের ব্যবধান'), [
       L('A4 paper is bought from 7 suppliers at 2.10 to 2.85 a ream.', 'A4 কাগজ ৭ সরবরাহকারী থেকে রিমপ্রতি ২.১০ থেকে ২.৮৫ দামে কেনা হয়।'),
       L('Moving 10,000 reams from the 2.85 supplier to a 2.25 supplier saves 10,000 x (2.85 - 2.25) = 6,000.', '২.৮৫-এর সরবরাহকারী থেকে ১০,০০০ রিম ২.২৫-এর সরবরাহকারীতে নিলে সাশ্রয় ১০,০০০ × (২.৮৫ - ২.২৫) = ৬,০০০।'),
       L('The saving is real only if quality, delivery and the contract allow the move.', 'মান, ডেলিভারি ও চুক্তি অনুমতি দিলেই এই সাশ্রয় আসল।')]],
     ['note', L('Check AI category tags by sampling. If you check 300 lines by hand and 276 are right, accuracy is 92%. Fix the wrong ones and look for a pattern.', 'AI-র বিভাগ-ট্যাগ নমুনা ধরে যাচাই করুন। ৩০০ লাইন হাতে দেখে ২৭৬টি ঠিক হলে নির্ভুলতা ৯২%। ভুলগুলো ঠিক করুন এবং প্যাটার্ন খুঁজুন।')]],
    qs: [
     mc(L('Which step comes right after cleaning spend data?', 'খরচের ডেটা পরিষ্কারের ঠিক পরে কোন ধাপ?'), [L('Classify into categories', 'বিভাগে শ্রেণিবদ্ধ'), L('Sign the contract', 'চুক্তি সই'), L('Delete the invoices', 'ইনভয়েস মুছে ফেলা')], 0, L('Collect, clean, classify, analyse, act.', 'সংগ্রহ, পরিষ্কার, শ্রেণিবদ্ধ, বিশ্লেষণ, পদক্ষেপ।')),
     mc(L('Packaging 400 of 1,000 total spend. Its share?', 'মোট ১,০০০ খরচের প্যাকেজিং ৪০০। তার অংশ?'), [L('40%', '৪০%'), L('25%', '২৫%'), L('4%', '৪%')], 0, L('400 / 1,000 = 40%.', '৪০০ / ১,০০০ = ৪০%।')),
     tf(L('"ABC Ltd" and "A.B.C. Limited" should be merged as one supplier during cleaning.', '"ABC Ltd" ও "A.B.C. Limited" পরিষ্কারের সময় এক সরবরাহকারী হিসেবে মেলানো উচিত।'), true, L('Different spellings split the real spend.', 'ভিন্ন বানান আসল খরচ ভাগ করে ফেলে।')),
     tf(L('A saving from moving to a cheaper supplier is real even if quality drops.', 'মান কমলেও সস্তা সরবরাহকারীতে গেলে সাশ্রয় আসল।'), false, L('Quality and delivery must stay the same.', 'মান ও ডেলিভারি একই থাকতে হবে।')),
     fl(L('10,000 reams moved from 2.85 to 2.25 saves ______.', '২.৮৫ থেকে ২.২৫-এ ১০,০০০ রিম নিলে সাশ্রয় ______।'), ['6000', '6,000', '৬০০০', '৬,০০০'], L('10,000 x 0.60 = 6,000.', '১০,০০০ × ০.৬০ = ৬,০০০।')),
     fl(L('Packaging 400 and a 5% cut: the saving is ______ (same unit).', 'প্যাকেজিং ৪০০ ও ৫% কাটছাঁট: সাশ্রয় ______ (একই একক)।'), ['20', '২০'], L('400 x 0.05 = 20.', '৪০০ × ০.০৫ = ২০।')),
     mc(L('Why sample-check AI category tags?', 'AI-র ট্যাগ নমুনা যাচাই কেন?'), [L('They can be wrong, so measure the error', 'ভুল হতে পারে, তাই ভুল মাপুন'), L('Tags are always perfect', 'ট্যাগ সবসময় নিখুঁত'), L('It is a law', 'এটি আইন')], 0, L('Measure before trusting.', 'ভরসার আগে মাপুন।'))] },
  { t: L('2. Supplier scoring and total cost of ownership', '২. সরবরাহকারী স্কোরিং ও মোট মালিকানা খরচ'),
    blocks: [
     ['p', L('The cheapest price is rarely the cheapest cost. Two tools help you compare suppliers fairly: a weighted scorecard and the total cost of ownership.', 'সবচেয়ে সস্তা দাম প্রায়ই সবচেয়ে সস্তা খরচ নয়। সরবরাহকারীদের ন্যায্যভাবে তুলনায় দুটি টুল সাহায্য করে: ওয়েটেড স্কোরকার্ড ও মোট মালিকানা খরচ।')],
     ['h', L('The weighted scorecard', 'ওয়েটেড স্কোরকার্ড')],
     ['ol', [
       L('Choose criteria (quality, delivery, price, service).', 'মাপকাঠি বাছুন (মান, ডেলিভারি, দাম, সেবা)।'),
       L('Give each a weight. The weights add up to 100%. Management chooses them, so write them down.', 'প্রতিটিকে ওজন দিন। ওজনের যোগ ১০০%। ব্যবস্থাপনা এগুলো ঠিক করে, তাই লিখে রাখুন।'),
       L('Score each supplier from 1 to 10 on each criterion from data (late deliveries, defect rate, price index).', 'ডেটা থেকে (দেরি, ত্রুটির হার, দামের সূচক) প্রতিটি মাপকাঠিতে ১ থেকে ১০ স্কোর দিন।'),
       L('Weighted total = sum of weight x score.', 'ওয়েটেড মোট = ওজন × স্কোরের যোগ।')]],
     ['ex', L('Worked example: two suppliers and a weight check', 'কাজের উদাহরণ: দুই সরবরাহকারী ও ওজনের পরীক্ষা'), [
       L('Weights: quality 40%, delivery 30%, price 30%. Supplier A scores 8, 6, 9. Supplier B scores 9, 7, 5.', 'ওজন: মান ৪০%, ডেলিভারি ৩০%, দাম ৩০%। সরবরাহকারী A-র স্কোর ৮, ৬, ৯। B-র স্কোর ৯, ৭, ৫।'),
       L('A = 0.4 x 8 + 0.3 x 6 + 0.3 x 9 = 3.2 + 1.8 + 2.7 = 7.7.', 'A = ০.৪ × ৮ + ০.৩ × ৬ + ০.৩ × ৯ = ৩.২ + ১.৮ + ২.৭ = ৭.৭।'),
       L('B = 0.4 x 9 + 0.3 x 7 + 0.3 x 5 = 3.6 + 2.1 + 1.5 = 7.2. A wins.', 'B = ০.৪ × ৯ + ০.৩ × ৭ + ০.৩ × ৫ = ৩.৬ + ২.১ + ১.৫ = ৭.২। A জেতে।'),
       L('Now change the weights to quality 50%, delivery 30%, price 20%. A = 4.0 + 1.8 + 1.8 = 7.6. B = 4.5 + 2.1 + 1.0 = 7.6. A tie.', 'এবার ওজন বদলে মান ৫০%, ডেলিভারি ৩০%, দাম ২০%। A = ৪.০ + ১.৮ + ১.৮ = ৭.৬। B = ৪.৫ + ২.১ + ১.০ = ৭.৬। সমান।'),
       L('Lesson: the result depends on the weights. Test a few weight sets before deciding.', 'শিক্ষা: ফল ওজনের উপর নির্ভর করে। সিদ্ধান্তের আগে কয়েকটি ওজন-সেট পরীক্ষা করুন।')]],
     ['h', L('Total cost of ownership (TCO)', 'মোট মালিকানা খরচ (TCO)')],
     ['def', L('TCO', 'TCO'), L('The full cost of buying and using an item: price plus freight, defects, delays, handling, and other costs that follow the purchase.', 'একটি আইটেম কেনা ও ব্যবহারের পূর্ণ খরচ: দাম, সঙ্গে ফ্রেইট, ত্রুটি, দেরি, হ্যান্ডলিং ও কেনার পরের অন্যান্য খরচ।')],
     ['ex', L('Worked example: the cheaper price loses', 'কাজের উদাহরণ: সস্তা দামেই হার'), [
       L('Per unit. Supplier X: price 10.00, freight 0.60, rework for defects 0.30, cost of late deliveries 0.20. Total 11.10.', 'প্রতি এককে। সরবরাহকারী X: দাম ১০.০০, ফ্রেইট ০.৬০, ত্রুটির পুনঃকাজ ০.৩০, দেরির খরচ ০.২০। মোট ১১.১০।'),
       L('Supplier Y: price 10.50, freight 0.40, rework 0.10, late deliveries 0.05. Total 11.05.', 'সরবরাহকারী Y: দাম ১০.৫০, ফ্রেইট ০.৪০, পুনঃকাজ ০.১০, দেরি ০.০৫। মোট ১১.০৫।'),
       L('X has the lower price but Y has the lower total cost, by 0.05 a unit. On 100,000 units that is 5,000.', 'X-এর দাম কম কিন্তু Y-এর মোট খরচ কম, এককপ্রতি ০.০৫। ১,০০,০০০ এককে ৫,০০০।')]],
     ['note', L('Be fair: score every supplier on the same data. A small supplier with less data should not be marked down for missing data alone.', 'ন্যায্য হোন: সব সরবরাহকারীকে একই ডেটায় স্কোর দিন। কম ডেটার ছোট সরবরাহকারীকে শুধু ডেটা নেই বলে নম্বর কাটবেন না।')]],
    qs: [
     mc(L('Weights 40/30/30, scores 8, 6, 9. Weighted total?', 'ওজন ৪০/৩০/৩০, স্কোর ৮, ৬, ৯। ওয়েটেড মোট?'), [L('7.7', '৭.৭'), L('7.67', '৭.৬৭'), L('23', '২৩')], 0, L('3.2 + 1.8 + 2.7 = 7.7.', '৩.২ + ১.৮ + ২.৭ = ৭.৭।')),
     mc(L('Supplier X total 11.10, Y total 11.05. Which has the lower total cost?', 'X-এর মোট ১১.১০, Y-এর ১১.০৫। কার মোট খরচ কম?'), [L('Y', 'Y'), L('X', 'X'), L('Equal', 'সমান')], 0, L('11.05 is below 11.10.', '১১.০৫ < ১১.১০।')),
     tf(L('Changing the weights can change which supplier wins.', 'ওজন বদলালে কোন সরবরাহকারী জিতবে তা বদলাতে পারে।'), true, L('In the example, A led and then tied after the change.', 'উদাহরণে A এগিয়ে ছিল, বদলের পর সমান হলো।')),
     tf(L('The lowest purchase price always gives the lowest total cost.', 'সবচেয়ে কম কেনার দাম সবসময় সবচেয়ে কম মোট খরচ দেয়।'), false, L('Freight, defects and delays add cost.', 'ফ্রেইট, ত্রুটি ও দেরি খরচ বাড়ায়।')),
     fl(L('The weights in a scorecard must add up to ______ %.', 'স্কোরকার্ডের ওজনের যোগ হতে হবে ______ %।'), ['100', '১০০'], L('They add to 100%.', 'যোগফল ১০০%।')),
     fl(L('Price 10.00, freight 0.60, rework 0.30, delays 0.20: TCO per unit = ______.', 'দাম ১০.০০, ফ্রেইট ০.৬০, পুনঃকাজ ০.৩০, দেরি ০.২০: প্রতি এককে TCO = ______।'), ['11.10', '11.1', '১১.১০', '১১.১'], L('10 + 0.6 + 0.3 + 0.2 = 11.10.', '১০ + ০.৬ + ০.৩ + ০.২ = ১১.১০।')),
     mc(L('Who chooses the scorecard weights?', 'স্কোরকার্ডের ওজন কে ঠিক করে?'), [L('Management, and they write them down', 'ব্যবস্থাপনা, এবং লিখে রাখে'), L('The software alone', 'শুধু সফটওয়্যার'), L('The supplier', 'সরবরাহকারী')], 0, L('Weights are a management choice.', 'ওজন ব্যবস্থাপনার পছন্দ।'))] },
  { t: L('3. Supplier risk: find it, score it, act', '৩. সরবরাহকারী ঝুঁকি: খুঁজুন, স্কোর দিন, ব্যবস্থা নিন'),
    blocks: [
     ['p', L('A supplier problem can stop your whole line. Risk work asks three questions: what could go wrong, how likely is it, and how bad would it be?', 'সরবরাহকারীর সমস্যা আপনার পুরো লাইন থামাতে পারে। ঝুঁকির কাজে তিনটি প্রশ্ন: কী ভুল হতে পারে, কতটা সম্ভাব্য, আর কতটা খারাপ হবে?')],
     ['h', L('Common risk signals', 'প্রচলিত ঝুঁকির সংকেত')],
     ['ul', [
       L('On-time delivery falling over several months.', 'কয়েক মাস ধরে সময়মতো ডেলিভারি কমছে।'),
       L('A single source for a key part, or one supplier in one country or one factory.', 'গুরুত্বপূর্ণ পার্টের একটিমাত্র উৎস, বা এক দেশে বা এক কারখানার একটি সরবরাহকারী।'),
       L('News: fire, strike, flood, sanctions, a weak financial result.', 'খবর: আগুন, ধর্মঘট, বন্যা, নিষেধাজ্ঞা, দুর্বল আর্থিক ফল।'),
       L('Quality problems: a rising defect rate or repeated corrective actions.', 'মানের সমস্যা: ত্রুটির হার বাড়া বা বারবার সংশোধনমূলক কাজ।')]],
     ['h', L('A simple risk score', 'সহজ ঝুঁকি স্কোর')],
     ['p', L('Risk score = likelihood (1 to 5) x impact (1 to 5). Scores of 15 or more are high, 8 to 14 medium, below 8 low. These cut-offs are a teaching choice; set your own.', 'ঝুঁকি স্কোর = সম্ভাব্যতা (১ থেকে ৫) × প্রভাব (১ থেকে ৫)। ১৫ বা তার বেশি উচ্চ, ৮ থেকে ১৪ মাঝারি, ৮-এর নিচে নিম্ন। এই সীমা শেখার পছন্দ; নিজেরটি ঠিক করুন।')],
     ['ex', L('Worked example: rank two suppliers', 'কাজের উদাহরণ: দুই সরবরাহকারী র‍্যাঙ্ক'), [
       L('Supplier P is the only source of a valve. Likelihood of failure 4, impact 5. Score = 20: high.', 'সরবরাহকারী P ভালভের একমাত্র উৎস। ব্যর্থতার সম্ভাব্যতা ৪, প্রভাব ৫। স্কোর = ২০: উচ্চ।'),
       L('Supplier Q sells packaging with three alternatives. Likelihood 2, impact 3. Score = 6: low.', 'সরবরাহকারী Q প্যাকেজিং বিক্রি করে, তিনটি বিকল্প আছে। সম্ভাব্যতা ২, প্রভাব ৩। স্কোর = ৬: নিম্ন।'),
       L('Work on P first.', 'আগে P-র উপর কাজ করুন।')]],
     ['h', L('Responses to a high risk', 'উচ্চ ঝুঁকির জবাব')],
     ['ul', [
       L('Qualify a second source before you need it.', 'দরকারের আগে দ্বিতীয় উৎস যোগ্য করুন।'),
       L('Hold safety stock for the part (module 4).', 'পার্টের জন্য সেফটি স্টক রাখুন (মডিউল ৪)।'),
       L('Agree backup terms in the contract.', 'চুক্তিতে ব্যাকআপ শর্ত ঠিক করুন।'),
       L('Share forecasts so the supplier can plan.', 'সরবরাহকারী পরিকল্পনা করতে পারে সেজন্য পূর্বাভাস ভাগ করুন।')]],
     ['ex', L('Worked example: the time gap', 'কাজের উদাহরণ: সময়ের ফাঁক'), [
       L('The valve supplier fails. You hold 6 weeks of stock. Qualifying a new supplier takes 12 weeks.', 'ভালভ সরবরাহকারী ব্যর্থ। আপনার ৬ সপ্তাহের স্টক আছে। নতুন সরবরাহকারী যোগ্য করতে ১২ সপ্তাহ লাগে।'),
       L('Gap = 12 - 6 = 6 weeks without valves. Either raise stock to 12 weeks, or start qualifying a second source now.', 'ফাঁক = ১২ - ৬ = ৬ সপ্তাহ ভালভ ছাড়া। হয় স্টক ১২ সপ্তাহে তুলুন, নয়তো এখনই দ্বিতীয় উৎস যোগ্য করা শুরু করুন।')]],
     ['note', L('AI can scan news and delivery data and raise alerts, but many alerts are noise. A person judges whether an alert matters.', 'AI খবর ও ডেলিভারি ডেটা স্ক্যান করে সতর্কতা দিতে পারে, কিন্তু অনেক সতর্কতা অকারণ। গুরুত্ব আছে কিনা মানুষ বিচার করে।')]],
    qs: [
     mc(L('Likelihood 4, impact 5. Risk score?', 'সম্ভাব্যতা ৪, প্রভাব ৫। ঝুঁকি স্কোর?'), [L('20', '২০'), L('9', '৯'), L('45', '৪৫')], 0, L('4 x 5 = 20.', '৪ × ৫ = ২০।')),
     mc(L('You hold 6 weeks of stock and a new supplier takes 12 weeks to qualify. The gap is:', '৬ সপ্তাহের স্টক আছে, নতুন সরবরাহকারী যোগ্য করতে ১২ সপ্তাহ। ফাঁক:'), [L('6 weeks', '৬ সপ্তাহ'), L('18 weeks', '১৮ সপ্তাহ'), L('0 weeks', '০ সপ্তাহ')], 0, L('12 - 6 = 6.', '১২ - ৬ = ৬।')),
     tf(L('A single source for a key part is a risk signal.', 'গুরুত্বপূর্ণ পার্টের একমাত্র উৎস একটি ঝুঁকির সংকেত।'), true, L('One failure stops supply.', 'একটি ব্যর্থতায় সরবরাহ থামে।')),
     tf(L('Every AI risk alert needs urgent action.', 'প্রতিটি AI ঝুঁকির সতর্কতায় জরুরি ব্যবস্থা লাগে।'), false, L('Many alerts are noise; a person judges.', 'অনেক সতর্কতা অকারণ; মানুষ বিচার করে।')),
     fl(L('Risk score = likelihood x ______.', 'ঝুঁকি স্কোর = সম্ভাব্যতা × ______।'), ['impact', 'প্রভাব'], L('Impact.', 'প্রভাব।')),
     fl(L('Likelihood 2, impact 3: score = ______.', 'সম্ভাব্যতা ২, প্রভাব ৩: স্কোর = ______।'), ['6', '৬'], L('2 x 3 = 6.', '২ × ৩ = ৬।')),
     mc(L('Best response to a high single-source risk:', 'উচ্চ একক-উৎস ঝুঁকির সেরা জবাব:'), [L('Qualify a second source early', 'আগেভাগে দ্বিতীয় উৎস যোগ্য করা'), L('Ignore it', 'উপেক্ষা'), L('Cancel all orders', 'সব অর্ডার বাতিল')], 0, L('Prepare before the failure.', 'ব্যর্থতার আগে প্রস্তুতি।'))] },
  { t: L('4. Contracts, negotiation analytics and responsible use', '৪. চুক্তি, দর-কষাকষির অ্যানালিটিক্স ও দায়িত্বশীল ব্যবহার'),
    blocks: [
     ['p', L('Data helps you negotiate with facts. Software can also find clauses in many contracts. People still sign, negotiate and answer for the result.', 'ডেটা আপনাকে তথ্য নিয়ে দর-কষাকষিতে সাহায্য করে। সফটওয়্যার অনেক চুক্তিতে ধারাও খুঁজে দিতে পারে। সই, দর-কষাকষি ও ফলের দায় তবুও মানুষের।')],
     ['h', L('Negotiation with data', 'ডেটা দিয়ে দর-কষাকষি')],
     ['ul', [
       L('Know your walk-away point and the supplier\'s likely floor before you meet.', 'বসার আগে আপনার ছেড়ে-যাওয়ার সীমা ও সরবরাহকারীর সম্ভাব্য সর্বনিম্ন জানুন।'),
       L('Bring volume, price history and market index data.', 'পরিমাণ, দামের ইতিহাস ও বাজার সূচকের ডেটা আনুন।'),
       L('Trade, do not only cut: longer contracts, firm forecasts or faster payment can earn a better price.', 'শুধু কাটবেন না, বিনিময় করুন: দীর্ঘ চুক্তি, নিশ্চিত পূর্বাভাস বা দ্রুত পেমেন্টে ভালো দাম মিলতে পারে।')]],
     ['ex', L('Worked example: the zone of agreement', 'কাজের উদাহরণ: সম্মতির এলাকা'), [
       L('Your maximum price is 80 per unit. The supplier\'s minimum is 60.', 'আপনার সর্বোচ্চ দাম প্রতি একক ৮০। সরবরাহকারীর সর্বনিম্ন ৬০।'),
       L('The deal zone is 60 to 80, a width of 20. Any price in it makes both sides better off than walking away.', 'ডিল এলাকা ৬০ থেকে ৮০, প্রস্থ ২০। এর মধ্যে যেকোনো দাম দুই পক্ষকেই চলে যাওয়ার চেয়ে ভালো রাখে।'),
       L('If your maximum were 55, there is no deal zone, so you change the terms or look for another supplier.', 'আপনার সর্বোচ্চ ৫৫ হলে কোনো ডিল এলাকা নেই, তাই শর্ত বদলান বা অন্য সরবরাহকারী খুঁজুন।')]],
     ['h', L('Contract tools', 'চুক্তির টুল')],
     ['p', L('Software can search many contracts for payment terms, penalties, renewal dates and liability clauses. Use it to build a list, then have a lawyer or the contract owner read the clauses that matter. It does not give legal advice.', 'সফটওয়্যার অনেক চুক্তিতে পেমেন্ট শর্ত, জরিমানা, নবায়নের তারিখ ও দায়ের ধারা খুঁজতে পারে। তালিকা বানাতে ব্যবহার করুন, তারপর গুরুত্বপূর্ণ ধারা আইনজীবী বা চুক্তির মালিক পড়বেন। এটি আইনি পরামর্শ দেয় না।')],
     ['ex', L('Worked example: late payment penalty', 'কাজের উদাহরণ: দেরিতে পেমেন্টের জরিমানা'), [
       L('A contract says a late fee of 1% per day on an order of 50,000. You are 4 days late.', 'একটি চুক্তিতে ৫০,০০০ অর্ডারে দিনে ১% দেরির ফি। আপনি ৪ দিন দেরি করেছেন।'),
       L('Fee = 50,000 x 1% x 4 = 2,000.', 'ফি = ৫০,০০০ × ১% × ৪ = ২,০০০।'),
       L('A tool that lists all contracts with a late-fee clause lets you pay the large ones on time. A person still checks the exact wording.', 'দেরির ফি ধারার সব চুক্তির তালিকা পেলে বড়গুলো সময়মতো দিতে পারবেন। সঠিক শব্দ মানুষই দেখে।')]],
     ['h', L('Responsible use', 'দায়িত্বশীল ব্যবহার')],
     ['ul', [
       L('Do not pass confidential supplier data into tools your company has not approved.', 'কোম্পানির অনুমোদন না করা টুলে গোপনীয় সরবরাহকারী ডেটা দেবেন না।'),
       L('Be fair and transparent when you score suppliers, and tell them the criteria.', 'সরবরাহকারীকে স্কোর দেওয়ার সময় ন্যায্য ও স্বচ্ছ হোন, মাপকাঠি জানান।'),
       L('Follow your company\'s anti-bribery and conflict-of-interest rules. No tool replaces them.', 'কোম্পানির ঘুষবিরোধী ও স্বার্থের দ্বন্দ্ব নিয়ম মানুন। কোনো টুল এগুলোর বিকল্প নয়।')]]],
    qs: [
     mc(L('Buyer maximum 80, seller minimum 60. Size of the deal zone?', 'ক্রেতার সর্বোচ্চ ৮০, বিক্রেতার সর্বনিম্ন ৬০। ডিল এলাকার আকার?'), [L('20', '২০'), L('140', '১৪০'), L('60', '৬০')], 0, L('80 - 60 = 20.', '৮০ - ৬০ = ২০।')),
     mc(L('Late fee 1% a day on 50,000, 4 days late. Fee?', '৫০,০০০-এ দিনে ১% ফি, ৪ দিন দেরি। ফি?'), [L('2,000', '২,০০০'), L('500', '৫০০'), L('200,000', '২,০০,০০০')], 0, L('50,000 x 0.01 x 4 = 2,000.', '৫০,০০০ × ০.০১ × ৪ = ২,০০০।')),
     tf(L('A contract tool gives legal advice.', 'চুক্তির টুল আইনি পরামর্শ দেয়।'), false, L('It finds clauses; a lawyer or owner reads them.', 'এটি ধারা খোঁজে; আইনজীবী বা মালিক পড়ে।')),
     tf(L('A longer contract or firm forecast can earn a better price.', 'দীর্ঘ চুক্তি বা নিশ্চিত পূর্বাভাসে ভালো দাম মিলতে পারে।'), true, L('Suppliers value certainty.', 'সরবরাহকারী নিশ্চয়তার মূল্য দেয়।')),
     fl(L('Buyer max 55, seller min 60: the deal zone is ______ (write none or a number).', 'ক্রেতার সর্বোচ্চ ৫৫, বিক্রেতার সর্বনিম্ন ৬০: ডিল এলাকা ______ (none বা সংখ্যা লিখুন)।'), ['none', 'no', 'কোনোটি নেই', 'নেই'], L('Max is below min, so no zone.', 'সর্বোচ্চ সর্বনিম্নের নিচে, তাই এলাকা নেই।')),
     fl(L('Your own ______ point is the price at which you walk away.', 'আপনার নিজের ______ পয়েন্ট হলো যে দামে আপনি ছেড়ে চলে যাবেন (একটি শব্দ: walk-away বা সংক্ষেপে away)।'), ['walk-away', 'walkaway', 'away', 'walk away'], L('Know it before the meeting.', 'বসার আগে জানুন।')),
     mc(L('Confidential supplier data should go only into:', 'গোপনীয় সরবরাহকারী ডেটা শুধু যাবে:'), [L('Tools your company approved', 'কোম্পানির অনুমোদিত টুলে'), L('Any free tool', 'যেকোনো ফ্রি টুলে'), L('Social media', 'সোশ্যাল মিডিয়ায়')], 0, L('Protect confidential data.', 'গোপনীয় ডেটা রক্ষা করুন।'))] }
  ],
  reality: L('Reality check: automatic category tags can be wrong and risk alerts can be noisy. Sample-check the tags, tune the alerts, and never drop or punish a supplier on a score alone.', 'বাস্তব যাচাই: স্বয়ংক্রিয় বিভাগ-ট্যাগ ভুল হতে পারে, ঝুঁকির সতর্কতায় অনেক অকারণ সংকেত আসতে পারে। ট্যাগের নমুনা যাচাই করুন, সতর্কতা ঠিক করুন, এবং শুধু স্কোর দেখে কোনো সরবরাহকারীকে বাদ বা শাস্তি দেবেন না।'),
  cs: L('Illustrative case (made-up numbers): a manufacturer sorts 60,000 invoice lines into 40 categories with a classifier, checks a random 300 by hand and finds 92% right. It fixes the wrong ones and sees 9 suppliers for packaging, the biggest category at 40% of spend. A tender with a total-cost scorecard cuts packaging cost by 5%, a saving of 20 (thousand) on 400. A risk review finds one sole-source valve supplier, so qualification of a second source starts. Lesson: classify, measure, compare on total cost, and prepare for risk.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি প্রস্তুতকারক ক্লাসিফায়ারে ৬০,০০০ ইনভয়েস লাইনকে ৪০ বিভাগে সাজায়, এলোমেলো ৩০০ হাতে দেখে ৯২% ঠিক পায়। ভুলগুলো ঠিক করে প্যাকেজিংয়ে ৯ সরবরাহকারী দেখে, যা ৪০% খরচের সবচেয়ে বড় বিভাগ। মোট খরচের স্কোরকার্ডসহ টেন্ডারে প্যাকেজিং খরচ ৫% কমে, ৪০০-তে ২০ (হাজার) সাশ্রয়। ঝুঁকি পর্যালোচনায় একটি একক-উৎস ভালভ সরবরাহকারী ধরা পড়ে, তাই দ্বিতীয় উৎস যোগ্য করা শুরু হয়। শিক্ষা: শ্রেণিবদ্ধ করুন, মাপুন, মোট খরচে তুলনা করুন, ঝুঁকির প্রস্তুতি নিন।'),
  src: [['NIGP, Spend Analysis Best Practices (public procurement body), read 2026-11-29', 'https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true'], ['NIST AI Risk Management Framework, read 2026-11-29', 'https://www.nist.gov/itl/ai-risk-management-framework'], ['Introduction to Supply Chain Management, open textbook, University of Arkansas Pressbooks (CC BY-NC 4.0; reference only), read 2026-11-29', 'https://uark.pressbooks.pub/210h3scmtbbultra25/']]
};

D.m6 = { id: 'm6', n: L('6. Warehousing and automation', '৬. ওয়্যারহাউজিং ও অটোমেশন'), svg: 'pickpath',
  intro: L('Four chapters: warehouse flows and measures, slotting and pick paths, robots and vision, and the business case.', 'চারটি অধ্যায়: গুদামের প্রবাহ ও মাপ, স্লটিং ও পিক পথ, রোবট ও ভিশন, এবং ব্যবসায়িক হিসাব।'),
  chapters: [
  { t: L('1. Warehouse flows and the measures that matter', '১. গুদামের প্রবাহ ও গুরুত্বপূর্ণ মাপ'),
    blocks: [
     ['p', L('A warehouse is a place where goods wait, and where work happens around them. Before any automation, understand the flow and measure it.', 'গুদাম এমন জায়গা যেখানে পণ্য অপেক্ষা করে এবং তাদের ঘিরে কাজ হয়। অটোমেশনের আগে প্রবাহ বুঝুন ও মাপুন।')],
     ['h', L('The six steps of the flow', 'প্রবাহের ছয় ধাপ')],
     ['ol', [
       L('Receiving: check goods against the order and record them.', 'গ্রহণ: অর্ডারের সাথে পণ্য মিলিয়ে রেকর্ড করুন।'),
       L('Put-away: move goods to a storage location and record where.', 'পুট-অ্যাওয়ে: পণ্য সংরক্ষণ স্থানে নিয়ে কোথায় রাখলেন লিখুন।'),
       L('Storage: keep goods safe, findable and in date order.', 'সংরক্ষণ: পণ্য নিরাপদ, খুঁজে পাওয়া যায় ও তারিখের ক্রমে রাখুন।'),
       L('Picking: collect the items for each customer order.', 'পিকিং: প্রতিটি গ্রাহক অর্ডারের আইটেম সংগ্রহ।'),
       L('Packing: check and pack the order, add labels and documents.', 'প্যাকিং: অর্ডার যাচাই ও প্যাক, লেবেল ও কাগজ যোগ।'),
       L('Shipping: load on the right vehicle and release.', 'শিপিং: সঠিক গাড়িতে তুলে ছেড়ে দেওয়া।')]],
     ['h', L('Four basic measures', 'চারটি মৌলিক মাপ')],
     ['tbl', [L('Measure', 'মাপ'), L('Formula', 'সূত্র'), L('Why', 'কেন')], [
       [L('Picks per hour', 'ঘণ্টায় পিক'), L('Lines picked / labour hours', 'পিক করা লাইন / শ্রম ঘণ্টা'), L('Productivity', 'উৎপাদনশীলতা')],
       [L('Order accuracy', 'অর্ডারের নির্ভুলতা'), L('Correct lines / total lines x 100', 'ঠিক লাইন / মোট লাইন × ১০০'), L('Customer trust', 'গ্রাহকের আস্থা')],
       [L('Dock-to-stock time', 'ডক-থেকে-স্টক সময়'), L('Time from arrival to available in the system', 'পৌঁছানো থেকে সিস্টেমে বিক্রয়যোগ্য হওয়া পর্যন্ত সময়'), L('Speed of availability', 'পাওয়ার গতি')],
       [L('Space use', 'জায়গার ব্যবহার'), L('Used locations / total locations x 100', 'ব্যবহৃত স্থান / মোট স্থান × ১০০'), L('Capacity', 'ধারণক্ষমতা')]]],
     ['ex', L('Worked example: compute the measures', 'কাজের উদাহরণ: মাপ হিসাব'), [
       L('In an 8-hour shift, 5 pickers pick 2,800 lines. Labour hours = 5 x 8 = 40.', '৮ ঘণ্টার শিফটে ৫ পিকার ২,৮০০ লাইন পিক করে। শ্রম ঘণ্টা = ৫ × ৮ = ৪০।'),
       L('Picks per hour = 2,800 / 40 = 70.', 'ঘণ্টায় পিক = ২,৮০০ / ৪০ = ৭০।'),
       L('Of 2,800 lines, 14 were wrong. Accuracy = (2,800 - 14) / 2,800 = 99.5%.', '২,৮০০ লাইনের ১৪টি ভুল। নির্ভুলতা = (২,৮০০ - ১৪) / ২,৮০০ = ৯৯.৫%।'),
       L('If one error costs 20 to fix (re-ship, credit note), 14 errors cost 280 a shift.', 'একটি ভুল ঠিক করতে ২০ লাগলে (পুনরায় পাঠানো, ক্রেডিট নোট), ১৪ ভুলে শিফটপ্রতি ২৮০।')]],
     ['ex', L('Worked example: space use', 'কাজের উদাহরণ: জায়গার ব্যবহার'), [
       L('1,000 pallet locations, 870 in use. Space use = 870 / 1,000 = 87%.', '১,০০০ প্যালেট স্থান, ৮৭০টি ব্যবহৃত। জায়গার ব্যবহার = ৮৭০ / ১,০০০ = ৮৭%।'),
       L('Above about 85 to 90% many sites slow down because there are few free locations to put goods away. Treat that range as a warning, and set your own limit.', 'প্রায় ৮৫ থেকে ৯০%-এর উপরে অনেক সাইট ধীর হয়, কারণ রাখার মতো ফাঁকা স্থান কম। এই পরিসর সতর্কসংকেত ধরুন এবং নিজের সীমা ঠিক করুন।')]]],
    qs: [
     mc(L('Which step collects items for a customer order?', 'কোন ধাপ গ্রাহক অর্ডারের আইটেম সংগ্রহ করে?'), [L('Picking', 'পিকিং'), L('Receiving', 'গ্রহণ'), L('Shipping', 'শিপিং')], 0, L('Picking collects the items.', 'পিকিং আইটেম সংগ্রহ করে।')),
     mc(L('2,800 lines in 40 labour hours. Picks per hour?', '৪০ শ্রম ঘণ্টায় ২,৮০০ লাইন। ঘণ্টায় পিক?'), [L('70', '৭০'), L('112', '১১২'), L('7', '৭')], 0, L('2,800 / 40 = 70.', '২,৮০০ / ৪০ = ৭০।')),
     tf(L('Order accuracy = correct lines divided by total lines, times 100.', 'অর্ডারের নির্ভুলতা = ঠিক লাইন ÷ মোট লাইন × ১০০।'), true, L('This is the standard form.', 'এটি সাধারণ রূপ।')),
     tf(L('You should automate first and measure later.', 'আগে অটোমেট করুন, পরে মাপুন।'), false, L('Measure the flow first.', 'আগে প্রবাহ মাপুন।')),
     fl(L('2,800 lines, 14 wrong: accuracy = ______ %.', '২,৮০০ লাইন, ১৪ ভুল: নির্ভুলতা = ______ %।'), ['99.5', '৯৯.৫'], L('2,786 / 2,800 = 99.5%.', '২,৭৮৬ / ২,৮০০ = ৯৯.৫%।')),
     fl(L('870 of 1,000 locations used: space use = ______ %.', '১,০০০ স্থানের ৮৭০টি ব্যবহৃত: জায়গার ব্যবহার = ______ %।'), ['87', '৮৭'], L('870 / 1,000.', '৮৭০ / ১,০০০।')),
     mc(L('14 errors at 20 each cost:', '২০ করে ১৪ ভুলের খরচ:'), [L('280', '২৮০'), L('34', '৩৪'), L('140', '১৪০')], 0, L('14 x 20 = 280.', '১৪ × ২০ = ২৮০।'))] },
  { t: L('2. Slotting and pick paths', '২. স্লটিং ও পিক পথ'),
    blocks: [
     ['p', L('Walking is a large part of a picker\'s time, so layout and routes decide labour cost. The Georgia Tech warehouse science text, written by Bartholdi and Hackman, discusses ABC analysis and routing to cut travel.', 'পিকারের সময়ের বড় অংশ হাঁটায় যায়, তাই লেআউট ও রুট শ্রমের খরচ ঠিক করে। Bartholdi ও Hackman-এর লেখা Georgia Tech-এর ওয়্যারহাউস সায়েন্স বইয়ে ABC বিশ্লেষণ ও ভ্রমণ কমানোর রুট আলোচিত।')],
     ['h', L('Slotting: where each item lives', 'স্লটিং: প্রতিটি আইটেম কোথায় থাকবে')],
     ['ol', [
       L('Rank items by pick frequency (lines per week), not by value.', 'মূল্য নয়, পিকের ঘনত্ব (সপ্তাহে লাইন) অনুযায়ী আইটেম সাজান।'),
       L('Put the fastest movers in the easiest, closest locations: near dispatch, between waist and shoulder height.', 'দ্রুততম আইটেম সহজ, কাছের স্থানে রাখুন: ডিসপ্যাচের কাছে, কোমর থেকে কাঁধের উচ্চতায়।'),
       L('Keep items often ordered together close to each other.', 'প্রায়ই একসাথে অর্ডার হওয়া আইটেম পাশাপাশি রাখুন।'),
       L('Keep heavy items low. Check safety rules for what goes where.', 'ভারী আইটেম নিচে রাখুন। কী কোথায় যাবে তার নিরাপত্তা নিয়ম দেখুন।'),
       L('Re-slot when demand changes, for example before a season.', 'চাহিদা বদলালে আবার স্লট করুন, যেমন মৌসুমের আগে।')]],
     ['ex', L('Worked example: the saving from slotting', 'কাজের উদাহরণ: স্লটিং থেকে সাশ্রয়'), [
       L('A picker walks 1,200 m a shift on the old layout. Moving the 20 fastest items next to dispatch cuts the walk to 900 m.', 'পুরনো লেআউটে পিকার শিফটে ১,২০০ মিটার হাঁটে। দ্রুততম ২০ আইটেম ডিসপ্যাচের পাশে নিলে ৯০০ মিটার।'),
       L('Saved walk = 300 m. At 1 m per second that is 300 seconds, 5 minutes a shift per picker.', 'বাঁচা হাঁটা = ৩০০ মিটার। সেকেন্ডে ১ মিটারে ৩০০ সেকেন্ড, মানে প্রতি পিকারে শিফটে ৫ মিনিট।'),
       L('With 20 pickers over 250 days: 20 x 250 x 5 = 25,000 minutes, about 417 hours a year.', '২০ পিকার ২৫০ দিনে: ২০ × ২৫০ × ৫ = ২৫,০০০ মিনিট, বছরে প্রায় ৪১৭ ঘণ্টা।'),
       L('Check against real data after the move. Walking is only one part of a pick.', 'সরানোর পর আসল ডেটার সাথে মিলিয়ে দেখুন। হাঁটা পিকের একটি অংশ মাত্র।')]],
     ['h', L('Pick paths and batching', 'পিক পথ ও ব্যাচিং')],
     ['ul', [
       L('Single-order picking: one order at a time. Simple, but a lot of walking.', 'একক-অর্ডার পিকিং: একবারে একটি অর্ডার। সহজ, কিন্তু অনেক হাঁটা।'),
       L('Batch picking: collect several orders in one trip, then sort. Less walking, more sorting.', 'ব্যাচ পিকিং: এক ট্রিপে কয়েকটি অর্ডার সংগ্রহ, পরে বাছাই। কম হাঁটা, বেশি বাছাই।'),
       L('Zone picking: each person works one zone and orders pass between zones.', 'জোন পিকিং: প্রত্যেকে এক জোনে কাজ করে, অর্ডার জোনগুলোর মধ্যে যায়।'),
       L('Software orders the picks along the aisles to avoid back-tracking.', 'সফটওয়্যার আইলের ধারায় পিকের ক্রম সাজায় যাতে পিছিয়ে হাঁটতে না হয়।')]],
     ['ex', L('Worked example: batching', 'কাজের উদাহরণ: ব্যাচিং'), [
       L('Four orders each need a 120 m round trip alone: 4 x 120 = 480 m.', 'চারটি অর্ডারের প্রতিটির একা ১২০ মিটার যাওয়া-আসা: ৪ × ১২০ = ৪৮০ মিটার।'),
       L('Batching them into one trip of 200 m saves 480 - 200 = 280 m.', 'একটি ২০০ মিটারের ট্রিপে ব্যাচ করলে সাশ্রয় ৪৮০ - ২০০ = ২৮০ মিটার।'),
       L('The cost is sorting the items into four orders at the end. The net gain depends on that time.', 'খরচ হলো শেষে চারটি অর্ডারে বাছাই। নিট লাভ ওই সময়ের উপর নির্ভর করে।')]]],
    gen: true,
    qs: [
     mc(L('Slotting ranks items mainly by:', 'স্লটিংয়ে আইটেম প্রধানত যার ভিত্তিতে সাজানো হয়:'), [L('How often they are picked', 'কত ঘন ঘন পিক হয়'), L('Their colour', 'তাদের রং'), L('Supplier name', 'সরবরাহকারীর নাম')], 0, L('Fast movers go close.', 'দ্রুতগুলো কাছে।')),
     mc(L('Walk cut from 1,200 m to 900 m. Saved distance?', 'হাঁটা ১,২০০ মিটার থেকে ৯০০ মিটার। বাঁচা দূরত্ব?'), [L('300 m', '৩০০ মিটার'), L('2,100 m', '২,১০০ মিটার'), L('30 m', '৩০ মিটার')], 0, L('1,200 - 900.', '১,২০০ - ৯০০।')),
     tf(L('Batch picking collects several orders in one trip.', 'ব্যাচ পিকিং এক ট্রিপে কয়েকটি অর্ডার সংগ্রহ করে।'), true, L('Less walking, more sorting.', 'কম হাঁটা, বেশি বাছাই।')),
     tf(L('Heavy items should be kept on the top shelf.', 'ভারী আইটেম উপরের তাকে রাখা উচিত।'), false, L('Keep heavy items low for safety.', 'নিরাপত্তার জন্য ভারী আইটেম নিচে।')),
     fl(L('Four orders of 120 m alone cost 480 m. One 200 m batch saves ______ m.', 'চারটি ১২০ মিটারের অর্ডারে ৪৮০ মিটার। একটি ২০০ মিটার ব্যাচে সাশ্রয় ______ মিটার।'), ['280', '২৮০'], L('480 - 200 = 280.', '৪৮০ - ২০০ = ২৮০।')),
     fl(L('300 m at 1 m per second = ______ minutes.', '১ মিটার/সেকেন্ডে ৩০০ মিটার = ______ মিনিট।'), ['5', '৫'], L('300 / 60 = 5.', '৩০০ / ৬০ = ৫।')),
     mc(L('When should you re-slot?', 'কখন আবার স্লট করবেন?'), [L('When demand changes, such as before a season', 'চাহিদা বদলালে, যেমন মৌসুমের আগে'), L('Never', 'কখনো না'), L('Only once in ten years', 'দশ বছরে একবার')], 0, L('Demand moves, so slots should too.', 'চাহিদা সরে, স্লটও সরাবে।'))] },
  { t: L('3. Robots, computer vision and automation', '৩. রোবট, কম্পিউটার ভিশন ও অটোমেশন'),
    blocks: [
     ['p', L('Automation moves work from people to machines. It helps most where work is repeated, volume is steady and items are standard.', 'অটোমেশন কাজ মানুষ থেকে যন্ত্রে সরায়। যেখানে কাজ পুনরাবৃত্ত, পরিমাণ স্থির ও আইটেম মানসম্মত সেখানে সবচেয়ে সাহায্য করে।')],
     ['tbl', [L('Technology', 'প্রযুক্তি'), L('What it does', 'কী করে'), L('Fits when', 'মানায় যখন')], [
       [L('Conveyors and sorters', 'কনভেয়র ও সর্টার'), L('Move and sort parcels automatically', 'পার্সেল স্বয়ংক্রিয়ভাবে সরায় ও বাছে'), L('High parcel volume', 'পার্সেলের পরিমাণ বেশি')],
       [L('Autonomous mobile robots (AMR)', 'অটোনোমাস মোবাইল রোবট (AMR)'), L('Carry goods or bring shelves to pickers', 'পণ্য বহন করে বা তাক পিকারের কাছে আনে'), L('Large sites with long walks', 'দীর্ঘ হাঁটার বড় সাইট')],
       [L('Automated storage (AS/RS)', 'স্বয়ংক্রিয় সংরক্ষণ (AS/RS)'), L('Store and retrieve in dense racks', 'ঘন র‍্যাকে রাখে ও আনে'), L('Space is expensive, items are standard', 'জায়গা দামি, আইটেম মানসম্মত')],
       [L('Computer vision', 'কম্পিউটার ভিশন'), L('Cameras read labels, count items, spot damage', 'ক্যামেরা লেবেল পড়ে, গোনে, ক্ষতি ধরে'), L('Checks are repeated and visible', 'যাচাই পুনরাবৃত্ত ও দৃশ্যমান')]]],
     ['h', L('How to judge fit', 'মানানো কীভাবে যাচাই করবেন')],
     ['ol', [
       L('Measure today: picks per hour, accuracy, space use.', 'আজ মাপুন: ঘণ্টায় পিক, নির্ভুলতা, জায়গার ব্যবহার।'),
       L('Check volume stability: how much does demand swing between peak and normal weeks?', 'পরিমাণের স্থিরতা দেখুন: চূড়া ও স্বাভাবিক সপ্তাহের মধ্যে চাহিদা কতটা ওঠানামা করে?'),
       L('Check item variety: odd sizes, fragile items and very small orders are harder.', 'আইটেমের বৈচিত্র্য দেখুন: অদ্ভুত আকার, ভঙ্গুর আইটেম ও খুব ছোট অর্ডার কঠিন।'),
       L('List all costs: equipment, installation, software, maintenance, training, downtime.', 'সব খরচ লিখুন: যন্ত্র, স্থাপন, সফটওয়্যার, রক্ষণাবেক্ষণ, প্রশিক্ষণ, বন্ধ থাকা।'),
       L('Run a small pilot before buying for the whole site.', 'পুরো সাইটের জন্য কেনার আগে ছোট পাইলট চালান।')]],
     ['ex', L('Worked example: volume swing', 'কাজের উদাহরণ: পরিমাণের ওঠানামা'), [
       L('Normal weeks ship 10,000 lines. Peak weeks ship 30,000.', 'স্বাভাবিক সপ্তাহে ১০,০০০ লাইন। চূড়া সপ্তাহে ৩০,০০০।'),
       L('Peak / normal = 3. A robot system sized for 30,000 is mostly idle in normal weeks. Sized for 10,000, it cannot cope with peaks.', 'চূড়া / স্বাভাবিক = ৩। ৩০,০০০-এর মাপের রোবট সিস্টেম স্বাভাবিক সপ্তাহে প্রায় বসে থাকে। ১০,০০০-এর মাপে চূড়ায় পারে না।'),
       L('A mix may fit: automation for the base load, temporary staff for peaks.', 'মিশ্র পদ্ধতি মানাতে পারে: বেস লোডে অটোমেশন, চূড়ায় অস্থায়ী কর্মী।')]],
     ['ex', L('Worked example: a vision check with errors', 'কাজের উদাহরণ: ভুলসহ ভিশন যাচাই'), [
       L('A dock camera reads 1,000 pallet labels and misreads 20 of them (2%).', 'ডক ক্যামেরা ১,০০০ প্যালেট লেবেল পড়ে, ২০টি ভুল (২%)।'),
       L('Without a control, 20 pallets go to the wrong place. With a rule that flags low-confidence reads for a person to check, most of those 20 are caught.', 'নিয়ন্ত্রণ ছাড়া ২০ প্যালেট ভুল জায়গায় যায়। কম-নিশ্চিত পড়া মানুষ দেখবে এই নিয়মে ওই ২০-এর বেশিরভাগ ধরা পড়ে।'),
       L('Keep a human check for exceptions.', 'ব্যতিক্রমে মানুষের যাচাই রাখুন।')]]],
    qs: [
     mc(L('Automation pays best when volume is:', 'অটোমেশন সবচেয়ে লাভজনক যখন পরিমাণ:'), [L('High and steady, with standard items', 'উচ্চ ও স্থির, মানসম্মত আইটেম'), L('Very uneven and odd shapes', 'খুব অসম ও অদ্ভুত আকার'), L('Zero', 'শূন্য')], 0, L('Steady volume repays the cost.', 'স্থির পরিমাণ খরচ তোলে।')),
     mc(L('Normal 10,000 lines, peak 30,000. Peak to normal ratio?', 'স্বাভাবিক ১০,০০০ লাইন, চূড়া ৩০,০০০। চূড়া ও স্বাভাবিকের অনুপাত?'), [L('3', '৩'), L('20,000', '২০,০০০'), L('0.33', '০.৩৩')], 0, L('30,000 / 10,000 = 3.', '৩০,০০০ / ১০,০০০ = ৩।')),
     tf(L('Vision systems never make mistakes.', 'ভিশন সিস্টেম কখনো ভুল করে না।'), false, L('They misread some items, so keep an exception check.', 'কিছু আইটেম ভুল পড়ে, তাই ব্যতিক্রম যাচাই রাখুন।')),
     tf(L('Run a small pilot before buying for a whole site.', 'পুরো সাইটের জন্য কেনার আগে ছোট পাইলট চালান।'), true, L('Test the saving first.', 'আগে সাশ্রয় পরীক্ষা করুন।')),
     fl(L('A robot that carries goods around a site is an autonomous ______ robot.', 'যে রোবট সাইটে পণ্য বহন করে তাকে বলে অটোনোমাস ______ রোবট।'), ['mobile', 'মোবাইল'], L('AMR: autonomous mobile robot.', 'AMR: অটোনোমাস মোবাইল রোবট।')),
     fl(L('1,000 labels, 20 misread: the error rate is ______ %.', '১,০০০ লেবেল, ২০ ভুল: ভুলের হার ______ %।'), ['2', '২'], L('20 / 1,000 = 2%.', '২০ / ১,০০০ = ২%।')),
     mc(L('Which should you do first?', 'প্রথমে কী করবেন?'), [L('Measure today\'s picks, accuracy and space use', 'আজকের পিক, নির্ভুলতা ও জায়গার ব্যবহার মাপুন'), L('Buy robots', 'রোবট কিনুন'), L('Fire staff', 'কর্মী ছাঁটাই')], 0, L('Measure before you change.', 'বদলানোর আগে মাপুন।'))] },
  { t: L('4. The business case: payback, pilot and people', '৪. ব্যবসায়িক হিসাব: পেব্যাক, পাইলট ও মানুষ'),
    blocks: [
     ['p', L('A good project saves more than it costs, and carries risks you can live with. Simple maths tells you whether to go further.', 'ভালো প্রকল্প খরচের চেয়ে বেশি সাশ্রয় করে এবং ঝুঁকি এমন যা সামলানো যায়। সহজ হিসাবে বোঝা যায় আরও এগোবেন কিনা।')],
     ['def', L('Simple payback', 'সহজ পেব্যাক'), L('Investment divided by yearly saving, in years. Shorter is less risky. It ignores savings after the payback and the time value of money.', 'বিনিয়োগ ÷ বার্ষিক সাশ্রয়, বছরে। কম মানে কম ঝুঁকি। এটি পেব্যাকের পরের সাশ্রয় ও টাকার সময়মূল্য ধরে না।')],
     ['def', L('Return on investment (ROI), yearly', 'বিনিয়োগে রিটার্ন (ROI), বার্ষিক'), L('Yearly saving divided by investment, as a percentage.', 'বার্ষিক সাশ্রয় ÷ বিনিয়োগ, শতকরা।')],
     ['ex', L('Worked example: payback and ROI', 'কাজের উদাহরণ: পেব্যাক ও ROI'), [
       L('A robot system costs 240,000. Yearly saving from labour and error cost: 60,000.', 'রোবট সিস্টেমের খরচ ২,৪০,০০০। শ্রম ও ভুলের খরচ থেকে বার্ষিক সাশ্রয়: ৬০,০০০।'),
       L('Payback = 240,000 / 60,000 = 4 years. ROI = 60,000 / 240,000 = 25% a year.', 'পেব্যাক = ২,৪০,০০০ / ৬০,০০০ = ৪ বছর। ROI = ৬০,০০০ / ২,৪০,০০০ = বছরে ২৫%।'),
       L('If the true saving is only 40,000: payback = 6 years, ROI = 16.7%.', 'আসল সাশ্রয় মাত্র ৪০,০০০ হলে: পেব্যাক = ৬ বছর, ROI = ১৬.৭%।'),
       L('If the equipment lasts 8 years, the 6-year case has 2 years of benefit left, which is thin.', 'যন্ত্র ৮ বছর টিকলে ৬ বছরের ক্ষেত্রে মাত্র ২ বছরের লাভ বাকি, যা কম।')]],
     ['h', L('Run a pilot', 'পাইলট চালান')],
     ['ol', [
       L('Pick one zone and one measure (picks per hour).', 'একটি জোন ও একটি মাপ বাছুন (ঘণ্টায় পিক)।'),
       L('Record 4 weeks of baseline.', '৪ সপ্তাহের বেসলাইন লিখুন।'),
       L('Run the change for 4 to 8 weeks.', '৪ থেকে ৮ সপ্তাহ পরিবর্তন চালান।'),
       L('Compare, including training time and hidden costs.', 'প্রশিক্ষণের সময় ও লুকানো খরচসহ তুলনা করুন।'),
       L('Decide: stop, adjust or scale.', 'সিদ্ধান্ত: থামা, ঠিক করা বা বাড়ানো।')]],
     ['ex', L('Worked example: pilot result', 'কাজের উদাহরণ: পাইলটের ফল'), [
       L('Baseline 70 picks per hour. Pilot 82 picks per hour.', 'বেসলাইন ঘণ্টায় ৭০ পিক। পাইলট ঘণ্টায় ৮২ পিক।'),
       L('Gain = 12 / 70 = 17%. Check that accuracy did not fall and that it holds over several weeks.', 'লাভ = ১২ / ৭০ = ১৭%। নির্ভুলতা কমেনি এবং কয়েক সপ্তাহ ধরে টিকছে কিনা দেখুন।')]],
     ['h', L('People and safety', 'মানুষ ও নিরাপত্তা')],
     ['ul', [
       L('Tell staff early what will change, train them, and plan new roles where you can.', 'কর্মীদের আগে জানান কী বদলাবে, প্রশিক্ষণ দিন এবং যেখানে পারেন নতুন ভূমিকা ঠিক করুন।'),
       L('Follow local safety rules for robots and for people working near them.', 'রোবট ও তাদের কাছে কাজ করা মানুষের জন্য স্থানীয় নিরাপত্তা নিয়ম মানুন।')]]],
    qs: [
     mc(L('Cost 240,000, saving 60,000 a year. Simple payback?', 'খরচ ২,৪০,০০০, বার্ষিক সাশ্রয় ৬০,০০০। সহজ পেব্যাক?'), [L('4 years', '৪ বছর'), L('0.25 years', '০.২৫ বছর'), L('25 years', '২৫ বছর')], 0, L('240,000 / 60,000 = 4.', '২,৪০,০০০ / ৬০,০০০ = ৪।')),
     mc(L('Same project, ROI per year?', 'একই প্রকল্পে বার্ষিক ROI?'), [L('25%', '২৫%'), L('4%', '৪%'), L('400%', '৪০০%')], 0, L('60,000 / 240,000 = 25%.', '৬০,০০০ / ২,৪০,০০০ = ২৫%।')),
     tf(L('Simple payback accounts for savings after the payback period.', 'সহজ পেব্যাক পেব্যাক সময়ের পরের সাশ্রয় ধরে।'), false, L('It ignores them and the time value of money.', 'এটি সেগুলো ও টাকার সময়মূল্য ধরে না।')),
     tf(L('A pilot should compare results with a recorded baseline.', 'পাইলট রেকর্ড করা বেসলাইনের সাথে ফল তুলনা করবে।'), true, L('Without a baseline you cannot see the gain.', 'বেসলাইন ছাড়া লাভ দেখা যায় না।')),
     fl(L('Saving only 40,000 on a 240,000 project: payback = ______ years.', '২,৪০,০০০ প্রকল্পে সাশ্রয় মাত্র ৪০,০০০: পেব্যাক = ______ বছর।'), ['6', '৬'], L('240,000 / 40,000 = 6.', '২,৪০,০০০ / ৪০,০০০ = ৬।')),
     fl(L('Pilot 82 against baseline 70: gain = about ______ % (whole number).', 'বেসলাইন ৭০ বনাম পাইলট ৮২: লাভ প্রায় ______ % (পূর্ণ সংখ্যা)।'), ['17', '১৭'], L('12 / 70 = 17%.', '১২ / ৭০ = ১৭%।')),
     mc(L('Before a pilot, you should:', 'পাইলটের আগে আপনার উচিত:'), [L('Record a baseline', 'বেসলাইন রেকর্ড করা'), L('Skip measuring', 'মাপা বাদ দেওয়া'), L('Buy for the whole site', 'পুরো সাইটের জন্য কেনা')], 0, L('You need something to compare with.', 'তুলনার জন্য কিছু লাগে।'))] }
  ],
  reality: L('Reality check: vendor saving figures come from their best sites. Ask for results at a site like yours, count the staff time to run and maintain the system, and never skip a pilot.', 'বাস্তব যাচাই: বিক্রেতার সাশ্রয়ের সংখ্যা তাদের সেরা সাইট থেকে আসে। আপনার মতো সাইটের ফল চান, সিস্টেম চালাতে ও রক্ষণাবেক্ষণে কর্মীর সময় গুনুন, এবং পাইলট কখনো বাদ দেবেন না।'),
  cs: L('Illustrative case (made-up numbers): a 3PL tests moving 60 fast items to a pick zone near dispatch and grouping orders into waves. In a 4-week pilot, picks per hour rise from 70 to 82 and accuracy stays at 99.5%. It decides against robots for now because volume swings 3x between peak and normal weeks, and a payback of 6 years on an 8-year machine is too thin. It re-checks next year. Lesson: cheap layout and process changes first, automation when the numbers hold.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি 3PL ডিসপ্যাচের কাছে ৬০টি দ্রুত আইটেমের পিক জোন ও অর্ডার ওয়েভে গুচ্ছ করা পরীক্ষা করে। ৪ সপ্তাহের পাইলটে ঘণ্টায় পিক ৭০ থেকে ৮২ হয় এবং নির্ভুলতা ৯৯.৫% থাকে। আপাতত রোবট না নেওয়ার সিদ্ধান্ত হয়, কারণ চূড়া ও স্বাভাবিক সপ্তাহে পরিমাণ ৩ গুণ ওঠানামা করে, আর ৮ বছরের যন্ত্রে ৬ বছরের পেব্যাক খুব কম। আগামী বছর আবার যাচাই করবে। শিক্ষা: আগে সস্তা লেআউট ও প্রক্রিয়ার বদল, হিসাব টিকলে তবে অটোমেশন।'),
  src: [['Bartholdi and Hackman, Warehouse and Distribution Science (Georgia Tech, free book), read 2026-11-29; cited for ABC analysis and routing to reduce travel only', 'https://www.scl.gatech.edu/sites/default/files/downloads/gtscl-warehouse_science_bartholdi.pdf'], ['Introduction to Supply Chain Management, open textbook, University of Arkansas Pressbooks (CC BY-NC 4.0; reference only), read 2026-11-29', 'https://uark.pressbooks.pub/210h3scmtbbultra25/']]
};
})();
