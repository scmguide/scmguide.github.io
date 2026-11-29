/* AI-Driven Supply Chain: modules 10-13. Original wording and examples. Bangla is our own translation and may contain mistakes. */
'use strict';
(function () {
const L = (en, bn) => ({ en, bn });
const D = window.AIDEEP = window.AIDEEP || {};
const M = window.AIMODS = window.AIMODS || [];
const mc = (q, o, a, why) => ({ k: 'mcq', q, o, a, why });
const tf = (q, a, why) => ({ k: 'tf', q, a, why });
const fl = (q, a, why) => ({ k: 'fill', q, a, why });
const NA = (n) => L(n, n);

D.m10 = { id: 'm10', n: L('10. Supply chain finance and cost', '১০. সাপ্লাই চেইন ফাইন্যান্স ও খরচ'), svg: 'spend',
  intro: L('Two chapters: cash tied up in the chain, and cost-to-serve with simple what-if checks.', 'দুটি অধ্যায়: চেইনে আটকে থাকা নগদ, এবং সার্ভ-খরচ ও সহজ হোয়াট-ইফ যাচাই।'),
  chapters: [
  { t: L('1. Cash tied up in the chain', '১. চেইনে আটকে থাকা নগদ'),
    blocks: [
     ['p', L('A supply chain uses cash before it earns it: you pay for stock, then wait to be paid. Three day-counts show how long your money is stuck.', 'সাপ্লাই চেইন আয় করার আগে নগদ খরচ করে: আগে স্টকের দাম দিন, তারপর টাকা পাওয়ার অপেক্ষা। তিনটি দিনের হিসাব দেখায় টাকা কতদিন আটকে।')],
     ['def', L('Cash-to-cash cycle', 'ক্যাশ-টু-ক্যাশ চক্র'), L('Days of inventory (DIO) plus days of sales outstanding (DSO) minus days of payables outstanding (DPO). Shorter means less cash is tied up.', 'ইনভেন্টরির দিন (DIO) + বকেয়া বিক্রির দিন (DSO) − বকেয়া পাওনার দিন (DPO)। যত ছোট, তত কম নগদ আটকে।')],
     ['ex', L('Worked example', 'কাজের উদাহরণ'), [
       L('DIO 45 days, DSO 30 days, DPO 40 days.', 'DIO ৪৫ দিন, DSO ৩০ দিন, DPO ৪০ দিন।'),
       L('Cash-to-cash = 45 + 30 - 40 = 35 days.', 'ক্যাশ-টু-ক্যাশ = ৪৫ + ৩০ − ৪০ = ৩৫ দিন।'),
       L('Cut stock by 5 days: the cycle becomes 30 days, and the cash released is about 5 days of cost of sales.', '৫ দিনের স্টক কমালে চক্র ৩০ দিন হয়, আর মুক্ত নগদ প্রায় ৫ দিনের বিক্রয়-ব্যয়ের সমান।')]],
     ['note', L('Stretching supplier payment days helps your cash but can hurt a small supplier. Agree terms fairly.', 'সরবরাহকারীর পেমেন্টের দিন টানলে আপনার নগদ বাঁচে, কিন্তু ছোট সরবরাহকারীর ক্ষতি হতে পারে। শর্ত ন্যায্যভাবে ঠিক করুন।')],
     ['p', L('Holding stock also has a yearly carrying cost: capital, storage, insurance and losses. Many firms use a percentage of stock value. The percentage is an assumption, so use your own.', 'স্টক ধরে রাখারও বার্ষিক খরচ আছে: মূলধন, গুদাম, বিমা ও ক্ষয়। অনেকে স্টক মূল্যের একটি শতাংশ ধরে। শতাংশটি অনুমান, তাই নিজেরটি ব্যবহার করুন।')],
     ['ex', L('Carrying cost example', 'ক্যারিং খরচের উদাহরণ'), [L('Average stock 200,000 at an assumed 20% a year: 200,000 x 0.20 = 40,000 a year.', 'গড় স্টক ২,০০,০০০, অনুমিত বার্ষিক ২০%: ২,০০,০০০ x ০.২০ = ৪০,০০০ প্রতি বছর।')]]],
    qs: [
     mc(L('DIO 45, DSO 30, DPO 40. Cash-to-cash days?', 'DIO ৪৫, DSO ৩০, DPO ৪০। ক্যাশ-টু-ক্যাশ দিন?'), [L('35', '৩৫'), L('115', '১১৫'), L('25', '২৫')], 0, L('45 + 30 - 40 = 35.', '৪৫ + ৩০ − ৪০ = ৩৫।')),
     mc(L('Stock 200,000, carrying cost 20%. Yearly carrying cost?', 'স্টক ২,০০,০০০, ক্যারিং খরচ ২০%। বার্ষিক ক্যারিং খরচ?'), [L('40,000', '৪০,০০০'), L('4,000', '৪,০০০'), L('400,000', '৪,০০,০০০')], 0, L('200,000 x 0.20.', '২,০০,০০০ x ০.২০।')),
     mc(L('Which change shortens the cash-to-cash cycle?', 'কোন পরিবর্তন ক্যাশ-টু-ক্যাশ চক্র ছোট করে?'), [L('Lower days of inventory', 'ইনভেন্টরির দিন কমানো'), L('Collecting from customers later', 'গ্রাহকের কাছ থেকে দেরিতে টাকা নেওয়া'), L('Paying suppliers sooner', 'সরবরাহকারীকে আগে টাকা দেওয়া')], 0, L('Less time in stock means less cash tied up.', 'কম সময় স্টকে মানে কম নগদ আটকে।')),
     tf(L('A longer payables period (DPO) shortens the cash-to-cash cycle.', 'দীর্ঘ DPO ক্যাশ-টু-ক্যাশ চক্র ছোট করে।'), true, L('DPO is subtracted.', 'DPO বিয়োগ হয়।')),
     tf(L('The 20% carrying-cost rate is a fixed law.', '২০% ক্যারিং-খরচের হার একটি স্থির আইন।'), false, L('It is an assumption that differs by firm.', 'এটি অনুমান, প্রতিষ্ঠানভেদে আলাদা।')),
     fl(L('DIO 50, DSO 20, DPO 30: cash-to-cash = ______ days.', 'DIO ৫০, DSO ২০, DPO ৩০: ক্যাশ-টু-ক্যাশ = ______ দিন।'), ['40', '৪০'], L('50 + 20 - 30 = 40.', '৫০ + ২০ − ৩০ = ৪০।')),
     fl(L('Cash-to-cash = DIO + DSO - ______.', 'ক্যাশ-টু-ক্যাশ = DIO + DSO − ______।'), ['DPO', 'dpo'], L('Days of payables outstanding.', 'বকেয়া পাওনার দিন।'))] },
  { t: L('2. Cost-to-serve and what-if checks', '২. সার্ভ-খরচ ও হোয়াট-ইফ যাচাই'),
    blocks: [
     ['p', L('Two customers can buy the same product and cost very different amounts to serve: small drops, rush orders, returns. Cost-to-serve adds these up per order or per customer.', 'দুজন গ্রাহক একই পণ্য কিনলেও সার্ভ করার খরচ আলাদা হতে পারে: ছোট ডেলিভারি, জরুরি অর্ডার, ফেরত। সার্ভ-খরচ এগুলো প্রতি অর্ডার বা গ্রাহক ধরে যোগ করে।')],
     ['ex', L('Worked example', 'কাজের উদাহরণ'), [
       L('Order handling, transport and returns cost 50,000 a month for 2,000 orders: 50,000 / 2,000 = 25 per order.', 'অর্ডার হ্যান্ডলিং, পরিবহন ও ফেরতে মাসে ৫০,০০০ খরচ, ২,০০০ অর্ডার: ৫০,০০০ / ২,০০০ = ২৫ প্রতি অর্ডার।'),
       L('If a customer places orders worth 20 each, the 25 cost-to-serve means a loss before product cost.', 'কোনো গ্রাহকের অর্ডার প্রতিটি ২০ মূল্যের হলে ২৫ সার্ভ-খরচ মানে পণ্যের খরচের আগেই লোকসান।')]],
     ['h', L('What-if checks (sensitivity)', 'হোয়াট-ইফ যাচাই (সংবেদনশীলতা)')],
     ['p', L('Change one input at a time and see the effect. It shows which assumption matters most. AI forecasts feed these checks but do not replace them.', 'একবারে একটি ইনপুট বদলে ফল দেখুন। কোন অনুমান সবচেয়ে গুরুত্বপূর্ণ তা বোঝা যায়। AI পূর্বাভাস এই যাচাইয়ে ইনপুট দেয়, বিকল্প নয়।')],
     ['ex', L('Fuel example', 'জ্বালানির উদাহরণ'), [L('Transport costs 100,000 and fuel is 30% of it (30,000). Fuel up 10% adds 3,000, so transport rises 3%.', 'পরিবহন খরচ ১,০০,০০০, জ্বালানি তার ৩০% (৩০,০০০)। জ্বালানি ১০% বাড়লে ৩,০০০ যোগ হয়, পরিবহন ৩% বাড়ে।')]]],
    qs: [
     mc(L('50,000 total cost, 2,000 orders. Cost per order?', 'মোট খরচ ৫০,০০০, অর্ডার ২,০০০। প্রতি অর্ডার খরচ?'), [L('25', '২৫'), L('250', '২৫০'), L('2.5', '২.৫')], 0, L('50,000 / 2,000 = 25.', '৫০,০০০ / ২,০০০ = ২৫।')),
     mc(L('Transport 100,000, fuel 30% of it, fuel +10%. Added cost?', 'পরিবহন ১,০০,০০০, জ্বালানি ৩০%, জ্বালানি +১০%। বাড়তি খরচ?'), [L('3,000', '৩,০০০'), L('10,000', '১০,০০০'), L('30,000', '৩০,০০০')], 0, L('30,000 x 0.10 = 3,000.', '৩০,০০০ x ০.১০ = ৩,০০০।')),
     mc(L('Why change one input at a time in a what-if check?', 'হোয়াট-ইফ যাচাইয়ে একবারে একটি ইনপুট বদলান কেন?'), [L('To see which assumption matters most', 'কোন অনুমান সবচেয়ে গুরুত্বপূর্ণ তা দেখতে'), L('To hide the result', 'ফল লুকাতে'), L('Because spreadsheets require it', 'স্প্রেডশিট বাধ্য করে বলে')], 0, L('Isolating inputs shows their effect.', 'ইনপুট আলাদা করলে প্রভাব বোঝা যায়।')),
     tf(L('Two customers buying the same product can have different cost-to-serve.', 'একই পণ্য কিনলেও দুই গ্রাহকের সার্ভ-খরচ আলাদা হতে পারে।'), true, L('Order size, rush and returns differ.', 'অর্ডারের আকার, জরুরি ও ফেরত আলাদা।')),
     tf(L('An AI forecast removes the need for what-if checks.', 'AI পূর্বাভাস থাকলে হোয়াট-ইফ যাচাই লাগে না।'), false, L('Forecasts can be wrong, so test the assumptions.', 'পূর্বাভাস ভুল হতে পারে, তাই অনুমান পরীক্ষা করুন।')),
     fl(L('Cost 30,000 for 1,500 orders: ______ per order.', '১,৫০০ অর্ডারে খরচ ৩০,০০০: প্রতি অর্ডার ______।'), ['20', '২০'], L('30,000 / 1,500 = 20.', '৩০,০০০ / ১,৫০০ = ২০।')),
     fl(L('Cost-to-serve is added up per order or per ______.', 'সার্ভ-খরচ প্রতি অর্ডার বা প্রতি ______ ধরে যোগ হয়।'), ['customer', 'গ্রাহক'], L('Customer.', 'গ্রাহক।'))] }],
  cs: L('Illustrative case (made-up numbers): a distributor finds its 40 smallest customers each cost 28 per order to serve but order worth 22. It sets a minimum order value and a delivery day per area. Cost per order falls from 25 to 21 and stock days from 45 to 41, releasing cash. Teaching numbers only.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি পরিবেশক দেখে ৪০ ক্ষুদ্রতম গ্রাহকের প্রতি অর্ডারে সার্ভ-খরচ ২৮, অথচ অর্ডার মূল্য ২২। তারা ন্যূনতম অর্ডার মূল্য ও এলাকাভিত্তিক ডেলিভারি দিন ঠিক করে। প্রতি অর্ডার খরচ ২৫ থেকে ২১ এবং স্টকের দিন ৪৫ থেকে ৪১ হয়, নগদ মুক্ত হয়। শুধু শেখানোর সংখ্যা।'),
  src: [['NIST AI Risk Management Framework (overview, read 2026-11-29)', 'https://www.nist.gov/itl/ai-risk-management-framework'], ['Rossetti, Inventory Modeling and Simulation (open book, read 2026-11-29)', 'https://rossetti.github.io/RossettiInventoryBook/']]
};

D.m11 = { id: 'm11', n: L('11. Sustainability and emissions', '১১. টেকসই ও নিঃসরণ'), svg: 'route',
  intro: L('Two chapters: how supply chain emissions are grouped and measured, and how to estimate transport emissions with care.', 'দুটি অধ্যায়: সাপ্লাই চেইনের নিঃসরণ কীভাবে ভাগ ও মাপা হয়, এবং যত্নের সঙ্গে পরিবহন নিঃসরণ অনুমান।'),
  chapters: [
  { t: L('1. Scopes 1, 2 and 3', '১. স্কোপ ১, ২ ও ৩'),
    blocks: [
     ['p', L('The GHG Protocol groups a company\'s greenhouse gas emissions into three scopes. For most supply chains, scope 3 is the largest and the hardest to measure.', 'GHG Protocol কোম্পানির গ্রিনহাউস গ্যাস নিঃসরণকে তিন স্কোপে ভাগ করে। বেশিরভাগ সাপ্লাই চেইনে স্কোপ ৩ সবচেয়ে বড় ও মাপা সবচেয়ে কঠিন।')],
     ['tbl', [L('Scope', 'স্কোপ'), L('What it covers', 'কী ধরে'), L('Supply chain example', 'সাপ্লাই চেইন উদাহরণ')], [
       [NA('1'), L('Direct emissions from sources you own or control', 'নিজের মালিকানা বা নিয়ন্ত্রণের উৎস থেকে সরাসরি নিঃসরণ'), L('Your own trucks burning fuel', 'নিজের ট্রাকের জ্বালানি পোড়ানো')],
       [NA('2'), L('Indirect, from purchased electricity, steam, heat or cooling', 'কেনা বিদ্যুৎ, বাষ্প, তাপ বা শীতলীকরণ থেকে পরোক্ষ'), L('Electricity for your warehouse', 'গুদামের বিদ্যুৎ')],
       [NA('3'), L('Other indirect emissions up and down the value chain', 'মূল্য-শৃঙ্খলের উজান-ভাটির অন্য পরোক্ষ নিঃসরণ'), L('A carrier\'s trucks and ships you hire', 'ভাড়া করা ক্যারিয়ারের ট্রাক ও জাহাজ')]]],
     ['p', L('ISO 14083 is an international standard for quantifying and reporting greenhouse gas emissions from transport chain operations, so that different parties count in a consistent way.', 'ISO 14083 পরিবহন চেইন কার্যক্রমের গ্রিনহাউস গ্যাস নিঃসরণ মাপা ও জানানোর আন্তর্জাতিক স্ট্যান্ডার্ড, যাতে বিভিন্ন পক্ষ একই নিয়মে গণনা করে।')],
     ['note', L('Hiring a carrier moves those emissions into your scope 3. You do not make them disappear by outsourcing.', 'ক্যারিয়ার ভাড়া করলে ওই নিঃসরণ আপনার স্কোপ ৩-এ যায়। আউটসোর্স করলে তা উধাও হয় না।')]],
    qs: [
     mc(L('Emissions from your own trucks fall under which scope?', 'নিজের ট্রাকের নিঃসরণ কোন স্কোপে?'), [L('Scope 1', 'স্কোপ ১'), L('Scope 2', 'স্কোপ ২'), L('Scope 3', 'স্কোপ ৩')], 0, L('Direct emissions from sources you own or control.', 'নিজের মালিকানার উৎস থেকে সরাসরি নিঃসরণ।')),
     mc(L('Purchased warehouse electricity is usually which scope?', 'কেনা গুদাম-বিদ্যুৎ সাধারণত কোন স্কোপ?'), [L('Scope 2', 'স্কোপ ২'), L('Scope 1', 'স্কোপ ১'), L('Scope 3', 'স্কোপ ৩')], 0, L('Indirect emissions from purchased electricity.', 'কেনা বিদ্যুৎ থেকে পরোক্ষ নিঃসরণ।')),
     mc(L('What is ISO 14083 about?', 'ISO 14083 কীসের বিষয়ে?'), [L('Quantifying and reporting GHG emissions from transport chains', 'পরিবহন চেইনের GHG নিঃসরণ মাপা ও জানানো'), L('Container dimensions', 'কন্টেইনারের মাপ'), L('Data privacy', 'ডেটা গোপনীয়তা')], 0, L('It sets a consistent way to count transport emissions.', 'পরিবহন নিঃসরণ গণনার সামঞ্জস্যপূর্ণ নিয়ম দেয়।')),
     tf(L('Hiring a carrier removes those emissions from your reporting scope.', 'ক্যারিয়ার ভাড়া করলে ওই নিঃসরণ আপনার রিপোর্টিং থেকে বাদ যায়।'), false, L('They usually count as scope 3.', 'সাধারণত স্কোপ ৩-এ গণ্য।')),
     tf(L('For many supply chains scope 3 is the largest part.', 'অনেক সাপ্লাই চেইনে স্কোপ ৩ সবচেয়ে বড় অংশ।'), true, L('Most activity sits with suppliers and carriers.', 'বেশিরভাগ কাজ সরবরাহকারী ও ক্যারিয়ারের।')),
     fl(L('Emissions from a hired carrier are usually scope ______ (number).', 'ভাড়া করা ক্যারিয়ারের নিঃসরণ সাধারণত স্কোপ ______ (সংখ্যা)।'), ['3', '৩', 'three'], L('Scope 3.', 'স্কোপ ৩।')),
     fl(L('GHG stands for ______ gas.', 'GHG মানে ______ গ্যাস।'), ['greenhouse', 'গ্রিনহাউস'], L('Greenhouse gas.', 'গ্রিনহাউস গ্যাস।'))] },
  { t: L('2. Estimating transport emissions with care', '২. যত্নের সঙ্গে পরিবহন নিঃসরণ অনুমান'),
    blocks: [
     ['p', L('A simple estimate multiplies activity by an emission factor: tonne-km x kg CO2e per tonne-km. The factor depends on mode, vehicle, fuel and load, so a made-up factor teaches the method but must not be used in a real report.', 'সহজ অনুমান কাজ ও নিঃসরণ-গুণকের গুণফল: টন-কিমি x kg CO2e প্রতি টন-কিমি। গুণক মোড, গাড়ি, জ্বালানি ও লোডের উপর নির্ভর করে, তাই বানানো গুণক পদ্ধতি শেখায় কিন্তু আসল রিপোর্টে ব্যবহার করা যাবে না।')],
     ['ex', L('Worked example (made-up factor 0.10)', 'কাজের উদাহরণ (বানানো গুণক ০.১০)'), [
       L('10 tonnes moved 400 km = 4,000 tonne-km.', '১০ টন ৪০০ কিমি = ৪,০০০ টন-কিমি।'),
       L('4,000 x 0.10 = 400 kg CO2e.', '৪,০০০ x ০.১০ = ৪০০ kg CO2e।'),
       L('Fill the truck better so the same load needs fewer trips and the total falls.', 'ট্রাক ভালোভাবে ভরলে একই লোডে কম ট্রিপ লাগে, মোট কমে।')]],
     ['p', L('Better data beats a good guess: ask carriers for actual or modelled factors for your lanes, say which one you used, and keep the method the same year to year.', 'ভালো ডেটা ভালো অনুমানের চেয়ে ভালো: আপনার লেনের জন্য ক্যারিয়ারের কাছে প্রকৃত বা মডেল-ভিত্তিক গুণক চান, কোনটি ব্যবহার করেছেন লিখুন, এবং প্রতি বছর একই পদ্ধতি রাখুন।')],
     ['note', L('Do not claim "green" or "carbon neutral" from a rough estimate. State the method and its limits.', 'মোটামুটি অনুমান থেকে "সবুজ" বা "কার্বন নিরপেক্ষ" দাবি করবেন না। পদ্ধতি ও সীমা লিখুন।')]],
    qs: [
     mc(L('8 t moved 250 km. Tonne-km?', '৮ টন ২৫০ কিমি। টন-কিমি?'), [L('2,000', '২,০০০'), L('258', '২৫৮'), L('31', '৩১')], 0, L('8 x 250 = 2,000.', '৮ x ২৫০ = ২,০০০।')),
     mc(L('2,000 tonne-km with a made-up factor 0.10. kg CO2e?', '২,০০০ টন-কিমি, বানানো গুণক ০.১০। kg CO2e?'), [L('200', '২০০'), L('20', '২০'), L('2,000', '২,০০০')], 0, L('2,000 x 0.10 = 200.', '২,০০০ x ০.১০ = ২০০।')),
     mc(L('What should you do before reporting a number?', 'সংখ্যা রিপোর্টের আগে কী করবেন?'), [L('State the method and factor source', 'পদ্ধতি ও গুণকের উৎস লিখুন'), L('Round it to zero', 'শূন্যে নামান'), L('Hide the assumptions', 'অনুমান লুকান')], 0, L('Readers must know how it was made.', 'পাঠককে জানতে হবে কীভাবে বানানো।')),
     tf(L('A made-up teaching factor may be used in a real public report.', 'বানানো শেখার গুণক আসল প্রকাশ্য রিপোর্টে ব্যবহার করা যায়।'), false, L('Use actual or published factors for real reporting.', 'আসল রিপোর্টে প্রকৃত বা প্রকাশিত গুণক লাগে।')),
     tf(L('A fuller truck can lower total emissions for the same cargo.', 'ট্রাক বেশি ভরলে একই মালের মোট নিঃসরণ কমতে পারে।'), true, L('Fewer trips are needed.', 'কম ট্রিপ লাগে।')),
     fl(L('Emissions = tonne-km x emission ______.', 'নিঃসরণ = টন-কিমি x নিঃসরণ ______।'), ['factor', 'গুণক'], L('Emission factor.', 'নিঃসরণ-গুণক।')),
     fl(L('5 t x 100 km = ______ tonne-km.', '৫ টন x ১০০ কিমি = ______ টন-কিমি।'), ['500', '৫০০'], L('5 x 100 = 500.', '৫ x ১০০ = ৫০০।'))] }],
  cs: L('Illustrative case (made-up numbers): a shipper compares two ways to deliver 120,000 tonne-km a year. With a made-up factor of 0.10 the baseline is 12,000 kg CO2e. Better loading cuts trips by 15%, so the estimate falls to 10,200 kg. The shipper reports the method, the factor source and the year, not a "green" claim. Teaching numbers only.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একজন শিপার বছরে ১,২০,০০০ টন-কিমি ডেলিভারির দুটি উপায় তুলনা করে। বানানো গুণক ০.১০ ধরে ভিত্তি ১২,০০০ kg CO2e। ভালো লোডিংয়ে ট্রিপ ১৫% কমে, অনুমান ১০,২০০ kg হয়। শিপার পদ্ধতি, গুণকের উৎস ও বছর জানায়, "সবুজ" দাবি নয়। শুধু শেখানোর সংখ্যা।'),
  src: [['GHG Protocol, Corporate Value Chain (Scope 3) Standard (read 2026-11-29)', 'https://ghgprotocol.org/standards/scope-3-standard'], ['ISO 14083:2023 (page read 2026-11-29; the standard itself is paid, we use only the public summary)', 'https://www.iso.org/standard/78864.html']]
};

D.m12 = { id: 'm12', n: L('12. Generative AI at work', '১২. কর্মক্ষেত্রে জেনারেটিভ AI'), svg: 'pipeline',
  intro: L('Two chapters: what generative AI is good and bad at, and how to ask clearly and check the answer.', 'দুটি অধ্যায়: জেনারেটিভ AI কীসে ভালো ও খারাপ, এবং কীভাবে পরিষ্কার জিজ্ঞাসা ও উত্তর যাচাই করবেন।'),
  chapters: [
  { t: L('1. What it is good and bad at', '১. কীসে ভালো ও খারাপ'),
    blocks: [
     ['p', L('Generative AI tools such as chat assistants produce text, tables or code from a written request. They predict likely words from patterns in training data. That makes them fast at drafting and weak at being sure of facts.', 'চ্যাট অ্যাসিস্ট্যান্টের মতো জেনারেটিভ AI টুল লিখিত অনুরোধ থেকে লেখা, টেবিল বা কোড বানায়। প্রশিক্ষণের ডেটার ধরন থেকে সম্ভাব্য শব্দ অনুমান করে। তাই খসড়ায় দ্রুত, কিন্তু তথ্যের নিশ্চয়তায় দুর্বল।')],
     ['tbl', [L('Good use', 'ভালো ব্যবহার'), L('Risky use', 'ঝুঁকিপূর্ণ ব্যবহার')], [
       [L('Draft a polite delay email to a customer', 'গ্রাহককে বিনয়ী দেরির ইমেইলের খসড়া'), L('Quote a tariff rate or legal rule without checking', 'যাচাই ছাড়া শুল্কহার বা আইনি নিয়ম উদ্ধৃত করা')],
       [L('Summarise a long supplier report', 'দীর্ঘ সরবরাহকারী রিপোর্টের সারাংশ'), L('Calculate a landed cost with no check', 'যাচাই ছাড়া ল্যান্ডেড কস্ট হিসাব')],
       [L('Rewrite instructions in simple words', 'নির্দেশনা সহজ ভাষায় লেখা'), L('Paste private customer data into a public tool', 'গোপন গ্রাহক তথ্য পাবলিক টুলে দেওয়া')]]],
     ['def', L('Hallucination', 'হ্যালুসিনেশন'), L('A confident answer that is wrong or invented, such as a made-up source or number.', 'আত্মবিশ্বাসী কিন্তু ভুল বা বানানো উত্তর, যেমন বানানো উৎস বা সংখ্যা।')],
     ['note', L('Never paste passwords, customer personal data or confidential contracts into a tool unless your organisation has approved it and you know where the data goes.', 'আপনার প্রতিষ্ঠান অনুমোদন না দিলে এবং ডেটা কোথায় যায় না জানলে পাসওয়ার্ড, গ্রাহকের ব্যক্তিগত তথ্য বা গোপন চুক্তি কোনো টুলে দেবেন না।')]],
    qs: [
     mc(L('What is a hallucination?', 'হ্যালুসিনেশন কী?'), [L('A confident answer that is wrong or invented', 'আত্মবিশ্বাসী কিন্তু ভুল বা বানানো উত্তর'), L('A slow computer', 'ধীর কম্পিউটার'), L('A data backup', 'ডেটা ব্যাকআপ')], 0, L('The tool can invent facts that sound right.', 'টুল ঠিক শোনায় এমন তথ্য বানাতে পারে।')),
     mc(L('Which is a good first use?', 'কোনটি ভালো প্রথম ব্যবহার?'), [L('Drafting a customer email you will edit', 'সম্পাদনা করবেন এমন গ্রাহক-ইমেইলের খসড়া'), L('Filing customs documents unchecked', 'যাচাই ছাড়া কাস্টমস কাগজ জমা'), L('Sharing passwords', 'পাসওয়ার্ড শেয়ার')], 0, L('Low risk, and you review it.', 'ঝুঁকি কম এবং আপনি দেখে নেন।')),
     mc(L('Why are these tools weak on facts?', 'তথ্যে এই টুল দুর্বল কেন?'), [L('They predict likely words, not look facts up', 'তারা সম্ভাব্য শব্দ অনুমান করে, তথ্য খোঁজে না'), L('They are always offline', 'সবসময় অফলাইন'), L('They cannot write', 'লিখতে পারে না')], 0, L('Likely text can still be wrong.', 'সম্ভাব্য লেখাও ভুল হতে পারে।')),
     tf(L('It is fine to paste private customer data into any public AI tool.', 'যেকোনো পাবলিক AI টুলে গোপন গ্রাহক তথ্য দেওয়া ঠিক।'), false, L('Only with approval and a known data path.', 'অনুমোদন ও জানা ডেটা-পথ থাকলেই কেবল।')),
     tf(L('A summary of a long report should still be spot-checked.', 'দীর্ঘ রিপোর্টের সারাংশও নমুনা যাচাই করা উচিত।'), true, L('Summaries can drop or distort points.', 'সারাংশে কিছু বাদ বা বিকৃত হতে পারে।')),
     fl(L('An invented but confident answer is called a ______.', 'বানানো কিন্তু আত্মবিশ্বাসী উত্তরকে বলে ______।'), ['hallucination', 'হ্যালুসিনেশন'], L('Hallucination.', 'হ্যালুসিনেশন।')),
     fl(L('Generative AI predicts likely ______ from patterns.', 'জেনারেটিভ AI ধরন থেকে সম্ভাব্য ______ অনুমান করে।'), ['words', 'text', 'শব্দ'], L('Words.', 'শব্দ।'))] },
  { t: L('2. Asking clearly and checking the answer', '২. পরিষ্কার জিজ্ঞাসা ও উত্তর যাচাই'),
    blocks: [
     ['p', L('A clear request has four parts: the role or audience, the context, the task, and the format you want. More detail gives a more useful draft.', 'পরিষ্কার অনুরোধে চারটি অংশ থাকে: ভূমিকা বা শ্রোতা, প্রেক্ষাপট, কাজ, এবং চাওয়া ফরম্যাট। বিস্তারিত বেশি হলে খসড়া বেশি কাজের হয়।')],
     ['ex', L('Example request', 'অনুরোধের উদাহরণ'), [
       L('Audience: a retail customer. Context: delivery is 3 days late because of port delay. Task: write an apology and a new date of Friday. Format: under 100 words, polite and plain.', 'শ্রোতা: খুচরা গ্রাহক। প্রেক্ষাপট: বন্দর দেরিতে ডেলিভারি ৩ দিন দেরি। কাজ: দুঃখপ্রকাশ ও নতুন তারিখ শুক্রবার লিখুন। ফরম্যাট: ১০০ শব্দের কম, বিনয়ী ও সরল।')]],
     ['h', L('Check before you use it', 'ব্যবহারের আগে যাচাই')],
     ['ol', [L('Facts and numbers: confirm each against a real source.', 'তথ্য ও সংখ্যা: প্রতিটি আসল উৎসে মেলান।'), L('Calculations: redo them with a calculator or a trusted tool.', 'হিসাব: ক্যালকুলেটর বা বিশ্বস্ত টুলে আবার করুন।'), L('Names and dates: make sure they are yours, not invented.', 'নাম ও তারিখ: নিশ্চিত করুন আপনার, বানানো নয়।'), L('Tone: edit so it sounds like you and fits the person.', 'সুর: নিজের মতো ও ব্যক্তির উপযোগী করে সম্পাদনা করুন।')]],
     ['note', L('You are responsible for what you send, whoever or whatever drafted it.', 'যা পাঠান তার দায় আপনার, যে বা যা-ই খসড়া করুক।')]],
    qs: [
     mc(L('Which is NOT one of the four parts of a clear request?', 'কোনটি পরিষ্কার অনুরোধের চার অংশের একটি নয়?'), [L('A secret password', 'গোপন পাসওয়ার্ড'), L('Context', 'প্রেক্ষাপট'), L('Format', 'ফরম্যাট')], 0, L('Audience, context, task and format.', 'শ্রোতা, প্রেক্ষাপট, কাজ ও ফরম্যাট।')),
     mc(L('The draft quotes a tariff percentage. What do you do?', 'খসড়ায় একটি শুল্ক শতাংশ আছে। কী করবেন?'), [L('Check it against an official source', 'সরকারি উৎসে মেলান'), L('Trust it', 'বিশ্বাস করুন'), L('Delete the whole email', 'পুরো ইমেইল মুছুন')], 0, L('Numbers must be confirmed.', 'সংখ্যা নিশ্চিত করতে হবে।')),
     mc(L('Who is responsible for a message you send that AI drafted?', 'AI খসড়া করা বার্তা পাঠালে দায় কার?'), [L('You', 'আপনার'), L('The AI tool', 'AI টুলের'), L('Nobody', 'কারও নয়')], 0, L('The sender owns it.', 'প্রেরকই দায়ী।')),
     tf(L('Adding context and the format you want usually gives a more useful draft.', 'প্রেক্ষাপট ও ফরম্যাট দিলে সাধারণত খসড়া বেশি কাজের হয়।'), true, L('Specific requests reduce guessing.', 'নির্দিষ্ট অনুরোধে অনুমান কমে।')),
     tf(L('If the answer sounds confident, it needs no checking.', 'উত্তর আত্মবিশ্বাসী শোনালে যাচাই লাগে না।'), false, L('Confidence is not accuracy.', 'আত্মবিশ্বাস মানে সঠিকতা নয়।')),
     fl(L('Redo calculations with a trusted ______ (tool that adds numbers).', 'বিশ্বস্ত ______ দিয়ে হিসাব আবার করুন (যে যন্ত্রে সংখ্যা যোগ হয়)।'), ['calculator', 'ক্যালকুলেটর'], L('Calculator.', 'ক্যালকুলেটর।')),
     fl(L('Audience, context, task and ______ are the four parts.', 'শ্রোতা, প্রেক্ষাপট, কাজ ও ______ চার অংশ।'), ['format', 'ফরম্যাট'], L('Format.', 'ফরম্যাট।'))] }],
  cs: L('Illustrative case (made-up numbers): a customer-service team uses an assistant to draft 30 delay emails a day. Drafting time falls from 6 minutes to 2, but a reviewer finds 1 in 15 drafts has a wrong date, so every draft is checked before sending. No customer data beyond first name and order number is pasted in. Teaching numbers only.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): গ্রাহকসেবা দল দিনে ৩০টি দেরির ইমেইল খসড়ায় অ্যাসিস্ট্যান্ট ব্যবহার করে। খসড়ার সময় ৬ মিনিট থেকে ২ মিনিটে নামে, কিন্তু যাচাইকারী দেখেন ১৫টির ১টিতে ভুল তারিখ, তাই পাঠানোর আগে প্রতিটি দেখা হয়। প্রথম নাম ও অর্ডার নম্বরের বেশি গ্রাহক-তথ্য দেওয়া হয় না। শুধু শেখানোর সংখ্যা।'),
  src: [['NIST AI Risk Management Framework (overview, read 2026-11-29)', 'https://www.nist.gov/itl/ai-risk-management-framework']]
};

D.m13 = { id: 'm13', n: L('13. Risk, ethics and rules', '১৩. ঝুঁকি, নীতিবোধ ও নিয়ম'), svg: 'kinds',
  intro: L('Two chapters: a risk framework and the EU AI Act in plain words, and fairness, privacy and human oversight. General information, not legal advice.', 'দুটি অধ্যায়: ঝুঁকির কাঠামো ও সহজ ভাষায় EU AI Act, এবং ন্যায্যতা, গোপনীয়তা ও মানুষের তত্ত্বাবধান। সাধারণ তথ্য, আইনি পরামর্শ নয়।'),
  chapters: [
  { t: L('1. Risk frameworks and the EU AI Act', '১. ঝুঁকি কাঠামো ও EU AI Act'),
    blocks: [
     ['p', L('The NIST AI Risk Management Framework is voluntary guidance with four functions: Govern, Map, Measure and Manage. It helps an organisation think about AI risk in a repeatable way.', 'NIST AI Risk Management Framework একটি স্বেচ্ছামূলক নির্দেশিকা, চারটি ফাংশন: Govern, Map, Measure ও Manage। এটি প্রতিষ্ঠানকে AI ঝুঁকি নিয়ে পুনরাবৃত্তিযোগ্যভাবে ভাবতে সাহায্য করে।')],
     ['p', L('The EU AI Act (Regulation (EU) 2024/1689) is a law. It sorts AI uses by risk level: some practices are prohibited, some uses are high-risk with strict duties, some need transparency (for example telling people they talk to a machine), and most are minimal risk. Its rules apply in phases, so check the current dates.', 'EU AI Act (Regulation (EU) 2024/1689) একটি আইন। এটি AI ব্যবহারকে ঝুঁকির স্তরে ভাগ করে: কিছু চর্চা নিষিদ্ধ, কিছু উচ্চ-ঝুঁকি কঠোর দায়িত্বসহ, কিছুতে স্বচ্ছতা দরকার (যেমন মানুষকে জানানো যে তারা যন্ত্রের সঙ্গে কথা বলছে), আর বেশিরভাগ ন্যূনতম ঝুঁকি। নিয়মগুলো ধাপে ধাপে প্রযোজ্য, তাই বর্তমান তারিখ দেখে নিন।')],
     ['tbl', [L('Level', 'স্তর'), L('Idea', 'ধারণা')], [
       [L('Prohibited', 'নিষিদ্ধ'), L('Practices the Act bans', 'যেসব চর্চা আইন নিষিদ্ধ করে')],
       [L('High-risk', 'উচ্চ-ঝুঁকি'), L('Allowed with strict requirements', 'কঠোর শর্তে অনুমোদিত')],
       [L('Transparency', 'স্বচ্ছতা'), L('People must be told they deal with AI', 'AI-র সঙ্গে কাজ করছেন তা জানাতে হবে')],
       [L('Minimal', 'ন্যূনতম'), L('Most everyday uses', 'বেশিরভাগ দৈনন্দিন ব্যবহার')]]],
     ['note', L('This course gives general information only. It is not legal advice and does not say how the Act applies to you. Ask a qualified adviser, and read the official text.', 'এই কোর্স শুধু সাধারণ তথ্য দেয়। এটি আইনি পরামর্শ নয় এবং আইনটি আপনার ক্ষেত্রে কীভাবে প্রযোজ্য তা বলে না। যোগ্য পরামর্শদাতাকে জিজ্ঞাসা করুন ও সরকারি পাঠ পড়ুন।')]],
    qs: [
     mc(L('Which are the four functions of the NIST AI RMF?', 'NIST AI RMF-এর চার ফাংশন কোনগুলো?'), [L('Govern, Map, Measure, Manage', 'Govern, Map, Measure, Manage'), L('Buy, Sell, Ship, Store', 'Buy, Sell, Ship, Store'), L('Plan, Source, Make, Deliver', 'Plan, Source, Make, Deliver')], 0, L('Those are the four functions.', 'এগুলোই চার ফাংশন।')),
     mc(L('The EU AI Act sorts AI uses by what?', 'EU AI Act AI ব্যবহারকে কী দিয়ে ভাগ করে?'), [L('Risk level', 'ঝুঁকির স্তর'), L('Company size only', 'শুধু কোম্পানির আকার'), L('Colour', 'রং')], 0, L('Prohibited, high-risk, transparency, minimal.', 'নিষিদ্ধ, উচ্চ-ঝুঁকি, স্বচ্ছতা, ন্যূনতম।')),
     mc(L('Before relying on a rule for your business you should:', 'আপনার ব্যবসায় কোনো নিয়মে নির্ভর করার আগে:'), [L('Read the official text and ask a qualified adviser', 'সরকারি পাঠ পড়ুন ও যোগ্য পরামর্শদাতাকে জিজ্ঞাসা করুন'), L('Rely on a course summary alone', 'শুধু কোর্সের সারাংশে নির্ভর করুন'), L('Ignore it', 'উপেক্ষা করুন')], 0, L('A course is not legal advice.', 'কোর্স আইনি পরামর্শ নয়।')),
     tf(L('The NIST AI RMF is a law.', 'NIST AI RMF একটি আইন।'), false, L('It is voluntary guidance.', 'এটি স্বেচ্ছামূলক নির্দেশিকা।')),
     tf(L('The EU AI Act applies in phases, so dates should be checked.', 'EU AI Act ধাপে ধাপে প্রযোজ্য, তাই তারিখ দেখে নিতে হবে।'), true, L('Different parts start at different times.', 'বিভিন্ন অংশ ভিন্ন সময়ে শুরু।')),
     fl(L('NIST AI RMF functions: Govern, Map, Measure and ______.', 'NIST AI RMF ফাংশন: Govern, Map, Measure ও ______।'), ['Manage', 'manage'], L('Manage.', 'Manage।')),
     fl(L('The EU AI Act is a regulation, which means it is a ______ (not just advice).', 'EU AI Act একটি রেগুলেশন, মানে এটি ______ (শুধু পরামর্শ নয়)।'), ['law', 'আইন'], L('A law.', 'আইন।'))] },
  { t: L('2. Fairness, privacy and human oversight', '২. ন্যায্যতা, গোপনীয়তা ও মানুষের তত্ত্বাবধান'),
    blocks: [
     ['p', L('Models learn from past data, so they can repeat past unfairness. In supply chains this can look like a scoring model that marks down small or new suppliers only because they have little data.', 'মডেল অতীতের ডেটা থেকে শেখে, তাই অতীতের অন্যায্যতা পুনরাবৃত্তি করতে পারে। সাপ্লাই চেইনে এটি এমন হতে পারে যে স্কোরিং মডেল ছোট বা নতুন সরবরাহকারীকে শুধু ডেটা কম বলে নম্বর কাটে।')],
     ['ul', [L('Fairness: test results across groups such as small and large suppliers.', 'ন্যায্যতা: ছোট ও বড় সরবরাহকারীর মতো দল ধরে ফল পরীক্ষা করুন।'), L('Privacy: collect only the data you need, keep it safe, and delete it when done.', 'গোপনীয়তা: দরকারি ডেটাই নিন, নিরাপদ রাখুন, কাজ শেষে মুছুন।'), L('Human oversight: a named person can review, override and stop an automated decision.', 'মানুষের তত্ত্বাবধান: নির্দিষ্ট একজন স্বয়ংক্রিয় সিদ্ধান্ত দেখতে, বদলাতে ও থামাতে পারেন।'), L('Records: keep a log of what the system did and who approved changes.', 'রেকর্ড: সিস্টেম কী করেছে ও কে পরিবর্তন অনুমোদন করেছে তার লগ রাখুন।')]],
     ['ex', L('Worked example: a fairness check', 'কাজের উদাহরণ: ন্যায্যতা যাচাই'), [
       L('A model approves 80 of 100 large suppliers (80%) but 30 of 100 small ones (30%).', 'মডেল ১০০ বড় সরবরাহকারীর ৮০টি (৮০%) কিন্তু ১০০ ছোটর ৩০টি (৩০%) অনুমোদন করে।'),
       L('The gap is 50 points. Investigate before using it: is the reason a real quality difference or only missing data?', 'ফারাক ৫০ পয়েন্ট। ব্যবহারের আগে খোঁজ নিন: কারণ কি আসল মানের পার্থক্য, নাকি শুধু ডেটার অভাব?')]]],
    qs: [
     mc(L('80% of large vs 30% of small suppliers approved. The gap?', 'বড়দের ৮০% বনাম ছোটদের ৩০% অনুমোদিত। ফারাক?'), [L('50 points', '৫০ পয়েন্ট'), L('110 points', '১১০ পয়েন্ট'), L('2.7 points', '২.৭ পয়েন্ট')], 0, L('80 - 30 = 50.', '৮০ − ৩০ = ৫০।')),
     mc(L('Human oversight means:', 'মানুষের তত্ত্বাবধান মানে:'), [L('A named person can review, override and stop decisions', 'নির্দিষ্ট ব্যক্তি সিদ্ধান্ত দেখতে, বদলাতে ও থামাতে পারেন'), L('Nobody checks', 'কেউ দেখে না'), L('Only the vendor decides', 'শুধু বিক্রেতা ঠিক করে')], 0, L('Someone must be able to step in.', 'কাউকে হস্তক্ষেপ করতে পারতে হবে।')),
     mc(L('A privacy-minded rule is to:', 'গোপনীয়তা-সচেতন নিয়ম হলো:'), [L('Collect only the data you need', 'যতটুকু দরকার ততটুকু ডেটা নেওয়া'), L('Keep everything forever', 'সব চিরকাল রাখা'), L('Share it with anyone', 'যে কাউকে দেওয়া')], 0, L('Data minimisation.', 'ডেটা ন্যূনতমকরণ।')),
     tf(L('Models can repeat unfairness found in past data.', 'মডেল অতীত ডেটার অন্যায্যতা পুনরাবৃত্তি করতে পারে।'), true, L('They learn the patterns they are given.', 'যে ধরন দেওয়া হয় তা শেখে।')),
     tf(L('Marking down a supplier only for missing data is always fair.', 'শুধু ডেটা নেই বলে সরবরাহকারীর নম্বর কাটা সবসময় ন্যায্য।'), false, L('Missing data is not poor performance.', 'ডেটার অভাব মানে খারাপ কাজ নয়।')),
     fl(L('A log of what the system did is a ______ (record).', 'সিস্টেম কী করেছে তার ______ (রেকর্ড) রাখুন।'), ['log', 'লগ'], L('A log.', 'লগ।')),
     fl(L('90% large vs 60% small approved: gap = ______ points.', 'বড় ৯০% বনাম ছোট ৬০% অনুমোদিত: ফারাক = ______ পয়েন্ট।'), ['30', '৩০'], L('90 - 60 = 30.', '৯০ − ৬০ = ৩০।'))] }],
  cs: L('Illustrative case (made-up numbers): a buyer\'s supplier-scoring model passes 80% of large suppliers but 30% of small ones. A review shows most small suppliers failed only because their delivery history was short. The team adds a manual review path for new suppliers, logs every override, and re-tests monthly. After three months the small-supplier pass rate is 55% with no rise in late deliveries. Teaching numbers only.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একজন ক্রেতার সরবরাহকারী-স্কোরিং মডেল বড়দের ৮০% কিন্তু ছোটদের ৩০% পাস করায়। পর্যালোচনায় দেখা যায় বেশিরভাগ ছোট সরবরাহকারী শুধু ডেলিভারির ইতিহাস কম বলে ফেল। দল নতুন সরবরাহকারীর জন্য ম্যানুয়াল পর্যালোচনার পথ যোগ করে, প্রতিটি ওভাররাইড লগ করে, মাসিক পুনঃপরীক্ষা করে। তিন মাস পর ছোটদের পাসের হার ৫৫%, দেরির ডেলিভারি বাড়েনি। শুধু শেখানোর সংখ্যা।'),
  src: [['NIST AI Risk Management Framework (overview, read 2026-11-29)', 'https://www.nist.gov/itl/ai-risk-management-framework'], ['EUR-Lex, Regulation (EU) 2024/1689 (AI Act), official text (read 2026-11-29)', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng']]
};
['m10', 'm11', 'm12', 'm13'].forEach(id => M.push(D[id]));
})();
