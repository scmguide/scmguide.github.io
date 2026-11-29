/* AI-Driven Supply Chain: free original course. Modules come from js/data/ai*.js (window.AIMODS). Self-study only, not accredited. */
'use strict';
(function () {
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, at, txt) => { const n = document.createElementNS(NS, tag); Object.keys(at || {}).forEach(k => n.setAttribute(k, at[k])); if (txt !== undefined) n.textContent = txt; return n; };
const shuffle = a => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fmt = n => String(Math.round(n * 100) / 100);
const mkq = (text, right, wrongs, why) => { const o = [right]; wrongs.forEach(w => { if (!o.includes(w) && w > 0) o.push(w); }); let k = 1; while (o.length < 3) { const c = Math.round(right * (1 + 0.2 * k++)) + k; if (!o.includes(c)) o.push(c); } return [{ en: text, bn: text }, o.map(x => ({ en: fmt(x), bn: fmt(x) })), 0, { en: why, bn: why }]; };
const GEN = {
  m3: [() => { const a = ri(5, 20) * 10, e = ri(1, 4) * 5, f = a - e; return mkq('Actual ' + a + ', forecast ' + f + '. Absolute percentage error (%)?', Math.round(e / a * 1000) / 10, [e, Math.round(e / f * 1000) / 10 + 3], 'Error ' + e + ' divided by actual ' + a + ', times 100.'); },
       () => { const a = ri(8, 16) * 10, b = ri(8, 16) * 10, c = ri(8, 16) * 10; return mkq('Sales ' + a + ', ' + b + ', ' + c + '. Forecast by 3-month moving average (nearest whole number)?', Math.round((a + b + c) / 3), [a + b + c, c], 'Add the three and divide by 3.'); }],
  m4: [() => { const d = ri(3, 12) * 5, L = ri(3, 9) * 2, ss = ri(1, 5) * 10; return mkq('Demand ' + d + ' a day, lead time ' + L + ' days, safety stock ' + ss + '. Reorder point?', d * L + ss, [d * L, d * L + 2 * ss], 'Demand x lead time + safety stock.'); },
       () => { const sd = ri(2, 6) * 2, L = [4, 9, 16][ri(0, 2)], z = 1.65; return mkq('Daily demand standard deviation ' + sd + ', lead time ' + L + ' days, z = 1.65. Safety stock (nearest whole number)?', Math.round(z * sd * Math.sqrt(L)), [Math.round(z * sd * L), Math.round(sd * Math.sqrt(L))], 'z x standard deviation x square root of lead time.'); }]
};
/* explainer pictures: original, drawn here. The animation is CSS and respects reduced motion. */
function box(g, x, y, w, h, txt, fill) { g.append(sv('rect', { x, y, width: w, height: h, rx: 10, fill: fill || 'var(--panel)', stroke: 'var(--line)', 'stroke-width': 2 })); const lines = txt.split('|'); lines.forEach((l, i) => g.append(sv('text', { x: x + w / 2, y: y + h / 2 + (i - (lines.length - 1) / 2) * 17 + 5, 'text-anchor': 'middle', fill: 'var(--ink)', 'font-size': 14 }, l))); }
function arrow(g, x1, y1, x2, y2) { g.append(sv('line', { x1, y1, x2, y2, stroke: 'var(--teal)', 'stroke-width': 3, class: 'flowline' })); g.append(sv('polygon', { points: x2 + ',' + y2 + ' ' + (x2 - 9) + ',' + (y2 - 6) + ' ' + (x2 - 9) + ',' + (y2 + 6), fill: 'var(--teal)' })); }
const PIC = {
  kinds(g) { box(g, 20, 30, 150, 70, 'Rules|person writes if/then'); box(g, 215, 30, 150, 70, 'Machine learning|learns from past data'); box(g, 410, 30, 150, 70, 'Generative AI|makes new text/images'); [['Same input every time', 20], ['Predicts a number or class', 215], ['Fluent output, must be checked', 410]].forEach(([s, x]) => g.append(sv('text', { x: x + 75, y: 130, 'text-anchor': 'middle', fill: 'var(--mute)', 'font-size': 12 }, s))); },
  pipeline(g) { ['Sources|orders, tracking|weather', 'Clean|fix units, names|remove duplicates', 'Store|one trusted table', 'Use|forecast, alerts|reports'].forEach((s, i) => { box(g, 15 + i * 142, 40, 118, 80, s); if (i < 3) arrow(g, 135 + i * 142, 80, 155 + i * 142, 80); }); g.append(sv('text', { x: 290, y: 150, 'text-anchor': 'middle', fill: 'var(--mute)', 'font-size': 12 }, 'Most of the effort is in the Clean step')); },
  forecast(g) { const a = [100, 120, 110, 130, 125, 140, 135, 150], x0 = 40, dx = 60, y = v => 170 - (v - 90) * 2; g.append(sv('line', { x1: 30, y1: 175, x2: 560, y2: 175, stroke: 'var(--line)' })); let p = '', q = ''; a.forEach((v, i) => { p += (i ? 'L' : 'M') + (x0 + i * dx) + ',' + y(v); g.append(sv('circle', { cx: x0 + i * dx, cy: y(v), r: 4, fill: 'var(--ink)' })); if (i >= 2) { const m = (a[i - 1] + a[i - 2] + a[i - 3 < 0 ? 0 : i - 3]) / 3; q += (q ? 'L' : 'M') + (x0 + i * dx) + ',' + y(m); } }); g.append(sv('path', { d: p, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 })); g.append(sv('path', { d: q, fill: 'none', stroke: 'var(--gold)', 'stroke-width': 3, 'stroke-dasharray': '6 5', class: 'flowline' })); g.append(sv('text', { x: 40, y: 20, fill: 'var(--ink)', 'font-size': 13 }, 'Black: actual sales')); g.append(sv('text', { x: 200, y: 20, fill: 'var(--gold)', 'font-size': 13 }, 'Dashed: moving average (lags behind a rising trend)')); },
  saw(g) { const ROP = 100, SS = 40; const y = v => 170 - v * 1.2; g.append(sv('line', { x1: 30, y1: y(SS), x2: 560, y2: y(SS), stroke: 'var(--bad)', 'stroke-dasharray': '4 4' })); g.append(sv('text', { x: 560, y: y(SS) - 4, 'text-anchor': 'end', fill: 'var(--bad)', 'font-size': 12 }, 'Safety stock')); g.append(sv('line', { x1: 30, y1: y(ROP), x2: 560, y2: y(ROP), stroke: 'var(--teal)', 'stroke-dasharray': '4 4' })); g.append(sv('text', { x: 560, y: y(ROP) - 4, 'text-anchor': 'end', fill: 'var(--teal)', 'font-size': 12 }, 'Reorder point')); let d = 'M40,' + y(180); let x = 40; for (let c = 0; c < 3; c++) { d += 'L' + (x + 130) + ',' + y(SS + 5) + 'L' + (x + 130) + ',' + y(180); x += 130; } g.append(sv('path', { d, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5, class: 'flowline' })); g.append(sv('text', { x: 40, y: 20, fill: 'var(--ink)', 'font-size': 13 }, 'Stock falls with demand; an order is placed at the reorder point and arrives after the lead time.')); }
};
function picture(key) { const s = sv('svg', { viewBox: '0 0 580 190', role: 'img' }); s.style.cssText = 'width:100%;min-width:520px;max-width:640px;display:block;background:var(--panel);border:1px solid var(--line);border-radius:12px'; const g = sv('g'); (PIC[key] || (() => {}))(g); s.append(g); const w = el('div'); w.style.cssText = 'overflow-x:auto;max-width:100%'; w.append(s); return w; }
function speak(text, lang, say) {
  if (!('speechSynthesis' in window)) { say(t('This browser has no speech feature.', 'এই ব্রাউজারে কথা বলার সুবিধা নেই।')); return; }
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
  const vs = speechSynthesis.getVoices(); const has = vs.some(v => v.lang.toLowerCase().startsWith(lang));
  if (!has && vs.length) say(t('No ' + (lang === 'bn' ? 'Bangla' : 'English') + ' voice found on this device. Try English, or install a voice in your device settings.', 'এই ডিভাইসে কোনো ' + (lang === 'bn' ? 'বাংলা' : 'ইংরেজি') + ' কণ্ঠ নেই। ইংরেজি চেষ্টা করুন বা ডিভাইস সেটিংসে কণ্ঠ যোগ করুন।')); else say('');
  speechSynthesis.speak(u);
}
window.AIKIT = { shuffle, ri, fmt, mkq, GEN, picture, speak };
registerTool({
  id: 'aicourse', icon: 'book',
  title: ['AI-Driven Supply Chain (free course)', 'AI-চালিত সাপ্লাই চেইন (ফ্রি কোর্স)'],
  blurb: ['A free original course in chapters: full explanations, worked examples, case studies, audio, slides, a mixed quiz after every chapter, progress %, a final exam and a Certificate of Completion.', 'অধ্যায়ভিত্তিক ফ্রি নিজস্ব কোর্স: পূর্ণ ব্যাখ্যা, কাজের উদাহরণ, কেস স্টাডি, অডিও, স্লাইড, প্রতি অধ্যায়ের পর মিশ্র কুইজ, অগ্রগতি %, চূড়ান্ত পরীক্ষা ও Certificate of Completion।'],
  async render(root) {
    const mods = (window.AIMODS || []).map(m => (window.AIDEEP || {})[m.id] || m);
    const rel = mods.length;
    const h = window.COURSEKIT.run(root, {
      id: 'full', mods, examN: 20, course: 'AI-Driven Supply Chain' + (rel < 16 ? ', modules 1-' + rel : ''),
      note: { en: 'Original course by Global SCM Guide, written in our own words from general knowledge and the open or public sources listed at the end of each module (with the date we read them). It is self-study: not accredited, not endorsed by any university or company, and the record you can download is not a professional credential. Bangla text is our own translation and may contain mistakes. Case studies are illustrative with made-up numbers. Chapters unlock one by one when you pass each chapter quiz. Your progress and the lock are saved only on this device (browser storage) and nothing is sent anywhere. On a static website with no server, a determined person can bypass the lock by editing browser storage or reading the page source, so the lock is a study aid and not security. ' + (rel < 16 ? 'Released now: modules 1 to ' + rel + ' of 16. The rest follow.' : ''), bn: 'Global SCM Guide-এর নিজস্ব কোর্স, সাধারণ জ্ঞান এবং প্রতিটি মডিউলের শেষে দেওয়া উন্মুক্ত বা সরকারি উৎস (পড়ার তারিখসহ) থেকে নিজের ভাষায় লেখা। এটি নিজে-শেখার কোর্স: কোনো বিশ্ববিদ্যালয় বা কোম্পানির স্বীকৃত বা অনুমোদিত নয়, এবং ডাউনলোডযোগ্য রেকর্ড পেশাগত সনদ নয়। বাংলা আমাদের নিজস্ব অনুবাদ, ভুল থাকতে পারে। কেস স্টাডি দৃষ্টান্তমূলক, বানানো সংখ্যা। প্রতিটি অধ্যায়ের কুইজ পাস করলে পরের অধ্যায় খোলে। আপনার অগ্রগতি ও লক শুধু এই ডিভাইসে (ব্রাউজার স্টোরেজে) থাকে, কিছু কোথাও পাঠানো হয় না। সার্ভারহীন স্ট্যাটিক সাইটে কেউ ইচ্ছা করলে ব্রাউজার স্টোরেজ বদলে বা পেজের সোর্স পড়ে লক এড়াতে পারে, তাই লক পড়াশোনার সহায়ক, নিরাপত্তা নয়। ' + (rel < 16 ? 'এখন প্রকাশিত: ১৬টির মধ্যে মডিউল ১ থেকে ' + rel + '। বাকিগুলো আসছে।' : '') },
      genFor: (m, ch) => (ch.gen ? (GEN[m.id] || []).map(g => g()) : [])
    });
    onLangChange(() => h.repaint());
  }
});
})();
