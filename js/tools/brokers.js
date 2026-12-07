/* Find a customs broker: lists copied from official public registers, with source and read date. No inquiry form, no data collected. */
'use strict';
(function () {
const PLANNED = ['Malaysia (JKDM)', 'Singapore', 'United States (CBP)', 'Australia (ABF)', 'United Kingdom (HMRC)', 'India (CBLMS)', 'Bangladesh (C&F associations)'];
registerTool({
  id: 'brokers', icon: 'search',
  title: ['Find a customs clearance agent', 'কাস্টমস ক্লিয়ারেন্স এজেন্ট খুঁজুন'],
  blurb: ['Customs clearance agents (customs brokers) listed from official public registers, country by country, with source and read date.', 'সরকারি নিবন্ধন তালিকা থেকে দেশ ধরে কাস্টমস ক্লিয়ারেন্স এজেন্ট (কাস্টমস ব্রোকার), সূত্র ও পড়ার তারিখসহ।'],
  async render(root) {
    await SCMLoad('js/data/brokers.js?v=20261204a');
    const B = window.BROKERS || {}, wrap = el('div');
    wrap.append(el('div', 'notebox', t('After you know your landed cost, someone licensed usually has to clear the goods. These lists are copied from official registers. Listed from the official register, not vetted by us, not recommended or endorsed. Check the licence on the official register before you hire anyone. We take no payments and no commission. The only data we receive is what you choose to send in the inquiry form below.', 'ল্যান্ডেড কস্ট জানার পর সাধারণত লাইসেন্সপ্রাপ্ত কাউকে দিয়ে মাল ছাড়াতে হয়। এই তালিকাগুলো সরকারি নিবন্ধন থেকে নেওয়া। সরকারি নিবন্ধন থেকে তালিকাভুক্ত, আমরা যাচাই করিনি, সুপারিশ বা অনুমোদন নয়। কাউকে নিয়োগের আগে সরকারি নিবন্ধনে লাইসেন্স দেখে নিন। আমরা কোনো পেমেন্ট বা কমিশন নিই না। নিচের অনুসন্ধান ফর্মে আপনি যা পাঠান শুধু সেটুকুই আমরা পাই।')));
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
    wrap.append(pl);
    // Inquiry form: posts to the owner's Google Form (entry ids are public, no secret key). Opaque no-cors request, so success cannot be read back.
    const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfHHk-34UoSU96Xj2-Ua99wwWWOI36aVpKkMkyaQL-1sBWZng/formResponse';
    const E = { name: 'entry.1414790968', phone: 'entry.2033844298', email: 'entry.614926794', msg: 'entry.1697598529', pick: 'entry.1893164230', consent: 'entry.1554030979' };
    const fc = el('div', 'card'); fc.id = 'inqBox'; fc.style.marginTop = '14px';
    fc.append(el('h3', '', t('Need someone to clear your shipment? Send us an inquiry', 'মাল ছাড়াতে কাউকে দরকার? আমাদের অনুসন্ধান পাঠান')));
    fc.append(el('p', 'm', t('Your message comes to the site owner, not directly to any agent. We are not a customs broker and we promise no price, service or reply time. Do not enter card, bank, passport or password details.', 'আপনার বার্তা সাইট মালিকের কাছে আসে, সরাসরি কোনো এজেন্টের কাছে নয়। আমরা কাস্টমস ব্রোকার নই এবং কোনো দাম, সেবা বা উত্তরের সময়ের প্রতিশ্রুতি দিই না। কার্ড, ব্যাংক, পাসপোর্ট বা পাসওয়ার্ডের তথ্য দেবেন না।')));
    const mk = (id, lbl, type, req) => { const d = el('div'); d.style.margin = '8px 0'; const l = el('label', '', lbl + (req ? ' *' : '')); l.setAttribute('for', id); l.style.display = 'block'; const i = type === 'ta' ? el('textarea') : el('input'); if (type !== 'ta') i.type = type; else i.rows = 4; i.id = id; i.maxLength = type === 'ta' ? 2000 : 120; i.style.width = '100%'; i.style.boxSizing = 'border-box'; d.append(l, i); fc.append(d); return i; };
    const fN = mk('inqName', t('Name', 'নাম'), 'text', true), fE = mk('inqEmail', t('Email', 'ইমেইল'), 'email', true), fP = mk('inqPhone', t('Phone (optional)', 'ফোন (ঐচ্ছিক)'), 'tel', false), fM = mk('inqMsg', t('Message', 'বার্তা'), 'ta', true), fK = mk('inqPick', t('Agent or country you are interested in (optional)', 'আগ্রহী এজেন্ট বা দেশ (ঐচ্ছিক)'), 'text', false);
    const cd = el('div'); cd.style.margin = '8px 0'; const cb = el('input'); cb.type = 'checkbox'; cb.id = 'inqConsent'; const cl = el('label', '', ' ' + t('I agree that you may share my message and contact details with the customs clearance agent(s) relevant to my inquiry, to get a quote for me, and keep it for up to 12 months. I have read the ', 'আমি সম্মত যে আমার জন্য কোটেশন পেতে আপনারা আমার বার্তা ও যোগাযোগের তথ্য প্রাসঙ্গিক কাস্টমস ক্লিয়ারেন্স এজেন্টদের দিতে পারেন এবং ১২ মাস পর্যন্ত রাখতে পারেন। আমি পড়েছি: ')); cl.setAttribute('for', 'inqConsent');
    const pa = el('a', '', t('privacy notice', 'গোপনীয়তা নোটিস')); pa.href = '#/privacy'; pa.target = '_blank'; cl.append(pa, document.createTextNode('. *')); cd.append(cb, cl); fc.append(cd);
    const hp = el('input'); hp.type = 'text'; hp.id = 'inqWeb'; hp.tabIndex = -1; hp.setAttribute('aria-hidden', 'true'); hp.autocomplete = 'off'; hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px';
    const sb = el('button', 'btn', t('Send inquiry', 'অনুসন্ধান পাঠান')); sb.type = 'button'; sb.id = 'inqSend'; const msg = el('div', 'm'); msg.id = 'inqMsgOut'; msg.setAttribute('aria-live', 'polite'); msg.style.marginTop = '8px'; fc.append(hp, sb, msg);
    sb.onclick = async () => {
      msg.textContent = '';
      if (hp.value) return;
      if (!fN.value.trim() || !fM.value.trim()) { msg.textContent = t('Please fill your name and message.', 'নাম ও বার্তা লিখুন।'); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fE.value.trim())) { msg.textContent = t('Please enter a valid email address.', 'সঠিক ইমেইল ঠিকানা দিন।'); return; }
      if (!cb.checked) { msg.textContent = t('Please tick the consent box.', 'সম্মতির বাক্সে টিক দিন।'); return; }
      let last = 0; try { last = +localStorage.getItem('inqLast') || 0; } catch (e) {}
      if (Date.now() - last < 60000) { msg.textContent = t('Please wait a minute before sending another inquiry.', 'আরেকটি পাঠানোর আগে এক মিনিট অপেক্ষা করুন।'); return; }
      const body = new URLSearchParams(); body.set(E.name, fN.value.trim()); body.set(E.phone, fP.value.trim()); body.set(E.email, fE.value.trim()); body.set(E.msg, fM.value.trim()); body.set(E.pick, fK.value.trim() || (sel.value && B[sel.value] ? B[sel.value].country : '')); body.set(E.consent, 'Yes, consent ticked ' + new Date().toISOString());
      sb.disabled = true; msg.textContent = t('Sending...', 'পাঠানো হচ্ছে...');
      try { await fetch(FORM, { method: 'POST', mode: 'no-cors', body }); try { localStorage.setItem('inqLast', String(Date.now())); } catch (e) {} msg.textContent = t('Sent. The site owner will read it and reply to the email you gave. We cannot promise a reply time.', 'পাঠানো হয়েছে। সাইট মালিক পড়ে আপনার দেওয়া ইমেইলে উত্তর দেবেন। উত্তরের সময়ের প্রতিশ্রুতি দিতে পারি না।'); [fN, fE, fP, fM, fK].forEach(x => x.value = ''); cb.checked = false; }
      catch (e) { msg.textContent = t('Could not send. Check your connection and try again.', 'পাঠানো যায়নি। সংযোগ দেখে আবার চেষ্টা করুন।'); }
      sb.disabled = false;
    };
    wrap.append(fc);
    root.append(wrap); draw();
  }
});
})();
