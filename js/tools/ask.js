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

const SYN = {
  shipping: ['freight', 'cargo', 'transport'], freight: ['shipping', 'cargo', 'transport'], cargo: ['freight', 'shipment'], shipment: ['cargo', 'freight'],
  goods: ['cargo', 'products'], tax: ['vat', 'gst', 'duty'], vat: ['tax', 'gst'], gst: ['vat', 'tax'], duty: ['tariff', 'customs', 'tax'],
  tariff: ['duty', 'hs'], customs: ['duty', 'clearance', 'import'], clearance: ['customs'], import: ['customs', 'duty'],
  container: ['cbm', 'teu', 'fcl', 'lcl'], warehouse: ['storage', 'inventory', 'wms'], storage: ['warehouse', 'inventory'], stock: ['inventory'],
  price: ['cost'], cost: ['charge', 'price', 'fee'], charge: ['cost', 'fee'], fee: ['charge', 'cost'],
  eta: ['arrival', 'transit'], hs: ['tariff', 'classification'], demurrage: ['detention', 'port'], detention: ['demurrage'],
  incoterm: ['incoterms'], incoterms: ['fob', 'cif', 'exw'], fob: ['incoterms'], cif: ['incoterms'], exw: ['incoterms'],
  truck: ['road'], lorry: ['truck', 'road'], documents: ['documentation'], paperwork: ['documents'],
  reorder: ['rop'], weight: ['chargeable'], volume: ['cbm']
};
const STOP = new Set(('what,is,the,a,an,of,to,for,in,on,how,does,do,i,we,you,me,my,and,or,vs,are,with,from,at,by,it,its,much,many,which,need,needed').split(','));
const INCO = [['EXW', 'Ex Works: buyer collects at the seller premises'], ['FCA', 'Free Carrier: seller hands goods to the buyer carrier at a named place'], ['FAS', 'Free Alongside Ship: sea, seller places goods alongside the vessel'], ['FOB', 'Free on Board: sea, seller loads the goods on the vessel'], ['CFR', 'Cost and Freight: sea, seller pays freight to the destination port'], ['CIF', 'Cost, Insurance and Freight: sea, seller pays freight and insurance'], ['CPT', 'Carriage Paid To: any mode, seller pays carriage to the named place'], ['CIP', 'Carriage and Insurance Paid To: any mode, seller also pays insurance'], ['DAP', 'Delivered at Place: seller brings goods to the named place, buyer clears import'], ['DPU', 'Delivered at Place Unloaded: seller also unloads'], ['DDP', 'Delivered Duty Paid: seller delivers import-cleared goods']];
const wsplit = s => s.toLowerCase().split(/[^a-z0-9ঀ-৿]+/).filter(x => x.length > 1);

