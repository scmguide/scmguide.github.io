/* App shell: sidebar nav, hash routing, theme & language. */
'use strict';
(async function () {
  await initLang(); await initTheme();
  const nav = $('#nav'), content = $('#content'), pageTitle = $('#pageTitle');
  const order = ['dashboard','ask','visual','landed','route','fx','hs','cbm','loadplan','pallet','truckload','ldm','tripcost','roadrules','freight','modes','compare','lccost','valuation','rfqpo','reorder','country','demurrage','inventory','formulas','units','incoterms','checklist','guide','prompts','learn','aishort','aicourse','logisticscourse','concepts','topics','cookbook','cutoff','glossary','legal','news','practice','brokers','ukduty','privacy'];
  const tools = order.map(getTool).filter(Boolean);
  function paintStatic() {
    $('#brandSub').textContent = t('Supply chain toolkit','সাপ্লাই চেইন টুলকিট');
    $('#sideFoot').textContent = 'v3.10 · '+t('build','বিল্ড')+' 20261203a · ' + t('Free forever. No ads. No tracking. We only receive what you choose to send in the inquiry form.','চিরকাল ফ্রি। বিজ্ঞাপন নেই। ট্র্যাকিং নেই। অনুসন্ধান ফর্মে আপনি যা পাঠান শুধু তা-ই আমরা পাই।');
    { const ab = document.createElement('a'); ab.href = '#/about'; ab.textContent = t('About the creator','নির্মাতার পরিচয়'); ab.style.cssText = 'display:block;margin-top:6px'; $('#sideFoot').append(ab); }
    window.SCMLinkedIn = () => { const a = document.createElement('a'); a.href = 'https://www.linkedin.com/company/global-supply-chain-guide/'; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = t('Follow us on LinkedIn','LinkedIn-এ আমাদের ফলো করুন'); a.style.cssText = 'display:block;margin-top:6px'; return a; };
    $('#sideFoot').append(window.SCMLinkedIn());
    if (location.protocol === 'https:' && location.hostname === 'scmguide.github.io') { const g = document.createElement('a'); g.href = '/guide/'; g.textContent = t('Guides (articles)','গাইড (প্রবন্ধ)'); g.style.cssText = 'display:block;margin-top:6px'; $('#sideFoot').append(g); }
    const sel = $('#langSel'); sel.replaceChildren(); LANGS.forEach(l => { const o = el('option', '', l[1] + (l[2] === 'machine' ? ' (auto)' : '')); o.value = l[0]; if (l[0] === LANG) o.selected = true; sel.append(o); });
    const note = $('#langNote'); const m = LANGS.find(l => l[0] === LANG);
    if (m && m[2] === 'machine') { note.hidden = false; note.textContent = t('Menu and titles are machine-translated and may contain mistakes. Calculators and long texts are in English.') + ' (' + m[3] + ')'; } else note.hidden = true;
    $('#themeBtn').replaceChildren(THEME === 'light' ? iconEl('moon',15) : iconEl('sun',15), document.createTextNode(' ' + (THEME === 'light' ? t('Dark','ডার্ক') : t('Light','লাইট'))));
  }
  const NAVG = [
    ['L','Costs and routes','খরচ ও রুট',['landed','route','fx','freight','modes','lccost','compare','rfqpo','demurrage','tripcost']],
    ['L','Loading and transport','লোডিং ও পরিবহন',['cbm','loadplan','pallet','truckload','ldm','roadrules','visual']],
    ['L','Trade and customs','ট্রেড ও কাস্টমস',['hs','valuation','incoterms','checklist','cutoff','ukduty','brokers']],
    ['L','Planning and reference','পরিকল্পনা ও রেফারেন্স',['inventory','reorder','formulas','units','glossary','news','practice']],
    ['R','Learn','শিখুন',['aishort','aicourse','logisticscourse','prompts','guide','concepts','topics','cookbook']],
    ['R','Help and legal','সহায়তা ও আইনি',['ask','legal']]
  ];
  const TOP = [['home','Home','হোম'],['knowledge','Knowledge','জ্ঞান'],['trade','Global Trade','গ্লোবাল ট্রেড'],['alltools','Calculators','ক্যালকুলেটর'],['formulas','Formulas','ফর্মুলা'],['practice','Practice Tools','প্র্যাকটিস টুল'],['templates','Templates','টেমপ্লেট'],['country','Countries','দেশসমূহ'],['about','About','সম্পর্কে']];
  const SECT = {knowledge:'knowledge',topics:'knowledge',trade:'trade',incoterms:'trade',hs:'trade',valuation:'trade',lccost:'trade',checklist:'trade',country:'country',learn:'knowledge',formulas:'formulas',practice:'practice',home:'home',dashboard:'home',about:'about'};
  let mobOpen = null;
  const go = (id) => { if (location.hash === '#/' + id) route(); else location.hash = '#/' + id; };
  function item(tl, active) { const b = el('button', tl.id === active ? 'on' : ''); b.append(iconEl(tl.icon, 18), el('span', '', t(tl.title[0], tl.title[1]))); b.onclick = () => go(tl.id); return b; }
  function paintNav(active) {
    const nl = $('#nav'), nr = $('#navR'); nl.replaceChildren(); nr.replaceChildren();
    NAVG.forEach(([side, en, bn, ids]) => {
      const list = ids.map(getTool).filter(Boolean); if (!list.length) return;
      const par = side === 'L' ? nl : nr; const box = el('div', 'ngroup'); box.append(el('div', 'ngh', t(en, bn))); list.forEach(x => box.append(item(x, active))); par.append(box);
    });
    $('#tSearchIn').placeholder = t('Search','খুঁজুন');
    const tp = $('#topLinks'); tp.replaceChildren();
    TOP.forEach(([id, en, bn]) => { const b = el('button', 'tl' + (id === active ? ' on' : ''), t(en, bn)); b.onclick = () => go(id); tp.append(b); });
    paintMob(active);
  }
  function paintMob(active) {
    const m = $('#mobNav'); m.replaceChildren();
    const row = el('div', 'mrow');
    TOP.slice(0, 2).forEach(([id, en, bn]) => { const b = el('button', 'chip' + (id === active ? ' on' : ''), t(en, bn)); b.onclick = () => { mobOpen = null; go(id); }; row.append(b); });
    NAVG.slice(0, 5).forEach(([side, en, bn, ids], i) => { const b = el('button', 'chip cat' + (mobOpen === i ? ' open' : ''), t(en, bn) + (mobOpen === i ? ' \u25B4' : ' \u25BE')); b.setAttribute('aria-expanded', String(mobOpen === i)); b.onclick = () => { mobOpen = mobOpen === i ? null : i; paintMob(active); }; row.append(b); });
    m.append(row);
    if (mobOpen !== null) { const g = NAVG[mobOpen]; const pan = el('div', 'mpanel'); g[3].map(getTool).filter(Boolean).forEach(x => { const b = el('button', 'mi' + (x.id === active ? ' on' : '')); b.append(iconEl(x.icon, 16), el('span', '', t(x.title[0], x.title[1]))); b.onclick = () => { mobOpen = null; go(x.id); }; pan.append(b); }); m.append(pan); }
  }
  async function route() {
    const raw = location.hash.replace(/^#\//, '') || 'home'; const qi = raw.indexOf('?'); const id0 = qi > -1 ? raw.slice(0, qi) : raw; window.SCM_Q = qi > -1 ? (new URLSearchParams(raw.slice(qi + 1)).get('q') || '') : ''; const id = id0 === 'dashboard' ? 'home' : id0;
    const tl = getTool(id) || getTool('dashboard');
    mobOpen = null; paintNav(tl.id === 'templates' ? 'templates' : (SECT[tl.id] || 'alltools'));
    pageTitle.textContent = t(tl.title[0], tl.title[1]);
    content.replaceChildren();
    await tl.render(content);
    if (!['home','knowledge','trade','alltools','imglib','templates','search'].includes(tl.id)) { const hd = el('div','pghead'); const cr = el('div','crumb'); const ca = el('a','',t('Home','হোম')); ca.href='#/home'; cr.append(ca, document.createTextNode(' / ')); const cb = el('a','',t('Tools & Calculators','টুল ও ক্যালকুলেটর')); cb.href='#/alltools'; cr.append(cb); hd.append(cr, el('h1','',t(tl.title[0],tl.title[1])), el('p','',t(tl.blurb[0],tl.blurb[1]))); const bd = el('div','pgbody'); while (content.firstChild) bd.append(content.firstChild); content.append(hd, bd); }
    if (window.initExport) window.initExport(content);
    window.scrollTo(0, 0);
  }
  $('#langSel').onchange = async (e) => { await setLang(e.target.value); };
  $('#themeBtn').onclick = async () => { await setTheme(THEME === 'light' ? 'dark' : 'light'); };
  $('#tSearch').onsubmit = (e) => { e.preventDefault(); const q = $('#tSearchIn').value.trim(); if (!q) return; go('search?q=' + encodeURIComponent(q)); };
  if (window.SCMSearch) window.SCMSearch.attach($('#tSearchIn'));
  onLangChange(() => { paintStatic(); route(); });
  onThemeChange(paintStatic);
  window.addEventListener('hashchange', route);
  /* Privacy-friendly page-view count, website only (never the extension). No cookies, no script, no referrer sent. Honours Do Not Track. */
  const countView = () => { try { if (location.hostname !== 'scmguide.github.io' || navigator.doNotTrack === '1') return; const p = '/' + (location.hash.replace(/^#\/?/, '').split('?')[0] || 'dashboard'); const i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = 'https://scmguide.goatcounter.com/count?p=' + encodeURIComponent(p.slice(0, 60)) + '&t=' + encodeURIComponent(document.title.slice(0, 60)) + '&_=' + Date.now(); } catch (e) {} };
  window.addEventListener('hashchange', countView); countView();
  paintStatic(); await route();
})();
