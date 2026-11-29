/* Foundations of AI-Driven Supply Chain: short course with its own exam. The self-study record comes only from the exam result. */
'use strict';
(function () {
const K = window.AIKIT; const COURSE = 'Foundations of AI-Driven Supply Chain';
registerTool({
  id: 'aishort', icon: 'book',
  title: ['Foundations of AI-Driven Supply Chain (about 1 hour)', 'AI-চালিত সাপ্লাই চেইনের ভিত্তি (প্রায় ১ ঘণ্টা)'],
  blurb: ['A short free course: 6 compact lessons, one quiz and a self-study record when you pass at 70%.', 'ছোট ফ্রি কোর্স: ৬টি সংক্ষিপ্ত পাঠ, একটি কুইজ ও ৭০% পেলে নিজে-শেখার রেকর্ড।'],
  async render(root) {
    const D = window.AISHORT; const wrap = el('div');
    wrap.append(el('div', 'card', t('Short overview of the full "AI-Driven Supply Chain" course, about one hour. Self-study only: not accredited, not endorsed by any university or company. Bangla is our own translation and may contain mistakes. Passing gives a self-study record that nobody outside Global SCM Guide can verify.', 'পূর্ণ "AI-চালিত সাপ্লাই চেইন" কোর্সের সংক্ষিপ্ত পরিচিতি, প্রায় এক ঘণ্টা। শুধু নিজে-শেখা: স্বীকৃত নয়, কোনো বিশ্ববিদ্যালয় বা কোম্পানির অনুমোদিত নয়। বাংলা আমাদের নিজস্ব অনুবাদ, ভুল থাকতে পারে। পাস করলে নিজে-শেখার রেকর্ড মেলে যা Global SCM Guide-এর বাইরে কেউ যাচাই করতে পারে না।')));
    const tl = el('div'); tl.style.margin = '8px 0'; const sp = el('div', 'm'); const lt = el('button', 'pill', t('Listen to all lessons', 'সব পাঠ শুনুন')); lt.onclick = () => K.speak(D.lessons.map(l => l.t[LANG === 'bn' ? 'bn' : 'en'] + '. ' + l.pts.map(p => p[LANG === 'bn' ? 'bn' : 'en']).join(' ')).join(' '), LANG === 'bn' ? 'bn' : 'en', s => { sp.textContent = s; }); const st = el('button', 'pill', t('Stop audio', 'অডিও থামান')); st.onclick = () => speechSynthesis && speechSynthesis.cancel(); lt.style.marginRight = st.style.marginRight = '6px'; tl.append(lt, st); wrap.append(tl, sp);
    D.lessons.forEach(l => { const c = el('div', 'card'); c.style.marginTop = '12px'; c.append(el('h3', '', t(l.t.en, l.t.bn))); if (l.svg) c.append(K.picture(l.svg)); const ul = el('ul'); l.pts.forEach(p => ul.append(el('li', '', t(p.en, p.bn)))); c.append(ul); wrap.append(c); });
    const sc = el('div', 'm', t('Sources: ', 'উৎস: ')); D.src.forEach(s => { const a = el('a', '', s[0]); a.href = s[1]; a.target = '_blank'; a.rel = 'noopener noreferrer'; sc.append(a, document.createTextNode(' ')); }); sc.style.margin = '10px 0'; wrap.append(sc);
    const ex = el('div', 'card'); ex.append(el('h3', '', t('Short exam: 10 questions', 'ছোট পরীক্ষা: ১০টি প্রশ্ন')), el('div', 'm', t('Random questions with shuffled options, 2 with fresh numbers. Pass mark 70% (7 of 10). Stay on this page: leaving it, copying or print-screen gives a warning, and a second warning voids the attempt. We cannot detect phone screenshots, recordings or help from others or AI.', 'এলোমেলো প্রশ্ন, উত্তর এলোমেলো, ২টিতে নতুন সংখ্যা। পাস নম্বর ৭০% (১০-এর ৭)। এই পেজে থাকুন: ছাড়লে, কপি বা প্রিন্ট-স্ক্রিনে সতর্কতা, দ্বিতীয়বারে চেষ্টা বাতিল। ফোনের স্ক্রিনশট, রেকর্ডিং বা অন্যের/AI সাহায্য আমরা ধরতে পারি না।')));
    const box = el('div'); box.style.marginTop = '8px'; let active = null; const stop = () => { if (active) { window.SCMGuard.stopExam(); active = null; } };
    const start = (note) => {
      stop(); box.replaceChildren(); if (note) box.append(el('div', 'warnbox', note));
      const gens = [K.GEN.m4[0](), K.GEN.m3[0]()]; const pool = K.shuffle(D.qs).slice(0, 8).concat(gens);
      const items = K.shuffle(pool).map(x => { const idx = K.shuffle(x[1].map((_, k) => k)); return { q: x[0], o: idx.map(k => x[1][k]), r: idx.indexOf(x[2]) }; });
      const ans = {}; const res = el('div'); res.style.marginTop = '8px';
      items.forEach((it, i) => { const d = el('div'); d.style.margin = '8px 0'; d.append(el('div', '', (i + 1) + '. ' + t(it.q.en, it.q.bn))); it.o.forEach((o, k) => { const lb = el('label', '', ' ' + t(o.en, o.bn)); lb.style.display = 'block'; const r = document.createElement('input'); r.type = 'radio'; r.name = 'sx' + i; r.onchange = () => { ans[i] = k; }; lb.prepend(r); d.append(lb); }); box.append(d); });
      const fin = el('button', 'pill', t('Finish exam', 'পরীক্ষা শেষ'));
      fin.onclick = () => {
        stop(); let ok = 0; items.forEach((it, i) => { if (ans[i] === it.r) ok++; }); const pct = Math.round(100 * ok / items.length); res.replaceChildren();
        res.append(el('div', '', t('Score: ', 'স্কোর: ') + ok + ' / ' + items.length + ' (' + pct + '%)'));
        if (pct >= 70) {
          const nm = document.createElement('input'); nm.type = 'text'; nm.maxLength = 80; nm.placeholder = t('Your name for the record', 'রেকর্ডের জন্য আপনার নাম'); nm.style.cssText = 'padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);margin:6px 6px 0 0';
          const mk = k => { const b = el('button', 'pill', 'Certificate of Completion ' + k.toUpperCase()); b.style.marginRight = '6px'; b.onclick = () => { if (!nm.value.trim()) { nm.focus(); return; } window.SCMCert.download({ name: nm.value.trim(), course: COURSE + ' (exam)', ok: ok, total: items.length }, k); }; return b; };
          res.append(el('div', 'm', t('Passed (70% needed). Enter your name to get your Certificate of Completion. Score, course and date are filled in from this exam. The name stays on this device.', 'পাস (৭০% লাগে)। নাম লিখে Certificate of Completion নিন। স্কোর, কোর্স ও তারিখ এই পরীক্ষা থেকে নিজে বসে। নাম এই ডিভাইসেই থাকে।')), nm, mk('png'), mk('pdf'));
        } else res.append(el('div', 'm', t('Below 70%. Re-read the lessons and try again.', '৭০%-এর নিচে। পাঠ আবার পড়ে চেষ্টা করুন।')));
        const again = el('button', 'pill', t('Try again (new set)', 'আবার চেষ্টা (নতুন সেট)')); again.style.marginTop = '8px'; again.onclick = () => start(); res.append(again);
      };
      box.append(fin, res);
      active = window.SCMGuard.startExam(() => start(t('Attempt voided after a second warning. New questions below.', 'দ্বিতীয় সতর্কতার পর চেষ্টা বাতিল। নিচে নতুন প্রশ্ন।')), w => { const bb = el('div', 'warnbox', w); box.prepend(bb); setTimeout(() => bb.remove(), 9000); });
    };
    const sb = el('button', 'pill on', t('Start exam', 'পরীক্ষা শুরু')); sb.onclick = () => { sb.hidden = true; start(); };
    ex.append(sb, box); wrap.append(ex); root.append(wrap);
  }
});
})();