let IDX = null;
function entries() {
  const E = [];
  TOOLS.forEach(x => E.push({ kind: ['Tool', 'টুল'], t: [x.title[0], x.title[1]], s: [(x.blurb && x.blurb[0]) || '', (x.blurb && x.blurb[1]) || ''], u: '#/' + x.id }));
  if (typeof TERMS !== 'undefined') TERMS.forEach(g => E.push({ kind: ['Glossary', 'শব্দকোষ'], t: [g.term, g.term], s: [g.en, g.bn], u: '#/glossary' }));
  if (typeof GUIDES !== 'undefined') GUIDES.forEach(g => { const txt = (g.body || []).map(r => Array.isArray(r) ? r.join(' ') : String(r)).join(' '); E.push({ kind: ['Guide', 'গাইড'], t: [g.title[0], g.title[1]], s: [txt.slice(0, 220), ''], u: '#/guide' }); });
  if (window.PROMPTLIB) (PROMPTLIB.areas || []).forEach(a => (a.prompts || []).forEach(p => E.push({ kind: ['AI prompt', 'AI প্রম্পট'], t: [p.title, p.title], s: [p.use || '', ''], u: '#/prompts' })));
  if (window.TEMPLATE_LIB) TEMPLATE_LIB.forEach(c => { E.push({ kind: ['Template', 'টেমপ্লেট'], t: [c.n + ' templates', c.bn], s: [c.d, c.bd], u: '#/templates' }); c.files.forEach(f => E.push({ kind: ['Template', 'টেমপ্লেট'], t: [f[1], f[1]], s: [f[2] + ' Excel xlsx template download', ''], u: '#/templates' })); });
  INCO.forEach(([c, d]) => E.push({ kind: ['Incoterms', 'ইনকোটার্মস'], t: [c + ' Incoterms 2020', c], s: [d, ''], u: '#/incoterms' }));
  if (typeof WORLD_C !== 'undefined') WORLD_C.forEach(c => E.push({ kind: ['Country', 'দেশ'], t: [c[1] + ' ' + c[0], c[1]], s: ['Import VAT, duty and customs links with official sources', 'আমদানি ভ্যাট, শুল্ক ও কাস্টমস'], u: '#/country' }));
  return E;
}
function index() { if (!IDX) IDX = entries().map(e => ({ e, T: wsplit(e.t[0] + ' ' + e.t[1]), S: wsplit(e.s[0] + ' ' + e.s[1]).slice(0, 120) })); return IDX; }
function ed1(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, d = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++d > 1) return false;
    if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
  }
  return (d + (a.length - i) + (b.length - j)) <= 1;
}
function tokScore(tok, words) {
  let best = 0;
  for (const w of words) {
    if (w === tok) return 1;
    if (w.length > 2 && tok.length > 2 && (w.startsWith(tok) || tok.startsWith(w))) { best = Math.max(best, .8); continue; }
    if (tok.length > 3 && Math.abs(w.length - tok.length) < 2 && w[0] === tok[0] && ed1(tok, w)) best = Math.max(best, .6);
  }
  return best;
}
function popular() {
  const want = ['landed', 'hs', 'incoterms', 'assistant', 'country'];
  return index().filter(r => want.indexOf(r.e.u.slice(2)) > -1).sort((a, b) => want.indexOf(a.e.u.slice(2)) - want.indexOf(b.e.u.slice(2))).map(r => r.e);
}
function search(q) {
  const toks = wsplit(q).filter(x => !STOP.has(x));
  if (!toks.length) return { hits: popular(), nearest: 2 };
  const ex = toks.map(x => [x, 1]);
  toks.forEach(x => (SYN[x] || []).forEach(y => ex.push([y, .5])));
  const scored = index().map(r => {
    let sc = 0;
    ex.forEach(([tok, w]) => { sc += w * (3 * tokScore(tok, r.T) + tokScore(tok, r.S)); });
    return { e: r.e, sc };
  }).filter(x => x.sc > 0 && x.e.u !== '#/ask').sort((a, b) => b.sc - a.sc);
  const strong = scored.filter(x => x.sc >= 1.5).slice(0, 6);
  if (strong.length) return { hits: strong.map(x => x.e), nearest: 0 };
  const near = scored.slice(0, 5);
  if (near.length) return { hits: near.map(x => x.e), nearest: 1 };
  return { hits: popular(), nearest: 2 };
}

function renderInto(root, consume) {
  const card = el('div', 'card');
  card.append(el('h2', '', t('Ask a supply-chain question', 'সাপ্লাই চেইনের প্রশ্ন করুন')));
  card.append(el('p', 'm', t('We search this site first and link the right page. The search runs in your browser: nothing is sent anywhere. If the site does not cover it, a free AI can try.', 'আগে এই সাইটে খুঁজে সঠিক পেজের লিংক দেখাই। খোঁজ আপনার ব্রাউজারেই হয়: কিছু কোথাও পাঠানো হয় না। সাইটে না থাকলে ফ্রি AI চেষ্টা করতে পারে।')));
  const form = el('form'); form.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:8px 0';
  const inp = document.createElement('input'); inp.id = 'askQ'; inp.type = 'text'; inp.maxLength = MAX_Q;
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
    const res = search(q), hits = res.hits;
    out.append(el('h3', '', res.nearest ? t('No exact match - nearest pages', 'হুবহু মিল নেই - সবচেয়ে কাছের পেজ') : t('On this site', 'এই সাইটে')));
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
