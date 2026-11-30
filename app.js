/* App shell: sidebar nav, hash routing, theme & language. */
'use strict';
(async function () {
  await initLang(); await initTheme();
  const nav = $('#nav'), content = $('#content'), pageTitle = $('#pageTitle');
  const order = ['dashboard','ask','visual','landed','route','fx','hs','cbm','loadplan','pallet','truckload','ldm','tripcost','roadrules','freight','compare','demurrage','inventory','formulas','units','incoterms','checklist','guide','prompts','learn','aishort','aicourse','logisticscourse','concepts','topics','cookbook','cutoff','glossary','legal','news'];
  const tools = order.map(getTool).filter(Boolean);
  function paintStatic() {
    $('#brandSub').textContent = t('Supply chain toolkit','সাপ্লাই চেইন টুলকিট');
    $('#sideFoot').textContent = 'v3.6 · '+t('build','বিল্ড')+' 20261130m · ' + t('Free forever. No ads. No personal data collected.','চিরকাল ফ্রি। বিজ্ঞাপন নেই। ব্যক্তিগত তথ্য সংগ্রহ নেই।');
    { const ab = document.createElement('a'); ab.href = '#/about'; ab.textContent = t('About the creator','নির্মাতার পরিচয়'); ab.style.cssText = 'display:block;margin-top:6px'; $('#sideFoot').append(ab); }
    window.SCMLinkedIn = () => { const a = document.createElement('a'); a.href = 'https://www.linkedin.com/company/global-supply-chain-guide/'; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = t('Follow us on LinkedIn','LinkedIn-এ আমাদের ফলো করুন'); a.style.cssText = 'display:block;margin-top:6px'; return a; };
    $('#sideFoot').append(window.SCMLinkedIn());
    if (location.protocol === 'https:' && location.hostname === 'scmguide.github.io') { const g = document.createElement('a'); g.href = '/guide/'; g.textContent = t('Guides (articles)','গাইড (প্রবন্ধ)'); g.style.cssText = 'display:block;margin-top:6px'; $('#sideFoot').append(g); }
    const sel = $('#langSel'); sel.replaceChildren(); LANGS.forEach(l => { const o = el('option', '', l[1] + (l[2] === 'machine' ? ' (auto)' : '')); o.value = l[0]; if (l[0] === LANG) o.selected = true; sel.append(o); });
    const note = $('#langNote'); const m = LANGS.find(l => l[0] === LANG);
    if (m && m[2] === 'machine') { note.hidden = false; note.textContent = t('Menu and titles are machine-translated and may contain mistakes. Calculators and long texts are in English.') + ' (' + m[3] + ')'; } else note.hidden = true;
    $('#themeBtn').replaceChildren(THEME === 'light' ? iconEl('moon',15) : iconEl('sun',15), document.createTextNode(' ' + (THEME === 'light' ? t('Dark','ডার্ক') : t('Light','লাইট'))));
  }
  function paintNav(active) {
    nav.replaceChildren();
    tools.forEach((tl) => {
      const b = el('button', tl.id === active ? 'on' : '');
      b.append(iconEl(tl.icon, 18), el('span', '', t(tl.title[0], tl.title[1])));
      b.onclick = () => { location.hash = '#/' + tl.id; $('#sidebar').classList.remove('open'); };
      nav.append(b);
    });
  }
  async function route() {
    const id = (location.hash.replace(/^#\//, '') || 'dashboard');
    const tl = getTool(id) || getTool('dashboard');
    paintNav(tl.id);
    pageTitle.textContent = t(tl.title[0], tl.title[1]);
    content.replaceChildren();
    await tl.render(content);
    if (window.initExport) window.initExport(content);
    window.scrollTo(0, 0);
  }
  $('#langSel').onchange = async (e) => { await setLang(e.target.value); };
  $('#themeBtn').onclick = async () => { await setTheme(THEME === 'light' ? 'dark' : 'light'); };
  $('#menuBtn').onclick = () => $('#sidebar').classList.toggle('open');
  onLangChange(() => { paintStatic(); route(); });
  onThemeChange(paintStatic);
  window.addEventListener('hashchange', route);
  /* Privacy-friendly page-view count, website only (never the extension). No cookies, no script, no referrer sent. Honours Do Not Track. */
  const countView = () => { try { if (location.hostname !== 'scmguide.github.io' || navigator.doNotTrack === '1') return; const p = '/' + (location.hash.replace(/^#\/?/, '') || 'dashboard'); const i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = 'https://scmguide.goatcounter.com/count?p=' + encodeURIComponent(p.slice(0, 60)) + '&t=' + encodeURIComponent(document.title.slice(0, 60)) + '&_=' + Date.now(); } catch (e) {} };
  window.addEventListener('hashchange', countView); countView();
  paintStatic(); await route();
})();
