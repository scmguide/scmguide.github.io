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
  ] },
  recv: { n: ['Receiving goods', 'পণ্য গ্রহণ (রিসিভিং)'], items: [
    ['Check the delivery note or CMR against the purchase order: supplier, items, quantities', 'ডেলিভারি নোট বা CMR ক্রয়াদেশের সাথে মেলান: সরবরাহকারী, পণ্য, পরিমাণ'],
    ['Check seals and locks on the truck are intact and match the number on the papers', 'ট্রাকের সিল ও তালা অক্ষত আছে এবং কাগজের নম্বরের সাথে মেলে কি না দেখুন'],
    ['Look at the outside of every pallet and carton before signing: wet, crushed, torn, open', 'সই করার আগে প্রতিটি প্যালেট ও কার্টনের বাইরে দেখুন: ভেজা, চাপা, ছেঁড়া, খোলা'],
    ['Count pallets and cartons; count again if the number differs from the papers', 'প্যালেট ও কার্টন গুনুন; কাগজের সাথে না মিললে আবার গুনুন'],
    ['Check batch or lot numbers and expiry dates where they matter', 'যেখানে দরকার সেখানে ব্যাচ/লট নম্বর ও মেয়াদ দেখুন'],
    ['Take photos of any problem before moving the goods', 'কোনো সমস্যা থাকলে পণ্য সরানোর আগে ছবি তুলুন'],
    ['Write every problem on the delivery paper next to your signature (see the damage list)', 'সইয়ের পাশে ডেলিভারির কাগজে প্রতিটি সমস্যা লিখুন (ক্ষতির তালিকা দেখুন)'],
    ['Record the arrival time, truck plate and driver name', 'পৌঁছানোর সময়, ট্রাকের নম্বর ও ড্রাইভারের নাম লিখুন'],
    ['Put the goods away and update stock the same day', 'পণ্য জায়গামতো রাখুন ও একই দিনে স্টক হালনাগাদ করুন']
  ] },
  pallet: { n: ['Pallet checks', 'প্যালেট পরীক্ষা'], items: [
    ['Pallet is not broken: boards, blocks and runners are whole', 'প্যালেট ভাঙা নয়: বোর্ড, ব্লক ও রানার ঠিক আছে'],
    ['Load stays inside the pallet edge and is stable, not leaning', 'মাল প্যালেটের কিনারার ভেতরে আছে এবং হেলে নেই'],
    ['Stretch wrap or straps are tight and the corners are protected', 'স্ট্রেচ র‍্যাপ বা স্ট্র্যাপ টাইট এবং কোণা সুরক্ষিত'],
    ['Pallet label or SSCC is readable and matches the papers', 'প্যালেট লেবেল বা SSCC পড়া যায় এবং কাগজের সাথে মেলে'],
    ['Height and weight are within what the receiver and truck allow', 'উচ্চতা ও ওজন গ্রহণকারী ও ট্রাকের সীমার মধ্যে'],
    ['Wood pallets carry the required heat-treatment mark when shipping abroad (ISPM 15)', 'বিদেশে পাঠালে কাঠের প্যালেটে প্রয়োজনীয় হিট-ট্রিটমেন্ট চিহ্ন (ISPM 15) আছে'],
    ['Pallet exchange: count empty pallets given and received and write it down', 'প্যালেট বিনিময়: দেওয়া ও নেওয়া খালি প্যালেট গুনে লিখুন']
  ] },
  dmg: { n: ['Damage or short delivery', 'ক্ষতি বা কম মাল'], items: [
    ['Do not refuse to sign. Sign, but write the exact problem next to your signature (reservation)', 'সই করতে অস্বীকার নয়। সই করুন, কিন্তু সইয়ের পাশে সমস্যাটি স্পষ্ট লিখুন (রিজার্ভেশন)'],
    ['Be exact: "3 of 24 cartons crushed" or "22 pallets received, 24 on note", not just "damaged"', 'নির্দিষ্ট লিখুন: "২৪টির মধ্যে ৩ কার্টন চাপা" বা "নোটে ২৪, পেয়েছি ২২ প্যালেট", শুধু "ক্ষতি" নয়'],
    ['Take clear photos: the whole pallet, the damage, the labels and the truck', 'পরিষ্কার ছবি তুলুন: পুরো প্যালেট, ক্ষতি, লেবেল ও ট্রাক'],
    ['Ask the driver to sign or stamp your note; keep a copy', 'ড্রাইভারকে আপনার নোটে সই বা স্ট্যাম্প দিতে বলুন; একটি কপি রাখুন'],
    ['Under the CMR rules, damage you could not see on delivery must be reported in writing within 7 days (Sundays and public holidays not counted); check the exact text', 'CMR নিয়মে ডেলিভারির সময় না দেখা ক্ষতি ৭ দিনের মধ্যে (রবিবার ও সরকারি ছুটি বাদে) লিখিতভাবে জানাতে হয়; সঠিক পাঠ দেখে নিন'],
    ['Delay claims under CMR need a written reservation within 21 days; check the exact text', 'CMR-এ দেরির দাবির জন্য ২১ দিনের মধ্যে লিখিত রিজার্ভেশন লাগে; সঠিক পাঠ দেখে নিন'],
    ['Tell the supplier and the carrier in writing the same day, with photos and the delivery paper', 'একই দিনে লিখিতভাবে সরবরাহকারী ও ক্যারিয়ারকে জানান, ছবি ও ডেলিভারি কাগজসহ'],
    ['Keep damaged goods as they are and separate until the claim is settled', 'দাবি মীমাংসা না হওয়া পর্যন্ত ক্ষতিগ্রস্ত পণ্য যেমন আছে তেমন আলাদা রাখুন'],
    ['Claims time limit under CMR is generally one year; keep all papers (check the text and your contract)', 'CMR-এ দাবির সময়সীমা সাধারণত এক বছর; সব কাগজ রাখুন (পাঠ ও চুক্তি দেখুন)']
  ] },
  cold: { n: ['Cold chain receiving', 'কোল্ড চেইন রিসিভিং'], items: [
    ['Check the trailer display or printout: set temperature and the record during the trip', 'ট্রেইলারের ডিসপ্লে বা প্রিন্ট দেখুন: সেট তাপমাত্রা ও যাত্রাকালের রেকর্ড'],
    ['Measure the product temperature with a clean probe, not only the air', 'শুধু বাতাস নয়, পরিষ্কার প্রোবে পণ্যের তাপমাত্রা মাপুন'],
    ['Quick-frozen food: the EU rule is -18 C or colder, with short rises of up to 3 C allowed in transport', 'কুইক-ফ্রোজেন খাবার: ইইউ নিয়মে -১৮°C বা ঠান্ডা, পরিবহনে সর্বোচ্চ ৩°C পর্যন্ত স্বল্প বৃদ্ধি অনুমোদিত'],
    ['Look for thawing signs: ice crystals, wet cartons, soft packs', 'গলার চিহ্ন দেখুন: বরফের কণা, ভেজা কার্টন, নরম প্যাক'],
    ['If out of range, write the readings on the delivery paper, photograph the display, and call your supervisor before accepting', 'সীমার বাইরে হলে রিডিং ডেলিভারির কাগজে লিখুন, ডিসপ্লের ছবি তুলুন, গ্রহণের আগে সুপারভাইজারকে জানান'],
    ['Check the unit and trailer look clean and that no strong smell is present', 'ইউনিট ও ট্রেইলার পরিষ্কার এবং কড়া গন্ধ নেই তা দেখুন'],
    ['Move chilled and frozen goods into cold store quickly; keep the dock time short', 'চিলড ও ফ্রোজেন পণ্য দ্রুত কোল্ড স্টোরে নিন; ডকে সময় কম রাখুন'],
    ['Keep the temperature records; ask the carrier for the data file if needed', 'তাপমাত্রার রেকর্ড রাখুন; দরকারে ক্যারিয়ারের কাছে ডেটা ফাইল চান']
  ] },
  cmrchk: { n: ['CMR note check', 'CMR নোট পরীক্ষা'], items: [
    ['Date and place of taking over the goods and the place for delivery', 'পণ্য নেওয়ার তারিখ ও স্থান এবং ডেলিভারির স্থান'],
    ['Names and addresses of sender, carrier and consignee', 'প্রেরক, ক্যারিয়ার ও প্রাপকের নাম ও ঠিকানা'],
    ['Description of the goods, number of packages, marks and numbers', 'পণ্যের বিবরণ, প্যাকেজ সংখ্যা, চিহ্ন ও নম্বর'],
    ['Gross weight or quantity, and volume if used for the price', 'মোট ওজন বা পরিমাণ, এবং দামের জন্য ব্যবহৃত হলে আয়তন'],
    ['Carriage charges and who pays them; special instructions; customs papers attached', 'ভাড়া ও কে দেবে; বিশেষ নির্দেশনা; সংযুক্ত কাস্টমস কাগজ'],
    ['Signatures of sender and carrier; the original copies go to sender, consignee and carrier', 'প্রেরক ও ক্যারিয়ারের সই; মূল কপি প্রেরক, প্রাপক ও ক্যারিয়ারের জন্য'],
    ['Any remark about the packing or condition of the goods is written on the note when loading', 'লোডিংয়ের সময় প্যাকিং বা পণ্যের অবস্থা নিয়ে কোনো মন্তব্য থাকলে নোটে লেখা']
  ] },
  preload: { n: ['Before loading a truck', 'ট্রাক লোডের আগে'], items: [
    ['Trailer is clean, dry, without smell and without holes or broken boards', 'ট্রেইলার পরিষ্কার, শুকনো, গন্ধহীন এবং ছিদ্র বা ভাঙা বোর্ড নেই'],
    ['Check the trailer type and size suits the load (pallets, height, weight)', 'লোডের জন্য ট্রেইলারের ধরন ও মাপ ঠিক কি না দেখুন (প্যালেট, উচ্চতা, ওজন)'],
    ['Plan the load: heavy at the bottom and at the front, weight spread over axles', 'লোড পরিকল্পনা: ভারী নিচে ও সামনে, ওজন অ্যাক্সেলে ছড়ানো'],
    ['Secure the load with straps, bars or anti-slip mats so it cannot move', 'স্ট্র্যাপ, বার বা অ্যান্টি-স্লিপ ম্যাট দিয়ে লোড আটকান যাতে নড়তে না পারে'],
    ['Reefer: pre-cool the unit to the set temperature before loading', 'রিফার: লোডের আগে ইউনিট সেট তাপমাত্রায় ঠান্ডা করুন'],
    ['Write the seal number on the CMR and delivery note', 'CMR ও ডেলিভারি নোটে সিল নম্বর লিখুন'],
    ['Driver has CMR, delivery note, and any permits or customs papers', 'ড্রাইভারের কাছে CMR, ডেলিভারি নোট ও পারমিট/কাস্টমস কাগজ আছে']
  ] }
};
registerTool({
  id: 'checklist', icon: 'check',
  title: ['Shipment Checklists', 'শিপমেন্ট চেকলিস্ট'],
  blurb: ['Step-by-step document lists for importing to Malaysia or Bangladesh, and for exporting. Tick as you go.', 'বাংলাদেশ ও মালয়েশিয়ায় আমদানি এবং রপ্তানির ধাপে ধাপে কাগজের তালিকা। করতে করতে টিক দিন।'],
  async render(root) {
    const saved = await store.get('checklists', {});
    const wrap = el('div'); const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(tabs, body);
    let cur = 'myimp';
    const paint = () => {
      tabs.replaceChildren(); Object.entries(LISTS).sort((a, b) => (b[0] === 'myimp') - (a[0] === 'myimp') || (b[0] === 'bdimp') - (a[0] === 'bdimp')).forEach(([k, d]) => { const b = el('button', k === cur ? 'on' : '', t(d.n[0], d.n[1])); b.onclick = () => { cur = k; paint(); }; tabs.append(b); });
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
