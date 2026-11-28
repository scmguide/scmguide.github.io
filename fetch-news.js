// Run by GitHub Actions in the scmguide.github.io repo: fetches public RSS feeds and writes news.json. No dependencies.
const fs = require('fs');
const FEEDS = [
  { name: 'Supply Chain Dive', url: 'https://www.supplychaindive.com/feeds/news/' },
  { name: 'gCaptain', url: 'https://gcaptain.com/feed/' },
  { name: 'Journal of Commerce', url: 'https://www.joc.com/rss.xml' },
];
const decode = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d)).replace(/&amp;/g, '&').trim();
const pick = (x, tag) => { const m = x.match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>')); return m ? decode(m[1]) : ''; };
(async () => {
  const items = []; const errors = [];
  await Promise.all(FEEDS.map(async (f) => {
    try {
      const r = await fetch(f.url, { headers: { 'user-agent': 'Mozilla/5.0 SCMGuide/1.1' }, signal: AbortSignal.timeout(12000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const xml = await r.text();
      for (const p of xml.split(/<item[ >]/).slice(1, 9)) {
        const title = pick(p, 'title'), link = pick(p, 'link'), t = Date.parse(pick(p, 'pubDate'));
        if (title && /^https?:\/\//.test(link) && Number.isFinite(t)) items.push({ source: f.name, title, link, date: new Date(t).toISOString() });
      }
    } catch (e) { errors.push(f.name); }
  }));
  items.sort((a, b) => b.date.localeCompare(a.date));
  if (!items.length) { console.error('no items, keeping old file'); process.exit(0); }
  fs.writeFileSync('news.json', JSON.stringify({ fetchedAt: new Date().toISOString(), items: items.slice(0, 30), errors }));
  console.log('wrote', Math.min(items.length, 30), 'items');
})();
