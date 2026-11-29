/* AI-Driven Supply Chain: deep chapters for modules 1-4. Original wording. Bangla is our own translation and may contain mistakes. */
'use strict';
(function () {
const L = (en, bn) => ({ en, bn });
const D = window.AIDEEP = window.AIDEEP || {};
const mc = (q, o, a, why) => ({ k: 'mcq', q, o, a, why });
const tf = (q, a, why) => ({ k: 'tf', q, a, why });
const fl = (q, a, why) => ({ k: 'fill', q, a, why });

D.m1 = { id: 'm1', n: L('1. What AI is and is not', '১. AI কী এবং কী নয়'), svg: 'kinds',
  intro: L('Five chapters: the three kinds of software, how learning works, generative AI, where AI fits in a supply chain, and how to judge results.', 'পাঁচটি অধ্যায়: তিন ধরনের সফটওয়্যার, শেখা কীভাবে হয়, জেনারেটিভ AI, সাপ্লাই চেইনে AI কোথায় বসে, এবং ফল কীভাবে যাচাই করবেন।'),
  chapters: [
  { t: L('1. Rules, learning and the word "AI"', '১. নিয়ম, শেখা এবং "AI" শব্দটি'),
    blocks: [
     ['p', L('People use "AI" for many different things. Before using any tool, you should know which kind of software it is, because the kind decides what it can do, how it fails and how you should check it.', 'মানুষ "AI" শব্দটি অনেক ভিন্ন জিনিসের জন্য ব্যবহার করে। কোনো টুল ব্যবহারের আগে জানা দরকার সেটি কোন ধরনের সফটওয়্যার, কারণ ধরনই ঠিক করে সে কী পারে, কীভাবে ব্যর্থ হয় এবং আপনি কীভাবে যাচাই করবেন।')],
     ['def', L('Artificial intelligence (working definition)', 'কৃত্রিম বুদ্ধিমত্তা (কাজচালানো সংজ্ঞা)'), L('A machine-based system that, for a set of goals, produces outputs such as predictions, recommendations or decisions that influence what happens next. This is our own plain wording, close to the idea used in the NIST AI Risk Management Framework and the ISO/IEC 22989 vocabulary.', 'এমন যন্ত্রভিত্তিক ব্যবস্থা, যা কিছু লক্ষ্য অনুযায়ী পূর্বাভাস, সুপারিশ বা সিদ্ধান্তের মতো ফল দেয় এবং পরে কী ঘটবে তাকে প্রভাবিত করে। এটি আমাদের নিজের সহজ ভাষা, NIST AI Risk Management Framework ও ISO/IEC 22989 শব্দভান্ডারের ধারণার কাছাকাছি।')],
     ['h', L('Kind 1: rule-based software', 'ধরন ১: নিয়মভিত্তিক সফটওয়্যার')],
     ['p', L('A person writes explicit if/then rules. "If stock is below 50, create a purchase request." The same input always gives the same output. You can read the rule and explain every decision. It cannot handle a situation nobody wrote a rule for.', 'একজন মানুষ স্পষ্ট if/then নিয়ম লেখে। "স্টক ৫০-এর নিচে হলে ক্রয় অনুরোধ তৈরি করো।" একই ইনপুটে সবসময় একই ফল। নিয়ম পড়া যায় এবং প্রতিটি সিদ্ধান্ত ব্যাখ্যা করা যায়। যে পরিস্থিতির নিয়ম কেউ লেখেনি তা এটি সামলাতে পারে না।')],
     ['h', L('Kind 2: machine learning (ML)', 'ধরন ২: মেশিন লার্নিং (ML)')],
     ['p', L('Instead of writing rules, you show the software many past examples with known outcomes. It finds patterns and builds its own rule-like model. Example: from three years of weekly sales it learns that sales rise before holidays. It then predicts next week. The model can be accurate without anyone being able to state the exact rule.', 'নিয়ম লেখার বদলে আপনি সফটওয়্যারকে জানা ফলসহ অনেক আগের উদাহরণ দেখান। সে প্যাটার্ন খুঁজে নিজের নিয়মের মতো মডেল বানায়। উদাহরণ: তিন বছরের সাপ্তাহিক বিক্রি থেকে সে শেখে ছুটির আগে বিক্রি বাড়ে। তারপর আগামী সপ্তাহের পূর্বাভাস দেয়। মডেল নিখুঁত সঠিক হতে পারে, অথচ কেউ সঠিক নিয়মটি বলতে পারে না।')],
     ['h', L('Kind 3: generative AI', 'ধরন ৩: জেনারেটিভ AI')],
     ['p', L('Generative AI produces new content such as text, images or code in response to a prompt. It is also learned from data, but its output is open-ended, so the main risk is fluent text that is wrong. We cover it in chapter 3.', 'জেনারেটিভ AI প্রম্পটের জবাবে নতুন লেখা, ছবি বা কোডের মতো কনটেন্ট বানায়। এটিও ডেটা থেকে শেখা, কিন্তু ফল খোলামেলা, তাই প্রধান ঝুঁকি হলো সাবলীল কিন্তু ভুল লেখা। তৃতীয় অধ্যায়ে আমরা এটি দেখব।')],
     ['tbl', [L('Kind', 'ধরন'), L('Built by', 'কীভাবে তৈরি'), L('Output', 'ফল'), L('Main risk', 'প্রধান ঝুঁকি')], [
       [L('Rules', 'নিয়ম'), L('A person writes the logic', 'মানুষ যুক্তি লেখে'), L('Same every time', 'প্রতিবার একই'), L('Misses cases nobody foresaw', 'যা কেউ ভাবেনি তা মিস করে')],
       [L('Machine learning', 'মেশিন লার্নিং'), L('Learned from past data', 'আগের ডেটা থেকে শেখা'), L('A number or a class', 'একটি সংখ্যা বা শ্রেণি'), L('Wrong when the world changes', 'পৃথিবী বদলালে ভুল')],
       [L('Generative AI', 'জেনারেটিভ AI'), L('Learned from large text or image sets', 'বিশাল লেখা বা ছবির সেট থেকে শেখা'), L('New text, image or code', 'নতুন লেখা, ছবি বা কোড'), L('Fluent but wrong output', 'সাবলীল কিন্তু ভুল ফল')]]],
     ['ex', L('Worked example: which kind is it?', 'কাজের উদাহরণ: এটি কোন ধরন?'), [
       L('Case A: "Orders above 10,000 need manager approval." There is a written rule and no learning. It is rule-based.', 'কেস A: "১০,০০০-এর বেশি অর্ডারে ম্যানেজারের অনুমোদন লাগবে।" লিখিত নিয়ম, শেখা নেই। এটি নিয়মভিত্তিক।'),
       L('Case B: A tool studies 5 years of delivery times and predicts tomorrow\'s delay. It learned from data and outputs a number. It is machine learning.', 'কেস B: একটি টুল ৫ বছরের ডেলিভারি সময় দেখে আগামীকালের দেরির পূর্বাভাস দেয়। ডেটা থেকে শেখা, ফল একটি সংখ্যা। এটি মেশিন লার্নিং।'),
       L('Case C: A chat tool writes a polite email to a late supplier. It produces new text from a prompt. It is generative AI.', 'কেস C: একটি চ্যাট টুল দেরি করা সরবরাহকারীকে ভদ্র ইমেইল লেখে। প্রম্পট থেকে নতুন লেখা। এটি জেনারেটিভ AI।')]],
     ['note', L('Why this matters: a rule can be audited line by line. A model must be tested with data. A generative tool must be fact-checked. The checking method follows the kind.', 'কেন গুরুত্বপূর্ণ: নিয়ম লাইন ধরে অডিট করা যায়। মডেল ডেটা দিয়ে পরীক্ষা করতে হয়। জেনারেটিভ টুলের তথ্য যাচাই করতে হয়। কোন ধরন তার উপর যাচাইয়ের পদ্ধতি নির্ভর করে।')]],
    qs: [
     mc(L('A tool applies "if stock < 50 then reorder". What kind is it?', '"স্টক < ৫০ হলে রিঅর্ডার" প্রয়োগ করা টুল কোন ধরন?'), [L('Rule-based software', 'নিয়মভিত্তিক সফটওয়্যার'), L('Generative AI', 'জেনারেটিভ AI'), L('Machine learning', 'মেশিন লার্নিং')], 0, L('A person wrote the rule and nothing is learned.', 'নিয়ম মানুষ লিখেছে, কিছু শেখা হয়নি।')),
     mc(L('Which kind learns patterns from past examples?', 'কোন ধরন আগের উদাহরণ থেকে প্যাটার্ন শেখে?'), [L('Machine learning', 'মেশিন লার্নিং'), L('A fixed if/then rule', 'স্থির if/then নিয়ম'), L('A spreadsheet total', 'স্প্রেডশিটের যোগফল')], 0, L('ML builds its own model from data.', 'ML ডেটা থেকে নিজের মডেল বানায়।')),
     tf(L('A rule-based system gives the same output every time for the same input.', 'নিয়মভিত্তিক সিস্টেম একই ইনপুটে প্রতিবার একই ফল দেয়।'), true, L('It follows written logic with no randomness.', 'এটি লিখিত যুক্তি মানে, এলোমেলো নয়।')),
     tf(L('A machine learning model always lets you read its exact rule.', 'মেশিন লার্নিং মডেলের সঠিক নিয়ম সবসময় পড়া যায়।'), false, L('Often you cannot state the exact rule, so you test it with data instead.', 'প্রায়ই সঠিক নিয়ম বলা যায় না, তাই ডেটা দিয়ে পরীক্ষা করতে হয়।')),
     fl(L('Writing a new email from a prompt is done by ______ AI.', 'প্রম্পট থেকে নতুন ইমেইল লেখে ______ AI।'), ['generative', 'জেনারেটিভ'], L('Generative AI makes new content.', 'জেনারেটিভ AI নতুন কনটেন্ট বানায়।')),
     fl(L('A kind of software built from past data examples is called machine ______.', 'আগের ডেটার উদাহরণ থেকে তৈরি সফটওয়্যারকে বলে মেশিন ______।'), ['learning', 'লার্নিং'], L('Machine learning.', 'মেশিন লার্নিং।')),
     mc(L('How should you check a generative AI answer?', 'জেনারেটিভ AI-এর উত্তর কীভাবে যাচাই করবেন?'), [L('Fact-check it against a reliable source', 'নির্ভরযোগ্য উৎসের সাথে তথ্য মেলান'), L('Trust it if it sounds confident', 'আত্মবিশ্বাসী শোনালে বিশ্বাস করুন'), L('Count the words', 'শব্দ গুনুন')], 0, L('Fluent text can still be wrong.', 'সাবলীল লেখাও ভুল হতে পারে।'))] },
  { t: L('2. How machine learning learns', '২. মেশিন লার্নিং কীভাবে শেখে'),
    blocks: [
     ['p', L('Machine learning is a repeatable process, not magic. Knowing the steps helps you ask good questions of anyone who sells or builds a model.', 'মেশিন লার্নিং একটি পুনরাবৃত্তিযোগ্য প্রক্রিয়া, জাদু নয়। ধাপগুলো জানলে যে মডেল বিক্রি বা বানায় তাকে ভালো প্রশ্ন করতে পারবেন।')],
     ['def', L('Features and label', 'ফিচার ও লেবেল'), L('Features are the inputs the model looks at (month, price, promotion, weather). The label is the answer we want it to predict (units sold). Training means showing the model many rows of features together with the true label.', 'ফিচার হলো মডেল যা দেখে (মাস, দাম, প্রমোশন, আবহাওয়া)। লেবেল হলো যে উত্তর সে অনুমান করবে (বিক্রীত একক)। ট্রেনিং মানে মডেলকে ফিচারসহ সত্যিকারের লেবেলের অনেক সারি দেখানো।')],
     ['h', L('The seven steps', 'সাতটি ধাপ')],
     ['ol', [
       L('Define the question and how success is measured, for example "forecast weekly sales within 10% error".', 'প্রশ্ন ও সাফল্য কীভাবে মাপা হবে ঠিক করুন, যেমন "সাপ্তাহিক বিক্রির পূর্বাভাস ১০% ভুলের মধ্যে"।'),
       L('Collect and clean the data (chapter on data quality in module 2).', 'ডেটা সংগ্রহ ও পরিষ্কার করুন (মডিউল ২-এর ডেটার মান অধ্যায়)।'),
       L('Split the data: most rows for training, a separate part kept hidden for testing.', 'ডেটা ভাগ করুন: বেশিরভাগ সারি ট্রেনিংয়ে, আলাদা অংশ গোপন রেখে পরীক্ষায়।'),
       L('Train the model on the training rows.', 'ট্রেনিং সারিতে মডেলকে প্রশিক্ষণ দিন।'),
       L('Test it on the hidden rows and measure the error.', 'গোপন সারিতে পরীক্ষা করে ভুল মাপুন।'),
       L('If good enough, put it to use with a person checking the output.', 'যথেষ্ট ভালো হলে ব্যবহার শুরু করুন, মানুষ ফল যাচাই করবে।'),
       L('Monitor it and retrain when the world changes.', 'নজর রাখুন এবং পৃথিবী বদলালে আবার প্রশিক্ষণ দিন।')]],
     ['h', L('Overfitting: the most common trap', 'ওভারফিটিং: সবচেয়ে সাধারণ ফাঁদ')],
     ['p', L('A model can memorise the training rows, including their noise, and look perfect on them. It then fails on new rows. That is called overfitting. This is why the test rows must be hidden during training. A model that scores 99% on training and 60% on the hidden test is overfitted and should not be trusted.', 'মডেল ট্রেনিং সারি, তার নয়েজসহ, মুখস্থ করে ফেলতে পারে এবং সেগুলোতে নিখুঁত দেখায়। নতুন সারিতে সে ব্যর্থ হয়। একে ওভারফিটিং বলে। তাই ট্রেনিংয়ের সময় টেস্ট সারি লুকিয়ে রাখতে হয়। যে মডেল ট্রেনিংয়ে ৯৯% কিন্তু গোপন টেস্টে ৬০% পায়, সে ওভারফিটেড, তাকে বিশ্বাস করা ঠিক নয়।')],
     ['ex', L('Worked example: split and test', 'কাজের উদাহরণ: ভাগ ও পরীক্ষা'), [
       L('You have 100 weeks of sales. Keep 80 weeks for training and hide 20 for testing.', 'আপনার ১০০ সপ্তাহের বিক্রি আছে। ৮০ সপ্তাহ ট্রেনিংয়ে রাখুন, ২০ সপ্তাহ পরীক্ষার জন্য লুকান।'),
       L('Train on the 80. On the training weeks the model is right 98% of the time.', '৮০ সপ্তাহে ট্রেনিং দিন। ট্রেনিং সপ্তাহে মডেল ৯৮% সঠিক।'),
       L('Now test on the hidden 20. It is right only 62% of the time.', 'এবার গোপন ২০ সপ্তাহে পরীক্ষা। সে মাত্র ৬২% সঠিক।'),
       L('The gap of 98% against 62% shows overfitting. Simplify the model or add more data, then test again.', '৯৮% বনাম ৬২%-এর ব্যবধান ওভারফিটিং দেখায়। মডেল সহজ করুন বা আরও ডেটা দিন, তারপর আবার পরীক্ষা করুন।')]],
     ['note', L('Question to ask any vendor: "What was the error on data the model had never seen, and how recent was that data?"', 'যেকোনো বিক্রেতাকে প্রশ্ন: "মডেল যে ডেটা কখনো দেখেনি তাতে ভুল কত ছিল, এবং সেই ডেটা কত নতুন ছিল?"')]],
    qs: [
     mc(L('In forecasting weekly sales, what is the "label"?', 'সাপ্তাহিক বিক্রির পূর্বাভাসে "লেবেল" কী?'), [L('The units sold that we want to predict', 'বিক্রীত একক, যা আমরা অনুমান করতে চাই'), L('The company name', 'কোম্পানির নাম'), L('The colour of the chart', 'চার্টের রং')], 0, L('The label is the target answer.', 'লেবেল হলো লক্ষ্য উত্তর।')),
     mc(L('Why keep part of the data hidden during training?', 'ট্রেনিংয়ের সময় ডেটার একটি অংশ লুকানো হয় কেন?'), [L('To test the model on rows it has never seen', 'মডেল যে সারি দেখেনি তাতে পরীক্ষা করতে'), L('To save disk space', 'ডিস্কের জায়গা বাঁচাতে'), L('To make training faster only', 'শুধু ট্রেনিং দ্রুত করতে')], 0, L('Only unseen rows show real performance.', 'না-দেখা সারিই আসল সক্ষমতা দেখায়।')),
     tf(L('A model that scores 99% on training data and 60% on hidden test data is probably overfitted.', 'ট্রেনিং ডেটায় ৯৯% ও গোপন টেস্টে ৬০% পাওয়া মডেল সম্ভবত ওভারফিটেড।'), true, L('A large gap is the classic sign.', 'বড় ব্যবধানই ক্লাসিক লক্ষণ।')),
     tf(L('Once trained, a model never needs updating.', 'একবার ট্রেনিং হলে মডেলকে আর হালনাগাদ করতে হয় না।'), false, L('Demand and the world change, so models are monitored and retrained.', 'চাহিদা ও পৃথিবী বদলায়, তাই মডেলের উপর নজর রাখতে ও আবার প্রশিক্ষণ দিতে হয়।')),
     fl(L('A model that memorises its training rows and fails on new ones is ______.', 'যে মডেল ট্রেনিং সারি মুখস্থ করে নতুন সারিতে ব্যর্থ হয় সে ______।'), ['overfitted', 'overfitting', 'ওভারফিটেড', 'ওভারফিটিং'], L('This is called overfitting.', 'একে ওভারফিটিং বলে।')),
     fl(L('You keep 80 of 100 weeks for training. How many weeks are hidden for testing?', '১০০ সপ্তাহের ৮০ ট্রেনিংয়ে রাখলে পরীক্ষার জন্য লুকানো সপ্তাহ কত?'), ['20', '২০'], L('100 minus 80 is 20.', '১০০ - ৮০ = ২০।')),
     mc(L('Which step comes right after training?', 'ট্রেনিংয়ের ঠিক পরের ধাপ কোনটি?'), [L('Test on hidden rows and measure error', 'গোপন সারিতে পরীক্ষা ও ভুল মাপা'), L('Deploy without checking', 'যাচাই ছাড়া চালু'), L('Delete the data', 'ডেটা মুছে ফেলা')], 0, L('Testing comes before use.', 'ব্যবহারের আগে পরীক্ষা।'))] },
  { t: L('3. Generative AI and language models', '৩. জেনারেটিভ AI ও ল্যাঙ্গুয়েজ মডেল'),
    blocks: [
     ['p', L('Generative AI tools such as chat assistants can draft emails, summarise long documents, explain a topic or write simple code. For office work they are useful as a fast first draft. They are not a source of truth.', 'চ্যাট অ্যাসিস্ট্যান্টের মতো জেনারেটিভ AI টুল ইমেইল খসড়া, দীর্ঘ ডকুমেন্টের সারাংশ, বিষয়ের ব্যাখ্যা বা সহজ কোড লিখতে পারে। অফিসের কাজে দ্রুত প্রথম খসড়া হিসেবে এগুলো কাজের। এগুলো সত্যের উৎস নয়।')],
     ['def', L('Large language model (LLM)', 'বৃহৎ ল্যাঙ্গুয়েজ মডেল (LLM)'), L('A model trained on very large amounts of text. It predicts which words are likely to come next, over and over, to build a reply. It does not look facts up unless it is connected to a source.', 'অনেক বিশাল পরিমাণ লেখায় প্রশিক্ষিত মডেল। উত্তর গড়তে সে বারবার অনুমান করে পরের কোন শব্দ হতে পারে। কোনো উৎসের সাথে যুক্ত না থাকলে সে তথ্য খুঁজে দেখে না।')],
     ['h', L('What it does well in supply chain work', 'সাপ্লাই চেইনের কাজে যা ভালো পারে')],
     ['ul', [
       L('Drafting: supplier emails, customer updates, meeting notes, job descriptions.', 'খসড়া: সরবরাহকারীকে ইমেইল, গ্রাহককে আপডেট, মিটিং নোট, চাকরির বিবরণ।'),
       L('Summarising: a 30-page contract or a long email thread into key points you then verify.', 'সারাংশ: ৩০ পৃষ্ঠার চুক্তি বা লম্বা ইমেইল থ্রেড থেকে মূল পয়েন্ট, যা আপনি পরে যাচাই করবেন।'),
       L('Explaining: what a term such as "demurrage" means, in simple words.', 'ব্যাখ্যা: "ডেমারেজ"-এর মতো শব্দের অর্থ সহজ ভাষায়।'),
       L('Helping with spreadsheets: suggesting a formula you then test.', 'স্প্রেডশিটে সাহায্য: ফর্মুলার পরামর্শ, যা আপনি পরে পরীক্ষা করবেন।')]],
     ['h', L('Where it fails', 'যেখানে ব্যর্থ হয়')],
     ['ul', [
       L('Hallucination: it can state a wrong fact, a made-up number or a fake source in a confident tone.', 'হ্যালুসিনেশন: আত্মবিশ্বাসী সুরে ভুল তথ্য, বানানো সংখ্যা বা ভুয়া উৎস বলতে পারে।'),
       L('Arithmetic and exact lookups: it can get sums, rates or HS codes wrong. Use a calculator or the official source.', 'হিসাব ও সঠিক খোঁজ: যোগ, রেট বা HS কোড ভুল হতে পারে। ক্যালকুলেটর বা সরকারি উৎস ব্যবহার করুন।'),
       L('Out-of-date knowledge: rules, tariffs and prices change after the model was trained.', 'পুরনো জ্ঞান: নিয়ম, শুল্ক ও দাম মডেল প্রশিক্ষণের পরে বদলায়।'),
       L('Privacy: text you paste into a tool may leave your device. Never paste secrets, personal data or confidential contracts into a tool your employer has not approved.', 'গোপনীয়তা: টুলে পেস্ট করা লেখা আপনার ডিভাইসের বাইরে যেতে পারে। নিয়োগকর্তা অনুমোদন না করা টুলে গোপন তথ্য, ব্যক্তিগত তথ্য বা গোপনীয় চুক্তি কখনো পেস্ট করবেন না।')]],
     ['ex', L('Worked example: a safe way to use it', 'কাজের উদাহরণ: নিরাপদে ব্যবহারের উপায়'), [
       L('Task: you must tell a supplier that a delivery is 3 days late and ask for a new date.', 'কাজ: সরবরাহকারীকে জানাতে হবে ডেলিভারি ৩ দিন দেরি এবং নতুন তারিখ চাইতে হবে।'),
       L('Prompt: give role, goal, facts and tone, for example "Write a short, polite email. Order 4521 is 3 days late. Ask for a confirmed new date by Friday."', 'প্রম্পট: ভূমিকা, লক্ষ্য, তথ্য ও সুর দিন, যেমন "ছোট ভদ্র ইমেইল লেখো। অর্ডার ৪৫২১ তিন দিন দেরি। শুক্রবারের মধ্যে নিশ্চিত নতুন তারিখ চাও।"'),
       L('Check: read the draft. Is the order number right? Is the date right? Is any promise included that you did not intend?', 'যাচাই: খসড়া পড়ুন। অর্ডার নম্বর ঠিক? তারিখ ঠিক? এমন কোনো প্রতিশ্রুতি আছে যা আপনি দিতে চাননি?'),
       L('Send it yourself. You, not the tool, are responsible for what goes out.', 'নিজে পাঠান। কী যাচ্ছে তার দায় আপনার, টুলের নয়।')]],
     ['note', L('Rule of thumb: use generative AI for first drafts and ideas, and use official sources and calculators for facts and numbers.', 'সহজ নিয়ম: প্রথম খসড়া ও আইডিয়ায় জেনারেটিভ AI, তথ্য ও সংখ্যায় সরকারি উৎস ও ক্যালকুলেটর।')]],
    qs: [
     mc(L('What does a large language model mainly do?', 'বৃহৎ ল্যাঙ্গুয়েজ মডেল মূলত কী করে?'), [L('Predicts likely next words to build a reply', 'উত্তর গড়তে পরের সম্ভাব্য শব্দ অনুমান করে'), L('Looks facts up in a database every time', 'প্রতিবার ডেটাবেসে তথ্য খোঁজে'), L('Checks the law for you', 'আপনার জন্য আইন যাচাই করে')], 0, L('It predicts text; it does not verify facts.', 'এটি লেখা অনুমান করে; তথ্য যাচাই করে না।')),
     mc(L('A tool states a source that does not exist. This is called:', 'একটি টুল এমন উৎস বলল যা নেই। একে বলে:'), [L('Hallucination', 'হ্যালুসিনেশন'), L('Overfitting', 'ওভারফিটিং'), L('Slotting', 'স্লটিং')], 0, L('Confident but made-up content is a hallucination.', 'আত্মবিশ্বাসী কিন্তু বানানো কনটেন্ট হলো হ্যালুসিনেশন।')),
     tf(L('It is safe to paste a confidential contract into any free AI tool.', 'যেকোনো ফ্রি AI টুলে গোপনীয় চুক্তি পেস্ট করা নিরাপদ।'), false, L('Text may leave your device. Use only tools your employer approved.', 'লেখা ডিভাইসের বাইরে যেতে পারে। শুধু নিয়োগকর্তার অনুমোদিত টুল ব্যবহার করুন।')),
     tf(L('You remain responsible for an email you send that an AI tool drafted.', 'AI টুলের খসড়া করা ইমেইল পাঠালে দায় আপনারই।'), true, L('The sender is accountable, not the tool.', 'প্রেরক দায়ী, টুল নয়।')),
     fl(L('Rules, tariffs and prices can change after training, so the knowledge can be out of ______.', 'নিয়ম, শুল্ক ও দাম প্রশিক্ষণের পরে বদলায়, তাই জ্ঞান হতে পারে ______।'), ['date', 'তারিখ', 'পুরনো'], L('Out of date.', 'পুরনো (out of date)।')),
     fl(L('A good prompt gives role, goal, facts and ______.', 'ভালো প্রম্পটে ভূমিকা, লক্ষ্য, তথ্য এবং ______ দিন।'), ['tone', 'সুর'], L('Tone shapes the style of the draft.', 'সুর খসড়ার ধরন ঠিক করে।')),
     mc(L('For an exact HS code or tariff rate you should:', 'সঠিক HS কোড বা শুল্ক হারের জন্য আপনার উচিত:'), [L('Check the official source', 'সরকারি উৎস দেখা'), L('Trust the chat answer', 'চ্যাটের উত্তরে বিশ্বাস'), L('Guess', 'অনুমান')], 0, L('Exact lookups need official sources.', 'সঠিক খোঁজে সরকারি উৎস লাগে।'))] },
  { t: L('4. Where AI fits in a supply chain', '৪. সাপ্লাই চেইনে AI কোথায় বসে'),
    blocks: [
     ['p', L('A supply chain moves goods, money and information from suppliers to customers. AI works mostly on the information side: it turns data into predictions and recommendations. The physical work still needs people and equipment.', 'সাপ্লাই চেইন সরবরাহকারী থেকে গ্রাহক পর্যন্ত পণ্য, টাকা ও তথ্য সরায়। AI মূলত তথ্যের দিকে কাজ করে: ডেটাকে পূর্বাভাস ও সুপারিশে বদলায়। শারীরিক কাজে এখনও মানুষ ও যন্ত্র লাগে।')],
     ['pic', 'pipeline'],
     ['h', L('A map of uses (each is a later module)', 'ব্যবহারের মানচিত্র (প্রতিটি পরের একটি মডিউল)')],
     ['tbl', [L('Area', 'ক্ষেত্র'), L('Typical AI use', 'সাধারণ AI ব্যবহার'), L('Output', 'ফল')], [
       [L('Planning', 'পরিকল্পনা'), L('Demand forecast', 'চাহিদার পূর্বাভাস'), L('Units per week', 'সপ্তাহে একক')],
       [L('Inventory', 'ইনভেন্টরি'), L('Safety stock and reorder point', 'সেফটি স্টক ও রিঅর্ডার পয়েন্ট'), L('When and how much to order', 'কখন ও কত অর্ডার')],
       [L('Procurement', 'প্রকিউরমেন্ট'), L('Spend analysis, supplier risk', 'খরচ বিশ্লেষণ, সরবরাহকারী ঝুঁকি'), L('Alerts and scores', 'সতর্কতা ও স্কোর')],
       [L('Warehouse', 'গুদাম'), L('Pick paths, robots, vision', 'পিক পথ, রোবট, ভিশন'), L('Faster, fewer errors', 'দ্রুত, কম ভুল')],
       [L('Transport', 'পরিবহন'), L('Routing, ETA', 'রুটিং, ETA'), L('Route and arrival range', 'রুট ও আসার পরিসর')],
       [L('Visibility', 'দৃশ্যমানতা'), L('Sensors and tracking', 'সেন্সর ও ট্র্যাকিং'), L('Where it is, what condition', 'কোথায়, কী অবস্থায়')]]],
     ['h', L('What AI cannot do', 'AI যা পারে না')],
     ['ul', [
       L('It cannot fix bad data. If records are wrong or late, forecasts will be wrong or late (module 2).', 'খারাপ ডেটা ঠিক করতে পারে না। রেকর্ড ভুল বা দেরির হলে পূর্বাভাসও ভুল বা দেরির হবে (মডিউল ২)।'),
       L('It cannot predict what has no pattern in the past, such as a sudden border closure or a new competitor.', 'যার আগের কোনো প্যাটার্ন নেই তা অনুমান করতে পারে না, যেমন হঠাৎ সীমান্ত বন্ধ বা নতুন প্রতিযোগী।'),
       L('It cannot take responsibility. A person must own each decision, especially about people, safety and money.', 'দায় নিতে পারে না। প্রতিটি সিদ্ধান্তের মালিক একজন মানুষ, বিশেষ করে মানুষ, নিরাপত্তা ও টাকার বিষয়ে।'),
       L('It cannot replace process basics. A messy process made faster is still messy.', 'প্রক্রিয়ার মৌলিক জিনিস বদলাতে পারে না। এলোমেলো প্রক্রিয়া দ্রুত হলেও এলোমেলোই থাকে।')]],
     ['ex', L('Worked example: is AI the right tool?', 'কাজের উদাহরণ: AI কি সঠিক টুল?'), [
       L('Problem: invoices are paid late. First ask why. If the cause is missing purchase order numbers on invoices, a simple rule that blocks invoices without a number fixes it.', 'সমস্যা: ইনভয়েস দেরিতে পরিশোধ হয়। আগে কারণ জিজ্ঞাসা করুন। কারণ ইনভয়েসে পারচেজ অর্ডার নম্বর না থাকা হলে, নম্বর ছাড়া ইনভয়েস আটকানো সহজ নিয়মই সমাধান।'),
       L('Problem: you stock 8,000 items and demand changes by season and promotion. A rule is too crude, and a forecast model can learn the seasonal pattern.', 'সমস্যা: আপনি ৮,০০০ আইটেম রাখেন এবং চাহিদা মৌসুম ও প্রমোশনে বদলায়। নিয়ম খুব মোটা, ফোরকাস্ট মডেল মৌসুমি প্যাটার্ন শিখতে পারে।'),
       L('Rule of choice: use the simplest tool that solves the problem, and move to ML only when rules cannot cope.', 'বাছাইয়ের নিয়ম: সমস্যা মেটায় এমন সবচেয়ে সহজ টুল ব্যবহার করুন, নিয়ম না পারলে তবেই ML।')]]],
    qs: [
     mc(L('AI works mostly on which flow in a supply chain?', 'সাপ্লাই চেইনের কোন প্রবাহে AI মূলত কাজ করে?'), [L('Information', 'তথ্য'), L('Physical lifting', 'শারীরিক তোলা'), L('Road building', 'রাস্তা বানানো')], 0, L('It turns data into predictions and recommendations.', 'এটি ডেটাকে পূর্বাভাস ও সুপারিশে বদলায়।')),
     mc(L('Invoices are paid late because many lack a purchase order number. Best first fix?', 'অনেক ইনভয়েসে পারচেজ অর্ডার নম্বর নেই বলে পরিশোধ দেরি। প্রথম সেরা সমাধান?'), [L('A simple rule that blocks invoices without a number', 'নম্বর ছাড়া ইনভয়েস আটকানোর সহজ নিয়ম'), L('A deep learning model', 'ডিপ লার্নিং মডেল'), L('A robot', 'রোবট')], 0, L('Use the simplest tool that solves the cause.', 'কারণ মেটায় এমন সহজতম টুল ব্যবহার করুন।')),
     tf(L('AI can fix wrong records without any human effort.', 'মানুষের কোনো চেষ্টা ছাড়াই AI ভুল রেকর্ড ঠিক করতে পারে।'), false, L('Bad data gives bad forecasts.', 'খারাপ ডেটায় খারাপ পূর্বাভাস।')),
     tf(L('A person must own decisions about people, safety and money.', 'মানুষ, নিরাপত্তা ও টাকা নিয়ে সিদ্ধান্তের মালিক একজন মানুষ হতে হবে।'), true, L('A tool cannot take responsibility.', 'টুল দায় নিতে পারে না।')),
     fl(L('Forecasting weekly units belongs to the ______ area.', 'সাপ্তাহিক একক পূর্বাভাস ______ ক্ষেত্রে পড়ে।'), ['planning', 'পরিকল্পনা'], L('Demand forecasting is planning.', 'চাহিদার পূর্বাভাস পরিকল্পনা।')),
     fl(L('Rule of choice: use the ______ tool that solves the problem.', 'বাছাইয়ের নিয়ম: সমস্যা মেটায় এমন ______ টুল ব্যবহার করুন।'), ['simplest', 'সহজতম', 'সবচেয়ে সহজ'], L('Simplest first.', 'সহজতম আগে।')),
     mc(L('Which event is hardest for a model trained on past data?', 'অতীত ডেটায় প্রশিক্ষিত মডেলের জন্য কোন ঘটনা সবচেয়ে কঠিন?'), [L('A sudden border closure with no past pattern', 'আগের প্যাটার্নহীন হঠাৎ সীমান্ত বন্ধ'), L('A weekly sales cycle', 'সাপ্তাহিক বিক্রির চক্র'), L('A yearly holiday peak', 'বার্ষিক ছুটির চূড়া')], 0, L('No past pattern means nothing to learn from.', 'আগের প্যাটার্ন না থাকলে শেখার কিছু নেই।'))] },
  { t: L('5. Judging AI results: errors, bias and the human in the loop', '৫. AI-এর ফল যাচাই: ভুল, পক্ষপাত ও মানুষের ভূমিকা'),
    blocks: [
     ['p', L('A tool that sounds sure is not the same as a tool that is right. This chapter gives you three habits: measure the error, look for bias, and keep a person in charge of important decisions.', 'যে টুল নিশ্চিত শোনায় আর যে টুল সঠিক, দুটো এক নয়। এই অধ্যায়ে তিনটি অভ্যাস: ভুল মাপুন, পক্ষপাত খুঁজুন, এবং গুরুত্বপূর্ণ সিদ্ধান্তে মানুষকে দায়িত্বে রাখুন।')],
     ['h', L('Habit 1: measure the error', 'অভ্যাস ১: ভুল মাপুন')],
     ['def', L('Absolute percentage error (APE)', 'অ্যাবসলিউট পারসেন্টেজ এরর (APE)'), L('APE = |actual - forecast| divided by actual, times 100. It tells you how far off a forecast was, as a percentage, ignoring whether it was too high or too low.', 'APE = |আসল - পূর্বাভাস| ÷ আসল × ১০০। পূর্বাভাস শতকরা কতটা ভুল ছিল তা বলে, বেশি না কম তা বিবেচনা না করে।')],
     ['ex', L('Worked example: APE step by step', 'কাজের উদাহরণ: ধাপে ধাপে APE'), [
       L('Actual sales were 200 units. The forecast was 180.', 'আসল বিক্রি ছিল ২০০ একক। পূর্বাভাস ছিল ১৮০।'),
       L('Difference = |200 - 180| = 20.', 'পার্থক্য = |২০০ - ১৮০| = ২০।'),
       L('Divide by the actual: 20 / 200 = 0.10.', 'আসল দিয়ে ভাগ: ২০ / ২০০ = ০.১০।'),
       L('Times 100 gives 10%. The forecast was 10% off.', '১০০ দিয়ে গুণ করলে ১০%। পূর্বাভাস ১০% ভুল ছিল।')]],
     ['p', L('Average the APE over many periods to get MAPE. Always compare against a simple baseline, such as "same as last week". If a complex model is not clearly better than the baseline, use the baseline.', 'অনেক সময়কালের APE-এর গড় নিলে MAPE হয়। সবসময় সহজ বেসলাইনের সাথে তুলনা করুন, যেমন "গত সপ্তাহের মতোই"। জটিল মডেল বেসলাইনের চেয়ে স্পষ্ট ভালো না হলে বেসলাইন ব্যবহার করুন।')],
     ['h', L('Habit 2: look for bias', 'অভ্যাস ২: পক্ষপাত খুঁজুন')],
     ['p', L('A model learns from past data, so it can copy past unfairness or gaps. Example: a supplier-scoring model trained only on suppliers you used before may score new small suppliers low simply because it has little data on them. Check results by group (new against old, small against large) and ask whether differences are justified.', 'মডেল আগের ডেটা থেকে শেখে, তাই আগের অন্যায় বা ফাঁক নকল করতে পারে। উদাহরণ: শুধু আগে ব্যবহার করা সরবরাহকারীর ডেটায় প্রশিক্ষিত স্কোরিং মডেল নতুন ছোট সরবরাহকারীকে কম স্কোর দিতে পারে, শুধু ডেটা কম বলে। গ্রুপ ধরে (নতুন বনাম পুরনো, ছোট বনাম বড়) ফল দেখুন এবং পার্থক্য যুক্তিসঙ্গত কিনা জিজ্ঞাসা করুন।')],
     ['h', L('Habit 3: keep a human in the loop', 'অভ্যাস ৩: মানুষকে দায়িত্বে রাখুন')],
     ['ul', [
       L('Low risk and reversible (a suggested reorder quantity): the tool may act, a person reviews exceptions.', 'কম ঝুঁকি ও ফেরানো যায় (প্রস্তাবিত রিঅর্ডার পরিমাণ): টুল কাজ করতে পারে, ব্যতিক্রম মানুষ দেখে।'),
       L('Medium risk (dropping a supplier): the tool recommends, a person decides.', 'মাঝারি ঝুঁকি (সরবরাহকারী বাদ দেওয়া): টুল সুপারিশ করে, মানুষ সিদ্ধান্ত নেয়।'),
       L('High risk (safety, legal, people decisions): a person decides with the evidence, and the decision is recorded.', 'বেশি ঝুঁকি (নিরাপত্তা, আইনি, মানুষ সংক্রান্ত সিদ্ধান্ত): মানুষ প্রমাণ দেখে সিদ্ধান্ত নেয় এবং তা লিখে রাখা হয়।')]],
     ['note', L('Public frameworks such as the NIST AI Risk Management Framework ask organisations to govern, map, measure and manage AI risks. The same ideas, in small form, are in these three habits.', 'NIST AI Risk Management Framework-এর মতো প্রকাশ্য কাঠামো প্রতিষ্ঠানকে AI ঝুঁকি পরিচালনা, চিহ্নিত, পরিমাপ ও ব্যবস্থাপনা করতে বলে। এই তিন অভ্যাসে একই ধারণা ছোট আকারে আছে।')]],
    gen: true,
    qs: [
     mc(L('Actual 200, forecast 180. Absolute percentage error?', 'আসল ২০০, পূর্বাভাস ১৮০। অ্যাবসলিউট পারসেন্টেজ এরর?'), [L('10%', '১০%'), L('20%', '২০%'), L('11%', '১১%')], 0, L('20 / 200 x 100 = 10%.', '২০ / ২০০ × ১০০ = ১০%।')),
     mc(L('A complex model is not clearly better than "same as last week". What should you use?', 'জটিল মডেল "গত সপ্তাহের মতোই"-এর চেয়ে স্পষ্ট ভালো নয়। কী ব্যবহার করবেন?'), [L('The simple baseline', 'সহজ বেসলাইন'), L('The complex model anyway', 'তবুও জটিল মডেল'), L('Neither, stop forecasting', 'কোনোটি না, পূর্বাভাস বন্ধ')], 0, L('Simpler is better when accuracy is equal.', 'নির্ভুলতা সমান হলে সহজটিই ভালো।')),
     tf(L('A supplier-scoring model can mark new small suppliers low only because it has little data on them.', 'শুধু ডেটা কম বলেই সরবরাহকারী-স্কোরিং মডেল নতুন ছোট সরবরাহকারীকে কম নম্বর দিতে পারে।'), true, L('This is a form of data bias, so check results by group.', 'এটি ডেটা পক্ষপাতের একটি রূপ, তাই গ্রুপ ধরে ফল দেখুন।')),
     tf(L('For a safety or legal decision, the AI tool alone should decide.', 'নিরাপত্তা বা আইনি সিদ্ধান্তে শুধু AI টুলই সিদ্ধান্ত নেবে।'), false, L('A person decides and records the decision.', 'মানুষ সিদ্ধান্ত নেয় ও লিখে রাখে।')),
     fl(L('Actual 50, forecast 45. The absolute error is ______ units.', 'আসল ৫০, পূর্বাভাস ৪৫। অ্যাবসলিউট ভুল ______ একক।'), ['5', '৫'], L('|50 - 45| = 5.', '|৫০ - ৪৫| = ৫।')),
     fl(L('Averaging the percentage error over many periods gives ______ (three letters).', 'অনেক সময়কালের শতকরা ভুলের গড় থেকে পাওয়া যায় ______ (তিন অক্ষর)।'), ['mape', 'ম্যাপ'], L('MAPE, mean absolute percentage error.', 'MAPE, মিন অ্যাবসলিউট পারসেন্টেজ এরর।')),
     mc(L('Which habit is about copying past unfairness?', 'কোন অভ্যাস আগের অন্যায় নকল করা নিয়ে?'), [L('Look for bias', 'পক্ষপাত খোঁজা'), L('Measure the error', 'ভুল মাপা'), L('Write longer prompts', 'লম্বা প্রম্পট লেখা')], 0, L('Check results by group.', 'গ্রুপ ধরে ফল দেখুন।'))] }
  ],
  reality: L('Reality check: the AI tool is only as good as its data, its test and the person who checks it. Ask for the error on unseen data, compare with a simple baseline, and keep a person responsible for important decisions.', 'বাস্তব যাচাই: AI টুল তার ডেটা, পরীক্ষা এবং যে মানুষ যাচাই করে তার মানের চেয়ে ভালো হয় না। না-দেখা ডেটায় ভুল কত তা জানতে চান, সহজ বেসলাইনের সাথে তুলনা করুন, গুরুত্বপূর্ণ সিদ্ধান্তে মানুষকে দায়ী রাখুন।'),
  cs: L('Illustrative case (made-up numbers): a distributor tries a forecasting tool for 200 products. On hidden test weeks it has an average error of 14%, while "same as last week" has 22%. It uses the tool for steady products and keeps planners in charge of promotions and new products, where the error is 35%. It reviews the numbers every month. The lesson: measure on unseen data, use the tool where it helps, and keep people for the hard cases.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি পরিবেশক ২০০ পণ্যের জন্য ফোরকাস্ট টুল চেষ্টা করে। গোপন টেস্ট সপ্তাহে গড় ভুল ১৪%, আর "গত সপ্তাহের মতোই"-তে ২২%। স্থির পণ্যে টুল ব্যবহার করে এবং প্রমোশন ও নতুন পণ্যে (যেখানে ভুল ৩৫%) প্ল্যানাররা দায়িত্বে থাকে। প্রতি মাসে সংখ্যা পর্যালোচনা করে। শিক্ষা: না-দেখা ডেটায় মাপুন, যেখানে সাহায্য করে সেখানে টুল ব্যবহার করুন, কঠিন ক্ষেত্রে মানুষ রাখুন।'),
  src: [['NIST AI Risk Management Framework, read 2026-11-29 (US government, public)', 'https://www.nist.gov/itl/ai-risk-management-framework'], ['ISO/IEC 22989:2022 AI concepts and terminology (standard page, summary only; the standard text is paid and not copied), read 2026-11-29', 'https://www.iso.org/standard/74296.html'], ['Forecasting: Principles and Practice, 3rd ed., Hyndman and Athanasopoulos (free online book, licence CC BY-NC-SA 4.0; used as a reference only, our text is original), read 2026-11-29', 'https://otexts.com/fpp3/toolbox.html']]
};
})();
