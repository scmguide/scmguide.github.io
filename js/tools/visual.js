/* Visual Guide: original SVG/CSS art (made for this project, no outside images). Containers, ships, trucks, countries. */
'use strict';
(function () {
const NS = 'http://www.w3.org/2000/svg';
/* markup is written by us in this file only, never user input */
const sv = (inner, vb, cls, label) => {
  const doc = new DOMParser().parseFromString('<svg xmlns="' + NS + '" viewBox="' + vb + '"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '>' + inner + '</svg>', 'image/svg+xml');
  const s = document.importNode(doc.documentElement, true); if (cls) s.setAttribute('class', cls); return s;
};
const link = (txt, url) => { const a = el('a', '', txt); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
const src = (txt, url) => { const d = el('div', 'm'); d.style.marginTop = '8px'; d.append(el('span', '', t('Source: ', 'উৎস: ')), link(txt, url)); return d; };

/* ---- containers: side view drawn to scale by external length ---- */
const CONT = [
  { id: "20' standard", len: 20, h: 8.5, L: 5896, W: 2350, H: 2393, pay: 28200, vol: 33 },
  { id: "40' standard", len: 40, h: 8.5, L: 12032, W: 2350, H: 2393, pay: 28800, vol: 67 },
  { id: "40' high cube", len: 40, h: 9.5, L: 12032, W: 2350, H: 2697, pay: 28620, vol: 76 },
  { id: "45' high cube", len: 45, h: 9.5, L: 13556, W: 2352, H: 2698, pay: 27600, vol: 85 }
];
function containerDraw(c, i) {
  const k = 6.2, w = c.len * k, h = c.h * k * 1.9, ribs = Math.round(c.len / 1.7);
  let r = ''; for (let j = 1; j < ribs; j++) r += '<line x1="' + (j * w / ribs) + '" y1="6" x2="' + (j * w / ribs) + '" y2="' + (h - 6) + '" stroke="rgba(255,255,255,.35)" stroke-width="1.4"/>';
  const g = 'url(#g' + i + ')';
  return sv('<defs><linearGradient id="g' + i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--acc)"/><stop offset="1" stop-color="var(--acc2)"/></linearGradient></defs>' +
    '<rect x="2" y="2" width="' + w + '" height="' + h + '" rx="5" fill="' + g + '"/>' + r +
    '<rect x="2" y="2" width="' + w + '" height="' + h + '" rx="5" fill="none" stroke="rgba(0,0,0,.25)"/>' +
    '<rect x="' + (w - 12) + '" y="' + (h / 2 - 12) + '" width="10" height="24" rx="2" fill="rgba(255,255,255,.55)"/>', '0 0 ' + (w + 4) + ' ' + (h + 4), 'cont-svg', c.id + ' container');
}
function tabContainers(box) {
  const g = el('div', 'grid c2');
  CONT.forEach((c, i) => {
    const card = el('div', 'card vcard'); const dr = el('div', 'drawwrap'); dr.style.setProperty('--w', (c.len / 45 * 100) + '%'); dr.append(containerDraw(c, i));
    card.append(el('h3', '', c.id), dr);
    const tb = el('table', 'vtab');
    [[t('Inside length', 'ভেতরের দৈর্ঘ্য'), c.L + ' mm'], [t('Inside width', 'ভেতরের প্রস্থ'), c.W + ' mm'], [t('Inside height', 'ভেতরের উচ্চতা'), c.H + ' mm'], [t('Max payload', 'সর্বোচ্চ পেলোড'), c.pay.toLocaleString('en-US') + ' kg'], [t('Volume (about)', 'আয়তন (প্রায়)'), c.vol + ' m3']].forEach(r => { const tr = el('tr'); tr.append(el('td', '', r[0]), el('th', '', r[1])); tb.append(tr); });
    card.append(tb); g.append(card);
  });
  box.append(g);
  box.append(el('div', 'notebox', t('Drawn to the same scale by length. Numbers are from one shipping line\'s dry steel container sheet; other lines and older boxes differ by a few centimetres and kilograms. Always check the data plate on the container door.', 'দৈর্ঘ্য অনুযায়ী একই স্কেলে আঁকা। সংখ্যাগুলো একটি শিপিং লাইনের ড্রাই স্টিল কন্টেইনার শিট থেকে; অন্য লাইন বা পুরোনো বক্সে সামান্য ভিন্ন হয়। কন্টেইনারের দরজার ডেটা প্লেট দেখে নিন।')));
  box.append(src('Maersk dry container specifications (PDF)', 'https://www.maersk.com/~/media_sc9/maersk/local-information/files/africa/south-africa/important-information/container-type-and-sizes/dry-equipment-specifications-updated.pdf'));
  box.append(el('div', 'm', t('Use the CBM & Container Fill and Container Load Planner tools to fit your own cartons into these boxes.', 'আপনার কার্টন এই বক্সে বসাতে CBM ও কন্টেইনার লোড প্ল্যানার টুল ব্যবহার করুন।')));
}

/* ---- ships ---- */
const SHIPS = [
  { n: ['Feeder', 'ফিডার'], teu: 'under 3,000', k: 2800, d: ['Shuttles between small ports and big hubs.', 'ছোট বন্দর ও বড় হাবের মধ্যে চলে।'] },
  { n: ['Panamax', 'পানামাক্স'], teu: '3,001 - 5,100', k: 5100, d: ['Sized for the original Panama Canal locks (max length 294.13 m, beam 32.31 m).', 'আগের পানামা খালের লকের মাপে (সর্বোচ্চ দৈর্ঘ্য ২৯৪.১৩ মি, প্রস্থ ৩২.৩১ মি)।']},
  { n: ['Post-Panamax', 'পোস্ট-পানামাক্স'], teu: '5,101 - 10,000', k: 10000, d: ['Too wide for the old locks.', 'পুরোনো লকের জন্য বেশি চওড়া।'] },
  { n: ['Neopanamax', 'নিওপানামাক্স'], teu: '10,000 - 14,500', k: 14500, d: ['Fits the newer locks (limit length 366 m, beam 49 m).', 'নতুন লকে চলে (সীমা দৈর্ঘ্য ৩৬৬ মি, প্রস্থ ৪৯ মি)।'] },
  { n: ['Ultra-large (ULCV)', 'আল্ট্রা-লার্জ (ULCV)'], teu: '14,501 and up', k: 24346, d: ['The biggest ships: about 24,000 TEU, near 400 m long and 61 m wide.', 'সবচেয়ে বড় জাহাজ: প্রায় ২৪,০০০ TEU, ৪০০ মিটারের কাছাকাছি লম্বা, ৬১ মি চওড়া।'] }
];
function shipDraw(s, i) {
  const f = Math.sqrt(s.k / 24346), L = 60 + 300 * f, h = 22 + 14 * f, rows = Math.max(2, Math.round(2 + 4 * f)), cols = Math.round(L / 13) - 3;
  const pal = ['var(--acc)', 'var(--warm)', 'var(--acc2)', '#6366f1', '#e11d48'];
  let cs = ''; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cs += '<rect x="' + (20 + c * 11.2) + '" y="' + (70 - h - 9 - r * 9) + '" width="10" height="8" rx="1" fill="' + pal[(r * 3 + c * 7 + i) % 5] + '" opacity=".92"/>';
  const hull = 'M10 ' + (70 - h) + ' H' + (L + 10) + ' L' + (L - 8) + ' 70 H28 Z';
  return sv('<g class="shipbob">' + cs + '<path d="' + hull + '" fill="var(--ink)" opacity=".85"/><rect x="' + (L - 22) + '" y="' + (70 - h - 22) + '" width="14" height="22" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/></g>' +
    '<path class="wavepath" d="M0 74 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V90 H0Z" fill="var(--acc)" opacity=".35"/>', '0 -28 420 118', 'ship-svg', s.n[0] + ' container ship');
}
function quay() {
  const cont = '<g class="craneload"><rect x="0" y="0" width="26" height="12" rx="1.5" fill="var(--warm)"/><line x1="4" y1="0" x2="13" y2="-16" stroke="var(--ink)"/><line x1="22" y1="0" x2="13" y2="-16" stroke="var(--ink)"/></g>';
  return sv('<rect x="0" y="118" width="170" height="14" fill="var(--mute)" opacity=".4"/>' +
    '<path d="M180 118 H430 L410 142 H200Z" fill="var(--ink)" opacity=".85"/>' +
    '<g fill="var(--acc)" opacity=".9"><rect x="215" y="100" width="26" height="12"/><rect x="243" y="100" width="26" height="12"/><rect x="271" y="100" width="26" height="12"/><rect x="215" y="86" width="26" height="12" fill="var(--acc2)"/><rect x="243" y="86" width="26" height="12" fill="var(--warm)"/></g>' +
    '<g stroke="var(--ink)" stroke-width="3" fill="none"><path d="M60 118 V30 H260"/><path d="M110 118 V30"/><path d="M60 30 L20 50"/><path d="M60 62 H110"/></g>' +
    '<g transform="translate(190 44)">' + cont + '</g><rect x="14" y="108" width="40" height="10" fill="var(--bg2)" stroke="var(--line)"/>' +
    '<path class="wavepath" d="M170 140 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V160 H170Z" fill="var(--acc)" opacity=".35"/>', '0 0 440 160', 'quay-svg', 'Quay crane moving a container between ship and truck');
}
function tabShips(box) {
  box.append(el('div', 'notebox', t('Ship classes are a trade habit, not an official standard. TEU is the number of 20-foot containers a ship can carry. The drawings show the idea of size, not exact lengths.', 'জাহাজের শ্রেণি বাণিজ্যের চল, সরকারি মান নয়। TEU মানে জাহাজ কতটি ২০ ফুট কন্টেইনার বহন করতে পারে। ছবিগুলো আকারের ধারণা দেয়, সঠিক দৈর্ঘ্য নয়।')));
  const g = el('div', 'grid'); g.style.marginTop = '12px';
  SHIPS.forEach((s, i) => { const c = el('div', 'card vcard'); const top = el('div', 'rowtop'); top.append(el('h3', '', t(s.n[0], s.n[1])), el('span', 'chip', s.teu + ' TEU')); c.append(top, shipDraw(s, i), el('div', 'm', t(s.d[0], s.d[1]))); g.append(c); });
  box.append(g);
  const q = el('div', 'card vcard'); q.style.marginTop = '14px';
  q.append(el('h3', '', t('Loading and unloading a ship', 'জাহাজে মাল ওঠানো ও নামানো')), quay());
  const ol = el('ol', 'steps');
  [['Ship ties up at the quay; the port checks the stow plan.', 'জাহাজ জেটিতে ভিড়ে; বন্দর স্টো-প্ল্যান যাচাই করে।'], ['Quay cranes lift containers off the ship, one box at a time.', 'কুয়ে ক্রেন জাহাজ থেকে একটি একটি করে কন্টেইনার তোলে।'], ['Terminal trucks move boxes to the yard stack.', 'টার্মিনাল ট্রাক বক্স ইয়ার্ডের স্ট্যাকে নেয়।'], ['Customs release and the delivery order are needed before a box leaves the port.', 'বক্স বন্দর ছাড়ার আগে কাস্টমস ছাড় ও ডেলিভারি অর্ডার লাগে।'], ['A road truck takes the box to your warehouse; export boxes go the other way.', 'রোড ট্রাক বক্স আপনার গুদামে নেয়; রপ্তানির বক্স উল্টো পথে যায়।'], ['Free days run from discharge: collect and return the empty on time (see Demurrage).', 'ডিসচার্জের পর থেকে ফ্রি দিন গোনা হয়: সময়মতো নিন ও খালি ফেরত দিন (ডেমারেজ দেখুন)।']].forEach(x => ol.append(el('li', '', t(x[0], x[1]))));
  q.append(ol); box.append(q);
  box.append(src('Ship size classes: NAVO24 reference', 'https://navo24.com/references/vessel-types/container-ship/'));
}

/* ---- trucks ---- */
function truckSvg(kind) {
  const wheel = (x) => '<g class="wheel" style="transform-origin:' + x + 'px 62px"><circle cx="' + x + '" cy="62" r="8" fill="var(--ink)"/><circle cx="' + x + '" cy="62" r="3" fill="var(--panel)"/><line x1="' + (x - 6) + '" y1="62" x2="' + (x + 6) + '" y2="62" stroke="var(--panel)" stroke-width="1.5"/></g>';
  const cab = '<path d="M8 20 H34 L44 34 V58 H8Z" fill="var(--acc)"/><path d="M14 25 H31 L38 34 H14Z" fill="var(--panel)" opacity=".85"/>';
  let body = '';
  if (kind === 'box') body = '<rect x="48" y="12" width="150" height="46" rx="3" fill="var(--panel)" stroke="var(--acc)" stroke-width="2"/><rect x="52" y="16" width="142" height="38" fill="var(--chip)"/>' + wheel(150) + wheel(170) + wheel(188);
  if (kind === 'curtain') body = '<rect x="48" y="12" width="150" height="46" rx="3" fill="var(--chip)" stroke="var(--acc)" stroke-width="2"/>' + [60, 76, 92, 108, 124, 140, 156, 172, 186].map(x => '<line x1="' + x + '" y1="14" x2="' + x + '" y2="56" stroke="var(--acc)" opacity=".5"/>').join('') + wheel(150) + wheel(170) + wheel(188);
  if (kind === 'reefer') body = '<rect x="48" y="12" width="150" height="46" rx="3" fill="var(--panel)" stroke="var(--acc2)" stroke-width="2"/><rect x="48" y="12" width="22" height="46" fill="var(--acc2)"/><g class="snow" fill="none" stroke="var(--acc2)" stroke-width="1.6"><path d="M130 24 v22 M121 29 l18 12 M121 41 l18 -12"/><path d="M165 24 v22 M156 29 l18 12 M156 41 l18 -12"/></g>' + wheel(150) + wheel(170) + wheel(188);
  if (kind === 'cont') body = '<rect x="48" y="52" width="152" height="6" fill="var(--ink)"/><rect x="52" y="16" width="144" height="36" rx="3" fill="var(--warm)"/>' + [66, 82, 98, 114, 130, 146, 162, 178].map(x => '<line x1="' + x + '" y1="18" x2="' + x + '" y2="50" stroke="rgba(255,255,255,.4)" stroke-width="2"/>').join('') + wheel(150) + wheel(170) + wheel(188);
  if (kind === 'mega') body = '<rect x="48" y="2" width="150" height="56" rx="3" fill="var(--panel)" stroke="var(--acc)" stroke-width="2"/><rect x="52" y="6" width="142" height="48" fill="var(--chip)"/>' + wheel(150) + wheel(170) + wheel(188);
  if (kind === 'rigid') return sv('<g class="drive">' + cab + '<rect x="48" y="22" width="88" height="36" rx="3" fill="var(--panel)" stroke="var(--acc)" stroke-width="2"/>' + wheel(24) + wheel(112) + wheel(128) + '</g><line x1="0" y1="70.5" x2="210" y2="70.5" stroke="var(--line)" stroke-width="2"/>', '0 0 210 74', 'truck-svg', 'rigid truck');
  return sv('<g class="drive">' + cab + body + wheel(24) + '</g><line x1="0" y1="70.5" x2="210" y2="70.5" stroke="var(--line)" stroke-width="2"/>', '0 0 210 74', 'truck-svg', kind + ' trailer');
}
const TRUCKS = [
  ['rigid', ['Rigid truck (small)', 'রিজিড ট্রাক (ছোট)'], ['City and regional delivery, a few pallets.', 'শহর ও আঞ্চলিক ডেলিভারি, কয়েকটি প্যালেট।']],
  ['box', ['Box / dry van trailer', 'বক্স/ড্রাই ভ্যান ট্রেলার'], ['Closed trailer. Loaded from the back by forklift. Protects from weather.', 'বন্ধ ট্রেলার। পেছন থেকে ফর্কলিফটে লোড। আবহাওয়া থেকে সুরক্ষা।']],
  ['curtain', ['Curtainsider', 'কার্টেনসাইডার'], ['Sides open like curtains, so a forklift can load from the side. Common in Europe.', 'পাশ পর্দার মতো খোলে, তাই পাশ থেকে ফর্কলিফটে লোড করা যায়। ইউরোপে প্রচলিত।']],
  ['reefer', ['Refrigerated trailer (reefer)', 'রেফ্রিজারেটেড ট্রেলার (রিফার)'], ['Cooling unit on the front. For chilled and frozen food and medicines. See the Road Rules tool.', 'সামনে কুলিং ইউনিট। চিলড ও ফ্রোজেন খাবার ও ওষুধের জন্য। সড়ক নিয়ম টুল দেখুন।']],
  ['mega', ['Mega / high-volume trailer', 'মেগা/হাই-ভলিউম ট্রেলার'], ['Taller inside for light, bulky goods. Check the loading height limits on your route.', 'হালকা বড় পণ্যের জন্য ভেতরে বেশি উঁচু। রুটের উচ্চতা সীমা দেখুন।']],
  ['cont', ['Container chassis', 'কন্টেইনার চেসিস'], ['A flat frame that carries a 20, 40 or 45 foot sea container from the port.', 'বন্দর থেকে ২০, ৪০ বা ৪৫ ফুট সমুদ্র কন্টেইনার বহনকারী সমতল ফ্রেম।']]
];
function tabTrucks(box) {
  const g = el('div', 'grid c2');
  TRUCKS.forEach(x => { const c = el('div', 'card vcard'); c.append(el('h3', '', t(x[1][0], x[1][1])), truckSvg(x[0]), el('div', 'm', t(x[2][0], x[2][1]))); g.append(c); });
  box.append(g);
  const c = el('div', 'card'); c.style.marginTop = '14px';
  c.append(el('h3', '', t('EU legal limits (the rules, not typical trucks)', 'ইইউ আইনি সীমা (নিয়ম, সাধারণ ট্রাক নয়)')));
  const ul = el('ul', 'steps');
  [['Articulated vehicle: up to 16.50 m long. Road train (truck + trailer): up to 18.75 m.', 'আর্টিকুলেটেড যান: ১৬.৫০ মি পর্যন্ত লম্বা। রোড ট্রেন (ট্রাক + ট্রেলার): ১৮.৭৫ মি পর্যন্ত।'], ['Width: 2.55 m (2.60 m for temperature-controlled bodies).', 'প্রস্থ: ২.৫৫ মি (তাপমাত্রা-নিয়ন্ত্রিত বডির জন্য ২.৬০ মি)।'], ['Total weight: generally 40 t; 44 t for a 3-axle tractor with a semi-trailer carrying containers up to 45 ft in intermodal transport.', 'মোট ওজন: সাধারণত ৪০ টন; ইন্টারমোডাল পরিবহনে ৪৫ ফুট পর্যন্ত কন্টেইনারসহ ৩ অ্যাক্সেল ট্র্যাক্টর ও সেমি-ট্রেলারে ৪৪ টন।'], ['Member states can set some national rules, so check the country on your route.', 'সদস্য দেশ কিছু জাতীয় নিয়ম রাখতে পারে, তাই রুটের দেশের নিয়ম দেখুন।']].forEach(r => ul.append(el('li', '', t(r[0], r[1]))));
  c.append(ul, src('EU Directive 96/53/EC (EUR-Lex)', 'https://eur-lex.europa.eu/eli/reg/1996/53/2019-08-14/eng'.replace('/reg/', '/dir/')), el('div', 'm', t('Inside sizes and payloads of trucks vary by maker and country. The Truck Load Planner has editable typical values.', 'ট্রাকের ভেতরের মাপ ও পেলোড প্রস্তুতকারক ও দেশভেদে আলাদা। ট্রাক লোড প্ল্যানারে সম্পাদনাযোগ্য সাধারণ মান আছে।')));
  box.append(c);
}

/* ---- countries ---- */
const COUNTRIES = [
  { c: 'IT', col: ['#1f9d55', '#f3f4f6', '#d63a3a'], n: ['Italy', 'ইতালি'], f: ['Standard VAT (IVA) 22%. Road haulage firms are listed in the national register. EU driver-hours rules apply.', 'স্ট্যান্ডার্ড ভ্যাট (IVA) ২২%। সড়ক পরিবহন প্রতিষ্ঠান জাতীয় রেজিস্টারে তালিকাভুক্ত। ইইউ ড্রাইভার-ঘণ্টার নিয়ম প্রযোজ্য।'], l: ['Agenzia delle Entrate IVA', 'https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote'] },
  { c: 'EU', col: ['#2b5fd9', '#2b5fd9', '#f2c230'], n: ['European Union', 'ইউরোপীয় ইউনিয়ন'], f: ['One customs union and a common tariff. Look up duty and rules on Access2Markets.', 'একটি কাস্টমস ইউনিয়ন ও অভিন্ন শুল্ক। Access2Markets-এ শুল্ক ও নিয়ম দেখুন।'], l: ['EU Access2Markets', 'https://trade.ec.europa.eu/access-to-markets/en/home'] },
  { c: 'US', col: ['#2b4a9d', '#f3f4f6', '#d63a3a'], n: ['United States', 'যুক্তরাষ্ট্র'], f: ['Duty comes from the HTS tariff. No federal VAT.', 'শুল্ক HTS ট্যারিফ থেকে। ফেডারেল ভ্যাট নেই।'], l: ['USITC HTS', 'https://hts.usitc.gov/'] },
  { c: 'CA', col: ['#d63a3a', '#f3f4f6', '#d63a3a'], n: ['Canada', 'কানাডা'], f: ['GST 5% federal. Duty value normally leaves out international freight.', 'ফেডারেল GST ৫%। শুল্ক মূল্যে সাধারণত আন্তর্জাতিক ফ্রেইট ধরা হয় না।'], l: ['CBSA importing goods', 'https://cbsa-asfc.gc.ca/import/guide-3-eng.html'] },
  { c: 'CN', col: ['#d63a3a', '#d63a3a', '#f2c230'], n: ['China', 'চীন'], f: ['Import VAT usually 13% (9% or 3% for some goods), on CIF value plus duty.', 'আমদানি ভ্যাট সাধারণত ১৩% (কিছু পণ্যে ৯% বা ৩%), CIF মূল্য ও শুল্কসহ।'], l: ['China Customs tariff query', 'https://online.customs.gov.cn/ociswebserver/pages/jckspsl/detail.html'] },
  { c: 'BD', col: ['#14804a', '#14804a', '#d63a3a'], n: ['Bangladesh', 'বাংলাদেশ'], f: ['Landed cost preset in the calculator. Business needs import registration and a C&F agent.', 'ক্যালকুলেটরে ল্যান্ডেড কস্ট প্রিসেট আছে। ব্যবসার আমদানি নিবন্ধন ও C&F এজেন্ট লাগে।'], l: ['Bangladesh Customs', 'http://bangladeshcustoms.gov.bd/'] },
  { c: 'MY', col: ['#2b4a9d', '#d63a3a', '#f2c230'], n: ['Malaysia', 'মালয়েশিয়া'], f: ['Landed cost preset in the calculator. Sales tax and duty set by JKDM.', 'ক্যালকুলেটরে ল্যান্ডেড কস্ট প্রিসেট আছে। সেলস ট্যাক্স ও শুল্ক JKDM ঠিক করে।'], l: ['Malaysia customs (MySST)', 'https://mysst.customs.gov.my/'] }
];
function tabCountries(box) {
  const g = el('div', 'grid c2');
  COUNTRIES.forEach(k => {
    const c = el('div', 'card vcard cty'); const top = el('div', 'rowtop');
    const badge = sv('<rect width="48" height="34" rx="6" fill="' + k.col[1] + '"/><rect width="16" height="34" rx="6" fill="' + k.col[0] + '"/><rect x="32" width="16" height="34" rx="6" fill="' + k.col[2] + '"/><rect x="8" width="8" height="34" fill="' + k.col[0] + '"/><rect x="32" width="8" height="34" fill="' + k.col[2] + '"/><rect x=".5" y=".5" width="47" height="33" rx="6" fill="none" stroke="rgba(0,0,0,.25)"/>', '0 0 48 34', 'badge', k.n[0]);
    top.append(badge, el('h3', '', t(k.n[0], k.n[1]) + ' (' + k.c + ')'));
    c.append(top, el('div', 'm', t(k.f[0], k.f[1])), src(k.l[0], k.l[1])); g.append(c);
  });
  box.append(g);
  box.append(el('div', 'notebox', t('The coloured badges are simple original shapes, not official flags. Tax rates change: check the official page before you quote or ship.', 'রঙিন ব্যাজগুলো সাধারণ নিজস্ব নকশা, সরকারি পতাকা নয়। করের হার বদলায়: কোট বা শিপমেন্টের আগে সরকারি পেজ দেখুন।')));
}

registerTool({
  id: 'visual', icon: 'ship',
  title: ['Visual Guide (containers, ships, trucks, countries)', 'ভিজ্যুয়াল গাইড (কন্টেইনার, জাহাজ, ট্রাক, দেশ)'],
  blurb: ['Pictures that explain container sizes, ship classes, loading, truck and trailer types and country basics.', 'কন্টেইনারের মাপ, জাহাজের শ্রেণি, লোডিং, ট্রাক ও ট্রেলারের ধরন ও দেশের মূল তথ্য ছবিতে।'],
  async render(root) {
    const wrap = el('div'); const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(tabs, body);
    const T = [['cont', ['Containers', 'কন্টেইনার'], tabContainers], ['ship', ['Ships', 'জাহাজ'], tabShips], ['truck', ['Trucks', 'ট্রাক'], tabTrucks], ['cty', ['Countries', 'দেশ'], tabCountries]];
    let cur = 0;
    const paint = () => { tabs.replaceChildren(); T.forEach((x, i) => { const b = el('button', i === cur ? 'on' : '', t(x[1][0], x[1][1])); b.onclick = () => { cur = i; paint(); }; tabs.append(b); }); body.replaceChildren(); T[cur][2](body); };
    root.append(wrap); paint();
  }
});
window.SCMArt = { sv, truckSvg, shipDraw, SHIPS, quay };
})();
