/* Shipment document checklists. Own wording. Ticks are saved on this device only. */
'use strict';
(function () {
const LISTS = {
  bdimp: { n: ['Import to Bangladesh', 'বাংলাদেশে আমদানি'], items: [
    ['Business papers ready: trade licence, TIN, VAT/BIN, import registration', 'ব্যবসার কাগজ তৈরি: ট্রেড লাইসেন্স, TIN, VAT/BIN, আমদানি নিবন্ধন'],
    ['HS code found and duty estimated (landed cost done)', 'HS কোড বের করা ও শুল্ক হিসাব (ল্যান্ডেড কস্ট করা)'],
    ['Check if the product needs a permit, licence or standard approval', 'পণ্যে অনুমতি, লাইসেন্স বা মান অনুমোদন লাগে কি না দেখা'],
    ['Pro-forma invoice or contract signed with the supplier', 'সাপ্লায়ারের সাথে প্রফর্মা ইনভয়েস বা চুক্তি সই'],
    ['Payment arranged (L/C or other terms) with your bank', 'ব্যাংকের মাধ্যমে পেমেন্ট ঠিক করা (এল/সি বা অন্য শর্ত)'],
    ['Insurance arranged for the goods in transit', 'পরিবহনে পণ্যের বীমা'],
    ['Commercial invoice, packing list, bill of lading or air waybill received and matching', 'কমার্শিয়াল ইনভয়েস, প্যাকিং লিস্ট, বিল অব লেডিং/এয়ার ওয়েবিল পাওয়া ও মিল আছে'],
    ['Certificate of origin and any test or quality certificates (if required)', 'সনদপত্র: উৎপত্তির সনদ ও পরীক্ষা/মান সনদ (প্রয়োজন হলে)'],
    ['C&F agent appointed and given all documents before the ship arrives', 'জাহাজ আসার আগে সব কাগজসহ C&F এজেন্ট নিয়োগ'],
    ['Bill of entry filed, duty and tax paid, assessment and examination done', 'বিল অব এন্ট্রি দাখিল, শুল্ক-কর পরিশোধ, মূল্যায়ন ও পরীক্ষা সম্পন্ন'],
    ['Delivery order, port charges and demurrage days checked, goods released', 'ডেলিভারি অর্ডার, বন্দর খরচ ও ডেমারেজ দিন যাচাই, পণ্য খালাস'],
    ['Keep a copy of every document (customs can audit later)', 'প্রতিটি কাগজের কপি রাখুন (পরে কাস্টমস অডিট করতে পারে)']
  ] },
  myimp: { n: ['Import to Malaysia', 'মালয়েশিয়ায় আমদানি'], items: [
    ['Company registered and customs registration in place', 'কোম্পানি নিবন্ধিত ও কাস্টমস নিবন্ধন আছে'],
    ['HS code found, import duty and sales tax estimated', 'HS কোড বের করা, আমদানি শুল্ক ও সেলস ট্যাক্স হিসাব'],
    ['Check if the product needs an import permit or other agency approval', 'আমদানি পারমিট বা অন্য সংস্থার অনুমোদন লাগে কি না দেখা'],
    ['Commercial invoice, packing list, bill of lading or air waybill received and matching', 'কমার্শিয়াল ইনভয়েস, প্যাকিং লিস্ট, বিল অব লেডিং/এয়ার ওয়েবিল পাওয়া ও মিল আছে'],
    ['Certificate of origin if you claim a trade agreement rate', 'বাণিজ্য চুক্তির হার চাইলে উৎপত্তির সনদ'],
    ['Customs forwarding agent appointed (or you file yourself)', 'কাস্টমস ফরোয়ার্ডিং এজেন্ট নিয়োগ (বা নিজে দাখিল)'],
    ['Import declaration submitted, duty and tax paid', 'আমদানি ঘোষণা দাখিল, শুল্ক ও কর পরিশোধ'],
    ['Port and terminal charges checked, delivery order collected', 'বন্দর ও টার্মিনাল খরচ যাচাই, ডেলিভারি অর্ডার সংগ্রহ'],
    ['Keep records for the period the law requires', 'আইনে যতদিন বলা আছে ততদিন রেকর্ড রাখুন']
  ] },
  exp: { n: ['Export shipment', 'রপ্তানি চালান'], items: [
    ['Buyer, product, price and Incoterm agreed in writing', 'ক্রেতা, পণ্য, দাম ও ইনকোটার্ম লিখিতভাবে ঠিক'],
    ['Export licence or registration in order, and any product permit', 'রপ্তানি লাইসেন্স/নিবন্ধন ঠিক, পণ্যের পারমিট (প্রয়োজনে)'],
    ['Check the destination country\'s import rules and duty (buyer pays duty under DAP/FOB)', 'গন্তব্য দেশের আমদানি নিয়ম ও শুল্ক দেখা'],
    ['Goods packed, marked and weighed; CBM and carton count final', 'মাল প্যাক, মার্কিং ও ওজন; CBM ও কার্টুন সংখ্যা চূড়ান্ত'],
    ['Commercial invoice and packing list prepared', 'কমার্শিয়াল ইনভয়েস ও প্যাকিং লিস্ট তৈরি'],
    ['Freight booked, cut-off dates noted, container or air space confirmed', 'ফ্রেইট বুক, কাট-অফ তারিখ নোট, কন্টেইনার/এয়ার স্পেস নিশ্চিত'],
    ['Certificate of origin and other certificates the buyer asked for', 'ক্রেতার চাওয়া উৎপত্তির সনদ ও অন্য সনদ'],
    ['Export customs declaration filed and cleared', 'রপ্তানি কাস্টমস ঘোষণা দাখিল ও ছাড়'],
    ['Bill of lading or air waybill checked against the invoice, then sent to buyer or bank', 'বিল অব লেডিং/এয়ার ওয়েবিল ইনভয়েসের সাথে মিলিয়ে ক্রেতা বা ব্যাংকে পাঠানো'],
    ['Payment received and export proceeds recorded as your country requires', 'পেমেন্ট প্রাপ্তি ও দেশের নিয়মমতো রপ্তানি আয় লিপিবদ্ধ']
  ] }
};
registerTool({
  id: 'checklist', icon: 'check',
  title: ['Shipment Checklists', 'শিপমেন্ট চেকলিস্ট'],
  blurb: ['Step-by-step document lists for importing to Bangladesh or Malaysia, and for exporting. Tick as you go.', 'বাংলাদেশ ও মালয়েশিয়ায় আমদানি এবং রপ্তানির ধাপে ধাপে কাগজের তালিকা। করতে করতে টিক দিন।'],
  async render(root) {
    const saved = await store.get('checklists', {});
    const wrap = el('div'); const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(tabs, body);
    let cur = Object.keys(LISTS)[0];
    const paint = () => {
      tabs.replaceChildren(); Object.entries(LISTS).forEach(([k, d]) => { const b = el('button', k === cur ? 'on' : '', t(d.n[0], d.n[1])); b.onclick = () => { cur = k; paint(); }; tabs.append(b); });
      body.replaceChildren(); const d = LISTS[cur]; const st = saved[cur] || (saved[cur] = {});
      const card = el('div', 'card'); const prog = el('div', 'm'); card.append(prog);
      const upd = () => { const n = d.items.filter((_, i) => st[i]).length; prog.textContent = n + ' / ' + d.items.length + t(' done', ' সম্পন্ন'); };
      d.items.forEach((it, i) => { const row = el('label'); row.style.cssText = 'display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line);cursor:pointer'; const cb = el('input'); cb.type = 'checkbox'; cb.style.cssText = 'width:auto;margin-top:3px'; cb.checked = !!st[i]; cb.onchange = () => { st[i] = cb.checked; store.set('checklists', saved); upd(); }; row.append(cb, el('span', '', t(it[0], it[1]))); card.append(row); });
      const rb = el('button', 'pill', t('Clear ticks', 'টিক মুছুন')); rb.style.marginTop = '12px'; rb.onclick = () => { saved[cur] = {}; store.set('checklists', saved); paint(); }; card.append(rb);
      upd(); body.append(card);
      body.append(el('div', 'notebox', t('A general checklist to help you stay organised. Rules differ by product and change over time: confirm the exact requirements with customs or a licensed agent. Ticks are saved only in your browser.', 'গুছিয়ে চলার জন্য সাধারণ তালিকা। নিয়ম পণ্যভেদে আলাদা ও বদলায়: সঠিক প্রয়োজন কাস্টমস বা লাইসেন্সপ্রাপ্ত এজেন্টের কাছে নিশ্চিত করুন। টিক শুধু আপনার ব্রাউজারে সংরক্ষিত।')));
    };
    root.append(wrap); paint();
  }
});
})();
