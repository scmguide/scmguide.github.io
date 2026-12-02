/* Foundations of AI-Driven Supply Chain: short course with its own exam. The self-study record comes only from the exam result. */
'use strict';
(function () {
const COURSE = 'Foundations of AI-Driven Supply Chain';
const L = (en, bn) => ({ en, bn });
const tf = (q, a, why) => ({ k: 'tf', q, a, why });
const fl = (q, a, why) => ({ k: 'fill', q, a, why });
/* per-lesson extra content: a worked example, plus a true/false and a fill-in question */
const EXTRA = [
  { ex: [L('Task: label three tools. (a) "If stock < 100, reorder." (b) A tool that learns weekly demand from 3 years of sales. (c) A chat tool that writes a supplier email.', 'কাজ: তিনটি টুলকে লেবেল দিন। (ক) "স্টক < ১০০ হলে রিঅর্ডার।" (খ) ৩ বছরের বিক্রি থেকে সাপ্তাহিক চাহিদা শেখা টুল। (গ) সরবরাহকারীকে ইমেইল লেখা চ্যাট টুল।'), L('Answer: (a) rules, (b) machine learning, (c) generative AI. Each needs a different check: audit the rule, test the model on unseen data, fact-check the text.', 'উত্তর: (ক) নিয়ম, (খ) মেশিন লার্নিং, (গ) জেনারেটিভ AI। প্রতিটির যাচাই ভিন্ন: নিয়ম অডিট, মডেল না-দেখা ডেটায় পরীক্ষা, লেখার তথ্য যাচাই।')],
    tf: tf(L('A rule-based tool changes its behaviour by itself as data arrives.', 'নিয়মভিত্তিক টুল ডেটা আসার সাথে নিজে আচরণ বদলায়।'), false, L('Rules change only when a person edits them.', 'মানুষ বদলালেই নিয়ম বদলায়।')),
    fl: fl(L('A tool that writes new text from a prompt is ______ AI.', 'প্রম্পট থেকে নতুন লেখা লেখা টুল ______ AI।'), ['generative', 'জেনারেটিভ'], L('Generative AI.', 'জেনারেটিভ AI।')) },
  { ex: [L('A data table has 2,000 order lines and 300 blank delivery dates. Completeness = 100% - 300/2,000 = 85%.', '২,০০০ অর্ডার লাইনে ৩০০ তারিখ ফাঁকা। সম্পূর্ণতা = ১০০% - ৩০০/২,০০০ = ৮৫%।'), L('If your rule is 95%, fix the source first. Then merge duplicate item codes so demand is not split.', 'আপনার নিয়ম ৯৫% হলে আগে উৎস ঠিক করুন। তারপর ডুপ্লিকেট আইটেম কোড মেলান যাতে চাহিদা ভাগ না হয়।')],
    tf: tf(L('A month with zero sales caused by a stockout means demand was zero.', 'স্টক-আউটে শূন্য বিক্রির মাস মানে চাহিদা শূন্য ছিল।'), false, L('Demand was hidden by lack of stock.', 'স্টক না থাকায় চাহিদা ঢাকা পড়েছিল।')),
    fl: fl(L('The five checks are complete, accurate, consistent, timely and ______.', 'পাঁচ যাচাই: সম্পূর্ণ, নির্ভুল, সামঞ্জস্যপূর্ণ, সময়োপযোগী এবং ______।'), ['unique', 'অনন্য'], L('Unique: each thing is listed once.', 'অনন্য: প্রতিটি জিনিস একবার।')) },
  { ex: [L('Actual 120, forecast 108. Error = 12. APE = 12 / 120 x 100 = 10%.', 'আসল ১২০, পূর্বাভাস ১০৮। ভুল = ১২। APE = ১২ / ১২০ × ১০০ = ১০%।'), L('Moving average: sales 100, 120, 110 give (100 + 120 + 110) / 3 = 110.', 'মুভিং অ্যাভারেজ: বিক্রি ১০০, ১২০, ১১০ থেকে (১০০ + ১২০ + ১১০) / ৩ = ১১০।')],
    tf: tf(L('A complex model should be used even if it is no better than a simple baseline.', 'সহজ বেসলাইনের চেয়ে ভালো না হলেও জটিল মডেল ব্যবহার করা উচিত।'), false, L('If it does not beat the baseline, use the baseline.', 'বেসলাইন না ছাড়ালে বেসলাইনই ব্যবহার করুন।')),
    fl: fl(L('Actual 50, forecast 45: the absolute error is ______ units.', 'আসল ৫০, পূর্বাভাস ৪৫: অ্যাবসলিউট ভুল ______ একক।'), ['5', '৫'], L('|50 - 45| = 5.', '|৫০ - ৪৫| = ৫।')) },
  { ex: [L('Demand 20 a day, lead time 9 days, standard deviation 6, z = 1.65. Safety stock = 1.65 x 6 x 3 = 29.7, about 30.', 'দৈনিক চাহিদা ২০, লিড টাইম ৯ দিন, স্ট্যান্ডার্ড ডেভিয়েশন ৬, z = ১.৬৫। সেফটি স্টক = ১.৬৫ × ৬ × ৩ = ২৯.৭, প্রায় ৩০।'), L('Reorder point = 20 x 9 + 30 = 210. Order when stock on hand plus on order reaches 210.', 'রিঅর্ডার পয়েন্ট = ২০ × ৯ + ৩০ = ২১০। হাতে ও অর্ডারে স্টক ২১০-এ পৌঁছালে অর্ডার দিন।')],
    tf: tf(L('A longer supplier lead time raises the reorder point.', 'সরবরাহকারীর দীর্ঘ লিড টাইম রিঅর্ডার পয়েন্ট বাড়ায়।'), true, L('More days of demand to cover.', 'ঢাকার জন্য চাহিদার দিন বেশি।')),
    fl: fl(L('Demand 15 a day, lead time 6 days, no safety stock: reorder point = ______.', 'দৈনিক চাহিদা ১৫, লিড টাইম ৬ দিন, সেফটি স্টক নেই: রিঅর্ডার পয়েন্ট = ______।'), ['90', '৯০'], L('15 x 6 = 90.', '১৫ × ৬ = ৯০।')) },
  { ex: [L('A distributor lists three decisions: reorder quantities for 5,000 items, a supplier contract dispute, a new warehouse site. AI suits the first (repeated, data-rich, reviewable). People lead the other two.', 'একটি পরিবেশক তিনটি সিদ্ধান্ত লেখে: ৫,০০০ আইটেমের রিঅর্ডার পরিমাণ, সরবরাহকারী চুক্তির বিরোধ, নতুন গুদামের স্থান। প্রথমটিতে AI মানায় (পুনরাবৃত্ত, ডেটাসমৃদ্ধ, যাচাইযোগ্য)। বাকি দুটিতে মানুষ নেতৃত্ব দেয়।')],
    tf: tf(L('AI can predict a sudden port strike that has no past pattern.', 'আগের প্যাটার্নহীন হঠাৎ বন্দর ধর্মঘট AI অনুমান করতে পারে।'), false, L('It cannot know what is not in its data.', 'ডেটায় নেই এমন কিছু সে জানতে পারে না।')),
    fl: fl(L('AI works best on repeated, data-rich decisions that a person can ______.', 'AI সবচেয়ে ভালো কাজ করে পুনরাবৃত্ত, ডেটাসমৃদ্ধ সিদ্ধান্তে যা মানুষ ______ করতে পারে।'), ['review', 'যাচাই', 'পর্যালোচনা'], L('Human review keeps control.', 'মানুষের পর্যালোচনায় নিয়ন্ত্রণ থাকে।')) },
  { ex: [L('Start small, step by step: (1) pick one use case, for example forecasts for 50 steady items. (2) Record today\'s error. (3) Run a 4-week pilot. (4) Compare error and decide to stop, change or grow.', 'ছোট থেকে শুরু, ধাপে ধাপে: (১) একটি ব্যবহার বাছুন, যেমন ৫০ স্থির আইটেমের পূর্বাভাস। (২) আজকের ভুল লিখুন। (৩) ৪ সপ্তাহের পাইলট চালান। (৪) ভুল তুলনা করে থামা, বদলানো বা বাড়ানো ঠিক করুন।')],
    tf: tf(L('It is safe to paste a confidential supplier contract into any free AI tool.', 'যেকোনো ফ্রি AI টুলে গোপনীয় সরবরাহকারী চুক্তি পেস্ট করা নিরাপদ।'), false, L('Text may leave your device. Use only approved tools.', 'লেখা ডিভাইসের বাইরে যেতে পারে। শুধু অনুমোদিত টুল ব্যবহার করুন।')),
    fl: fl(L('A good start is one use case, a baseline, a short ______, then review.', 'ভালো শুরু: একটি ব্যবহার, বেসলাইন, ছোট ______, তারপর পর্যালোচনা।'), ['pilot', 'পাইলট'], L('A short pilot.', 'ছোট পাইলট।')) }
];
const QMAP = [[0, 1, 2], [3, 4], [5, 6], [7, 8, 9], [10], [11, 12, 13]];
registerTool({
  id: 'aishort', icon: 'book',
  title: ['Foundations of AI-Driven Supply Chain (about 1 hour)', 'AI-চালিত সাপ্লাই চেইনের ভিত্তি (প্রায় ১ ঘণ্টা)'],
  blurb: ['A short free course in 6 chapters, each ending with a mixed quiz, with progress %, a final exam and a Certificate of Completion at 70%.', 'ছোট ফ্রি কোর্স, ৬টি অধ্যায়, প্রতিটির শেষে মিশ্র কুইজ, অগ্রগতি %, চূড়ান্ত পরীক্ষা এবং ৭০% পেলে Certificate of Completion।'],
  async render(root) {
    await SCMLoad('js/data/ai0.js');
    const D = window.AISHORT; D.extra = EXTRA;
    const chapters = D.lessons.map((l, i) => ({ t: l.t, blocks: (l.svg ? [['pic', l.svg]] : []).concat([['ul', l.pts], ['ex', L('Worked example', 'কাজের উদাহরণ'), EXTRA[i].ex]]), qs: QMAP[i].map(k => D.qs[k]).concat([EXTRA[i].tf, EXTRA[i].fl]) }));
    const mod = { id: 's1', n: L('Foundations of AI-Driven Supply Chain', 'AI-চালিত সাপ্লাই চেইনের ভিত্তি'), intro: L('Six short chapters, about one hour in total.', 'ছয়টি ছোট অধ্যায়, মোট প্রায় এক ঘণ্টা।'), chapters, src: D.src, reality: L('Reality check: AI helps with repeated, data-rich decisions. Check its output, keep a person accountable, and start small.', 'বাস্তব যাচাই: AI পুনরাবৃত্ত, ডেটাসমৃদ্ধ সিদ্ধান্তে সাহায্য করে। ফল যাচাই করুন, মানুষকে দায়ী রাখুন, ছোট থেকে শুরু করুন।') };
    const h = window.COURSEKIT.run(root, { id: 'short', mods: [mod], examN: 10, course: COURSE,
      note: { en: 'Short overview of the full "AI-Driven Supply Chain" course, about one hour. Self-study only: not accredited, not endorsed by any university or company. Bangla is our own translation and may contain mistakes. Chapters unlock one by one when you pass each chapter quiz. Your progress and the lock are saved only on this device and nothing is sent anywhere. On a static website a determined person can bypass the lock by editing browser storage, so the lock is a study aid, not security. The Certificate of Completion comes only after every chapter and the final exam, and it is a self-study record that nobody outside Global SCM Guide can verify.', bn: 'পূর্ণ "AI-চালিত সাপ্লাই চেইন" কোর্সের সংক্ষিপ্ত পরিচিতি, প্রায় এক ঘণ্টা। শুধু নিজে-শেখা: কোনো বিশ্ববিদ্যালয় বা কোম্পানির স্বীকৃত বা অনুমোদিত নয়। বাংলা আমাদের নিজস্ব অনুবাদ, ভুল থাকতে পারে। প্রতিটি অধ্যায়ের কুইজ পাস করলে পরের অধ্যায় খোলে। অগ্রগতি ও লক শুধু এই ডিভাইসে থাকে, কিছু কোথাও পাঠানো হয় না। স্ট্যাটিক সাইটে কেউ ইচ্ছা করলে ব্রাউজার স্টোরেজ বদলে লক এড়াতে পারে, তাই লক পড়াশোনার সহায়ক, নিরাপত্তা নয়। সব অধ্যায় ও চূড়ান্ত পরীক্ষার পরেই Certificate of Completion মেলে, এটি নিজে-শেখার রেকর্ড যা Global SCM Guide-এর বাইরে কেউ যাচাই করতে পারে না।' } });
    onLangChange(() => h.repaint());
  }
});
})();
