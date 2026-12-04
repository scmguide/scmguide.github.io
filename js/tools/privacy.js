/* Privacy notice for the inquiry form. */
'use strict';
(function () {
registerTool({
  id: 'privacy', icon: 'search',
  title: ['Privacy notice (inquiry form)', 'গোপনীয়তা নোটিস (অনুসন্ধান ফর্ম)'],
  blurb: ['What happens to the details you send in the customs clearance inquiry form.', 'কাস্টমস ক্লিয়ারেন্স অনুসন্ধান ফর্মে আপনার দেওয়া তথ্যের কী হয়।'],
  async render(root) {
    const w = el('div', 'card'); const P = (en, bn) => w.append(el('p', '', t(en, bn))); const H = (en, bn) => w.append(el('h3', '', t(en, bn)));
    H('Who we are', 'আমরা কে');
    P('This site is run by its owner, whose details are on the About page. We are a free information site. We are not a customs broker, customs agent or freight forwarder, and we do not clear goods.', 'এই সাইট এর মালিক চালান, যাঁর তথ্য About পেজে আছে। আমরা একটি বিনামূল্যের তথ্যের সাইট। আমরা কাস্টমস ব্রোকার, কাস্টমস এজেন্ট বা ফ্রেইট ফরওয়ার্ডার নই এবং মাল ছাড়াই না।');
    H('What the inquiry form collects', 'ফর্মে কী সংগ্রহ হয়');
    P('Only what you type: your name, email, phone number (optional), your message, and the agent or country you picked (optional). Do not put card, bank, passport or password details in the message. We do not use cookies or trackers for this form.', 'শুধু আপনি যা লেখেন: নাম, ইমেইল, ফোন নম্বর (ঐচ্ছিক), বার্তা এবং আপনার বাছাই করা এজেন্ট বা দেশ (ঐচ্ছিক)। বার্তায় কার্ড, ব্যাংক, পাসপোর্ট বা পাসওয়ার্ডের তথ্য দেবেন না। এই ফর্মের জন্য কুকি বা ট্র্যাকার ব্যবহার হয় না।');
    H('Why, and who sees it', 'কেন এবং কে দেখে');
    P('We use it to read your message and reply to you. If you tick the consent box, we may also pass your message and contact details to the customs clearance agent or agents relevant to your inquiry, to ask them for a quote for you. We do not sell your details and do not send marketing without asking you first.', 'আপনার বার্তা পড়তে ও উত্তর দিতে ব্যবহার হয়। সম্মতির বাক্সে টিক দিলে, আপনার জন্য কোটেশন চাইতে আপনার বার্তা ও যোগাযোগের তথ্য প্রাসঙ্গিক কাস্টমস ক্লিয়ারেন্স এজেন্টদের দেওয়া হতে পারে। আমরা তথ্য বিক্রি করি না, আপনাকে না জিজ্ঞেস করে মার্কেটিং পাঠাই না।');
    H('Where it is stored', 'কোথায় থাকে');
    P('The form sends your details to a Google Form owned by the site owner, so Google processes and stores them (Google may keep them on servers outside your country). Only the site owner can open the responses.', 'ফর্ম আপনার তথ্য সাইট মালিকের একটি Google Form-এ পাঠায়, তাই Google তা প্রক্রিয়া ও সংরক্ষণ করে (আপনার দেশের বাইরের সার্ভারেও থাকতে পারে)। শুধু সাইট মালিক উত্তরগুলো খুলতে পারেন।');
    H('How long we keep it', 'কতদিন রাখা হয়');
    P('Up to 12 months after your message, then it is deleted.', 'আপনার বার্তার পর সর্বোচ্চ ১২ মাস, তারপর মুছে ফেলা হয়।');
    H('Your choices', 'আপনার অধিকার');
    P('You can ask us to show, correct or delete your details at any time by replying to any message we send you. If we never contacted you, send a new inquiry through the form and say you want it deleted.', 'আপনি যেকোনো সময় আমাদের পাঠানো যেকোনো বার্তার উত্তরে আপনার তথ্য দেখা, সংশোধন বা মুছতে বলতে পারেন। আমরা কখনো যোগাযোগ না করলে ফর্মে নতুন বার্তা দিয়ে মুছে ফেলার অনুরোধ জানান।');
    H('No promises', 'কোনো প্রতিশ্রুতি নয়');
    P('We do not promise a price, a service, a reply time or the quality of any agent. Agents are listed from official registers and are not vetted or endorsed by us.', 'আমরা কোনো দাম, সেবা, উত্তরের সময় বা এজেন্টের মানের প্রতিশ্রুতি দিই না। এজেন্টরা সরকারি নিবন্ধন থেকে তালিকাভুক্ত; আমরা যাচাই বা অনুমোদন করিনি।');
    root.append(w);
  }
});
})();
