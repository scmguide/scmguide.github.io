/* Website-only: shows headlines from news.json on this same site (refreshed by a scheduled job). Links go to the original publishers. */
'use strict';
(function () {
registerTool({
  id: 'news', icon: 'globe2',
  title: ['Supply Chain News', 'সাপ্লাই চেইন খবর'],
  blurb: ['Latest headlines from public trade and logistics news feeds. Click to read at the publisher.', 'ট্রেড ও লজিস্টিকসের পাবলিক নিউজ ফিড থেকে সর্বশেষ শিরোনাম। প্রকাশকের সাইটে পড়ুন।'],
  async render(root) {
    const wrap = el('div'); root.append(wrap);
    let d; try { const r = await fetch('news.json', { cache: 'no-cache' }); d = await r.json(); } catch (e) { wrap.append(el('div', 'notebox', t('News could not be loaded right now.', 'এই মুহূর্তে খবর লোড করা যায়নি।'))); return; }
    wrap.append(el('div', 'm', t('Updated ', 'হালনাগাদ ') + new Date(d.fetchedAt).toLocaleString() + t('. Headlines only, owned by their publishers.', '। শুধু শিরোনাম, স্বত্ব প্রকাশকের।')));
    (d.items || []).slice(0, 30).forEach((n) => {
      if (!/^https?:\/\//.test(n.link)) return;
      const c = el('div', 'card'); c.style.marginTop = '10px'; const a = el('a', '', n.title); a.href = /^https:\/\//.test(String(n.link)) ? n.link : '#'; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.style.fontWeight = '600';
      c.append(a, el('div', 'm', n.source + ' · ' + new Date(n.date).toLocaleDateString())); wrap.append(c);
    });
  }
});
})();
