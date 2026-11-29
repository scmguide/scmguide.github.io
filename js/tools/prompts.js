/* AI prompt library for supply chain work. Own wording. Copy a prompt, paste into any AI assistant. Nothing is sent from here. */
'use strict';
registerTool({
  id: 'prompts', icon: 'check',
  title: ['AI Prompt Library', 'AI প্রম্পট লাইব্রেরি'],
  blurb: ['36 copy-ready prompts, 3 workflows and safety checklists for using any AI assistant in supply chain work.', 'যেকোনো AI সহকারী দিয়ে সাপ্লাই চেইনের কাজের জন্য ৩৬টি কপি-রেডি প্রম্পট, ৩টি ওয়ার্কফ্লো ও নিরাপত্তা চেকলিস্ট।'],
  async render(root) {
    const D = window.PROMPTLIB; const wrap = el('div'); const tabs = el('div', 'tabs'); const body = el('div'); wrap.append(tabs, body);
    const tabsDef = D.areas.map((a) => [a.id, a.title]).concat([['workflows', ['Workflows', 'ওয়ার্কফ্লো']], ['safety', ['Safety checklists', 'নিরাপত্তা চেকলিস্ট']]]);
    let cur = 'planning';
    const byId = {}; D.areas.forEach((a) => a.prompts.forEach((p) => { byId[p.id] = p.title; }));
    const copyBtn = (text) => { const b = el('button', 'pill', t('Copy prompt', 'প্রম্পট কপি')); b.onclick = async () => { try { await navigator.clipboard.writeText(text); b.textContent = t('Copied', 'কপি হয়েছে'); } catch (e) { b.textContent = t('Select and copy by hand', 'হাতে সিলেক্ট করে কপি করুন'); } }; return b; };
    const paint = () => {
      tabs.replaceChildren(); tabsDef.forEach(([k, n]) => { const b = el('button', k === cur ? 'on' : '', t(n[0], n[1])); b.onclick = () => { cur = k; paint(); }; tabs.append(b); });
      body.replaceChildren();
      body.append(el('div', 'notebox', t('How to use: copy a prompt, replace the [BRACKETS] with your own details, and paste it into the AI assistant you use. Nothing you type here is sent anywhere. Never paste confidential or personal data, and always check the answer. Prompts are in English; add "Reply in Bangla" at the end if you want a Bangla answer (check it carefully, AI Bangla can have mistakes).', 'ব্যবহার: একটি প্রম্পট কপি করুন, [ব্র্যাকেটের] জায়গায় নিজের তথ্য বসান, তারপর আপনার AI সহকারীতে পেস্ট করুন। এখানে যা লেখেন তা কোথাও পাঠানো হয় না। গোপনীয় বা ব্যক্তিগত তথ্য কখনো দেবেন না এবং উত্তর সবসময় যাচাই করুন। প্রম্পট ইংরেজিতে; বাংলা উত্তর চাইলে শেষে "Reply in Bangla" যোগ করুন (বাংলা উত্তর সাবধানে দেখুন, ভুল থাকতে পারে)।')));
      if (cur === 'workflows') {
        D.workflows.forEach((w) => { const c = el('div', 'card'); c.append(el('h3', '', t(w.title[0], w.title[1]))); const ol = el('ol'); w.steps.forEach((s) => { const li = el('li', '', s.replace(/\(([a-z]+-[a-z]+)\)/g, (m, id) => '(' + (byId[id] || id) + ')')); ol.append(li); }); c.append(ol); body.append(c); }); return;
      }
      if (cur === 'safety') {
        [[['Before you paste data', 'ডেটা পেস্ট করার আগে'], D.before], [['After the AI answers', 'AI উত্তর দেওয়ার পরে'], D.after]].forEach(([h, list]) => { const c = el('div', 'card'); c.append(el('h3', '', t(h[0], h[1]))); const ul = el('ul'); list.forEach((x) => ul.append(el('li', '', x))); c.append(ul); body.append(c); });
        const src = el('div', 'notebox'); src.append(document.createTextNode(t('Background on managing AI risks: ', 'AI ঝুঁকি সামলানোর পটভূমি: ')));
        const a = el('a', '', 'NIST AI Risk Management Framework'); a.href = 'https://www.nist.gov/itl/ai-risk-management-framework'; a.target = '_blank'; a.rel = 'noopener noreferrer'; src.append(a); body.append(src); return;
      }
      const area = D.areas.find((x) => x.id === cur);
      body.append(el('p', '', t(area.intro[0], area.intro[1])));
      area.prompts.forEach((p) => {
        const c = el('div', 'card'); c.append(el('h3', '', p.title), el('p', 'm', p.use));
        const pre = el('pre', '', p.prompt); pre.style.cssText = 'white-space:pre-wrap;word-break:break-word;background:var(--soft,rgba(120,140,160,.12));padding:12px;border-radius:10px;font:13px/1.5 ui-monospace,monospace;user-select:text';
        c.append(pre, copyBtn(p.prompt), el('p', 'm', t('Check before use: ', 'ব্যবহারের আগে যাচাই: ') + p.check)); body.append(c);
      });
      (D.sources[cur] || []).forEach((s) => { const d = el('div', 'm'); const a = el('a', '', s[0]); a.href = s[1]; a.target = '_blank'; a.rel = 'noopener noreferrer'; d.append(t('Source: ', 'সূত্র: '), a); body.append(d); });
      body.append(el('div', 'm', t('Last updated ', 'সর্বশেষ হালনাগাদ ') + D.updated_h));
    };
    root.append(wrap); paint();
  }
});
