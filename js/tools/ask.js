/* Ask or Search: offline site search first (nothing leaves the browser), then an optional free third-party AI fallback
   (Pollinations anonymous tier: no key, no account, per-visitor-IP limits). No ads, no tracking of questions. */
'use strict';
(function () {
const AI_URL = 'https://text.pollinations.ai/openai';
const SYS = 'You are the help assistant of Global SCM Guide, a free supply-chain education website. Answer only questions about supply chain, logistics, procurement, inventory, warehousing, transport and trade. If the question is off topic, say briefly that you only cover supply-chain topics. Keep answers under 180 words, plain text, no markdown. If you are unsure, say so. Never invent prices, laws or certification details.';
const COOLDOWN_MS = 45000, DAY_CAP = 20, MAX_Q = 500;

const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
};
const today = () => new Date().toISOString().slice(0, 10);
const dayCount = () => { const o = ls.get('scmask:day', { d: '', n: 0 }); return o.d === today() ? o.n : 0; };

function entries() {
  const E = [];
  TOOLS.forEach(x => E.push({ kind: ['Tool', 'টুল'], t: [x.title[0], x.title[1]], s: [(x.blurb && x.blurb[0]) || '', (x.blurb && x.blurb[1]) || ''], u: '#/' + x.id }));
  if (typeof TERMS !== 'undefined') TERMS.forEach(g => E.push({ kind: ['Glossary', 'শব্দকোষ'], t: [g.term, g.term], s: [g.en, g.bn], u: '#/glossary' }));
  if (typeof GUIDES !== 'undefined') GUIDES.forEach(g => { const txt = (g.body || []).map(r => Array.isArray(r) ? r.join(' ') : String(r)).join(' '); E.push({ kind: ['Guide', 'গাইড'], t: [g.title[0], g.title[1]], s: [txt.slice(0, 220), ''], u: '#/guide' }); });
  if (window.PROMPTLIB) (PROMPTLIB.areas || []).forEach(a => (a.prompts || []).forEach(p => E.push({ kind: ['AI prompt', 'AI প্রম্পট'], t: [p.title, p.title], s: [p.use || '', ''], u: '#/prompts' })));
  return E;
}
function search(q) {
  const toks = q.toLowerCase().split(/[^a-z0-9ঀ-৿]+/).filter(x => x.length > 1);
  if (!toks.length) return [];
  return entries().map(e => {
    const T = (e.t[0] + ' ' + e.t[1]).toLowerCase(), S = (e.s[0] + ' ' + e.s[1]).toLowerCase();
    let sc = 0; toks.forEach(w => { if (T.includes(w)) sc += 3; else if (S.includes(w)) sc += 1; });
    return { e, sc };
  }).filter(x => x.sc > 0 && x.e.u !== '#/ask').sort((a, b) => b.sc - a.sc).slice(0, 6).map(x => x.e);
}

function renderInto(root, consume) {
  const card = el('div', 'card');
  card.append(el('h2', '', t('Ask a supply-chain question', 'সাপ্লাই চেইনের প্রশ্ন করুন')));
  card.append(el('p', 'm', t('We search this site first and link the right page. The search runs in your browser: nothing is sent anywhere. If the site does not cover it, a free AI can try.', 'আগে এই সাইটে খুঁজে সঠিক পেজের লিংক দেখাই। খোঁজ আপনার ব্রাউজারেই হয়: কিছু কোথাও পাঠানো হয় না। সাইটে না থাকলে ফ্রি AI চেষ্টা করতে পারে।')));
  const form = el('form'); form.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:8px 0';
  const inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = MAX_Q;
  inp.placeholder = t('e.g. What is a reorder point?', 'যেমন: রিঅর্ডার পয়েন্ট কী?');
  inp.style.cssText = 'flex:1;min-width:220px;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink)';
  inp.setAttribute('aria-label', t('Your question', 'আপনার প্রশ্ন'));
  const sb = el('button', 'hbtn p', t('Search', 'খুঁজুন')); sb.type = 'submit';
  form.append(inp, sb); card.append(form);
  const out = el('div'); card.append(out);
  root.append(card);

  form.onsubmit = (e) => { e.preventDefault(); run(); };
  if (consume && window.SCMAskQ) { inp.value = String(window.SCMAskQ).slice(0, MAX_Q); window.SCMAskQ = null; run(); }
  async function run() {
    const q = inp.value.trim(); out.replaceChildren();
    if (!q) { out.append(el('div', 'm', t('Type a question first.', 'আগে একটি প্রশ্ন লিখুন।'))); return; }
    const hits = search(q);
    out.append(el('h3', '', t('On this site', 'এই সাইটে')));
    if (!hits.length) out.append(el('div', 'm', t('No matching page on this site.', 'সাইটে মিলে এমন পেজ নেই।')));
    hits.forEach(h => {
      const a = el('a'); a.href = h.u; a.style.cssText = 'display:block;padding:8px 0;border-bottom:1px solid var(--line);text-decoration:none;color:inherit';
      const top = el('div'); const badge = el('span', 'aibadge', t(h.kind[0], h.kind[1])); badge.style.marginRight = '8px';
      top.append(badge, el('b', '', t(h.t[0], h.t[1])));
      const sn = el('div', 'm', t(h.s[0], h.s[1]).slice(0, 160)); a.append(top, sn); out.append(a);
    });
    aiBlock(out, q);
  }

  function aiBlock(out, q) {
    const box = el('div', 'card'); box.style.marginTop = '12px';
    box.append(el('h3', '', t('Not covered above? Ask the AI', 'উপরে পাননি? AI-কে জিজ্ঞাসা করুন')));
    box.append(el('p', 'm', t('AI answers come from Pollinations, a free third-party AI service. Your question text is sent to them to make the answer, so do not include personal or confidential details. AI can be wrong: verify before you rely on it. Free tier limits: about one AI question every 45 seconds and a daily cap per visitor.', 'AI উত্তর আসে ফ্রি তৃতীয়-পক্ষ সেবা Pollinations থেকে। উত্তর বানাতে আপনার প্রশ্নের লেখা তাদের কাছে যায়, তাই ব্যক্তিগত বা গোপন তথ্য লিখবেন না। AI ভুল করতে পারে: নির্ভর করার আগে যাচাই করুন। ফ্রি সীমা: প্রায় ৪৫ সেকেন্ডে একটি প্রশ্ন এবং প্রতি ভিজিটরের দৈনিক সীমা।')));
    const ab = el('button', 'hbtn', t('Ask the AI (free)', 'AI-কে জিজ্ঞাসা করুন (ফ্রি)'));
    const st = el('div', 'm'); st.style.marginTop = '6px';
    box.append(ab, st); out.append(box);
    let timer = null;
    const cooldownLeft = () => Math.max(0, COOLDOWN_MS - (Date.now() - (ls.get('scmask:last', 0) || 0)));
    const refresh = () => {
      const left = cooldownLeft(), n = dayCount();
      if (n >= DAY_CAP) { ab.disabled = true; st.textContent = t('Daily free AI limit reached in this browser. The site search above still works.', 'এই ব্রাউজারে দৈনিক ফ্রি AI সীমা শেষ। উপরের সাইট খোঁজ তবু চলে।'); if (timer) { clearInterval(timer); timer = null; } return; }
      if (left > 0) { ab.disabled = true; st.textContent = t('Free tier spacing: next AI question in ', 'ফ্রি সীমা: পরের AI প্রশ্ন ') + Math.ceil(left / 1000) + t(' seconds.', ' সেকেন্ড পরে।'); if (!timer) timer = setInterval(refresh, 1000); }
      else { ab.disabled = false; st.textContent = ''; if (timer) { clearInterval(timer); timer = null; } }
    };
    refresh();
    ab.onclick = async () => {
      if (cooldownLeft() > 0 || dayCount() >= DAY_CAP) { refresh(); return; }
      ab.disabled = true; st.textContent = t('Asking the AI...', 'AI-কে জিজ্ঞাসা করা হচ্ছে...');
      const ansBox = el('div'); ansBox.style.marginTop = '8px';
      try {
        const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 60000);
        const resp = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'system', content: SYS }, { role: 'user', content: q.slice(0, MAX_Q) }] }), signal: ctrl.signal });
        clearTimeout(to);
        ls.set('scmask:last', Date.now()); ls.set('scmask:day', { d: today(), n: dayCount() + 1 });
        if (!resp.ok) {
          const ra = parseInt(resp.headers.get('Retry-After') || '60', 10);
          if (resp.status === 402 || resp.status === 429) st.textContent = t('The free AI is busy. Try again in about ', 'ফ্রি AI এখন ব্যস্ত। প্রায় ') + ra + t(' seconds.', ' সেকেন্ড পর চেষ্টা করুন।');
          else st.textContent = t('The free AI is unavailable right now. Try later; the site search above still works.', 'ফ্রি AI এখন পাওয়া যাচ্ছে না। পরে চেষ্টা করুন; উপরের সাইট খোঁজ চলছে।');
          refresh(); return;
        }
        const data = await resp.json();
        const txt = data && data.choices && data.choices[0] && data.choices[0].message ? String(data.choices[0].message.content || '') : '';
        if (!txt.trim()) { st.textContent = t('The free AI gave no answer. Try rewording the question.', 'ফ্রি AI কোনো উত্তর দেয়নি। প্রশ্ন অন্যভাবে লিখে চেষ্টা করুন।'); refresh(); return; }
        const ac = el('div', 'notebox');
        ac.append(el('b', '', t('AI answer - not verified, not professional advice:', 'AI উত্তর - যাচাইকৃত নয়, পেশাদার পরামর্শ নয়:')), document.createTextNode(' ' + txt.trim()));
        ansBox.append(ac); box.append(ansBox); st.textContent = '';
      } catch (e2) {
        st.textContent = t('The free AI is unavailable right now. Try later; the site search above still works.', 'ফ্রি AI এখন পাওয়া যাচ্ছে না। পরে চেষ্টা করুন; উপরের সাইট খোঁজ চলছে।');
      }
      refresh();
    };
  }
}

window.SCMAsk = { renderInto, search };
registerTool({ id: 'ask', icon: 'search', title: ['Ask or Search', 'জিজ্ঞাসা বা খোঁজ'], blurb: ['Search every tool, glossary term and guide. Free AI fallback for anything else.', 'সব টুল, শব্দকোষ ও গাইডে খোঁজ। বাকিটায় ফ্রি AI সহায়তা।'], async render(root) { renderInto(root, true); } });
})();
