/* Find a customs broker: lists copied from official public registers, with source and read date. No inquiry form, no data collected. */
'use strict';
(function () {
const PLANNED = ['United States (CBP)', 'Australia (ABF)', 'Malaysia (JKDM)', 'Singapore', 'United Kingdom (HMRC)', 'India (CBLMS)', 'Bangladesh (C&F associations)'];
registerTool({
  id: 'brokers', icon: 'search',
  title: ['Find a customs clearance agent', 'কাস্টমস ক্লিয়ারেন্স এজেন্ট খুঁজুন'],
  blurb: ['Customs clearance agents (customs brokers) listed from official public registers, country by country, with source and read date.', 'সরকারি নিবন্ধন তালিকা থেকে দেশ ধরে কাস্টমস ক্লিয়ারেন্স এজেন্ট (কাস্টমস ব্রোকার), সূত্র ও পড়ার তারিখসহ।'],
  async render(root) {
    await SCMLoad('js/data/brokers.js?v=20261204a');
    const B = window.BROKERS || {}, wrap = el('div');
    wrap.append(el('div', 'notebox', t('After you know your landed cost, someone licensed usually has to clear the goods. These lists are copied from official registers. Listed from the official register, not vetted by us, not recommended or endorsed. Check the licence on the official register before you hire anyone. We do not take inquiries, payments or commission, and we collect no data.', 'ল্যান্ডেড কস্ট জানার পর সাধারণত লাইসেন্সপ্রাপ্ত কাউকে দিয়ে মাল ছাড়াতে হয়। এই তালিকাগুলো সরকারি নিবন্ধন থেকে নেওয়া। সরকারি নিবন্ধন থেকে তালিকাভুক্ত, আমরা যাচাই করিনি, সুপারিশ বা অনুমোদন নয়। কাউকে নিয়োগের আগে সরকারি নিবন্ধনে লাইসেন্স দেখে নিন। আমরা কোনো অনুসন্ধান, পেমেন্ট বা কমিশন নিই না, কোনো তথ্য সংগ্রহ করি না।')));
    wrap.append(el('div', 'm', t('The same job has different names: customs broker (United States, Canada, Australia, India), customs agent (United Kingdom, Malaysia), C&F agent (Bangladesh). We use "customs clearance agent" as the neutral term. Each list below keeps the official register\'s own wording. A clearance agent is not the same as a freight forwarder, who arranges the transport.', 'একই কাজের নাম দেশভেদে আলাদা: customs broker (যুক্তরাষ্ট্র, কানাডা, অস্ট্রেলিয়া, ভারত), customs agent (যুক্তরাজ্য, মালয়েশিয়া), C&F এজেন্ট (বাংলাদেশ)। আমরা নিরপেক্ষ শব্দ "customs clearance agent" ব্যবহার করি। নিচের প্রতিটি তালিকায় সরকারি নিবন্ধনের নিজস্ব শব্দই রাখা। ক্লিয়ারেন্স এজেন্ট আর ফ্রেইট ফরওয়ার্ডার এক নয়; ফরওয়ার্ডার পরিবহনের ব্যবস্থা করে।')));
    const card = el('div', 'card'), sel = el('select'); sel.setAttribute('aria-label', t('Country', 'দেশ')); sel.id = 'brkCountry';
    Object.keys(B).forEach(k => { const o = el('option', '', B[k].country + ' (' + B[k].list.length + ')'); o.value = k; sel.append(o); });
    const q = el('input'); q.type = 'text'; q.id = 'brkQ'; q.placeholder = t('Search by name', 'নাম দিয়ে খুঁজুন'); q.setAttribute('aria-label', t('Search by name', 'নাম দিয়ে খুঁজুন')); q.style.marginLeft = '8px';
    const info = el('div', 'm'), out = el('div'), more = el('button', 'btn', t('Show more', 'আরও দেখুন')); more.type = 'button';
    card.append(sel, q, info, out, more); wrap.append(card);
    let shown = 60;
    const draw = () => {
      const D = B[sel.value]; if (!D) return;
      const f = q.value.trim().toLowerCase(), L = D.list.filter(x => !f || x[0].toLowerCase().includes(f));
      info.replaceChildren(); info.style.margin = '8px 0';
      info.append(document.createTextNode(D.kind + ' - ' + D.country + '. ' + t('Source: ', 'সূত্র: ')));
      const a = el('a', '', D.srcTitle); a.href = D.src; a.target = '_blank'; a.rel = 'noopener'; info.append(a, document.createTextNode(' (' + t('read ', 'পড়া হয়েছে ') + D.read + '). ' + D.reuse + ' '));
      const ta = el('a', '', t('Reuse terms', 'ব্যবহারের শর্ত')); ta.href = D.terms; ta.target = '_blank'; ta.rel = 'noopener'; info.append(ta, document.createTextNode('. ' + L.length + ' ' + t('shown', 'দেখানো হচ্ছে') + '.'));
      const ul = el('ul'); ul.style.margin = '6px 0 0 18px';
      L.slice(0, shown).forEach(x => { const li = el('li'); li.append(document.createTextNode(x[0] + (x[1] ? ' - ' : ''))); if (x[1]) { const w = el('a', '', x[1]); w.href = 'https://' + x[1]; w.target = '_blank'; w.rel = 'noopener nofollow'; li.append(w); } ul.append(li); });
      out.replaceChildren(ul); more.hidden = L.length <= shown;
    };
    sel.onchange = () => { shown = 60; draw(); }; q.oninput = () => { shown = 60; draw(); }; more.onclick = () => { shown += 100; draw(); };
    const pl = el('div', 'm'); pl.style.marginTop = '12px'; pl.textContent = t('Planned next, only from official registers or trade-body lists: ', 'পরবর্তীতে, শুধু সরকারি নিবন্ধন বা বাণিজ্য সংস্থার তালিকা থেকে: ') + PLANNED.join(', ') + '.';
    wrap.append(pl); root.append(wrap); draw();
  }
});
})();
