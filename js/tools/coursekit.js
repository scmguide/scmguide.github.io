/* Course engine shared by the full and short AI courses: chapters, mixed quizzes, progress %, final exam, certificate. Original code. Progress is kept in memory only (nothing is stored or sent). */
'use strict';
(function () {
const shuffle = a => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const ln = () => (LANG === 'bn' ? 'bn' : 'en');
const tx = o => (typeof o === 'string' ? o : (o[ln()] || o.en));
const norm = s => String(s).toLowerCase().replace(/[\s,]+/g, '').replace(/[.;:!]+$/g, '');
const num = s => { const n = parseFloat(String(s).replace(/,/g, '').replace(/[^\d.\-]/g, '')); return isNaN(n) ? null : n; };
const BN = '০১২৩৪৫৬৭৮৯';
const dig = s => String(s).replace(/[০-৯]/g, d => BN.indexOf(d));
/* question shapes: {k:'mcq',q,o:[L],a:idx,why} {k:'tf',q,a:true|false,why} {k:'fill',q,a:[strings],why}. Old array shape [q,opts,ans,why] is an mcq. */
function normQ(x) {
  if (Array.isArray(x)) return { k: 'mcq', q: x[0], o: x[1], a: x[2], why: x[3] };
  return x;
}
function adapt(m) {
  if (m.chapters) return m;
  return Object.assign({}, m, { chapters: m.lessons.map((ls, i) => ({ t: ls.t, gen: true, blocks: [['ul', ls.pts], ['ex', { en: 'Worked example', bn: 'কাজের উদাহরণ' }, ls.ex]], qs: m.qs })) });
}
function bar(pct) {
  const o = el('div'); o.style.cssText = 'height:12px;border-radius:8px;background:var(--line);overflow:hidden;margin:6px 0';
  const i = el('div'); i.style.cssText = 'height:100%;background:var(--teal);width:' + pct + '%;transition:width .4s'; o.append(i); return o;
}
function renderBlocks(c, blocks) {
  blocks.forEach(b => {
    const k = b[0];
    if (k === 'h') { const h = el('h4', '', tx(b[1])); h.style.margin = '14px 0 4px'; c.append(h); }
    else if (k === 'p') { const p = el('p', '', tx(b[1])); p.style.cssText = 'line-height:1.6;margin:8px 0'; c.append(p); }
    else if (k === 'ul' || k === 'ol') { const u = el(k); u.style.cssText = 'line-height:1.6;margin:8px 0'; b[1].forEach(x => u.append(el('li', '', tx(x)))); c.append(u); }
    else if (k === 'def') { const d = el('div', 'notebox'); d.style.margin = '8px 0'; const s = el('b', '', tx(b[1]) + ': '); d.append(s, document.createTextNode(tx(b[2]))); c.append(d); }
    else if (k === 'note') { const d = el('div', 'notebox', tx(b[1])); d.style.margin = '8px 0'; c.append(d); }
    else if (k === 'ex') {
      const d = el('div', 'card'); d.style.cssText = 'margin:10px 0;border-left:4px solid var(--teal)'; d.append(el('b', '', tx(b[1])));
      if (Array.isArray(b[2])) { const o = el('ol'); o.style.cssText = 'line-height:1.6;margin:6px 0'; b[2].forEach(x => o.append(el('li', '', tx(x)))); d.append(o); } else d.append(el('div', '', tx(b[2])));
      c.append(d);
    }
    else if (k === 'tbl') {
      const w = el('div'); w.style.cssText = 'overflow-x:auto;margin:8px 0'; const tb = el('table'); tb.style.cssText = 'border-collapse:collapse;min-width:300px';
      const tr = el('tr'); b[1].forEach(h => { const th = el('th', '', tx(h)); th.style.cssText = 'border:1px solid var(--line);padding:6px 8px;text-align:left'; tr.append(th); }); tb.append(tr);
      b[2].forEach(r => { const rr = el('tr'); r.forEach(cell => { const td = el('td', '', tx(cell)); td.style.cssText = 'border:1px solid var(--line);padding:6px 8px'; rr.append(td); }); tb.append(rr); });
      w.append(tb); c.append(w);
    }
    else if (k === 'pic' && b[1] && window.AIKIT) c.append(window.AIKIT.picture(b[1]));
  });
}
function chapterText(ch) {
  const out = [tx(ch.t)];
  ch.blocks.forEach(b => { const k = b[0]; if (k === 'p' || k === 'h' || k === 'note') out.push(tx(b[1])); else if (k === 'ul' || k === 'ol') b[1].forEach(x => out.push(tx(x))); else if (k === 'def') out.push(tx(b[1]) + '. ' + tx(b[2])); else if (k === 'ex') { out.push(tx(b[1])); if (Array.isArray(b[2])) b[2].forEach(x => out.push(tx(x))); else out.push(tx(b[2])); } });
  return out.join('. ');
}
/* build one quiz area. items: normalised questions. onDone(ok,total) after check. */
function quizArea(items, opt) {
  const area = el('div'); const ans = []; const inputs = [];
  const view = items.map(q => {
    if (q.k === 'mcq') { const idx = shuffle(q.o.map((_, k) => k)); return { q, o: idx.map(k => q.o[k]), r: idx.indexOf(q.a) }; }
    return { q, o: null, r: q.a };
  });
  view.forEach((it, i) => {
    const d = el('div'); d.style.cssText = 'margin:12px 0;padding-bottom:8px;border-bottom:1px solid var(--line)';
    const tag = { mcq: t('Multiple choice', 'বহুনির্বাচনী'), tf: t('True or false', 'সত্য না মিথ্যা'), fill: t('Fill in the blank', 'শূন্যস্থান পূরণ') }[it.q.k];
    const head = el('div', '', (i + 1) + '. ' + tx(it.q.q)); head.style.fontWeight = '600'; const tg = el('div', 'm', tag); d.append(tg, head);
    if (it.q.k === 'mcq') it.o.forEach((o, k) => { const lb = el('label', '', ' ' + tx(o)); lb.style.display = 'block'; lb.style.padding = '3px 0'; const r = document.createElement('input'); r.type = 'radio'; r.name = opt.id + 'q' + i; r.onchange = () => { ans[i] = k; }; lb.prepend(r); d.append(lb); });
    else if (it.q.k === 'tf') [[true, t('True', 'সত্য')], [false, t('False', 'মিথ্যা')]].forEach(([v, lab]) => { const lb = el('label', '', ' ' + lab); lb.style.marginRight = '16px'; const r = document.createElement('input'); r.type = 'radio'; r.name = opt.id + 'q' + i; r.onchange = () => { ans[i] = v; }; lb.prepend(r); d.append(lb); });
    else { const inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = 40; inp.style.cssText = 'padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);margin-top:6px;max-width:100%'; inp.placeholder = t('Type your answer', 'উত্তর লিখুন'); inp.oninput = () => { ans[i] = inp.value; }; inputs[i] = inp; d.append(inp); }
    area.append(d);
  });
  const out = el('div'); const fin = el('button', 'pill on', opt.finish || t('Check answers', 'উত্তর যাচাই')); fin.style.marginTop = '8px';
  const good = (it, a) => {
    if (it.q.k === 'mcq') return a === it.r;
    if (it.q.k === 'tf') return a === it.r;
    if (a === undefined || a === null || String(a).trim() === '') return false;
    const A = dig(a); return it.r.some(x => { const X = dig(x); if (norm(A) === norm(X)) return true; const n1 = num(A), n2 = num(X); return n1 !== null && n2 !== null && /^[\d.,\-\s%]+$/.test(String(A).trim()) && Math.abs(n1 - n2) < 0.005; });
  };
  fin.onclick = () => {
    let ok = 0; out.replaceChildren();
    view.forEach((it, i) => {
      const g = good(it, ans[i]); if (g) ok++;
      const ra = it.q.k === 'mcq' ? tx(it.o[it.r]) : it.q.k === 'tf' ? (it.r ? t('True', 'সত্য') : t('False', 'মিথ্যা')) : tx(it.r[0]);
      if (opt.reveal !== false) { const f = el('div', 'm', (i + 1) + '. ' + (g ? t('Correct. ', 'ঠিক। ') : t('Not quite. Answer: ', 'ঠিক হয়নি। উত্তর: ') + ra + '. ') + (it.q.why ? tx(it.q.why) : '')); f.style.color = g ? 'var(--good)' : 'var(--bad)'; f.style.margin = '4px 0'; out.append(f); }
    });
    const pct = Math.round(100 * ok / view.length); fin.disabled = true;
    opt.onDone(ok, view.length, pct, out);
  };
  area.append(fin, out); return area;
}
function pool(ch, extra) { return (ch.qs || []).map(normQ).concat((extra || []).map(normQ)); }
function pick(arr, n) { return shuffle(arr).slice(0, n); }
function mixPick(arr, n) { /* prefer a mix of types */
  const by = { mcq: [], tf: [], fill: [] }; shuffle(arr).forEach(q => by[q.k].push(q)); const out = [];
  while (out.length < n && (by.mcq.length || by.tf.length || by.fill.length)) ['mcq', 'fill', 'tf', 'mcq'].forEach(k => { if (out.length < n && by[k].length) out.push(by[k].shift()); });
  return shuffle(out);
}

/* cfg: {id, mods:[module], course, note, passNote, examN, speak, genFor(m)->[q], tabNote} */
function run(root, cfg) {
  const mods = cfg.mods.map(adapt); const SK = 'scmcourse:' + cfg.id; let state = {}; try { state = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (e) { state = {}; } const save = () => { try { localStorage.setItem(SK, JSON.stringify(state)); } catch (e) { /* storage blocked */ } }; /* state[modId+':'+i]=best pct */
  const wrap = el('div'); root.append(wrap); const say = el('div', 'm');
  const keyOf = (m, i) => m.id + ':' + i;
  const allCh = []; mods.forEach(m => m.chapters.forEach((c, i) => allCh.push([m, i])));
  const doneN = () => allCh.filter(([m, i]) => state[keyOf(m, i)] >= 70).length;
  const unlocked = (m, i) => { const k = allCh.findIndex(a => a[0] === m && a[1] === i); for (let j = 0; j < k; j++) if (!(state[keyOf(allCh[j][0], allCh[j][1])] >= 70)) return false; return true; };
  const progPct = () => Math.round(100 * doneN() / allCh.length);
  let stopGuard = null; const stopExam = () => { if (stopGuard) { window.SCMGuard.stopExam(); stopGuard = null; } };
  const lang = () => ln(); let cur = null;
  const top = (extra) => {
    const c = el('div', 'card'); const p = progPct();
    c.append(el('b', '', t('Course progress: ', 'কোর্সের অগ্রগতি: ') + p + '%'), el('span', 'm', '  (' + doneN() + ' / ' + allCh.length + ' ' + t('chapters passed', 'অধ্যায় পাস') + ')'), bar(p));
    if (extra) c.append(extra); c.style.marginBottom = '12px'; return c;
  };
  const crumbs = (items) => { const d = el('div'); d.style.cssText = 'margin:8px 0'; items.forEach(([lab, fn]) => { const b = el('button', 'pill', lab); b.style.marginRight = '6px'; b.onclick = fn; d.append(b); }); return d; };
  function home() {
    cur = home; stopExam(); speechSynthesis && speechSynthesis.cancel && speechSynthesis.cancel(); wrap.replaceChildren();
    wrap.append(el('div', 'card', tx(cfg.note))); wrap.lastChild.style.marginBottom = '12px';
    wrap.append(top());
    const nextI = allCh.findIndex(([m, i]) => !(state[keyOf(m, i)] >= 70));
    if (nextI >= 0) { const b = el('button', 'pill on', (doneN() ? t('Continue: ', 'চালিয়ে যান: ') : t('Start: ', 'শুরু: ')) + tx(allCh[nextI][0].chapters[allCh[nextI][1]].t)); b.onclick = () => chapter(allCh[nextI][0], allCh[nextI][1]); b.style.marginBottom = '10px'; wrap.append(b); }
    mods.forEach(m => {
      const c = el('div', 'card'); c.style.marginBottom = '10px'; c.append(el('h3', '', tx(m.n))); if (m.intro) c.append(el('div', 'm', tx(m.intro)));
      m.chapters.forEach((ch, i) => { const ok = state[keyOf(m, i)] >= 70; const r = el('button', 'pill', (ok ? '\u2713 ' : (i + 1) + '. ') + tx(ch.t).replace(/^\d+\.\s*/, '')); r.style.cssText = 'display:block;width:100%;text-align:left;margin:4px 0'; if (ok) r.classList.add('on'); const lk = !unlocked(m, i); if (lk) { r.textContent = '\ud83d\udd12 ' + (i + 1) + '. ' + t('Locked: pass the earlier chapter quiz first', 'বন্ধ: আগের অধ্যায়ের কুইজ পাস করুন'); r.disabled = true; r.style.opacity = '.55'; } else r.onclick = () => chapter(m, i); c.append(r); });
      wrap.append(c);
    });
    const fe = el('div', 'card'); fe.append(el('h3', '', t('Final exam and Certificate of Completion', 'চূড়ান্ত পরীক্ষা ও Certificate of Completion')));
    const ready = doneN() === allCh.length;
    fe.append(el('div', 'm', ready ? t('All chapters passed. The final exam is open.', 'সব অধ্যায় পাস। চূড়ান্ত পরীক্ষা খোলা।') : t('Opens after you pass every chapter quiz (' + (allCh.length - doneN()) + ' left).', 'প্রতিটি অধ্যায়ের কুইজ পাস করলে খুলবে (আর ' + (allCh.length - doneN()) + 'টি বাকি)।')));
    const fb = el('button', ready ? 'pill on' : 'pill', t('Open final exam', 'চূড়ান্ত পরীক্ষা খুলুন')); fb.disabled = !ready; fb.style.marginTop = '8px'; fb.onclick = finalExam; fe.append(fb); wrap.append(fe);
    const rs = el('button', 'pill', t('Reset my progress on this device', 'এই ডিভাইসে আমার অগ্রগতি মুছুন')); rs.style.marginTop = '8px'; rs.onclick = () => { state = {}; save(); home(); }; wrap.append(rs);
    if (cfg.after) wrap.append(cfg.after());
  }
  function chapter(m, i) {
    if (!unlocked(m, i)) { home(); return; }
    cur = () => chapter(m, i); stopExam(); speechSynthesis && speechSynthesis.cancel && speechSynthesis.cancel(); wrap.replaceChildren(); const ch = m.chapters[i]; const last = i === m.chapters.length - 1;
    wrap.append(top());
    wrap.append(crumbs([[t('Course outline', 'কোর্সের সূচি'), home]]));
    wrap.append(el('div', 'm', tx(m.n) + '  \u00b7  ' + t('Chapter ', 'অধ্যায় ') + (i + 1) + ' / ' + m.chapters.length));
    const h = el('h2', '', tx(ch.t)); wrap.append(h);
    const tl = el('div'); tl.style.margin = '8px 0';
    const lt = el('button', 'pill', t('Listen to this chapter', 'এই অধ্যায় শুনুন')); lt.onclick = () => window.AIKIT.speak(chapterText(ch), lang(), s => { say.textContent = s; });
    const ls = el('button', 'pill', t('Stop audio', 'অডিও থামান')); ls.onclick = () => speechSynthesis && speechSynthesis.cancel();
    const sl = el('button', 'pill', t('Slide view', 'স্লাইড ভিউ')); sl.onclick = () => slides(m, i);
    [lt, ls, sl].forEach(b => { b.style.marginRight = '6px'; tl.append(b); }); wrap.append(tl, say);
    if (i === 0 && m.svg) wrap.append(window.AIKIT.picture(m.svg));
    const c = el('div', 'card'); renderBlocks(c, ch.blocks); wrap.append(c);
    if (last && m.reality) { const rc = el('div', 'notebox', tx(m.reality)); rc.style.marginTop = '12px'; wrap.append(rc); }
    if (last && m.cs) { const cs = el('div', 'card'); cs.style.marginTop = '12px'; cs.append(el('h3', '', t('Case study (illustrative)', 'কেস স্টাডি (দৃষ্টান্তমূলক)'))); if (Array.isArray(m.cs)) renderBlocks(cs, m.cs); else cs.append(el('div', '', tx(m.cs))); wrap.append(cs); }
    if (last && m.src) { const sc = el('div', 'm', t('Sources and licence notes: ', 'উৎস ও লাইসেন্স নোট: ')); m.src.forEach(s => { const a = el('a', '', s[0]); a.href = s[1]; a.target = '_blank'; a.rel = 'noopener noreferrer'; sc.append(a, document.createTextNode(' ')); }); sc.style.marginTop = '10px'; wrap.append(sc); }
    if (last && m.src) { /* all chapters list their module sources at the end of the module only */ }
    /* chapter quiz */
    const qc = el('div', 'card'); qc.style.marginTop = '14px';
    const extra = (cfg.genFor ? cfg.genFor(m, ch, i) : []);
    const P = pool(ch, extra); const N = Math.min(5, P.length) || 0;
    qc.append(el('h3', '', t('Chapter quiz', 'অধ্যায়ের কুইজ')));
    if (!N) { qc.append(el('div', 'm', t('No quiz for this chapter yet.', 'এই অধ্যায়ের কুইজ এখনও নেই।'))); }
    else {
      qc.append(el('div', 'm', t('Mixed questions: multiple choice, true or false, fill in the blank. ' + N + ' questions, pass mark 70%. New order each try. Practice only: no record is issued from a chapter quiz.', 'মিশ্র প্রশ্ন: বহুনির্বাচনী, সত্য-মিথ্যা, শূন্যস্থান পূরণ। ' + N + 'টি প্রশ্ন, পাস নম্বর ৭০%। প্রতিবার ক্রম বদলায়। শুধু অনুশীলন: অধ্যায়ের কুইজে কোনো রেকর্ড দেওয়া হয় না।')));
      const box = el('div'); const start = el('button', 'pill on', t('Start quiz', 'কুইজ শুরু')); start.style.marginTop = '8px';
      const nav = () => { const d = el('div'); d.style.marginTop = '10px'; const nx = i + 1 < m.chapters.length ? [m, i + 1] : (mods[mods.indexOf(m) + 1] ? [mods[mods.indexOf(m) + 1], 0] : null); if (nx) { const b = el('button', 'pill on', t('Next chapter', 'পরের অধ্যায়')); b.onclick = () => chapter(nx[0], nx[1]); b.style.marginRight = '6px'; d.append(b); } const ob = el('button', 'pill', t('Course outline', 'কোর্সের সূচি')); ob.onclick = home; d.append(ob); return d; };
      const go = () => {
        box.replaceChildren(); const items = mixPick(P, N);
        box.append(quizArea(items, { id: 'c' + keyOf(m, i), onDone: (ok, tot, pct, out) => {
          const prev = state[keyOf(m, i)] || 0; if (pct > prev) { state[keyOf(m, i)] = pct; save(); }
          const pass = pct >= 70; const s = el('div'); s.style.cssText = 'margin-top:10px;font-weight:600'; s.textContent = t('Score: ', 'স্কোর: ') + ok + ' / ' + tot + ' (' + pct + '%) ' + (pass ? t('Passed. Chapter complete.', 'পাস। অধ্যায় সম্পূর্ণ।') : t('Below 70%. Read the chapter again and retry.', '৭০%-এর নিচে। অধ্যায়টি আবার পড়ে চেষ্টা করুন।')); out.append(s);
          const pp = progPct(); const pg = el('div'); pg.append(el('b', '', t('Course progress: ', 'কোর্সের অগ্রগতি: ') + pp + '%'), bar(pp)); out.append(pg);
          const retry = el('button', 'pill', t('Retry with new questions', 'নতুন প্রশ্নে আবার')); retry.style.marginRight = '6px'; retry.onclick = go; out.append(retry);
          if (pass) out.append(nav());
          if (doneN() === allCh.length) { const fb = el('button', 'pill on', t('Open final exam', 'চূড়ান্ত পরীক্ষা খুলুন')); fb.style.marginTop = '8px'; fb.onclick = finalExam; out.append(fb); }
        } }));
      };
      start.onclick = () => { start.hidden = true; go(); }; qc.append(start, box);
    }
    wrap.append(qc);
    const pn = el('div'); pn.style.margin = '12px 0';
    if (i > 0) { const b = el('button', 'pill', t('Previous chapter', 'আগের অধ্যায়')); b.style.marginRight = '6px'; b.onclick = () => chapter(m, i - 1); pn.append(b); }
    if (i + 1 < m.chapters.length && unlocked(m, i + 1)) { const b = el('button', 'pill', t('Next chapter', 'পরের অধ্যায়')); b.onclick = () => chapter(m, i + 1); pn.append(b); }
    wrap.append(pn); window.scrollTo(0, 0);
  }
  function slides(m, ci) {
    const ch = m.chapters[ci]; const S = [[ch.t, m.n]];
    ch.blocks.forEach(b => { const k = b[0]; if (k === 'p' || k === 'note') S.push([ch.t, b[1]]); else if (k === 'ul' || k === 'ol') b[1].forEach(x => S.push([ch.t, x])); else if (k === 'def') S.push([b[1], b[2]]); else if (k === 'ex') { if (Array.isArray(b[2])) b[2].forEach(x => S.push([b[1], x])); else S.push([b[1], b[2]]); } });
    wrap.replaceChildren(); let n = 0; const card = el('div', 'card'); card.style.cssText = 'min-height:260px;display:flex;flex-direction:column;justify-content:center;padding:24px'; const hh = el('h3'); hh.style.fontSize = '22px'; const p = el('p'); p.style.cssText = 'font-size:19px;line-height:1.5'; const c = el('div', 'm'); card.append(hh, p, c);
    const nv = el('div'); nv.style.marginTop = '10px'; const pv = el('button', 'pill', t('Back', 'পেছনে')), nx = el('button', 'pill on', t('Next', 'পরের')), cl = el('button', 'pill', t('Close slides', 'স্লাইড বন্ধ')), au = el('button', 'pill', t('Read this slide', 'এই স্লাইড শুনুন'));
    const show = () => { hh.textContent = tx(S[n][0]); p.textContent = tx(S[n][1]); c.textContent = (n + 1) + ' / ' + S.length; pv.disabled = n === 0; nx.disabled = n === S.length - 1; };
    pv.onclick = () => { n--; show(); }; nx.onclick = () => { n++; show(); }; cl.onclick = () => chapter(m, ci); au.onclick = () => window.AIKIT.speak(hh.textContent + '. ' + p.textContent, lang(), s => { c.textContent = s || (n + 1) + ' / ' + S.length; });
    [pv, nx, au, cl].forEach(b => { b.style.marginRight = '6px'; nv.append(b); }); wrap.append(card, nv); show();
  }
  function finalExam() {
    stopExam(); wrap.replaceChildren(); wrap.append(top());
    wrap.append(crumbs([[t('Course outline', 'কোর্সের সূচি'), home]]));
    const c = el('div', 'card'); c.append(el('h3', '', t('Final exam', 'চূড়ান্ত পরীক্ষা')));
    c.append(el('div', 'm', t('Questions come from every chapter, in mixed types, with new order and some fresh numbers each attempt. Pass mark 70%. Stay on this page: leaving it, copying or print-screen gives a warning, and a second warning voids the attempt. We cannot detect phone screenshots, recordings or help from others or AI. This is an unproctored self-assessment.', 'প্রশ্ন প্রতিটি অধ্যায় থেকে, মিশ্র ধরনের, প্রতিবার নতুন ক্রম ও কিছু নতুন সংখ্যা। পাস নম্বর ৭০%। এই পেজে থাকুন: ছাড়লে, কপি বা প্রিন্ট-স্ক্রিনে সতর্কতা, দ্বিতীয়বারে চেষ্টা বাতিল। ফোনের স্ক্রিনশট, রেকর্ডিং বা অন্যের/AI-এর সাহায্য আমরা ধরতে পারি না। এটি পর্যবেক্ষণহীন নিজে-যাচাই।')));
    const box = el('div'); const start = (note) => {
      stopExam(); box.replaceChildren(); if (note) box.append(el('div', 'warnbox', note));
      let P = []; allCh.forEach(([m, i]) => { const ch = m.chapters[i]; P = P.concat(pool(ch, cfg.genFor ? cfg.genFor(m, ch, i) : [])); });
      const N = Math.min(cfg.examN || 20, P.length); const items = mixPick(P, N);
      box.append(quizArea(items, { id: 'fx', finish: t('Finish exam', 'পরীক্ষা শেষ'), reveal: true, onDone: (ok, tot, pct, out) => {
        stopExam(); out.append(el('div', '', t('Final result: ', 'চূড়ান্ত ফল: ') + ok + ' / ' + tot + ' (' + pct + '%)'));
        if (pct >= 70) {
          const nm = document.createElement('input'); nm.type = 'text'; nm.maxLength = 80; nm.placeholder = t('Your name for the record', 'রেকর্ডের জন্য আপনার নাম'); nm.style.cssText = 'padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);margin:6px 6px 0 0';
          const mk = k => { const b = el('button', 'pill', 'Certificate of Completion ' + k.toUpperCase()); b.style.marginRight = '6px'; b.onclick = () => { if (!nm.value.trim()) { nm.focus(); return; } window.SCMCert.download({ name: nm.value.trim(), course: cfg.course + ' (exam)', ok: ok, total: tot }, k); }; return b; };
          out.append(el('div', 'm', t('Passed (70% needed). Enter your name to download your Certificate of Completion. It is a self-study record issued by Global SCM Guide: not accredited, not verifiable by others, not equal to any professional credential. The name stays on this device.', 'পাস (৭০% লাগে)। নাম লিখে Certificate of Completion ডাউনলোড করুন। এটি Global SCM Guide-এর নিজে-শেখার রেকর্ড: স্বীকৃত নয়, অন্যে যাচাই করতে পারে না, কোনো পেশাগত সনদের সমান নয়। নাম এই ডিভাইসেই থাকে।')), nm, mk('png'), mk('pdf'));
        } else out.append(el('div', 'm', t('Below 70%. Review the chapters and try again.', '৭০%-এর নিচে। অধ্যায়গুলো পড়ে আবার চেষ্টা করুন।')));
        const again = el('button', 'pill', t('Try again (new set)', 'আবার চেষ্টা (নতুন সেট)')); again.style.marginTop = '8px'; again.onclick = () => start(); out.append(again); if (window.SCMLinkedIn) { const li = window.SCMLinkedIn(); li.style.marginTop = '10px'; out.append(li); }
      } }));
      stopGuard = window.SCMGuard.startExam(() => start(t('Attempt voided after a second warning. New questions below.', 'দ্বিতীয় সতর্কতার পর চেষ্টা বাতিল। নিচে নতুন প্রশ্ন।')), w => { const bb = el('div', 'warnbox', w); box.prepend(bb); setTimeout(() => bb.remove(), 9000); });
    };
    const sb = el('button', 'pill on', t('Start exam', 'পরীক্ষা শুরু')); sb.onclick = () => { sb.hidden = true; start(); };
    c.append(sb, box); wrap.append(c); window.scrollTo(0, 0);
  }
  home();
  return { repaint: () => cur() };
}
window.COURSEKIT = { run, shuffle, normQ };
})();
