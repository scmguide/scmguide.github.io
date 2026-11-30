/* Lesson and exam protection. HONEST LIMITS: a website cannot detect or block screenshots or screen recording, and cannot stop AI help on another device.
   What this does: no print/save on lesson pages, no text selection/copy/right-click there (deterrent only), and during an exam attempt a warning when the
   page is left, text is copied or Print-Screen is pressed (desktop only). A second warning voids the attempt. Nothing is recorded or sent anywhere. */
'use strict';
(function () {
const PAGES = ['topics', 'learn', 'concepts', 'aicourse', 'aishort', 'logisticscourse'];
const isGuard = () => PAGES.includes(location.hash.replace('#/', ''));
const inField = e => { const n = e.target; return n && n.closest && n.closest('input,textarea,select'); };
let exam = null;
const warn = why => { if (!exam) return; exam.n++; if (exam.n >= 2) { const v = exam.void; window.SCMGuard.stopExam(); v(); } else exam.say(t('Warning 1 of 2: ', 'সতর্কতা ১/২: ') + why + t(' A second warning voids this attempt and draws new questions.', ' দ্বিতীয় সতর্কতায় এই চেষ্টা বাতিল হয়ে নতুন প্রশ্ন আসবে।')); };
const isMedia = e => e.target && e.target.closest && e.target.closest('img,svg,canvas,video,audio,picture');
document.addEventListener('contextmenu', e => { if ((isGuard() && !inField(e)) || isMedia(e)) e.preventDefault(); });
document.addEventListener('selectstart', e => { if (isGuard() && !inField(e)) e.preventDefault(); });
document.addEventListener('dragstart', e => { if (isGuard() || isMedia(e)) e.preventDefault(); });
['copy', 'cut'].forEach(ev => document.addEventListener(ev, e => { if (isGuard() && !inField(e)) { e.preventDefault(); warn(t('Copying is not allowed during the exam.', 'পরীক্ষার সময় কপি করা যাবে না।')); } }));
document.addEventListener('keydown', e => { if (!isGuard()) return; const k = (e.key || '').toLowerCase(); if ((e.ctrlKey || e.metaKey) && (k === 'p' || k === 's' || (k === 'c' && !inField(e)) || k === 'u')) { e.preventDefault(); warn(t('Print, save and copy are not allowed during the exam.', 'পরীক্ষার সময় প্রিন্ট, সেভ ও কপি করা যাবে না।')); } });
document.addEventListener('keyup', e => { if (isGuard() && e.key === 'PrintScreen') { try { navigator.clipboard && navigator.clipboard.writeText(''); } catch (x) { /* no permission */ } warn(t('Print-Screen was pressed.', 'প্রিন্ট-স্ক্রিন চাপা হয়েছে।')); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) warn(t('You left this page or app.', 'আপনি এই পেজ বা অ্যাপ ছেড়ে গেছেন।')); });
window.addEventListener('blur', () => { if (isGuard()) warn(t('This window lost focus.', 'এই উইন্ডো ফোকাস হারিয়েছে।')); });
window.SCMGuard = {
  startExam(onVoid, say) { exam = { n: 0, void: onVoid, say, at: Date.now() }; return exam; },
  stopExam() { exam = null; }
};
function mark() { document.body.classList.toggle('guard', isGuard()); }
const prev = window.initExport; window.initExport = function (c) { if (prev) prev(c); mark(); if (!isGuard()) window.SCMGuard.stopExam(); };
window.addEventListener('hashchange', () => { window.SCMGuard.stopExam(); mark(); });
mark();
})();
