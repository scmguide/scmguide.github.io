/* Chat widget on the first page: site search links first (runs in the browser), then a free AI answer.
   One provider (Pollinations anonymous tier): no key, no account, nothing stored by us. */
'use strict';
(function () {
const AI_URL = 'https://text.pollinations.ai/openai';
const SYS = 'You are the assistant of Global SCM Guide, a free supply chain website that puts Malaysia first. You can answer any question like a helpful general assistant. For supply chain, logistics, customs and trade questions, give Malaysia-specific answers first (Royal Malaysian Customs, Port Klang, SST, MYR) and mention other countries only when asked. Be clear and brief, under 200 words, plain text, no markdown. If you are not sure, say so. Never invent prices, tax rates, laws or certification details; say where to check the official source.';
const COOLDOWN_MS = 45000, MAX_Q = 600;
const E = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
const T = (a, b) => (typeof t === 'function' ? t(a, b) : a);
let last = 0, hist = [], open = false, root = null;
function build() {
  root = E('div', 'cw'); root.id = 'cw';
  const btn = E('button', 'cw-fab'); btn.type = 'button'; btn.setAttribute('aria-label', T('Open chat assistant', 'চ্যাট সহকারী খুলুন')); btn.setAttribute('aria-expanded', 'false');
  const ic = E('span', 'cw-ic', '?'); btn.append(ic, E('span', 'cw-fl', T('Ask', 'জিজ্ঞাসা')));
  const panel = E('section', 'cw-panel'); panel.hidden = true; panel.setAttribute('aria-label', T('Chat assistant', 'চ্যাট সহকারী'));
  const hd = E('div', 'cw-hd'); hd.append(E('b', '', T('SCM Assistant', 'SCM সহকারী')));
  const x = E('button', 'cw-x', '\u00d7'); x.type = 'button'; x.setAttribute('aria-label', T('Close', 'বন্ধ')); hd.append(x);
  const log = E('div', 'cw-log'); log.setAttribute('aria-live', 'polite');
  const hello = E('div', 'cw-m bot', T('Ask me anything. For supply chain, customs and shipping I answer for Malaysia first. I also search this site and link the right tool.', 'যেকোনো প্রশ্ন করুন। সাপ্লাই চেইন, কাস্টমস ও শিপিংয়ে আগে মালয়েশিয়ার উত্তর দিই। সাইটেও খুঁজে সঠিক টুলের লিংক দিই।'));
  log.append(hello);
  const chips = E('div', 'cw-chips');
  [['Import duty in Malaysia', 'How is import duty and SST calculated on imports into Malaysia?'], ['Landed cost', 'What is landed cost and how do I calculate it?'], ['Port Klang', 'What should I know about shipping to Port Klang?']].forEach(([a, q]) => { const c = E('button', 'cw-chip', a); c.type = 'button'; c.onclick = () => { inp.value = q; send(); }; chips.append(c); });
  const form = E('form', 'cw-form'); const inp = E('input'); inp.type = 'text'; inp.maxLength = MAX_Q; inp.placeholder = T('Type your question', 'আপনার প্রশ্ন লিখুন'); inp.setAttribute('aria-label', T('Your question', 'আপনার প্রশ্ন'));
  const go = E('button', '', T('Send', 'পাঠান')); go.type = 'submit'; form.append(inp, go);
  const note = E('div', 'cw-note', T('Free AI by Pollinations (third party): your question text is sent to it, so no personal or confidential details. Answers can be wrong. One AI reply every 45 seconds.', 'ফ্রি AI (Pollinations, তৃতীয় পক্ষ): আপনার প্রশ্ন তাদের কাছে যায়, তাই ব্যক্তিগত বা গোপন তথ্য দেবেন না। উত্তর ভুল হতে পারে। ৪৫ সেকেন্ডে একটি AI উত্তর।'));
  panel.append(hd, log, chips, form, note); root.append(panel, btn); document.body.append(root);
  const toggle = (o) => { open = o; panel.hidden = !o; btn.setAttribute('aria-expanded', o ? 'true' : 'false'); btn.classList.toggle('on', o); if (o) inp.focus(); };
  btn.onclick = () => toggle(!open); x.onclick = () => toggle(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) toggle(false); });
  form.onsubmit = e => { e.preventDefault(); send(); };
  function msg(cls, txt) { const m = E('div', 'cw-m ' + cls, txt); log.append(m); log.scrollTop = log.scrollHeight; return m; }
  async function send() {
    const q = inp.value.trim().slice(0, MAX_Q); if (!q) return; inp.value = ''; chips.hidden = true;
    msg('me', q);
    try { if (window.SCMAsk) { const r = window.SCMAsk.search(q); if (!r.nearest && r.hits.length) { const box = E('div', 'cw-m bot'); box.append(E('div', 'cw-lh', T('On this site', 'এই সাইটে'))); r.hits.slice(0, 3).forEach(h => { const a = E('a', 'cw-l', T(h.t[0], h.t[1])); a.href = h.u; a.onclick = () => toggle(false); box.append(a); }); log.append(box); } } } catch (e) { /* search is a bonus */ }
    const wait = COOLDOWN_MS - (Date.now() - last);
    if (wait > 0) { msg('bot', T('The free AI allows one reply every 45 seconds. Please send again in ', 'ফ্রি AI ৪৫ সেকেন্ডে একটি উত্তর দেয়। আবার পাঠান ') + Math.ceil(wait / 1000) + T(' seconds.', ' সেকেন্ড পরে।')); inp.value = q; return; }
    const pending = msg('bot', T('Thinking...', 'ভাবছি...')); go.disabled = true; last = Date.now();
    try {
      const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 60000);
      const msgs = [{ role: 'system', content: SYS }].concat(hist.slice(-4), [{ role: 'user', content: q }]);
      const resp = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: msgs }), signal: ctrl.signal }); clearTimeout(to);
      if (!resp.ok) { pending.textContent = resp.status === 429 || resp.status === 402 ? T('The free AI is busy. Try again in a minute.', 'ফ্রি AI এখন ব্যস্ত। এক মিনিট পর আবার চেষ্টা করুন।') : T('The free AI is unavailable right now. Try again later.', 'ফ্রি AI এখন পাওয়া যাচ্ছে না। পরে চেষ্টা করুন।'); go.disabled = false; return; }
      const d = await resp.json(); const a = d && d.choices && d.choices[0] && d.choices[0].message ? String(d.choices[0].message.content || '').trim() : '';
      pending.textContent = a || T('No answer came back. Try rewording the question.', 'উত্তর আসেনি। প্রশ্নটি অন্যভাবে লিখুন।');
      if (a) hist.push({ role: 'user', content: q }, { role: 'assistant', content: a.slice(0, 800) });
    } catch (e) { pending.textContent = T('The free AI is unavailable right now. Try again later.', 'ফ্রি AI এখন পাওয়া যাচ্ছে না। পরে চেষ্টা করুন।'); }
    go.disabled = false; log.scrollTop = log.scrollHeight;
  }
}
function sync() { const h = location.hash.replace(/^#\/?/, ''); const home = !h || h === 'home' || h === 'dashboard'; if (home && !root) build(); if (root) root.style.display = home ? '' : 'none'; }
window.addEventListener('hashchange', sync); window.addEventListener('load', sync); setTimeout(sync, 800);
})();
