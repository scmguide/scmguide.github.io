/* Landed cost calculator - editable lines, country presets (MY first, then BD), CSV + print.
   Rates are typical public rates with sources in notes; every line is user-editable. */
'use strict';
(function () {
const LC_INCOTERMS = { EXW:{o:'b',f:'b',i:'b'},FCA:{o:'s',f:'b',i:'b'},FAS:{o:'s',f:'b',i:'b'},FOB:{o:'s',f:'b',i:'b'},CFR:{o:'s',f:'s',i:'b'},CIF:{o:'s',f:'s',i:'s'},CPT:{o:'s',f:'s',i:'b'},CIP:{o:'s',f:'s',i:'s'},DAP:{o:'s',f:'s',i:'s'},DPU:{o:'s',f:'s',i:'s'},DDP:{o:'s',f:'s',i:'s'} };
const EU_VAT = { Austria:20,Belgium:21,Bulgaria:20,Croatia:25,'Czech Republic':21,Denmark:25,Finland:25.5,France:20,Germany:19,Greece:24,Hungary:27,Ireland:23,Italy:22,Lithuania:21,Netherlands:21,Poland:23,Portugal:23,Romania:21,Spain:21,Sweden:25 };
const DEST = {
  BD: { name:'Bangladesh', vatLabel:'VAT', vat:15, note:'Customs Duty + Regulatory Duty + Supplementary Duty + VAT 15% + Advance Income Tax 5%. Cascade used here: CD and RD on customs value, SD on value+CD+RD, VAT on value+CD+RD+SD (commonly used method; source: trade.gov Bangladesh import tariffs, NBR VAT FAQ, 2026). Confirm per HS code with NBR / Bangladesh Customs and your C&F agent.', bn:'কাস্টমস ডিউটি + রেগুলেটরি ডিউটি + সাপ্লিমেন্টারি ডিউটি + ভ্যাট ১৫% + অ্যাডভান্স ইনকাম ট্যাক্স ৫%। হার প্রতি বাজেটে বদলায় - HS কোড অনুযায়ী NBR / বাংলাদেশ কাস্টমস ও আপনার C&F এজেন্টের কাছে নিশ্চিত করুন।' },
  MY: { name:'Malaysia', vatLabel:'Sales tax (SST)', vat:10, note:'Sales tax on (CIF + import duty + excise). Standard 10%, reduced 5% for listed goods (Malaysia Customs MySST / JKDM). Import duty depends on the HS code - check the MySST tariff finder. Goods RM500 or less sold online from overseas carry the 10% low-value goods tax.', bn:'(CIF + ইমপোর্ট ডিউটি + এক্সাইজ) -এর ওপর সেলস ট্যাক্স। স্ট্যান্ডার্ড ১০%, তালিকাভুক্ত পণ্যে ৫% (মালয়েশিয়া কাস্টমস MySST / JKDM)। ইমপোর্ট ডিউটি HS কোডভেদে ভিন্ন - MySST ট্যারিফ দেখুন।' },
  EU: { name:'European Union', vatLabel:'VAT', vat:19, note:'VAT on customs value + duty + costs up to the first EU destination. Standard VAT rates are as of Jan 2026 (source: Tax Foundation EU VAT rates). Duty follows the EU TARIC per HS code. Preferential origin not applied.', bn:'কাস্টমস মূল্য + ডিউটি + প্রথম EU গন্তব্য পর্যন্ত খরচের ওপর ভ্যাট। ডিউটি HS কোড অনুযায়ী EU TARIC।' },
  IT: { name:'Italy', vatLabel:'IVA (import VAT)', vat:22, note:'Italy: import IVA at the ordinary rate of 22% (Agenzia delle Entrate) on customs value + duty + costs up to the first Italian destination. Reduced IVA rates apply to some goods. Duty follows the EU TARIC (EU customs tariff) by HS code and origin; customs clearance goes through Agenzia delle Dogane e dei Monopoli (ADM). Check Access2Markets and ADM before you commit.', bn:'ইতালি: সাধারণ হারে ২২% আমদানি IVA (Agenzia delle Entrate), কাস্টমস মূল্য + ডিউটি + প্রথম ইতালীয় গন্তব্য পর্যন্ত খরচের ওপর। কিছু পণ্যে কম হার। ডিউটি EU TARIC অনুযায়ী (HS কোড ও উৎস)। Access2Markets ও ADM-এ নিশ্চিত করুন।' },
  CA: { name:'Canada', vatLabel:'GST', vat:5, note:'Canada: duty is charged on the value for duty (price paid, normally without international freight and insurance, CBSA). Federal GST 5% applies to value + duty (HST or provincial tax may add more by province; edit the rate). Duty follows the Customs Tariff by HS code and origin; trade agreements can lower it.', bn:'কানাডা: ডিউটি হয় value for duty-এর ওপর (সাধারণত আন্তর্জাতিক ফ্রেইট ও বীমা ছাড়া, CBSA)। মূল্য + ডিউটির ওপর ফেডারেল GST ৫% (প্রদেশভেদে HST/প্রাদেশিক কর বেশি হতে পারে; হার বদলান)।' },
  CN: { name:'China', vatLabel:'Import VAT', vat:13, note:'China: duty and taxes are calculated on CIF value. Import VAT = (CIF + duty + consumption tax) x rate; rates are 13%, 9% or lower by goods (MOFCOM trade-practice page, data to Dec 2024; check China Customs for your HS code). Duty follows the MFN/general/provisional rates in the China Customs tariff query.', bn:'চীন: শুল্ক ও কর CIF মূল্যে হিসাব হয়। আমদানি VAT = (CIF + শুল্ক + ভোগ কর) x হার; পণ্যভেদে ১৩%, ৯% বা কম (MOFCOM)। আপনার HS কোডের জন্য China Customs দেখুন।' },
  GB: { name:'United Kingdom', vatLabel:'Import VAT', vat:20, note:'Import VAT 20% on customs value + duty + incidental costs to first UK destination (gov.uk). Duty follows the UK Global Tariff per HS code.', bn:'কাস্টমস মূল্য + ডিউটি + প্রথম UK গন্তব্য পর্যন্ত খরচের ওপর ২০% ইমপোর্ট ভ্যাট (gov.uk)। ডিউটি UK Global Tariff অনুযায়ী।' },
  SG: { name:'Singapore', vatLabel:'GST', vat:9, note:'GST 9% on customs value + duties (IRAS / Singapore Customs). Most goods carry no duty; dutiable: liquor, tobacco, motor vehicles, petroleum.', bn:'কাস্টমস মূল্য + ডিউটির ওপর GST ৯% (IRAS / সিঙ্গাপুর কাস্টমস)। বেশিরভাগ পণ্যে ডিউটি নেই।' },
  AE: { name:'United Arab Emirates', vatLabel:'VAT', vat:5, note:'Customs duty mostly 5% of CIF (u.ae); VAT 5% on CIF + duty. Free-zone and GCC rules differ.', bn:'বেশিরভাগ পণ্যে CIF-এর ৫% শুল্ক (u.ae); CIF + ডিউটির ওপর ভ্যাট ৫%।' },
  IN: { name:'India', vatLabel:'IGST', vat:18, note:'Basic Customs Duty on assessable value, Social Welfare Surcharge 10% of BCD, then IGST on value+BCD+SWS (CBIC guidance). IGST rate depends on the item - enter it from the CBIC tariff.', bn:'অ্যাসেসেবল মূল্যে BCD, BCD-এর ১০% SWS, তারপর (মূল্য+BCD+SWS)-এ IGST (CBIC)। আইটেমভেদে IGST হার CBIC ট্যারিফ থেকে দিন।' },
  US: { name:'United States', vatLabel:'Sales/state tax (usually 0 at import)', vat:0, note:'No federal VAT. Duty follows the HTS by HS code and origin; additional tariffs may apply - use the extra duty field. Duty base here is the transaction value without international freight/insurance. MPF 0.3464% (min $34.58, max $670.86, fiscal year 2027, required from 1 Oct 2026) and HMF 0.125% for sea (CBP user fee table and the FY2027 Federal Register notice, checked 2026-12-10).', bn:'ফেডারেল VAT নেই। HS কোড ও উৎস অনুযায়ী HTS ডিউটি; অতিরিক্ত ট্যারিফ থাকতে পারে। MPF 0.3464% (ন্যূনতম $34.58, সর্বোচ্চ $670.86) ও সমুদ্রপথে HMF 0.125%।' },
  XX: { name:t('Other country','অন্য দেশ'), vatLabel:'VAT / GST', vat:0, note:'Enter your own duty and VAT/GST rates from the destination customs authority.', bn:'গন্তব্য দেশের কাস্টমস কর্তৃপক্ষের হার নিজে দিন।' }
};
/* Every other country: generic entry with your own rates (we do not hold their tariff data). */
const WORLD_DEST = WORLD_C.filter(c => !(c[7] && DEST[c[7]])).map(c => [c[0], c[1]]);
WORLD_DEST.forEach(([id, nm]) => { DEST[id] = { name: nm, vatLabel: 'VAT / GST', vat: 0, note: 'We do not hold ' + nm + ' tariff or tax data. Enter duty, VAT/GST and other rates from that country\'s customs authority and check them before you rely on the result. Rates here start at zero on purpose.', bn: nm + '-এর শুল্ক বা করের তথ্য আমাদের কাছে নেই। সেই দেশের কাস্টমস কর্তৃপক্ষ থেকে শুল্ক, ভ্যাট/GST ও অন্যান্য হার নিয়ে বসান এবং ব্যবহারের আগে যাচাই করুন। হার ইচ্ছা করেই শূন্য থেকে শুরু।' }; });
/* Sourced country layer (js/data/countrytax.js): only rates found on an official page on the read date. Everything else starts blank. */
const CT = window.COUNTRYTAX || {}; const CT_KEY = {};
WORLD_C.forEach(c => { if (c[7]) CT_KEY[c[7]] = DEST[c[7]] ? c[7] : c[0]; });
Object.keys(DEST).forEach(k => { if (k !== 'BD' && k !== 'MY') { DEST[k].vat = ''; DEST[k].ct = null; } });
Object.entries(CT).forEach(([iso, d]) => { const k = CT_KEY[iso] || iso; const D = DEST[k]; if (!D) return; D.ct = d; if (d.vat) { D.vat = d.vat.rate; D.vatLabel = d.vatLabel || D.vatLabel; } });
const BD_DEFAULTS = { duty: 10, rd: 0, sd: 0, ait: 5, excise: 0, sws: '' };
const MY_DEFAULTS = { duty: 5, rd: 0, sd: 0, ait: 0, excise: 0, sws: '' };
const BLANK_DEFAULTS = { duty: '', rd: '', sd: '', ait: '', excise: '', sws: '' };
/* Customs processing fees: fixed amounts checked on the official page on the read date. Each is in the authority's own currency, so it is shown as a reference and not added to the total. */
const PROC_READ = '2026-12-10';
const PROC = {
  US: { items: [
    ['Merchandise Processing Fee, formal entry: 0.3464% of value, minimum $34.58, maximum $670.86 (USD) for fiscal year 2027, required from 1 October 2026', 'https://www.federalregister.gov/documents/2026/07/31/2026-15530/customs-user-fees-to-be-adjusted-for-inflation-in-fiscal-year-2027'],
    ['Surcharge for manual entry or release $4.15; informal entry or release $2.77, $8.30 or $12.45 (USD)', 'https://www.cbp.gov/trade/basic-import-export/user-fee-table']
  ] },
  AUS: { items: [
    ['Import Processing Charge, electronic import (N10) or warehouse (N20) declaration: AUD 0 up to 1,000; AUD 50 over 1,000 to under 10,000; AUD 152 from 10,000', 'https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/cost-of-importing-goods/charges/import-processing-charge'],
    ['Documentary declaration: AUD 90 over 1,000 to under 10,000; AUD 192 from 10,000. Warehoused goods (N30): AUD 23 electronic, AUD 63 documentary', 'https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/cost-of-importing-goods/charges/import-processing-charge'],
    ['Biosecurity cost recovery, full import declaration: AUD 48 air, AUD 71 sea (consignments over AUD 1,000)', 'https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/cost-of-importing-goods/charges/import-processing-charge']
  ] }
};
function procFeeBox(destKey) {
  const p = PROC[destKey]; if (!p) return null;
  const box = el('div', 'notebox');
  box.append(el('b', '', t('Customs processing fees, official (read ' + PROC_READ + ')', 'কাস্টমস প্রসেসিং ফি, সরকারি (পড়া ' + PROC_READ + ')')));
  const ul = el('ul'); ul.style.margin = '6px 0 0 18px';
  p.items.forEach(([txt, src]) => { const li = el('li'); li.append(document.createTextNode(txt + ' ')); const a = el('a', '', t('source', 'সূত্র')); a.href = src; a.target = '_blank'; a.rel = 'noopener'; li.append(a); ul.append(li); });
  box.append(ul, el('div', 'm', t('These are fixed amounts in the authority\'s own currency, so they are not added to the total above. Add them as your own cost line, converted to the currency you use here.', 'এগুলো কর্তৃপক্ষের নিজের মুদ্রায় নির্দিষ্ট অঙ্ক, তাই উপরের মোটে যোগ করা হয়নি। নিজের খরচের লাইনে সেই মুদ্রা থেকে বদলে যোগ করুন।')));
  return box;
}
function statusPanel(destKey) {
  const D = DEST[destKey], box = el('div', 'notebox');
  if (destKey === 'MY') { box.append(el('b', '', t('Malaysia: sample defaults, NOT official rates. ', 'মালয়েশিয়া: নমুনা ডিফল্ট, সরকারি হার নয়। ')), document.createTextNode(t('Import duty 5% is an example input; sales tax 10% is the standard rate and 5% applies to listed goods. Check the HS code in the Royal Malaysian Customs HS Explorer and confirm the rates there. Official procedure pages are on the Country Resources page.', 'আমদানি শুল্ক ৫% উদাহরণ মাত্র; বিক্রয় কর স্ট্যান্ডার্ড হার ১০%, তালিকাভুক্ত পণ্যে ৫%। Royal Malaysian Customs-এর HS Explorer-এ HS কোড দেখে হার নিশ্চিত করুন। অফিসিয়াল ধাপ Country Resources পেজে আছে।'))); return box; }
  if (destKey === 'BD') { box.append(el('b', '', t('Bangladesh: sample defaults, NOT official rates. ', 'বাংলাদেশ: নমুনা ডিফল্ট, সরকারি হার নয়। ')), document.createTextNode(t('Duty 10%, VAT 15%, AIT 5% are example inputs. Check the current NBR / Bangladesh Customs tariff for your HS code. Official procedure pages are on the Country Resources page.', 'শুল্ক ১০%, ভ্যাট ১৫%, AIT ৫% উদাহরণ মাত্র। আপনার HS কোডের জন্য বর্তমান NBR / কাস্টমস ট্যারিফ দেখুন।'))); return box; }
  const d = D.ct;
  if (!d) { box.append(el('b', '', t('No official data held for ' + D.name + '. ', D.name + '-এর জন্য সরকারি তথ্য নেই। ')), document.createTextNode(t('Enter the duty and VAT/GST rates from the destination customs authority. Fields start blank on purpose; blank counts as 0.', 'গন্তব্য দেশের কাস্টমস কর্তৃপক্ষ থেকে শুল্ক ও ভ্যাট/GST হার দিন। ঘরগুলো ইচ্ছাকৃতভাবে ফাঁকা; ফাঁকা মানে ০।'))); const fb0 = procFeeBox(destKey); if (fb0) box.append(fb0); return box; }
  box.append(el('b', '', t('Official data for ' + D.name + ' (read ' + d.read + ')', D.name + '-এর সরকারি তথ্য (পড়া হয়েছে ' + d.read + ')')));
  const ul = el('ul'); ul.style.margin = '6px 0 0 18px';
  const add = (txt, src) => { const li = el('li'); li.append(document.createTextNode(txt + ' ')); const a = el('a', '', t('source', 'সূত্র')); a.href = src; a.target = '_blank'; a.rel = 'noopener'; li.append(a); ul.append(li); };
  if (d.vat) add(d.vatLabel + ': ' + d.vat.rate + '%.', d.vat.src); else add(t('No standard rate confirmed here: enter yours.', 'স্ট্যান্ডার্ড হার নিশ্চিত নয়: নিজে দিন।'), (d.base && d.base.src) || (d.facts[0] && d.facts[0].src) || '#');
  if (d.base) add(t('Tax base: ', 'করের ভিত্তি: ') + d.base.text + '.', d.base.src);
  d.facts.forEach(f => add(f.text + '.', f.src));
  (d.tariff || []).forEach(x => { const li = el('li'); const a = el('a', '', x.name); a.href = x.url; a.target = '_blank'; a.rel = 'noopener'; li.append(t('Duty by HS code: ', 'HS কোড অনুযায়ী শুল্ক: '), a); ul.append(li); });
  box.append(ul, el('div', 'm', t('Duty rates depend on the HS code and are not stored here: enter the rate you find in the official tariff. Rates change; check the source before relying on the result.', 'শুল্কের হার HS কোডের ওপর নির্ভর করে এবং এখানে রাখা নেই: সরকারি ট্যারিফ থেকে দিন। হার বদলায়; ফলাফলের ওপর নির্ভর করার আগে সূত্র দেখুন।')));
  const fb1 = procFeeBox(destKey); if (fb1) box.append(fb1);
  return box;
}
const cargoCalc = (s) => {
  const cbmPerCarton = (num(s.l)*num(s.w)*num(s.h))/1e6, cartons = Math.ceil(num(s.cartons));
  const cbm = cbmPerCarton*cartons, grossKg = num(s.kg)*cartons, volKg = (num(s.l)*num(s.w)*num(s.h))/6000*cartons;
  const fit = {'20ft':28,'40ft':58,'40HC':68};
  return { cbmPerCarton, cartons, cbm, grossKg, volKg, chargeKg: Math.max(grossKg, volKg),
    boxes: Object.fromEntries(Object.entries(fit).map(([k,v])=>[k, cbm? Math.ceil(cbm/v*100)/100 : 0])), fit };
};
function buildLines(s){
  const c = cargoCalc(s), ic = LC_INCOTERMS[s.incoterm]||LC_INCOTERMS.FOB;
  const goods = num(s.qty)*num(s.price); let freight = 0, freightBasis='';
  if (s.mode==='sea-fcl'){ freight = num(s.rate)*num(s.containers); freightBasis = t(`${num(s.containers)} container x rate`,`${num(s.containers)} কন্টেইনার x রেট`); }
  else if (s.mode==='sea-lcl'){ freight = num(s.rate)*Math.max(c.cbm,c.grossKg/1000); freightBasis = `rate x max(${c.cbm.toFixed(2)} CBM, ${(c.grossKg/1000).toFixed(2)} t)`; }
  else { freight = num(s.rate)*c.chargeKg; freightBasis = `rate x ${t('chargeable','চার্জেবল')} ${c.chargeKg.toFixed(1)} kg`; }
  const L = []; const add=(id,label,amount,note,group)=>L.push({id,label,amount:+amount.toFixed(2),note,group});
  add('goods',t('Goods value (qty x unit price)','পণ্যের মূল্য (পরিমাণ x ইউনিট দাম)'),goods,`${num(s.qty)} x ${num(s.price)}`,'goods');
  add('origin',t('Origin charges (export clearance, local haulage, packing)','মূল দেশের খরচ (এক্সপোর্ট ক্লিয়ারেন্স, লোকাল পরিবহন, প্যাকিং)'),ic.o==='b'?num(s.originCost):0,ic.o==='b'?t('Buyer pays under','ক্রেতা দেয়')+' '+s.incoterm:t('Seller pays under','বিক্রেতা দেয়')+' '+s.incoterm,'ship');
  add('freight',t('Main freight','মূল ফ্রেইট'),ic.f==='b'?freight:0,ic.f==='b'?freightBasis:t('Inside price under','দামের মধ্যে')+' '+s.incoterm,'ship');
  const insBase = goods+(ic.o==='b'?num(s.originCost):0)+(ic.f==='b'?freight:0);
  add('ins',t('Cargo insurance','কার্গো বীমা'),ic.i==='b'?insBase*num(s.insPct)/100:0,ic.i==='b'?num(s.insPct)+'% '+t('of goods + freight','পণ্য + ফ্রেইটের'):t('Included under','অন্তর্ভুক্ত')+' '+s.incoterm,'ship');
  const cv = L.reduce((a,x)=>a+x.amount,0);
  add('cv',t('Customs value (CIF basis, subtotal)','কাস্টমস মূল্য (CIF ভিত্তি, সাবটোটাল)'),cv,t('Goods + origin + freight + insurance you pay','আপনার দেওয়া পণ্য + মূল খরচ + ফ্রেইট + বীমা'),'sub');
  const usCv = L[0].amount + L[1].amount;
  const fobBasis = s.dest==='US'||s.dest==='CA';
  const dutyBase = fobBasis? usCv : cv;
  const duty = dutyBase*num(s.duty)/100;
  let vatBase = cv+duty;
  add('duty',t('Import / customs duty','ইমপোর্ট / কাস্টমস ডিউটি'),duty,`${num(s.duty)}% ${t('of','-এর')} ${fobBasis?t('goods value','পণ্যের মূল্য'):t('customs value','কাস্টমস মূল্য')} (HS)`,'tax');
  if (s.dest==='BD'){ const rd=cv*num(s.rd)/100, sd=(cv+duty+rd)*num(s.sd)/100;
    add('rd',t('Regulatory duty (RD)','রেগুলেটরি ডিউটি (RD)'),rd,`${num(s.rd)}% ${t('of customs value','কাস্টমস মূল্যের')}`,'tax');
    add('sd',t('Supplementary duty (SD)','সাপ্লিমেন্টারি ডিউটি (SD)'),sd,`${num(s.sd)}% ${t('of (value + CD + RD)','(মূল্য + CD + RD)-এর')}`,'tax'); vatBase = cv+duty+rd+sd; }
  if (s.dest==='MY'){ const ex=cv*num(s.excise)/100; add('excise',t('Excise duty','এক্সাইজ ডিউটি'),ex,`${num(s.excise)}% ${t('of customs value','কাস্টমস মূল্যের')}`,'tax'); vatBase = cv+duty+ex; }
  if (s.dest==='IN'){ const sws=duty*num(s.sws)/100; add('sws','Social Welfare Surcharge (SWS)',sws,`${num(s.sws)}% of BCD`,'tax'); vatBase = cv+duty+sws; }
  if (s.dest==='US'){ const mpf=Math.min(Math.max(usCv*0.003464,34.58),670.86);
    add('mpf','Merchandise Processing Fee',usCv>0?mpf:0,'0.3464%, min $34.58, max $670.86, FY2027 (USD)','tax');
    const hmf=(s.mode==='sea-fcl'||s.mode==='sea-lcl')?usCv*0.00125:0; add('hmf','Harbor Maintenance Fee (sea)',hmf,'0.125%','tax');
    add('xduty',t('Additional tariffs (by origin)','অতিরিক্ত ট্যারিফ (উৎস অনুযায়ী)'),usCv*num(s.xduty)/100,`${num(s.xduty)}% ${t('of goods value','পণ্যের মূল্যের')}`,'tax'); vatBase=0; }
  add('thc',t('Port, terminal and D/O fees at destination','গন্তব্য বন্দর, টার্মিনাল ও D/O ফি'),num(s.thc),t('Your estimate','আপনার অনুমান'),'dest');
  add('broker',t('Customs broker / C&F agent fee','কাস্টমস ব্রোকার / C&F এজেন্ট ফি'),num(s.broker),t('Your estimate','আপনার অনুমান'),'dest');
  add('inland',t('Inland delivery to your address','অভ্যন্তরীণ ডেলিভারি'),num(s.inland),t('Your estimate','আপনার অনুমান'),'dest');
  if (s.dest==='CA') vatBase = usCv+duty;
  if (s.dest==='EU'||s.dest==='GB'||s.dest==='IT') vatBase += num(s.inland);
  if (s.dest!=='US'||num(s.vat)>0) add('vat',`${DEST[s.dest].vatLabel} (${num(s.vat)}%)`,vatBase*num(s.vat)/100,`${num(s.vat)}% ${t('of','-এর')} ${money(vatBase)}`,'tax');
  if (s.dest==='BD') add('ait',t('Advance Income Tax (AIT)','অ্যাডভান্স ইনকাম ট্যাক্স (AIT)'),cv*num(s.ait)/100,`${num(s.ait)}% ${t('of customs value, usually adjustable','কাস্টমস মূল্যের, সাধারণত সমন্বয়যোগ্য')}`,'tax');
  add('other',t('Other (storage, demurrage, inspection, certificates)','অন্যান্য (স্টোরেজ, ডেমারেজ, পরীক্ষা, সনদ)'),num(s.otherCost),t('Your estimate','আপনার অনুমান'),'dest');
  return L;
}
const totalOf = (lines)=>lines.filter(l=>l.group!=='sub').reduce((a,l)=>a+num(l.amount),0);

registerTool({
  id:'landed', icon:'calculator',
  title:['Landed Cost Calculator','ল্যান্ডেড কস্ট ক্যালকুলেটর'],
  blurb:['Full cost to your door: price, freight, insurance, duty, VAT, clearance. Every line editable.','দরজা পর্যন্ত পুরো খরচ: দাম, ফ্রেইট, বীমা, শুল্ক, ভ্যাট, ক্লিয়ারেন্স। প্রতিটি লাইন সম্পাদনাযোগ্য।'],
  async render(root){
    const saved = await store.get('landed_inputs', null);
    const S = Object.assign({ product:'Example product', originCountry:'China', originPort:'', destPort:'', dest:'MY', destPort:'Port Klang', incoterm:'FOB', mode:'sea-fcl', qty:1000, price:5, cartons:100, l:50, w:40, h:30, kg:12, containers:1, rate:2500, originCost:0, insPct:0.3, duty:5, excise:0, rd:0, sd:0, sws:'', xduty:0, ait:0, vat:10, thc:300, broker:150, inland:400, otherCost:0, fx:'' }, saved||{});
    let OVER = {}, CUSTOM = await store.get('landed_custom', []);
    const FIELDS = [
      ['product',()=>t('Product name','পণ্যের নাম'),'t'],
      ['originCountry',()=>t('Origin country','উৎস দেশ'),'sel',WORLD_C.map(c=>[c[1],c[1]])],['originPort',()=>t('Origin port / airport (optional label)','উৎস বন্দর / বিমানবন্দর (ঐচ্ছিক)'),'t'],
      ['dest',()=>t('Destination','গন্তব্য'),'sel',[['MY','Malaysia - মালয়েশিয়া'],['BD','Bangladesh - বাংলাদেশ'],['EU','European Union (other)'],['IT','Italy - Italia'],['CA','Canada'],['CN','China'],['GB','United Kingdom'],['SG','Singapore'],['AE','UAE'],['IN','India'],['US','United States'],['XX',t('Other country','অন্য দেশ')]].concat(WORLD_DEST.map(x=>[x[0],x[1]+(DEST[x[0]].ct?'':' ('+t('own rates','নিজের হার')+')')]))],
      ['destPort',()=>t('Destination port / airport (optional label)','গন্তব্য বন্দর / বিমানবন্দর (ঐচ্ছিক)'),'t'],
      ['incoterm',()=>'Incoterm','sel',Object.keys(LC_INCOTERMS).map(x=>[x,x])],
      ['mode',()=>t('Transport mode','পরিবহন মাধ্যম'),'sel',[['sea-fcl',t('Sea - full container (FCL)','সমুদ্র - পুরো কন্টেইনার (FCL)')],['sea-lcl',t('Sea - shared (LCL)','সমুদ্র - শেয়ারড (LCL)')],['air',t('Air freight','এয়ার ফ্রেইট')],['road',t('Road / courier (per kg)','রোড / কুরিয়ার (কেজি প্রতি)')]]],
      ['qty',()=>t('Quantity (units)','পরিমাণ (ইউনিট)')],
      ['price',()=>t('Unit price','ইউনিট দাম')],
      ['cartons',()=>t('Number of cartons','কার্টুন সংখ্যা')],
      ['l',()=>t('Carton length (cm)','কার্টুন দৈর্ঘ্য (সেমি)')],['w',()=>t('Carton width (cm)','কার্টুন প্রস্থ (সেমি)')],['h',()=>t('Carton height (cm)','কার্টুন উচ্চতা (সেমি)')],['kg',()=>t('Carton weight (kg)','কার্টুন ওজন (কেজি)')],
      ['containers',()=>t('Containers (FCL)','কন্টেইনার (FCL)')],
      ['rate',()=>t('Freight rate (per container / CBM / kg)','ফ্রেইট রেট (কন্টেইনার / CBM / কেজি প্রতি)')],
      ['originCost',()=>t('Origin charges (if buyer pays)','মূল দেশের খরচ (ক্রেতা দিলে)')],
      ['insPct',()=>t('Insurance %','বীমা %')],
      ['duty',()=>t('Import duty % (by HS code)','ইমপোর্ট ডিউটি % (HS কোড অনুযায়ী)')],
      ['rd',()=>t('Regulatory duty % (BD)','রেগুলেটরি ডিউটি % (BD)'),'n','BD'],
      ['sd',()=>t('Supplementary duty % (BD)','সাপ্লিমেন্টারি ডিউটি % (BD)'),'n','BD'],
      ['ait',()=>t('Advance income tax % (BD)','অ্যাডভান্স ইনকাম ট্যাক্স % (BD)'),'n','BD'],
      ['excise',()=>t('Excise % (Malaysia)','এক্সাইজ % (মালয়েশিয়া)'),'n','MY'],
      ['sws',()=>'SWS % of BCD (India)','n','IN'],
      ['xduty',()=>t('Additional tariffs % (US)','অতিরিক্ত ট্যারিফ % (US)'),'n','US'],
      ['vat',()=>t('VAT / sales tax / GST %','ভ্যাট / সেলস ট্যাক্স / GST %')],
      ['thc',()=>t('Port / terminal / D/O fees','বন্দর / টার্মিনাল / D/O ফি')],
      ['broker',()=>t('Customs broker fee','কাস্টমস ব্রোকার ফি')],
      ['inland',()=>t('Inland delivery','অভ্যন্তরীণ ডেলিভারি')],
      ['otherCost',()=>t('Other costs','অন্যান্য খরচ')],
      ['fx',()=>t('Exchange rate to local currency (optional)','লোকাল কারেন্সিতে বিনিময় হার (ঐচ্ছিক)')],
    ];
    const persist = ()=>store.set('landed_inputs', S);
    const wrap = el('div');
    const note = el('div','notebox', t('Pick origin, destination, Incoterm and mode. Rates appear only where we found them on an official page (with source and date); otherwise fields stay blank for your own rates. Every rate and cost line can be edited. All amounts in one currency of your choice.','বাংলাদেশ ও মালয়েশিয়া প্রিসেট আগে আছে। প্রতিটি হার ও খরচের লাইন সম্পাদনাযোগ্য - মোট সঙ্গে সঙ্গে বদলায়। সব অঙ্ক একই কারেন্সিতে দিন।'));
    const grid = el('div','grid c3');
    const linesBox = el('div'); const totalBox = el('div');
    FIELDS.forEach(([k,labelFn,type,opts,only])=>{ if(!only && typeof opts==='string'){ only=opts; }
      const w = el('div'); if(only) w.dataset.only = only;
      const lab = el('label','',labelFn()); let inp;
      if (type==='sel'){ inp = el('select'); opts.forEach(([v,n])=>{ const o=el('option','',n); o.value=v; inp.append(o); }); }
      else { inp = el('input'); if(type!=='t') inp.inputMode='decimal'; }
      inp.value = S[k];
      inp.oninput = inp.onchange = ()=>{ S[k]=inp.value; if(k==='dest'){ S.vat=DEST[S.dest].vat; Object.assign(S, S.dest==='BD'?BD_DEFAULTS:S.dest==='MY'?MY_DEFAULTS:BLANK_DEFAULTS); OVER={}; ['vat','duty','rd','sd','ait','excise','sws'].forEach(f=>{ const x=grid.querySelector('[data-k='+f+']'); if(x) x.value=S[f]; }); } persist(); showHide(); recalc(); };
      inp.dataset.k = k; inp.id = 'lc_' + k; lab.htmlFor = inp.id; w.append(lab, inp); grid.append(w);
    });
    function showHide(){ grid.childNodes.forEach(w=>{ if(!w.dataset||!w.dataset.only) return; w.hidden = w.dataset.only!==S.dest; }); }
    let CUR = [];
    function liveLines(){ return CUR.map(l=>({...l,amount:OVER[l.id]!==undefined?OVER[l.id]:l.amount})); }
    function updTotal(){ const tot=totalOf(liveLines()); const fx=num(S.fx), q=num(S.qty);
      totalBox.replaceChildren();
      const r=el('div','result');
      r.append(el('div','m',t('Total landed cost','মোট ল্যান্ডেড কস্ট')), el('div','big',money(tot)));
      const k1=el('div','kv'); k1.append(el('span','',t('Per unit','প্রতি ইউনিট')), el('b','', q?money(tot/q):'-'));
      r.append(k1);
      if(fx){ const k2=el('div','kv'); k2.append(el('span','',t('In local currency','লোকাল কারেন্সিতে')), el('b','',money(tot*fx))); r.append(k2); }
      const c=cargoCalc(S); const k3=el('div','kv'); k3.append(el('span','',t('Cargo volume / weight','কার্গো ভলিউম / ওজন')), el('b','',`${c.cbm.toFixed(2)} CBM · ${c.grossKg.toFixed(0)} kg`));
      r.append(k3);
      const bl = el('div','m'); const ba = el('a','',t('Need a customs broker or C&F agent? See the broker directory (official registers, with source and read date).','কাস্টমস ব্রোকার বা C&F এজেন্ট দরকার? ব্রোকার ডিরেক্টরি দেখুন (সরকারি তালিকা, সূত্র ও পড়ার তারিখসহ)।')); ba.href = '#/brokers'; bl.append(ba); r.append(bl);
      totalBox.append(r); }
    function recalc(){
      CUR = buildLines(S).concat(CUSTOM);
      linesBox.replaceChildren();
      const head=el('h3','',t('Cost lines - click any amount to edit','খরচের লাইন - যেকোনো অঙ্কে ক্লিক করে বদলান'));
      head.style.margin='18px 0 8px'; linesBox.append(head);
      CUR.forEach(l=>{
        const row=el('div','line-edit'+(l.group==='sub'?' subtotal':'')); row.dataset.grp=l.group; row.dataset.lid=l.id;
        const lbl=el('div','lbl'); lbl.append(el('b','',l.label), el('span','',l.note));
        row.append(lbl);
        if(l.group==='sub'){ row.append(el('b','tot',money(l.amount))); }
        else {
          if(l.group==='custom'){ const nm=el('input'); nm.style.width='150px'; nm.style.flex='0 0 150px'; nm.value=l.label; nm.oninput=()=>{ const cc=CUSTOM.find(x=>x.id===l.id); if(cc){cc.label=nm.value; l.label=nm.value;} store.set('landed_custom',CUSTOM); }; lbl.replaceChildren(el('span','',l.note)); row.prepend(nm); }
          const i=el('input'); i.inputMode='decimal'; i.value=l.amount;
          i.oninput=()=>{ if(l.group==='custom'){ const cc=CUSTOM.find(x=>x.id===l.id); if(cc){cc.amount=num(i.value); store.set('landed_custom',CUSTOM);} } OVER[l.id]=num(i.value); updTotal(); };
          row.append(i);
        }
        linesBox.append(row);
      });
      updTotal();
      linesBox.append(statusPanel(S.dest));
    }
    function downloadCSV(){
      const lines=liveLines(), tot=totalOf(lines);
      const rows=[['Global SCM Guide Toolkit - landed cost sheet'],[t('Product','পণ্য'),S.product],[t('Route','রুট'),`${S.originCountry}${S.originPort?' ('+S.originPort+')':''} -> ${DEST[S.dest].name}${S.destPort?' ('+S.destPort+')':''}`],['Incoterm',S.incoterm],[t('Mode','মাধ্যম'),S.mode],[t('Quantity','পরিমাণ'),S.qty],[],[t('Line','লাইন'),t('Amount','অঙ্ক'),t('Basis / note','ভিত্তি / নোট')]];
      lines.forEach(l=>rows.push([l.label,num(l.amount).toFixed(2),l.note]));
      rows.push(['TOTAL',tot.toFixed(2),''],[t('Per unit','প্রতি ইউনিট'),(num(S.qty)?tot/num(S.qty):0).toFixed(4),'']);
      rows.push([],[t('Estimate only - confirm rates with customs, carrier and your C&F agent.','শুধু অনুমান - কাস্টমস, ক্যারিয়ার ও C&F এজেন্টের কাছে হার নিশ্চিত করুন।')+' '+new Date().toISOString().slice(0,10)]);
      downloadText('landed-cost.csv','﻿'+rows.map(r=>r.map(c=>'"'+String(c??'').replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv');
    }
    const btns=el('div','btnrow');
    const addB=el('button','btn g',t('+ Add my own cost line','+ নিজের খরচের লাইন যোগ করুন'));
    addB.onclick=()=>{ CUSTOM.push({id:'c'+Date.now(),label:t('My cost','আমার খরচ'),amount:0,note:t('Added by you','আপনি যোগ করেছেন'),group:'custom'}); store.set('landed_custom',CUSTOM); recalc(); };
    const csvB=el('button','btn p'); csvB.append(iconEl('download',16), document.createTextNode(' '+t('Download CSV (Excel)','CSV ডাউনলোড (Excel)'))); csvB.onclick=downloadCSV;
    const prB=el('button','btn g',t('Print / save PDF','প্রিন্ট / PDF সেভ')); prB.onclick=()=>window.print();
    const clrB=el('button','btn g',t('Reset edits','এডিট রিসেট')); clrB.onclick=async()=>{ OVER={}; CUSTOM=[]; await store.set('landed_custom',[]); recalc(); };
    const inB=el('button','btn g',t('Preset: India to Malaysia (Port Klang)','প্রিসেট: ভারত থেকে মালয়েশিয়া (পোর্ট ক্লাং)')); inB.onclick=()=>{ S.originCountry='India'; S.dest='MY'; S.destPort='Port Klang'; S.vat=DEST.MY.vat; Object.assign(S,MY_DEFAULTS); OVER={}; persist(); location.reload(); };
    const vnB=el('button','btn g',t('Preset: Vietnam to Malaysia (Port Klang)','প্রিসেট: ভিয়েতনাম থেকে মালয়েশিয়া (পোর্ট ক্লাং)')); vnB.onclick=()=>{ S.originCountry='Vietnam'; S.dest='MY'; S.destPort='Port Klang'; S.vat=DEST.MY.vat; Object.assign(S,MY_DEFAULTS); OVER={}; persist(); location.reload(); };
    const myB=el('button','btn g',t('Preset: China to Malaysia (Port Klang)','প্রিসেট: চীন থেকে মালয়েশিয়া (পোর্ট ক্লাং)')); myB.onclick=()=>{ S.originCountry='China'; S.dest='MY'; S.destPort='Port Klang'; S.vat=DEST.MY.vat; Object.assign(S,MY_DEFAULTS); OVER={}; persist(); location.reload(); };
    btns.append(myB,inB,vnB,addB,clrB);
    wrap.append(note,grid,btns,linesBox,totalBox,el('div','footer-note',DISCLAIMER()));
    root.append(wrap);
    showHide(); recalc();
  }
});
})();
