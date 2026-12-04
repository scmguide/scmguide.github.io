/* UK duty lookup: asks the official UK Trade Tariff API live, in the user's browser, for the standard (third-country) duty of a 10-digit commodity code. Nothing is stored or sent to us. */
'use strict';
(function () {
registerTool({
  id: 'ukduty', icon: 'search',
  title: ['UK import duty by commodity code (live)', 'UK আমদানি শুল্ক, কমোডিটি কোড দিয়ে (লাইভ)'],
  blurb: ['Type a 10-digit UK commodity code and read the standard duty straight from the official UK Trade Tariff.', '১০ সংখ্যার UK কমোডিটি কোড দিন, সরকারি UK Trade Tariff থেকে সরাসরি স্ট্যান্ডার্ড শুল্ক দেখুন।'],
  async render(root) {
    const wrap = el('div');
    wrap.append(el('div', 'notebox', t('Your code is sent from your browser to the UK government Trade Tariff service (trade-tariff.service.gov.uk) and nowhere else. We do not store or see it. This shows only the standard "third country" duty. It does not include preferential rates under trade agreements, quotas, anti-dumping duties, excise or VAT. Always confirm on the official page linked in the result.', 'আপনার কোড আপনার ব্রাউজার থেকে সরাসরি UK সরকারের Trade Tariff সার্ভিসে যায়, আর কোথাও নয়। আমরা তা সংরক্ষণ বা দেখি না। এখানে শুধু স্ট্যান্ডার্ড "থার্ড কান্ট্রি" শুল্ক দেখানো হয়; বাণিজ্য চুক্তির অগ্রাধিকার হার, কোটা, অ্যান্টি-ডাম্পিং, আবগারি বা ভ্যাট নয়। ফলের লিংকে সরকারি পেজে নিশ্চিত করুন।')));
    const card = el('div', 'card'), lab = el('label', '', t('UK commodity code (10 digits)', 'UK কমোডিটি কোড (১০ সংখ্যা)')); lab.setAttribute('for', 'ukCode');
    const inp = el('input'); inp.type = 'text'; inp.id = 'ukCode'; inp.inputMode = 'numeric'; inp.maxLength = 10; inp.placeholder = '6109100010';
    const btn = el('button', 'btn', t('Look up', 'খুঁজুন')); btn.type = 'button'; btn.id = 'ukGo'; btn.style.marginLeft = '8px';
    const out = el('div'); out.id = 'ukOut'; out.setAttribute('aria-live', 'polite'); out.style.marginTop = '10px';
    const help = el('div', 'm'); help.style.marginTop = '8px';
    const ha = el('a', '', t('Find a code on the official UK tariff', 'সরকারি UK ট্যারিফে কোড খুঁজুন')); ha.href = 'https://www.trade-tariff.service.gov.uk/find_commodity'; ha.target = '_blank'; ha.rel = 'noopener'; help.append(ha);
    card.append(lab, inp, btn, out, help); wrap.append(card); root.append(wrap);
    const go = async () => {
      const code = inp.value.trim(); out.replaceChildren();
      if (!/^\d{10}$/.test(code)) { out.append(el('div', 'm', t('Enter exactly 10 digits.', 'ঠিক ১০টি সংখ্যা দিন।'))); return; }
      out.append(el('div', 'm', t('Asking the UK Trade Tariff...', 'UK Trade Tariff-এ জিজ্ঞেস করা হচ্ছে...')));
      let d;
      try {
        const r = await fetch('https://www.trade-tariff.service.gov.uk/api/v2/commodities/' + code, { headers: { Accept: 'application/json' } });
        if (r.status === 404) { out.replaceChildren(el('div', 'm', t('That code is not a current UK commodity code. Check it on the official tariff.', 'এটি বর্তমান UK কমোডিটি কোড নয়। সরকারি ট্যারিফে দেখে নিন।'))); return; }
        if (!r.ok) throw new Error('http ' + r.status);
        d = await r.json();
      } catch (e) { out.replaceChildren(el('div', 'm', t('Could not reach the UK Trade Tariff right now. Use the official page instead.', 'এখন UK Trade Tariff-এ পৌঁছানো যায়নি। সরকারি পেজ ব্যবহার করুন।'))); return; }
      const inc = d.included || [], by = (ty, id) => inc.find(x => x.type === ty && x.id === id);
      let rate = null;
      inc.forEach(m => {
        if (m.type !== 'measure' || !m.attributes.import || m.attributes.vat) return;
        const mt = by('measure_type', m.relationships.measure_type.data.id), ga = by('geographical_area', m.relationships.geographical_area.data.id);
        if (mt && mt.attributes.description === 'Third country duty' && ga && ga.attributes.description === 'ERGA OMNES') { const de = by('duty_expression', m.relationships.duty_expression.data.id); if (de) rate = de.attributes.base; }
      });
      const desc = (d.data.attributes.description || '').toString(), box = el('div', 'notebox');
      box.append(el('b', '', code + ' - ' + desc));
      const ul = el('ul'); ul.style.margin = '6px 0 0 18px';
      const li = el('li'); li.append(document.createTextNode(rate ? t('Standard (third country) duty: ', 'স্ট্যান্ডার্ড (থার্ড কান্ট্রি) শুল্ক: ') + rate : t('No standard duty figure found in the response; check the official page.', 'রেসপন্সে স্ট্যান্ডার্ড শুল্কের সংখ্যা পাওয়া যায়নি; সরকারি পেজ দেখুন।')));
      ul.append(li);
      const li2 = el('li'); const a = el('a', '', t('Official UK Trade Tariff page for this code', 'এই কোডের সরকারি UK Trade Tariff পেজ')); a.href = 'https://www.trade-tariff.service.gov.uk/commodities/' + code; a.target = '_blank'; a.rel = 'noopener'; li2.append(a, document.createTextNode(' (' + t('fetched live ', 'লাইভ নেওয়া ') + new Date().toISOString().slice(0, 10) + ')')); ul.append(li2);
      box.append(ul, el('div', 'm', t('Rates change. Preferential origin rates, quotas and trade remedies can differ. Check the official page before relying on this.', 'হার বদলায়। অগ্রাধিকার উৎস হার, কোটা ও ট্রেড রেমেডি আলাদা হতে পারে। নির্ভর করার আগে সরকারি পেজ দেখুন।')));
      out.replaceChildren(box);
    };
    btn.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  }
});
})();
