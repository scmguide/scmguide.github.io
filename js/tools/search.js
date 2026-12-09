/* Site search: fuzzy/prefix matching across tools, practice software, knowledge topics,
   glossary terms, Incoterms and guides. Live suggestions + full results page. */
'use strict';
(function () {
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  let INDEX = null;
  function build() {
    if (INDEX) return INDEX;
    const ix = [];
    (typeof TOOLS !== 'undefined' ? TOOLS : []).forEach(x => {
      if (!x || !x.id || !x.title) return;
      ix.push({ t: x.title[0], d: (x.blurb && x.blurb[0]) || '', h: '#/' + x.id, c: 'tool' });
    });
    [
      ['Ordinexa ERP', 'Group ERP practice software: finance, sales, purchasing, inventory, manufacturing, HR and payroll.', 'https://ordinexa.github.io/'],
      ['Kargolane TMS', 'Transport management practice software: orders, dispatch, live tracking, proof of delivery.', 'https://kargolane.github.io/'],
      ['ASEANexus Control Tower', 'Cross-border e-commerce fulfilment practice: OMS, WMS, TMS and DDP duty engine.', 'aseanexus/'],
      ['Simpanex WMS', 'Warehouse management practice software: receiving, putaway, picking, packing, shipping, cycle counts.', 'simpanex/'],
      ['Oil & Gas tools', 'Practice tools for oil and gas supply chains with Malaysian examples.', 'oil-gas/']
    ].forEach(([a, b, h]) => ix.push({ t: a, d: b, h, c: 'app' }));
    (window.SCM_KNOW || []).forEach(([name, desc]) => {
      const link = (window.SCM_KNOW_LINKS || {})[name] || '#/knowledge';
      ix.push({ t: name, d: desc, h: link, c: 'know' });
    });
    (typeof TERMS !== 'undefined' ? TERMS : []).forEach(x => ix.push({ t: x.term, d: x.en, h: '#/glossary', c: 'term' }));
    (typeof INCOTERM_INFO !== 'undefined' ? INCOTERM_INFO : []).forEach(x => ix.push({ t: x.code + ' - ' + x.name, d: x.en, h: '#/incoterms', c: 'term' }));
    (typeof GUIDES !== 'undefined' ? GUIDES : []).forEach(g => ix.push({ t: g.title[0], d: (g.body && g.body[0] && g.body[0][0]) || '', h: '#/guide', c: 'guide' }));
    ix.forEach(x => { x.nt = norm(x.t); x.nd = norm(x.d); x.tw = x.nt.split(' '); });
    INDEX = ix;
    return ix;
  }
  const subseq = (q, s) => { let i = 0; for (let j = 0; j < s.length && i < q.length; j++) if (s[j] === q[i]) i++; return i === q.length; };
  function search(q, limit) {
    q = norm(q); if (!q) return [];
    const toks = q.split(' ');
    const out = [];
    build().forEach(x => {
      let score = 0, ok = true;
      for (const tk of toks) {
        let s = 0;
        if (x.nt === tk) s = 120;
        else if (x.nt.startsWith(tk)) s = 90;
        else if (x.tw.some(w => w.startsWith(tk))) s = 70;
        else if (x.nt.includes(tk)) s = 45;
        else if (x.nd.includes(tk)) s = 18;
        else if (tk.length >= 3 && subseq(tk, x.nt.replace(/\s/g, ''))) s = 12;
        else { ok = false; break; }
        score += s;
      }
      if (ok) out.push([score, x]);
    });
    out.sort((a, b) => b[0] - a[0]);
    return out.slice(0, limit || 40).map(p => p[1]);
  }
  const CAT = {
    tool: ['Tools and calculators', 'টুল ও ক্যালকুলেটর'],
    app: ['Practice software', 'প্র্যাকটিস সফটওয়্যার'],
    know: ['SCM Knowledge', 'SCM জ্ঞান'],
    term: ['Glossary and Incoterms', 'শব্দকোষ ও Incoterms'],
    guide: ['Guides and FAQ', 'গাইড ও FAQ']
  };
  /* live suggestion dropdown under an input */
  function attach(input) {
    if (!input || input._sdd) return; input._sdd = true;
    const dd = el('div', 'sdd'); dd.hidden = true;
    const par = input.parentElement; par.style.position = 'relative'; par.append(dd);
    let items = [], hi = -1;
    const close = () => { dd.hidden = true; hi = -1; };
    const openUrl = h => { close(); input.blur(); if (/^https?:|^\//.test(h) || !h.startsWith('#')) { window.open(h, '_blank', 'noopener'); } else location.hash = h; };
    const draw = () => {
      dd.replaceChildren();
      items.forEach((x, i) => {
        const b = el('button', 'sddrow' + (i === hi ? ' on' : '')); b.type = 'button';
        b.append(el('b', '', x.t), el('span', '', (x.d || '').slice(0, 90)), el('i', '', t(CAT[x.c][0], CAT[x.c][1])));
        b.onmousedown = e => { e.preventDefault(); openUrl(x.h); };
        dd.append(b);
      });
      if (input.value.trim()) { const all = el('button', 'sddrow all'); all.type = 'button'; all.append(el('b', '', t('See all results', 'সব ফলাফল দেখুন'))); all.onmousedown = e => { e.preventDefault(); goSearch(); }; dd.append(all); }
    };
    const goSearch = () => { const q = input.value.trim(); if (!q) return; close(); location.hash = '#/search?q=' + encodeURIComponent(q); };
    input.addEventListener('input', () => {
      const q = input.value.trim();
      if (q.length < 2) { close(); return; }
      items = search(q, 8); hi = -1;
      if (!items.length) { dd.replaceChildren(el('div', 'sddnone', t('No matches - press Enter for the full search page', 'কিছু পাওয়া যায়নি - পুরো সার্চ পেজের জন্য Enter চাপুন'))); dd.hidden = false; return; }
      dd.hidden = false; draw();
    });
    input.addEventListener('keydown', e => {
      if (dd.hidden) { if (e.key === 'Enter') { e.preventDefault(); goSearch(); } return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); hi = (hi + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % Math.max(1, items.length); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (hi > -1 && items[hi]) openUrl(items[hi].h); else goSearch(); }
      else if (e.key === 'Escape') close();
    });
    document.addEventListener('click', e => { if (!par.contains(e.target)) close(); });
  }
  window.SCMSearch = { attach, search };
  registerTool({
    id: 'search', icon: 'search',
    title: ['Search', 'খুঁজুন'],
    blurb: ['Search every tool, topic, term and guide on this site.', 'এই সাইটের প্রতিটি টুল, টপিক, শব্দ ও গাইড খুঁজুন।'],
    async render(root) {
      const q = (window.SCM_Q || '').trim();
      const wrap = el('div');
      const hd = el('div', 'pghead'); const cr = el('div', 'crumb'); const ca = el('a', '', t('Home', 'হোম')); ca.href = '#/home'; cr.append(ca, document.createTextNode(' / ' + t('Search', 'খুঁজুন'))); hd.append(cr, el('h1', '', t('Search', 'খুঁজুন')), el('p', '', t('Search every tool, topic, term and guide on this site.', 'এই সাইটের প্রতিটি টুল, টপিক, শব্দ ও গাইড খুঁজুন।'))); wrap.append(hd);
      const bd = el('div', 'pgbody'); wrap.append(bd);
      const f = el('form'); f.setAttribute('role', 'search');
      const i = el('input'); i.value = q; i.setAttribute('aria-label', t('Search', 'খুঁজুন')); i.placeholder = t('Search tools, topics, terms, guides', 'টুল, টপিক, শব্দ, গাইড খুঁজুন');
      const b = el('button', 'btn p', t('Search', 'খুঁজুন')); b.type = 'submit';
      f.append(i, b); f.style.cssText = 'display:flex;gap:8px;max-width:640px'; i.style.flex = '1';
      f.onsubmit = e => { e.preventDefault(); location.hash = '#/search?q=' + encodeURIComponent(i.value.trim()); };
      bd.append(f);
      const out = el('div'); bd.append(out);
      const show = qq => {
        out.replaceChildren();
        if (!qq) { out.append(el('p', 'empty', t('Type above to search everything on this site.', 'এই সাইটের সব কিছু খুঁজতে উপরে লিখুন।'))); return; }
        const res = search(qq, 60);
        if (!res.length) { out.append(el('p', 'empty', t('Nothing found for "', '"') + qq + t('". Try a shorter or different word.', '" পাওয়া যায়নি। ছোট বা অন্য শব্দ চেষ্টা করুন।'))); return; }
        out.append(el('p', 'sub', res.length + t(' results for "', ' টি ফলাফল: "') + qq + '"'));
        Object.keys(CAT).forEach(k => {
          const group = res.filter(x => x.c === k); if (!group.length) return;
          out.append(el('h3', 'sec', t(CAT[k][0], CAT[k][1])));
          const g = el('div', 'sres');
          group.forEach(x => {
            const a = el('a', 'lrow'); const ext = !x.h.startsWith('#');
            a.href = x.h; if (ext || x.h.startsWith('/')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
            a.append(el('b', '', x.t), el('span', '', x.d || ''));
            g.append(a);
          });
          out.append(g);
        });
      };
      attach(i);
      show(q);
      root.append(wrap);
    }
  });
})();
