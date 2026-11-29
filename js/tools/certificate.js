/* Certificate of Completion: a self-study record made on your device. Not accredited. Original design. */
'use strict';
(function () {
const BRAND = 'Global SCM Guide', URLTXT = 'scmguide.github.io';
const STATEMENT = 'Issued by Global SCM Guide. Unproctored self-assessment completion record, not accredited, not equal to any professional credential, not verifiable by third parties. This site cannot prevent screenshots, recordings or help from others or AI, so it shows only that the holder finished the course on their own device.';
const pad2 = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
function wrap(ctx, text, maxW) { const out = []; let cur = ''; text.split(/\s+/).forEach(w => { const s = cur ? cur + ' ' + w : w; if (ctx.measureText(s).width > maxW && cur) { out.push(cur); cur = w; } else cur = s; }); if (cur) out.push(cur); return out; }
function fitText(ctx, text, font, maxW, startPx) { let px = startPx; do { ctx.font = font.replace('PX', px); px -= 2; } while (ctx.measureText(text).width > maxW && px > 18); return ctx.font; }
function draw(o) {
  const W = 1600, H = 1250, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  c.fillStyle = '#fffdf7'; c.fillRect(0, 0, W, H);
  c.strokeStyle = '#0f766e'; c.lineWidth = 14; c.strokeRect(34, 34, W - 68, H - 68);
  c.strokeStyle = '#c9a24b'; c.lineWidth = 3; c.strokeRect(62, 62, W - 124, H - 124);
  c.fillStyle = '#0f766e'; c.fillRect(62, 62, W - 124, 96);
  c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.font = 'bold 44px sans-serif'; c.fillText(BRAND, 100, 126);
  c.textAlign = 'right'; c.font = '26px sans-serif'; c.fillText(URLTXT, W - 100, 124);
  c.textAlign = 'center'; c.fillStyle = '#0f172a';
  c.font = 'bold 76px Georgia, serif'; c.fillText('Certificate of Completion', W / 2, 270);
  c.fillStyle = '#c9a24b'; c.fillRect(W / 2 - 160, 296, 320, 4);
  c.fillStyle = '#475569'; c.font = '30px sans-serif'; c.fillText('This record shows that', W / 2, 372);
  c.fillStyle = '#0f172a'; c.font = fitText(c, o.name, 'italic bold PXpx Georgia, serif', 1200, 86); c.fillText(o.name, W / 2, 480);
  c.strokeStyle = '#94a3b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(W / 2 - 520, 504); c.lineTo(W / 2 + 520, 504); c.stroke();
  c.fillStyle = '#475569'; c.font = '30px sans-serif'; c.fillText('completed self-study of', W / 2, 572);
  c.fillStyle = '#0f766e'; c.font = fitText(c, o.course, 'bold PXpx sans-serif', 1280, 52); c.fillText(o.course, W / 2, 646);
  let y = 712; c.fillStyle = '#0f172a'; c.font = '30px sans-serif';
  const det = []; if (o.score) det.push('Score: ' + o.score); det.push('Date: ' + o.date); if (o.extra) det.push(o.extra);
  det.forEach(d => { c.font = '30px sans-serif'; wrap(c, d, 1200).forEach(l => { c.fillText(l, W / 2, y); y += 42; }); });
  // seal
  const sx = 300, sy = 925; c.save(); c.translate(sx, sy);
  c.fillStyle = '#0f766e'; c.beginPath(); for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, r = i % 2 ? 104 : 116; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill();
  c.fillStyle = '#fffdf7'; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.strokeStyle = '#c9a24b'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.stroke();
  c.fillStyle = '#0f766e'; c.font = 'bold 30px sans-serif'; c.fillText('SCM', 0, -6); c.fillText('GUIDE', 0, 28); c.font = '15px sans-serif'; c.fillText('SELF-STUDY', 0, 52); c.restore();
  c.fillStyle = '#0f172a'; c.font = 'bold 28px sans-serif'; c.textAlign = 'center'; c.fillText('Authorised by Global SCM Guide', W / 2 + 160, 950);
  c.strokeStyle = '#475569'; c.lineWidth = 2; c.beginPath(); c.moveTo(W / 2 - 220, 920); c.lineTo(W / 2 + 540, 920); c.stroke();
  c.fillStyle = '#475569'; c.font = '22px sans-serif'; c.fillText('Automatic mark. No person has reviewed or signed this record.', W / 2 + 160, 982);
  c.fillStyle = '#0f172a'; c.font = 'bold 24px sans-serif'; c.fillText(STATEMENT.split('. ')[0] + '.', W / 2, 1050);
  c.font = '22px sans-serif'; c.fillStyle = '#334155'; wrap(c, STATEMENT.slice(STATEMENT.indexOf('. ') + 2) + ' Made on the learner\'s own device; the name was typed by the learner.', 1280).forEach((l, i) => c.fillText(l, W / 2, 1086 + i * 28));
  c.fillStyle = '#0f766e'; c.font = '18px sans-serif'; c.fillText('\u00a9 2026 Global SCM Guide. All rights reserved.  |  ' + URLTXT + '  |  Made ' + o.date, W / 2, H - 66);
  return cv;
}
function pdfFromJpeg(dataUrl, w, h) {
  const bin = atob(dataUrl.split(',')[1]); const jpg = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) jpg[i] = bin.charCodeAt(i);
  const pw = 842, ph = Math.round(842 * h / w), enc = s => new TextEncoder().encode(s); const parts = []; const offs = []; let len = 0;
  const push = u => { parts.push(u); len += u.length; }; const obj = (n, body) => { offs[n] = len; push(enc(n + ' 0 obj\n')); body.forEach(b => push(typeof b === 'string' ? enc(b) : b)); push(enc('\nendobj\n')); };
  push(enc('%PDF-1.4\n'));
  obj(1, ['<< /Type /Catalog /Pages 2 0 R >>']); obj(2, ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>']);
  obj(3, ['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>']);
  obj(4, ['<< /Type /XObject /Subtype /Image /Width ' + w + ' /Height ' + h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n', jpg, '\nendstream']);
  const cs = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q'; obj(5, ['<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream']);
  const xr = len; let x = 'xref\n0 6\n0000000000 65535 f \n'; for (let i = 1; i <= 5; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
  push(enc(x + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF'));
  return new Blob(parts, { type: 'application/pdf' });
}
function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
window.SCMCert = {
  png: async o => new Promise(ok => draw(o).toBlob(ok, 'image/png')),
  download(o, kind) { const cv = draw(o); const base = 'scm-guide-certificate-' + o.date;
    if (kind === 'pdf') save(pdfFromJpeg(cv.toDataURL('image/jpeg', 0.92), cv.width, cv.height), base + '.pdf'); else cv.toBlob(b => save(b, base + '.png'), 'image/png'); },
  today
};
registerTool({
  id: 'certificate', icon: 'book',
  title: ['Certificate of Completion', 'সম্পন্ন করার সনদ (Certificate of Completion)'],
  blurb: ['Make a printable self-study completion record. Not accredited. Made and kept on your device.', 'নিজে-পড়ার সম্পন্নের রেকর্ড বানান ও প্রিন্ট করুন। স্বীকৃত নয়। আপনার ডিভাইসেই তৈরি ও থাকে।'],
  async render(root) {
    const S = Object.assign({ name: '', course: '', score: '', extra: '' }, await store.get('cert_inputs', {}));
    const wrapEl = el('div');
    const warn = el('div', 'card'); warn.append(el('div', '', t('This is a record of your own self-study. It is not an accredited certificate, it is not equal to any professional credential, and nobody outside Global SCM Guide can verify it. Anyone can type any name, so it proves nothing to a third party. The name you type stays on this device and is never sent anywhere. The "Authorised by Global SCM Guide" mark is automatic: no person has reviewed or signed it.', 'এটি আপনার নিজে-পড়ার একটি রেকর্ড। এটি স্বীকৃত সনদ নয়, কোনো পেশাদার সনদের সমান নয়, এবং Global SCM Guide-এর বাইরে কেউ যাচাই করতে পারে না। যে কেউ যেকোনো নাম লিখতে পারে, তাই তৃতীয় পক্ষের কাছে এটি কিছু প্রমাণ করে না। আপনার লেখা নাম এই ডিভাইসেই থাকে, কোথাও পাঠানো হয় না। "Authorised by Global SCM Guide" চিহ্নটি স্বয়ংক্রিয়: কোনো ব্যক্তি দেখেননি বা সই করেননি।'))); wrapEl.append(warn);
    const form = el('div', 'card'); form.style.marginTop = '12px'; const inputs = {};
    const field = (k, en, bn, ph) => { const l = el('label', '', t(en, bn)); l.style.cssText = 'display:block;margin:8px 0 2px'; const i = document.createElement('input'); i.type = 'text'; i.maxLength = 80; i.value = S[k]; i.placeholder = ph; i.style.cssText = 'width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink)'; i.oninput = () => { S[k] = i.value; store.set('cert_inputs', S); drawPrev(); }; inputs[k] = i; form.append(l, i); };
    field('name', 'Your name (as you want it printed)', 'আপনার নাম (যেভাবে ছাপাতে চান)', 'e.g. Your Name');
    field('course', 'Course or topic completed', 'সম্পন্ন করা কোর্স বা বিষয়', 'e.g. Procurement (self-study lessons)');
    field('score', 'Score (optional)', 'স্কোর (ঐচ্ছিক)', 'e.g. 14 / 16');
    field('extra', 'Other detail (optional)', 'অন্য তথ্য (ঐচ্ছিক)', '');
    const prev = el('div'); prev.style.marginTop = '12px'; const img = document.createElement('canvas'); img.style.cssText = 'width:100%;max-width:800px;border:1px solid var(--line);border-radius:8px'; prev.append(img);
    const opts = () => ({ name: S.name.trim() || 'Your Name', course: S.course.trim() || 'Your course or topic', score: S.score.trim(), extra: S.extra.trim(), date: today() });
    function drawPrev() { const cv = draw(opts()); img.width = 800; img.height = Math.round(800 * cv.height / cv.width); img.getContext('2d').drawImage(cv, 0, 0, img.width, img.height); }
    const bar = el('div'); bar.style.marginTop = '10px';
    [['PNG', 'png'], ['PDF', 'pdf']].forEach(([lab, k]) => { const b = el('button', 'pill', t('Download ' + lab, lab + ' ডাউনলোড')); b.style.marginRight = '8px'; b.onclick = () => { if (!S.name.trim() || !S.course.trim()) { alert(t('Type your name and the course first.', 'আগে নাম ও কোর্স লিখুন।')); return; } window.SCMCert.download(opts(), k); }; bar.append(b); });
    wrapEl.append(form, bar, prev); drawPrev(); root.append(wrapEl);
  }
});
})();
