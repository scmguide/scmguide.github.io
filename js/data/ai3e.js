/* AI-Driven Supply Chain: modules 14-16. Original wording and examples. Bangla is our own translation and may contain mistakes. */
'use strict';
(function () {
const L = (en, bn) => ({ en, bn });
const D = window.AIDEEP = window.AIDEEP || {};
const M = window.AIMODS = window.AIMODS || [];
const mc = (q, o, a, why) => ({ k: 'mcq', q, o, a, why });
const tf = (q, a, why) => ({ k: 'tf', q, a, why });
const fl = (q, a, why) => ({ k: 'fill', q, a, why });

D.m14 = { id: 'm14', n: L('14. Starting small', '১৪. ছোট করে শুরু'), svg: 'saw',
  intro: L('Two chapters: choosing and running a small pilot, and working out whether it paid off.', 'দুটি অধ্যায়: ছোট পাইলট বাছাই ও চালানো, এবং তা লাভজনক ছিল কিনা হিসাব করা।'),
  chapters: [
  { t: L('1. Choosing and running a pilot', '১. পাইলট বাছাই ও চালানো'),
    blocks: [
     ['p', L('Most first projects fail from being too big, not from weak technology. Start with one clear problem, one team and a few weeks.', 'বেশিরভাগ প্রথম প্রকল্প প্রযুক্তি দুর্বল বলে নয়, বেশি বড় বলে ব্যর্থ হয়। একটি পরিষ্কার সমস্যা, একটি দল ও কয়েক সপ্তাহ দিয়ে শুরু করুন।')],
     ['ol', [L('Pick a problem you can measure, such as late deliveries or stock-outs on 20 items.', 'মাপা যায় এমন সমস্যা বাছুন, যেমন দেরির ডেলিভারি বা ২০টি আইটেমের স্টক-আউট।'), L('Record the baseline first: today\'s number, before any change.', 'আগে ভিত্তি লিখুন: কোনো পরিবর্তনের আগে আজকের সংখ্যা।'), L('Check the data: is it complete, in one place and trusted? Fix this before buying tools.', 'ডেটা দেখুন: সম্পূর্ণ, এক জায়গায় ও বিশ্বস্ত? টুল কেনার আগে এটি ঠিক করুন।'), L('Try a spreadsheet or an existing feature first. Buy or build only if that is not enough.', 'আগে স্প্রেডশিট বা বিদ্যমান ফিচার চেষ্টা করুন। যথেষ্ট না হলে তবেই কিনুন বা বানান।'), L('Run 4 to 8 weeks, compare with the baseline, then decide: stop, fix or grow.', '৪ থেকে ৮ সপ্তাহ চালান, ভিত্তির সঙ্গে তুলনা করুন, তারপর সিদ্ধান্ত: থামুন, ঠিক করুন বা বাড়ান।')]],
     ['note', L('Name one person who owns the pilot and one who can say stop.', 'পাইলটের একজন মালিক ও থামানোর অধিকারী একজন ঠিক করুন।')]],
    qs: [
     mc(L('What do you record before changing anything?', 'কিছু বদলানোর আগে কী লিখে রাখেন?'), [L('The baseline', 'ভিত্তি (বেসলাইন)'), L('The vendor name', 'বিক্রেতার নাম'), L('The colour theme', 'রঙের থিম')], 0, L('Without a baseline you cannot show a change.', 'ভিত্তি ছাড়া পরিবর্তন দেখানো যায় না।')),
     mc(L('Why do many first projects fail?', 'অনেক প্রথম প্রকল্প ব্যর্থ হয় কেন?'), [L('Too big, not too weak technology', 'বেশি বড়, প্রযুক্তি দুর্বল বলে নয়'), L('Too cheap', 'বেশি সস্তা'), L('Too short a name', 'নাম ছোট')], 0, L('Scope is the common problem.', 'পরিধিই সাধারণ সমস্যা।')),
     mc(L('A sensible length for a first pilot?', 'প্রথম পাইলটের যুক্তিসঙ্গত মেয়াদ?'), [L('4 to 8 weeks', '৪ থেকে ৮ সপ্তাহ'), L('5 years', '৫ বছর'), L('1 day', '১ দিন')], 0, L('Long enough to see a result, short enough to stop.', 'ফল দেখার মতো লম্বা, থামানোর মতো ছোট।')),
     tf(L('Try a spreadsheet before buying a tool.', 'টুল কেনার আগে স্প্রেডশিট চেষ্টা করুন।'), true, L('It may be enough.', 'যথেষ্ট হতে পারে।')),
     tf(L('Data quality can be fixed after the pilot ends.', 'পাইলট শেষের পর ডেটার মান ঠিক করলেই চলে।'), false, L('Poor data spoils the pilot, so check it first.', 'খারাপ ডেটা পাইলট নষ্ট করে, আগে দেখুন।')),
     fl(L('Today\'s number before any change is the ______.', 'কোনো পরিবর্তনের আগে আজকের সংখ্যা হলো ______।'), ['baseline', 'বেসলাইন', 'ভিত্তি'], L('The baseline.', 'ভিত্তি।')),
     fl(L('After a pilot you stop, fix or ______.', 'পাইলটের পর থামুন, ঠিক করুন বা ______।'), ['grow', 'scale', 'বাড়ান'], L('Grow it.', 'বাড়ান।'))] },
  { t: L('2. Did it pay off?', '২. লাভ হলো কি?'),
    blocks: [
     ['p', L('Compare the benefit with the full cost, including people\'s time. Use plain numbers a manager can check.', 'সুবিধাকে পুরো খরচের সঙ্গে তুলনা করুন, মানুষের সময়সহ। ম্যানেজার যাচাই করতে পারেন এমন সরল সংখ্যা ব্যবহার করুন।')],
     ['ex', L('Worked example (made-up numbers)', 'কাজের উদাহরণ (বানানো সংখ্যা)'), [
       L('Benefit: fewer rush shipments saves 6,000 a month.', 'সুবিধা: জরুরি শিপমেন্ট কমে মাসে ৬,০০০ বাঁচে।'),
       L('Cost: tool 1,500 a month, plus 20 hours of staff time at 15 an hour = 300.', 'খরচ: টুল মাসে ১,৫০০, সঙ্গে ২০ ঘণ্টা স্টাফ সময় ঘণ্টায় ১৫ = ৩০০।'),
       L('Net benefit = 6,000 - 1,500 - 300 = 4,200 a month.', 'নিট সুবিধা = ৬,০০০ − ১,৫০০ − ৩০০ = ৪,২০০ প্রতি মাস।'),
       L('If setup cost 8,400 once, payback = 8,400 / 4,200 = 2 months.', 'একবারের সেটআপ খরচ ৮,৪০০ হলে পেব্যাক = ৮,৪০০ / ৪,২০০ = ২ মাস।')]],
     ['note', L('Count the benefit only if it is measured against the baseline, not hoped for. Report misses too.', 'সুবিধা তখনই গুনুন যখন ভিত্তির বিপরীতে মাপা, আশা করা নয়। ব্যর্থতাও জানান।')]],
    qs: [
     mc(L('Benefit 6,000, tool 1,500, staff 300 a month. Net?', 'সুবিধা ৬,০০০, টুল ১,৫০০, স্টাফ ৩০০ প্রতি মাস। নিট?'), [L('4,200', '৪,২০০'), L('4,500', '৪,৫০০'), L('7,800', '৭,৮০০')], 0, L('6,000 - 1,800 = 4,200.', '৬,০০০ − ১,৮০০ = ৪,২০০।')),
     mc(L('Setup 8,400, net 4,200 a month. Payback?', 'সেটআপ ৮,৪০০, নিট ৪,২০০ প্রতি মাস। পেব্যাক?'), [L('2 months', '২ মাস'), L('12 months', '১২ মাস'), L('0.5 month', '০.৫ মাস')], 0, L('8,400 / 4,200 = 2.', '৮,৪০০ / ৪,২০০ = ২।')),
     mc(L('Which costs must be counted?', 'কোন খরচ গুনতে হবে?'), [L('Tool and people\'s time', 'টুল ও মানুষের সময়'), L('Tool only', 'শুধু টুল'), L('Neither', 'কোনোটিই নয়')], 0, L('Staff time is a real cost.', 'স্টাফের সময় আসল খরচ।')),
     tf(L('A benefit you only hope for should be counted as saved.', 'শুধু আশা করা সুবিধা সাশ্রয় হিসেবে গোনা যায়।'), false, L('Measure it against the baseline.', 'ভিত্তির বিপরীতে মাপুন।')),
     tf(L('Reporting a miss is part of a fair review.', 'ব্যর্থতা জানানো ন্যায্য পর্যালোচনার অংশ।'), true, L('Honest numbers build trust.', 'সৎ সংখ্যা আস্থা বাড়ায়।')),
     fl(L('Setup 6,000, net 2,000 a month: payback = ______ months.', 'সেটআপ ৬,০০০, নিট ২,০০০ প্রতি মাস: পেব্যাক = ______ মাস।'), ['3', '৩'], L('6,000 / 2,000 = 3.', '৬,০০০ / ২,০০০ = ৩।')),
     fl(L('Net benefit = benefit minus ______.', 'নিট সুবিধা = সুবিধা − ______।'), ['cost', 'costs', 'খরচ'], L('Cost.', 'খরচ।'))] }],
  cs: L('Illustrative case (made-up numbers): a small importer tests a forecast sheet on 20 fast-moving items for 6 weeks. Baseline stock-outs were 9 a month; during the pilot they fall to 5. It keeps the sheet, adds 20 more items, and records that two items got worse. Teaching numbers only.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি ছোট আমদানিকারক ২০টি দ্রুত বিক্রির আইটেমে ৬ সপ্তাহ পূর্বাভাস শিট পরীক্ষা করে। ভিত্তিতে স্টক-আউট ছিল মাসে ৯, পাইলটে ৫। শিটটি রাখে, আরও ২০ আইটেম যোগ করে এবং লিখে রাখে দুটি আইটেম খারাপ হয়েছে। শুধু শেখানোর সংখ্যা।'),
  src: [['Hyndman and Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (CC BY-NC-SA, reference only, read 2026-11-29)', 'https://otexts.com/fpp3/toolbox.html'], ['NIST AI Risk Management Framework (overview, read 2026-11-29)', 'https://www.nist.gov/itl/ai-risk-management-framework']]
};

D.m15 = { id: 'm15', n: L('15. Planning meetings and control towers', '১৫. পরিকল্পনা সভা ও কন্ট্রোল টাওয়ার'), svg: 'forecast',
  intro: L('Two chapters: the monthly sales and operations planning cycle, and how a control tower and AI help the team see problems early.', 'দুটি অধ্যায়: মাসিক সেলস ও অপারেশনস পরিকল্পনা চক্র, এবং কন্ট্রোল টাওয়ার ও AI কীভাবে দলকে আগে সমস্যা দেখতে সাহায্য করে।'),
  chapters: [
  { t: L('1. Sales and operations planning (S&OP)', '১. সেলস ও অপারেশনস প্ল্যানিং (S&OP)'),
    blocks: [
     ['p', L('S&OP is a regular meeting cycle, usually monthly, that lines up demand, supply and money into one agreed plan. The details differ by company; this is a common outline, not a single official standard.', 'S&OP একটি নিয়মিত সভা-চক্র, সাধারণত মাসিক, যা চাহিদা, সরবরাহ ও অর্থকে একটি সম্মত পরিকল্পনায় আনে। বিস্তারিত কোম্পানিভেদে আলাদা; এটি সাধারণ রূপরেখা, একক সরকারি স্ট্যান্ডার্ড নয়।')],
     ['ol', [L('Data: update sales, stock, orders and capacity.', 'ডেটা: বিক্রি, স্টক, অর্ডার ও সক্ষমতা হালনাগাদ।'), L('Demand review: agree the forecast and note risks.', 'চাহিদা পর্যালোচনা: পূর্বাভাস ঠিক করুন ও ঝুঁকি লিখুন।'), L('Supply review: can we make and ship it? Where are the gaps?', 'সরবরাহ পর্যালোচনা: বানাতে ও পাঠাতে পারব? ফাঁক কোথায়?'), L('Pre-meeting: settle what you can, list the decisions left.', 'প্রাক-সভা: যা পারেন মিটান, বাকি সিদ্ধান্ত তালিকা করুন।'), L('Leaders\' meeting: decide, and record who does what by when.', 'নেতাদের সভা: সিদ্ধান্ত নিন, কে কী কবে করবে লিখুন।')]],
     ['ex', L('Worked example (made-up numbers)', 'কাজের উদাহরণ (বানানো সংখ্যা)'), [
       L('Forecast for next month: 1,200 units. Capacity: 1,000 units. Gap = 200 units.', 'আগামী মাসের পূর্বাভাস: ১,২০০ একক। সক্ষমতা: ১,০০০ একক। ফাঁক = ২০০ একক।'),
       L('Options: overtime for 120, outsource 80. The meeting picks one and records the cost.', 'বিকল্প: ওভারটাইমে ১২০, আউটসোর্সে ৮০। সভা একটি বেছে খরচ লিখে রাখে।')]],
     ['note', L('AI can improve the forecast input. The agreement between teams is still a human job.', 'AI পূর্বাভাসের ইনপুট ভালো করতে পারে। দলগুলোর মধ্যে সম্মতি এখনও মানুষের কাজ।')]],
    qs: [
     mc(L('Forecast 1,200, capacity 1,000. Gap?', 'পূর্বাভাস ১,২০০, সক্ষমতা ১,০০০। ফাঁক?'), [L('200', '২০০'), L('2,200', '২,২০০'), L('20', '২০')], 0, L('1,200 - 1,000 = 200.', '১,২০০ − ১,০০০ = ২০০।')),
     mc(L('S&OP lines up which three things?', 'S&OP কোন তিনটি জিনিস মেলায়?'), [L('Demand, supply and money', 'চাহিদা, সরবরাহ ও অর্থ'), L('Logos, colours, fonts', 'লোগো, রং, ফন্ট'), L('Ports, planes, ships only', 'শুধু বন্দর, বিমান, জাহাজ')], 0, L('One agreed plan across them.', 'তিনটির একটি সম্মত পরিকল্পনা।')),
     mc(L('Who agrees the final plan?', 'চূড়ান্ত পরিকল্পনা কারা ঠিক করেন?'), [L('People from sales, operations and finance', 'সেলস, অপারেশনস ও অর্থের মানুষ'), L('The forecasting software alone', 'শুধু পূর্বাভাস সফটওয়্যার'), L('Nobody', 'কেউ না')], 0, L('Cross-team agreement.', 'দলগুলোর সম্মতি।')),
     tf(L('S&OP has one official worldwide standard outline.', 'S&OP-র একটিই সরকারি বিশ্বব্যাপী রূপরেখা আছে।'), false, L('Companies adapt it.', 'কোম্পানি নিজের মতো বদলায়।')),
     tf(L('The meeting should record who does what by when.', 'সভায় কে কী কবে করবে লিখে রাখা উচিত।'), true, L('Decisions need owners.', 'সিদ্ধান্তের মালিক লাগে।')),
     fl(L('S&OP is usually held every ______ (period).', 'S&OP সাধারণত প্রতি ______ (সময়) হয়।'), ['month', 'monthly', 'মাস', 'মাসে'], L('Monthly.', 'মাসিক।')),
     fl(L('Forecast 900, capacity 750: gap = ______ units.', 'পূর্বাভাস ৯০০, সক্ষমতা ৭৫০: ফাঁক = ______ একক।'), ['150', '১৫০'], L('900 - 750 = 150.', '৯০০ − ৭৫০ = ১৫০।'))] },
  { t: L('2. Control towers and AI alerts', '২. কন্ট্রোল টাওয়ার ও AI সতর্কতা'),
    blocks: [
     ['p', L('A control tower is a shared screen of orders, stock and shipments with alerts when something drifts from plan. The value is acting early on exceptions, not looking at dashboards.', 'কন্ট্রোল টাওয়ার হলো অর্ডার, স্টক ও শিপমেন্টের একটি যৌথ স্ক্রিন, পরিকল্পনা থেকে সরলে সতর্কতা দেয়। মূল্য আগে ব্যতিক্রমে কাজ করায়, ড্যাশবোর্ড দেখায় নয়।')],
     ['ul', [L('Visibility: one view from several systems.', 'দৃশ্যমানতা: কয়েক সিস্টেমের একটি চিত্র।'), L('Alerts: late shipment, low stock, delayed port.', 'সতর্কতা: দেরির শিপমেন্ট, কম স্টক, বন্দরে দেরি।'), L('AI help: predict a likely delay, rank alerts by customer impact, suggest what-if options.', 'AI সাহায্য: সম্ভাব্য দেরি অনুমান, গ্রাহক-প্রভাবে সতর্কতা সাজানো, হোয়াট-ইফ বিকল্প প্রস্তাব।'), L('Limits: poor data, too many alerts, and unclear owners.', 'সীমা: খারাপ ডেটা, বেশি সতর্কতা ও অস্পষ্ট দায়িত্ব।')]],
     ['ex', L('Worked example: alert triage (made-up numbers)', 'কাজের উদাহরণ: সতর্কতা বাছাই (বানানো সংখ্যা)'), [
       L('The tower raises 50 alerts a day. Only 10 affect a customer promise within 3 days.', 'টাওয়ার দিনে ৫০টি সতর্কতা দেয়। মাত্র ১০টি ৩ দিনের মধ্যে গ্রাহকের প্রতিশ্রুতিতে প্রভাব ফেলে।'),
       L('Ranking by impact lets the team work on 10 first: 10 / 50 = 20% of the list.', 'প্রভাব অনুযায়ী সাজালে দল আগে ১০টিতে কাজ করে: ১০ / ৫০ = তালিকার ২০%।')]],
     ['note', L('Too many alerts means people ignore all of them. Tune thresholds and give every alert type an owner.', 'বেশি সতর্কতায় মানুষ সবই উপেক্ষা করে। সীমা ঠিক করুন ও প্রতিটি ধরনের মালিক দিন।')]],
    qs: [
     mc(L('50 alerts, 10 matter within 3 days. Share that matter?', '৫০ সতর্কতা, ১০টি ৩ দিনে গুরুত্বপূর্ণ। অংশ?'), [L('20%', '২০%'), L('5%', '৫%'), L('50%', '৫০%')], 0, L('10 / 50 = 20%.', '১০ / ৫০ = ২০%।')),
     mc(L('The main value of a control tower is:', 'কন্ট্রোল টাওয়ারের মূল মূল্য:'), [L('Acting early on exceptions', 'আগে ব্যতিক্রমে কাজ করা'), L('Looking at charts', 'চার্ট দেখা'), L('Replacing all staff', 'সব কর্মী বদলানো')], 0, L('Early action on problems.', 'সমস্যায় আগাম পদক্ষেপ।')),
     mc(L('A common limit of alerts is:', 'সতর্কতার একটি সাধারণ সীমা:'), [L('Too many, so people ignore them', 'বেশি হওয়ায় মানুষ উপেক্ষা করে'), L('They are too quiet to matter', 'নীরব বলে কাজে লাগে না'), L('They cost nothing', 'কিছুই খরচ নেই')], 0, L('Alert fatigue.', 'সতর্কতায় ক্লান্তি।')),
     tf(L('AI can rank alerts by likely customer impact.', 'AI সম্ভাব্য গ্রাহক-প্রভাবে সতর্কতা সাজাতে পারে।'), true, L('It helps focus attention.', 'মনোযোগ কেন্দ্রীভূত করে।')),
     tf(L('A control tower works well with unreliable data.', 'অবিশ্বস্ত ডেটায়ও কন্ট্রোল টাওয়ার ভালো কাজ করে।'), false, L('Bad data gives false alerts.', 'খারাপ ডেটায় ভুল সতর্কতা আসে।')),
     fl(L('Give every alert type an ______ (a responsible person).', 'প্রতিটি সতর্কতার ধরনে একজন ______ দিন (দায়িত্বশীল ব্যক্তি)।'), ['owner', 'মালিক'], L('An owner.', 'মালিক।')),
     fl(L('40 alerts, 8 matter: 8 / 40 = ______ percent.', '৪০ সতর্কতা, ৮টি গুরুত্বপূর্ণ: ৮ / ৪০ = ______ শতাংশ।'), ['20', '২০'], L('8 / 40 = 0.2.', '৮ / ৪০ = ০.২।'))] }],
  cs: L('Illustrative case (made-up numbers): a retailer\'s weekly review used to list 120 delayed orders. A tower ranks them by customer promise date and shows 18 needing action that day. Planners reroute 11 and tell customers about 7. On-time delivery moves from 88% to 92% over a quarter. Teaching numbers only.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি খুচরা প্রতিষ্ঠানের সাপ্তাহিক পর্যালোচনায় আগে ১২০টি দেরির অর্ডার তালিকাভুক্ত হতো। টাওয়ার গ্রাহকের প্রতিশ্রুত তারিখ অনুযায়ী সাজিয়ে ওই দিন ১৮টিতে পদক্ষেপ দেখায়। পরিকল্পনাকারীরা ১১টি রিরুট করেন, ৭টির ব্যাপারে গ্রাহককে জানান। এক ত্রৈমাসিকে সময়মতো ডেলিভারি ৮৮% থেকে ৯২% হয়। শুধু শেখানোর সংখ্যা।'),
  src: [['NIST AI Risk Management Framework (overview, read 2026-11-29)', 'https://www.nist.gov/itl/ai-risk-management-framework'], ['Hyndman and Athanasopoulos, Forecasting: Principles and Practice (CC BY-NC-SA, reference only, read 2026-11-29)', 'https://otexts.com/fpp3/toolbox.html']]
};

D.m16 = { id: 'm16', n: L('16. Capstone and review', '১৬. ক্যাপস্টোন ও পুনরালোচনা'), svg: 'chain',
  intro: L('Two chapters: work one end-to-end case, then build a 90-day plan and a checklist from the whole course.', 'দুটি অধ্যায়: একটি শুরু-থেকে-শেষ কেস করুন, তারপর পুরো কোর্স থেকে ৯০ দিনের পরিকল্পনা ও চেকলিস্ট বানান।'),
  chapters: [
  { t: L('1. One case, start to finish', '১. একটি কেস, শুরু থেকে শেষ'),
    blocks: [
     ['p', L('Case (made-up numbers): a distributor sells 400 items and runs 2,000 orders a month. Customers complain about late deliveries and stock-outs. Cash is tight. Work through it in the order you have learned.', 'কেস (বানানো সংখ্যা): একটি পরিবেশক ৪০০ আইটেম বিক্রি করে, মাসে ২,০০০ অর্ডার। গ্রাহক দেরির ডেলিভারি ও স্টক-আউটের অভিযোগ করেন। নগদ টানাটানি। যে ক্রমে শিখেছেন সেই ক্রমে কাজ করুন।')],
     ['ol', [L('Define: late deliveries at 12% and stock-outs on 30 items. These are the baseline.', 'নির্ধারণ: দেরির ডেলিভারি ১২% ও ৩০ আইটেমে স্টক-আউট। এগুলোই ভিত্তি।'), L('Data: order dates, promised dates and stock counts are in three files. Join them and fix duplicates.', 'ডেটা: অর্ডারের তারিখ, প্রতিশ্রুত তারিখ ও স্টক গণনা তিন ফাইলে। জোড়া দিন ও ডুপ্লিকেট ঠিক করুন।'), L('Pilot: a simple forecast and reorder point for the 30 items for 6 weeks.', 'পাইলট: ৩০ আইটেমে ৬ সপ্তাহ সহজ পূর্বাভাস ও রিঅর্ডার পয়েন্ট।'), L('Risk: score the two suppliers of the 5 slowest items; plan a second source for one.', 'ঝুঁকি: সবচেয়ে ধীর ৫ আইটেমের দুই সরবরাহকারীর স্কোর করুন; একটির দ্বিতীয় উৎস ভাবুন।'), L('Cost: cost-to-serve is 25 per order, so set a minimum order value for small customers.', 'খরচ: সার্ভ-খরচ প্রতি অর্ডার ২৫, তাই ছোট গ্রাহকের ন্যূনতম অর্ডার মূল্য ঠিক করুন।'), L('Rules and people: no personal data in public tools; every automated alert has an owner.', 'নিয়ম ও মানুষ: পাবলিক টুলে ব্যক্তিগত তথ্য নয়; প্রতিটি স্বয়ংক্রিয় সতর্কতার মালিক আছে।')]],
     ['ex', L('Worked check (made-up numbers)', 'কাজের যাচাই (বানানো সংখ্যা)'), [
       L('Late deliveries 12% of 2,000 orders = 240 orders.', 'দেরির ডেলিভারি ২,০০০-এর ১২% = ২৪০ অর্ডার।'),
       L('After the pilot, late falls to 9%: 180 orders. Improvement = 60 orders, or 3 percentage points.', 'পাইলটের পর দেরি ৯%: ১৮০ অর্ডার। উন্নতি = ৬০ অর্ডার, বা ৩ শতাংশ পয়েন্ট।')]]],
    qs: [
     mc(L('12% of 2,000 orders late. How many?', '২,০০০ অর্ডারের ১২% দেরি। কতগুলো?'), [L('240', '২৪০'), L('24', '২৪'), L('1,200', '১,২০০')], 0, L('2,000 x 0.12 = 240.', '২,০০০ x ০.১২ = ২৪০।')),
     mc(L('Late falls from 12% to 9%. Change in percentage points?', 'দেরি ১২% থেকে ৯% হলো। শতাংশ পয়েন্টে পরিবর্তন?'), [L('3', '৩'), L('25', '২৫'), L('21', '২১')], 0, L('12 - 9 = 3 points.', '১২ − ৯ = ৩ পয়েন্ট।')),
     mc(L('What comes first in the case?', 'কেসে প্রথমে কী?'), [L('Define the problem and baseline', 'সমস্যা ও ভিত্তি নির্ধারণ'), L('Buy a big system', 'বড় সিস্টেম কেনা'), L('Announce success', 'সাফল্য ঘোষণা')], 0, L('Measure before you change.', 'বদলানোর আগে মাপুন।')),
     tf(L('The pilot in the case covers all 400 items at once.', 'কেসের পাইলট একসঙ্গে ৪০০ আইটেম ধরে।'), false, L('It starts with 30 items.', 'শুরু ৩০ আইটেমে।')),
     tf(L('Every automated alert should have an owner.', 'প্রতিটি স্বয়ংক্রিয় সতর্কতার মালিক থাকা উচিত।'), true, L('Otherwise nobody acts.', 'নইলে কেউ কাজ করে না।')),
     fl(L('Late 15% of 1,000 orders = ______ orders.', '১,০০০ অর্ডারের ১৫% দেরি = ______ অর্ডার।'), ['150', '১৫০'], L('1,000 x 0.15.', '১,০০০ x ০.১৫।')),
     fl(L('A set minimum order value helps with cost-to-______.', 'ন্যূনতম অর্ডার মূল্য ঠিক করলে সাহায্য হয় কস্ট-টু-______ এ।'), ['serve', 'সার্ভ'], L('Cost-to-serve.', 'সার্ভ-খরচ।'))] },
  { t: L('2. Your 90-day plan and review checklist', '২. আপনার ৯০ দিনের পরিকল্পনা ও পুনরালোচনা চেকলিস্ট'),
    blocks: [
     ['p', L('Finish by turning what you learned into a small plan you can start this month.', 'শেষ করুন যা শিখেছেন তা এই মাসে শুরু করা যায় এমন ছোট পরিকল্পনায় বদলে।')],
     ['tbl', [L('Days', 'দিন'), L('Do this', 'এটি করুন')], [
       [L('1 to 30', '১ থেকে ৩০'), L('Choose one problem, record the baseline, clean the data', 'একটি সমস্যা বাছুন, ভিত্তি লিখুন, ডেটা পরিষ্কার করুন')],
       [L('31 to 60', '৩১ থেকে ৬০'), L('Run the pilot, review weekly, note what goes wrong', 'পাইলট চালান, সাপ্তাহিক পর্যালোচনা, যা ভুল হয় লিখুন')],
       [L('61 to 90', '৬১ থেকে ৯০'), L('Compare to baseline, count costs, decide stop, fix or grow', 'ভিত্তির সঙ্গে তুলনা, খরচ গুনুন, থামুন/ঠিক করুন/বাড়ান ঠিক করুন')]]],
     ['h', L('Review checklist', 'পুনরালোচনা চেকলিস্ট')],
     ['ul', [L('Data: complete, in one place, trusted.', 'ডেটা: সম্পূর্ণ, এক জায়গায়, বিশ্বস্ত।'), L('Numbers: hand-checked, with a stated method.', 'সংখ্যা: হাতে যাচাই, পদ্ধতিসহ।'), L('People: an owner, a reviewer, someone who can say stop.', 'মানুষ: মালিক, পর্যালোচক, থামানোর অধিকারী।'), L('Fairness and privacy: tested and logged.', 'ন্যায্যতা ও গোপনীয়তা: পরীক্ষিত ও লগ করা।'), L('Claims: honest about limits; no "AI-powered" label without proof.', 'দাবি: সীমা নিয়ে সৎ; প্রমাণ ছাড়া "AI-চালিত" লেবেল নয়।')]],
     ['note', L('This course is self-study and not an accredited qualification. Use it as a starting point, then keep learning from official sources and your own data.', 'এই কোর্স নিজে-শেখার, স্বীকৃত যোগ্যতা নয়। শুরুর ভিত্তি হিসেবে ব্যবহার করুন, তারপর সরকারি উৎস ও নিজের ডেটা থেকে শিখতে থাকুন।')]],
    qs: [
     mc(L('Which comes in days 61 to 90?', '৬১ থেকে ৯০ দিনে কী আসে?'), [L('Compare to baseline and decide', 'ভিত্তির সঙ্গে তুলনা ও সিদ্ধান্ত'), L('Choose the problem', 'সমস্যা বাছাই'), L('Nothing', 'কিছু না')], 0, L('The decision comes at the end.', 'সিদ্ধান্ত শেষে।')),
     mc(L('Which should NOT go on an "AI-powered" label?', 'কোনটি "AI-চালিত" লেবেলে দেওয়া উচিত নয়?'), [L('A claim with no proof', 'প্রমাণহীন দাবি'), L('A tested result', 'পরীক্ষিত ফল'), L('A stated method', 'ঘোষিত পদ্ধতি')], 0, L('Be honest about limits.', 'সীমা নিয়ে সৎ থাকুন।')),
     mc(L('What does this course give you?', 'এই কোর্স আপনাকে কী দেয়?'), [L('Self-study learning, not an accredited qualification', 'নিজে-শেখা, স্বীকৃত যোগ্যতা নয়'), L('A professional licence', 'পেশাগত লাইসেন্স'), L('University endorsement', 'বিশ্ববিদ্যালয়ের অনুমোদন')], 0, L('It is a free self-study course.', 'এটি ফ্রি নিজে-শেখার কোর্স।')),
     tf(L('The first 30 days include recording the baseline.', 'প্রথম ৩০ দিনে ভিত্তি লেখা থাকে।'), true, L('Day 1 to 30: problem, baseline, data.', 'দিন ১–৩০: সমস্যা, ভিত্তি, ডেটা।')),
     tf(L('After 90 days you must always scale up.', '৯০ দিন পর সবসময় বাড়াতেই হবে।'), false, L('You may stop, fix or grow.', 'থামা, ঠিক করা বা বাড়ানো যায়।')),
     fl(L('A 90-day plan has ______ phases of 30 days.', '৯০ দিনের পরিকল্পনায় ৩০ দিনের ______টি ধাপ।'), ['3', '৩', 'three'], L('Three.', 'তিন।')),
     fl(L('Hand-check the ______ (figures you report).', 'হাতে যাচাই করুন ______ (যে অঙ্ক রিপোর্ট করেন)।'), ['numbers', 'figures', 'সংখ্যা', 'সংখ্যাগুলো'], L('The numbers.', 'সংখ্যা।'))] }],
  cs: L('Illustrative case (made-up numbers): the distributor follows its 90-day plan. Late deliveries fall from 12% to 9%, stock-outs from 30 items to 18, and cost per order from 25 to 22. Two items got worse and are reported. It decides to grow the pilot to 60 items and review again in a quarter. Teaching numbers only.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): পরিবেশকটি ৯০ দিনের পরিকল্পনা মানে। দেরির ডেলিভারি ১২% থেকে ৯%, স্টক-আউট ৩০ থেকে ১৮ আইটেম, প্রতি অর্ডার খরচ ২৫ থেকে ২২। দুটি আইটেম খারাপ হয়েছে ও জানানো হয়েছে। পাইলট ৬০ আইটেমে বাড়ানো ও এক ত্রৈমাসিক পরে আবার পর্যালোচনার সিদ্ধান্ত। শুধু শেখানোর সংখ্যা।'),
  src: [['NIST AI Risk Management Framework (overview, read 2026-11-29)', 'https://www.nist.gov/itl/ai-risk-management-framework'], ['GS1, Global Trade Item Number (GTIN), read 2026-11-29', 'https://www.gs1.org/standards/id-keys/gtin']]
};
['m14', 'm15', 'm16'].forEach(id => M.push(D[id]));
})();
