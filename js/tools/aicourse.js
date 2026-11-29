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
  blurb: ['A free original course: how AI and data really work in supply chains, with lessons, case studies, audio, slides and practice quizzes.', 'একটি ফ্রি নিজস্ব কোর্স: সাপ্লাই চেইনে AI ও ডেটা আসলে কীভাবে কাজ করে, পাঠ, কেস স্টাডি, অডিও, স্লাইড ও অনুশীলন কুইজসহ।'],
  async render(root) {
    const mods = window.AIMODS || []; const wrap = el('div'); let cur = 0;
    const top = el('div', 'card'); top.append(el('div', '', t('Original course by Global SCM Guide, written from general knowledge and the open sources listed in each module. It is self-study: not accredited, not endorsed by any university or company, and no certificate or credential. Bangla text is our own translation and may contain mistakes. Case studies are illustrative with made-up numbers, not real companies.', 'Global SCM Guide-এর নিজস্ব কোর্স, সাধারণ জ্ঞান ও প্রতিটি মডিউলে দেওয়া খোলা উৎস থেকে লেখা। এটি নিজে-শেখার: স্বীকৃত নয়, কোনো বিশ্ববিদ্যালয় বা কোম্পানির অনুমোদিত নয়, কোনো সনদ বা যোগ্যতা নয়। বাংলা লেখা আমাদের নিজস্ব অনুবাদ, ভুল থাকতে পারে। কেস স্টাডি দৃষ্টান্তমূলক, বানানো সংখ্যা, আসল কোম্পানি নয়।')));
    const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(top, tabs, body);
    const say = el('div', 'm'); say.style.margin = '6px 0';
    const paint = () => {
      tabs.replaceChildren(); mods.forEach((m, i) => { const b = el('button', i === cur ? 'on' : '', t(m.n.en, m.n.bn)); b.onclick = () => { speechSynthesis && speechSynthesis.cancel && speechSynthesis.cancel(); cur = i; paint(); }; tabs.append(b); });
      const pend = el('span', 'm', ' ' + t('Modules 5 to 16 (including the capstone) are coming in the next releases.', 'মডিউল ৫ থেকে ১৬ (ক্যাপস্টোনসহ) পরের রিলিজে আসছে।')); tabs.append(pend);
      body.replaceChildren(); const m = mods[cur]; if (!m) return;
      body.append(el('h3', '', t(m.n.en, m.n.bn)), el('div', 'm', t(m.intro.en, m.intro.bn)));
      const tools = el('div'); tools.style.margin = '8px 0';
      const lt = el('button', 'pill', t('Listen to this module', 'এই মডিউল শুনুন')); lt.onclick = () => { const txt = m.lessons.map(ls => ls.t[LANG === 'bn' ? 'bn' : 'en'] + '. ' + ls.pts.map(p => p[LANG === 'bn' ? 'bn' : 'en']).join(' ') + ' ' + ls.ex[LANG === 'bn' ? 'bn' : 'en']).join(' '); speak(txt, LANG === 'bn' ? 'bn' : 'en', s => { say.textContent = s; }); };
      const ls0 = el('button', 'pill', t('Stop audio', 'অডিও থামান')); ls0.onclick = () => speechSynthesis && speechSynthesis.cancel();
      const sl = el('button', 'pill', t('Slide view', 'স্লাইড ভিউ')); sl.onclick = () => slides(m);
      [lt, ls0, sl].forEach(b => { b.style.marginRight = '6px'; tools.append(b); }); body.append(tools, say);
      body.append(picture(m.svg));
      m.lessons.forEach(ls => { const c = el('div', 'card'); c.style.marginTop = '12px'; c.append(el('h3', '', t(ls.t.en, ls.t.bn))); const ul = el('ul'); ls.pts.forEach(p => ul.append(el('li', '', t(p.en, p.bn)))); c.append(ul); c.append(el('div', 'm', t('Worked example: ', 'কাজের উদাহরণ: ') + t(ls.ex.en, ls.ex.bn))); body.append(c); });
      const rc = el('div', 'notebox', t(m.reality.en, m.reality.bn)); rc.style.marginTop = '12px'; body.append(rc);
      const cs = el('div', 'card'); cs.style.marginTop = '12px'; cs.append(el('h3', '', t('Case study (illustrative)', 'কেস স্টাডি (দৃষ্টান্তমূলক)')), el('div', '', t(m.cs.en, m.cs.bn))); body.append(cs);
      const sc = el('div', 'm', t('Sources: ', 'উৎস: ')); m.src.forEach(s => { const a = el('a', '', s[0]); a.href = s[1]; a.target = '_blank'; a.rel = 'noopener noreferrer'; sc.append(a, document.createTextNode(' ')); }); sc.style.marginTop = '10px'; body.append(sc);
      quiz(m);
    };
    function quiz(m) {
      const q = el('div', 'card'); q.style.marginTop = '12px'; q.append(el('h3', '', t('Practice quiz: 6 random questions', 'অনুশীলন কুইজ: ৬টি এলোমেলো প্রশ্ন')), el('div', 'm', t('Questions and answer order change every time. Pass mark 70%, which means 5 of 6. Practice only: no record is issued from a module quiz.', 'প্রশ্ন ও উত্তরের ক্রম প্রতিবার বদলায়। পাস নম্বর ৭০%, অর্থাৎ ৬-এর মধ্যে ৫। শুধু অনুশীলন: মডিউল কুইজ থেকে কোনো রেকর্ড দেওয়া হয় না।')));
      const area = el('div'); const go = el('button', 'pill on', t('Start quiz', 'কুইজ শুরু')); go.style.marginTop = '8px';
      go.onclick = () => {
        const gens = (GEN[m.id] || []).map(g => g()); const pool = shuffle(m.qs.concat(gens)).slice(0, 6);
        const items = pool.map(x => { const idx = shuffle(x[1].map((_, k) => k)); return { q: x[0], o: idx.map(k => x[1][k]), r: idx.indexOf(x[2]), why: x[3] }; });
        area.replaceChildren(); const ans = {};
        items.forEach((it, i) => { const d = el('div'); d.style.margin = '8px 0'; d.append(el('div', '', (i + 1) + '. ' + t(it.q.en, it.q.bn))); it.o.forEach((o, k) => { const lb = el('label', '', ' ' + t(o.en, o.bn)); lb.style.display = 'block'; const r = document.createElement('input'); r.type = 'radio'; r.name = 'q' + i; r.onchange = () => { ans[i] = k; }; lb.prepend(r); d.append(lb); }); area.append(d); });
        const fin = el('button', 'pill', t('Check answers', 'উত্তর যাচাই')); const out = el('div'); out.style.marginTop = '8px';
        fin.onclick = () => { out.replaceChildren(); let ok = 0; items.forEach((it, i) => { const good = ans[i] === it.r; if (good) ok++; const f = el('div', 'm', (i + 1) + '. ' + (good ? t('Correct. ', 'ঠিক। ') : t('Not quite. ', 'ঠিক হয়নি। ')) + t(it.why.en, it.why.bn)); f.style.color = good ? 'var(--good)' : 'var(--bad)'; out.append(f); }); const pct = Math.round(100 * ok / items.length); out.prepend(el('h3', '', t('Score: ', 'স্কোর: ') + ok + ' / ' + items.length + ' (' + pct + '%) ' + (pct >= 70 ? t('Pass mark reached.', 'পাস নম্বর পেয়েছেন।') : t('Below 70%. Re-read the module and try again.', '৭০%-এর নিচে। মডিউল আবার পড়ে চেষ্টা করুন।')))); };
        area.append(fin, out); go.textContent = t('New set of questions', 'নতুন প্রশ্নসেট');
      };
      q.append(go, area); body.append(q);
    }
    function slides(m) {
      const S = []; S.push([m.n, m.intro]); m.lessons.forEach(ls => { S.push([ls.t, ls.pts[0]]); ls.pts.slice(1).forEach(p => S.push([ls.t, p])); S.push([{ en: 'Worked example', bn: 'কাজের উদাহরণ' }, ls.ex]); }); S.push([{ en: 'Reality check', bn: 'বাস্তব যাচাই' }, m.reality]); S.push([{ en: 'Case study (illustrative)', bn: 'কেস স্টাডি (দৃষ্টান্তমূলক)' }, m.cs]);
      body.replaceChildren(); let i = 0; const card = el('div', 'card'); card.style.cssText = 'min-height:260px;display:flex;flex-direction:column;justify-content:center;padding:24px'; const h = el('h3'); h.style.fontSize = '22px'; const p = el('p'); p.style.cssText = 'font-size:19px;line-height:1.5'; const c = el('div', 'm'); card.append(h, p, c);
      const nav = el('div'); nav.style.marginTop = '10px'; const pv = el('button', 'pill', t('Back', 'পেছনে')), nx = el('button', 'pill on', t('Next', 'পরের')), cl = el('button', 'pill', t('Close slides', 'স্লাইড বন্ধ')), au = el('button', 'pill', t('Read this slide', 'এই স্লাইড শুনুন'));
      const show = () => { h.textContent = t(S[i][0].en, S[i][0].bn); p.textContent = t(S[i][1].en, S[i][1].bn); c.textContent = (i + 1) + ' / ' + S.length; pv.disabled = i === 0; nx.disabled = i === S.length - 1; };
      pv.onclick = () => { i--; show(); }; nx.onclick = () => { i++; show(); }; cl.onclick = () => paint(); au.onclick = () => speak(h.textContent + '. ' + p.textContent, LANG === 'bn' ? 'bn' : 'en', s => { c.textContent = s || (i + 1) + ' / ' + S.length; });
      [pv, nx, au, cl].forEach(b => { b.style.marginRight = '6px'; nav.append(b); }); body.append(card, nav); show();
    }
    onLangChange(paint); paint(); root.append(wrap);
  }
});
})();
