/* AI-Driven Supply Chain: deep chapters for modules 7-9. Original wording. Bangla is our own translation and may contain mistakes. */
'use strict';
(function () {
const L = (en, bn) => ({ en, bn });
const D = window.AIDEEP = window.AIDEEP || {};
const mc = (q, o, a, why) => ({ k: 'mcq', q, o, a, why });
const tf = (q, a, why) => ({ k: 'tf', q, a, why });
const fl = (q, a, why) => ({ k: 'fill', q, a, why });

D.m7 = { id: 'm7', n: L('7. Transport and routing', '৭. পরিবহন ও রুটিং'), svg: 'route',
  intro: L('Four chapters: cost per tonne-km and load factor, route planning, ETAs, and carrier performance.', 'চারটি অধ্যায়: টন-কিমি খরচ ও লোড ফ্যাক্টর, রুট পরিকল্পনা, ETA, এবং ক্যারিয়ারের কর্মদক্ষতা।'),
  chapters: [
  { t: L('1. Transport cost, load factor and the right measures', '১. পরিবহন খরচ, লোড ফ্যাক্টর ও সঠিক মাপ'),
    blocks: [
     ['p', L('Transport is often the largest logistics cost. Before using any routing software, learn three numbers: cost per tonne-km, load factor and cost per unit delivered.', 'পরিবহন প্রায়ই লজিস্টিকসের সবচেয়ে বড় খরচ। রুটিং সফটওয়্যারের আগে তিনটি সংখ্যা শিখুন: টন-কিমি প্রতি খরচ, লোড ফ্যাক্টর ও ডেলিভারি করা এককপ্রতি খরচ।')],
     ['def', L('Load factor', 'লোড ফ্যাক্টর'), L('Load carried divided by the capacity of the vehicle, as a percentage. An empty return trip lowers it.', 'বহন করা লোড ÷ গাড়ির ধারণক্ষমতা, শতকরা। খালি ফেরত ট্রিপ এটি কমায়।')],
     ['ex', L('Worked example: cost per tonne-km', 'কাজের উদাহরণ: টন-কিমি প্রতি খরচ'), [
       L('A 20-tonne truck runs 500 km. The trip costs 1,000 (fuel, driver, tolls, vehicle).', '২০ টনের একটি ট্রাক ৫০০ কিমি চলে। ট্রিপের খরচ ১,০০০ (জ্বালানি, চালক, টোল, গাড়ি)।'),
       L('Full load: 1,000 / (20 x 500) = 0.10 per tonne-km. Load factor 100%.', 'পূর্ণ লোড: ১,০০০ / (২০ × ৫০০) = ০.১০ প্রতি টন-কিমি। লোড ফ্যাক্টর ১০০%।'),
       L('Only 14 tonnes loaded: 1,000 / (14 x 500) = 0.143. Load factor 14 / 20 = 70%.', 'মাত্র ১৪ টন লোড: ১,০০০ / (১৪ × ৫০০) = ০.১৪৩। লোড ফ্যাক্টর ১৪ / ২০ = ৭০%।'),
       L('The same truck costs 43% more per tonne-km when it runs partly empty.', 'আংশিক খালি চললে একই ট্রাকের টন-কিমি খরচ ৪৩% বেশি।')]],
     ['h', L('Mode choice at a glance', 'মোড বাছাই এক নজরে')],
     ['tbl', [L('Mode', 'মোড'), L('Usually strong at', 'সাধারণত ভালো'), L('Usually weak at', 'সাধারণত দুর্বল')], [
       [L('Road', 'সড়ক'), L('Door to door, flexible', 'দরজা থেকে দরজা, নমনীয়'), L('Cost on very long hauls', 'খুব দীর্ঘ পথে খরচ')],
       [L('Rail', 'রেল'), L('Heavy bulk on fixed corridors', 'নির্দিষ্ট করিডোরে ভারী বাল্ক'), L('Needs terminals, less flexible', 'টার্মিনাল লাগে, কম নমনীয়')],
       [L('Sea', 'সমুদ্র'), L('Lowest cost per tonne-km on long routes', 'দীর্ঘ পথে টন-কিমি সবচেয়ে সস্তা'), L('Slow, port delays', 'ধীর, বন্দরে দেরি')],
       [L('Air', 'আকাশ'), L('Speed, high-value goods', 'গতি, উচ্চমূল্যের পণ্য'), L('Cost per kg', 'কেজিপ্রতি খরচ')]]],
     ['note', L('These are general tendencies. Real quotes decide. Cost per unit delivered = total transport cost / units delivered, and your price to the customer must cover it.', 'এগুলো সাধারণ প্রবণতা। আসল কোটেশনই ঠিক করে। ডেলিভারি করা এককপ্রতি খরচ = মোট পরিবহন খরচ / ডেলিভারি করা একক, এবং গ্রাহকের কাছে আপনার দামকে এটি ঢাকতে হবে।')]],
    qs: [
     mc(L('Cost 1,000, 20 t, 500 km, full load. Cost per tonne-km?', 'খরচ ১,০০০, ২০ টন, ৫০০ কিমি, পূর্ণ লোড। টন-কিমি খরচ?'), [L('0.10', '০.১০'), L('0.50', '০.৫০'), L('10', '১০')], 0, L('1,000 / 10,000 = 0.10.', '১,০০০ / ১০,০০০ = ০.১০।')),
     mc(L('14 t on a 20 t truck. Load factor?', '২০ টনের ট্রাকে ১৪ টন। লোড ফ্যাক্টর?'), [L('70%', '৭০%'), L('30%', '৩০%'), L('140%', '১৪০%')], 0, L('14 / 20 = 70%.', '১৪ / ২০ = ৭০%।')),
     mc(L('Which mode is usually cheapest per tonne-km on a very long route?', 'খুব দীর্ঘ পথে সাধারণত কোন মোড টন-কিমিতে সস্তা?'), [L('Sea', 'সমুদ্র'), L('Air', 'আকাশ'), L('Courier van', 'কুরিয়ার ভ্যান')], 0, L('Ships carry large volumes cheaply.', 'জাহাজ বড় পরিমাণ সস্তায় বহন করে।')),
     tf(L('An empty return trip lowers the load factor.', 'খালি ফেরত ট্রিপ লোড ফ্যাক্টর কমায়।'), true, L('Capacity runs without load.', 'ধারণক্ষমতা লোড ছাড়া চলে।')),
     tf(L('Sea is always the best mode.', 'সমুদ্র সবসময় সেরা মোড।'), false, L('It is cheap per tonne-km on long routes but slow.', 'দীর্ঘ পথে সস্তা কিন্তু ধীর।')),
     fl(L('Cost 1,000, 14 t, 500 km: cost per tonne-km = ______ (three decimals).', 'খরচ ১,০০০, ১৪ টন, ৫০০ কিমি: টন-কিমি খরচ = ______ (তিন দশমিক)।'), ['0.143', '০.১৪৩', '.143'], L('1,000 / 7,000 = 0.143.', '১,০০০ / ৭,০০০ = ০.১৪৩।')),
     fl(L('Load factor = load / ______.', 'লোড ফ্যাক্টর = লোড / ______।'), ['capacity', 'ধারণক্ষমতা'], L('Capacity.', 'ধারণক্ষমতা।'))] },
  { t: L('2. Route planning: from nearest stop to optimisation', '২. রুট পরিকল্পনা: কাছের স্টপ থেকে অপটিমাইজেশন'),
    blocks: [
     ['p', L('Routing decides which vehicle visits which stops, and in what order. It is the vehicle routing problem (VRP). Google\'s open OR-Tools documentation describes how such problems are modelled with vehicles, capacities and distances.', 'রুটিং ঠিক করে কোন গাড়ি কোন স্টপে যাবে, কোন ক্রমে। এটি ভেহিকল রাউটিং প্রবলেম (VRP)। Google-এর OR-Tools ডকুমেন্টেশনে গাড়ি, ধারণক্ষমতা ও দূরত্ব দিয়ে এমন সমস্যা মডেল করার বর্ণনা আছে।')],
     ['h', L('What the planner needs', 'পরিকল্পনাকারীর যা লাগে')],
     ['ul', [
       L('Stops with demand (load to deliver) and time windows.', 'চাহিদা (পৌঁছানোর লোড) ও সময়-জানালাসহ স্টপ।'),
       L('Vehicles with capacity, start and end points, driver hours.', 'ধারণক্ষমতা, শুরু ও শেষ বিন্দু, চালকের ঘণ্টাসহ গাড়ি।'),
       L('A distance or time table between all points.', 'সব বিন্দুর মধ্যে দূরত্ব বা সময়ের টেবিল।'),
       L('A goal: usually the least total distance or cost.', 'লক্ষ্য: সাধারণত সর্বনিম্ন মোট দূরত্ব বা খরচ।')]],
     ['ex', L('Worked example: out-and-back against one tour', 'কাজের উদাহরণ: আলাদা যাওয়া-আসা বনাম একটি ট্যুর'), [
       L('Depot D and stops A, B, C. Distances (km): D-A 10, D-B 14, D-C 12, A-B 5, B-C 8.', 'ডিপো D ও স্টপ A, B, C। দূরত্ব (কিমি): D-A ১০, D-B ১৪, D-C ১২, A-B ৫, B-C ৮।'),
       L('Three separate trips: 2 x (10 + 14 + 12) = 72 km.', 'তিনটি আলাদা ট্রিপ: ২ × (১০ + ১৪ + ১২) = ৭২ কিমি।'),
       L('One tour D-A-B-C-D: 10 + 5 + 8 + 12 = 35 km.', 'একটি ট্যুর D-A-B-C-D: ১০ + ৫ + ৮ + ১২ = ৩৫ কিমি।'),
       L('Saving = 72 - 35 = 37 km, which is 51%. Check the load: demands 4 + 5 + 3 = 12 must fit in the truck capacity of 15. It does.', 'সাশ্রয় = ৭২ - ৩৫ = ৩৭ কিমি, অর্থাৎ ৫১%। লোড দেখুন: চাহিদা ৪ + ৫ + ৩ = ১২, ট্রাকের ধারণক্ষমতা ১৫-এর মধ্যে। মেলে।')]],
     ['ex', L('Worked example: how many vehicles?', 'কাজের উদাহরণ: কয়টি গাড়ি?'), [
       L('Total demand 20 and each vehicle carries 15. Minimum vehicles = 20 / 15 = 1.33, so at least 2.', 'মোট চাহিদা ২০ এবং প্রতি গাড়ি ১৫ বহন করে। ন্যূনতম গাড়ি = ২০ / ১৫ = ১.৩৩, তাই কমপক্ষে ২।'),
       L('Time windows and driver hours can need more.', 'সময়-জানালা ও চালকের ঘণ্টায় আরও লাগতে পারে।')]],
     ['h', L('Heuristics and solvers', 'হিউরিস্টিক ও সলভার')],
     ['p', L('The nearest-neighbour rule (always go to the closest unvisited stop) is easy and often decent, but not always best. Solvers search many tours and keep the best they find in the time given. A good answer in minutes beats a perfect answer never. Planners then adjust for things the model does not know.', 'নিকটতম-প্রতিবেশী নিয়ম (সবসময় সবচেয়ে কাছের অদেখা স্টপে যাওয়া) সহজ ও প্রায়ই ভালো, কিন্তু সবসময় সেরা নয়। সলভার অনেক ট্যুর খুঁজে দেওয়া সময়ে পাওয়া সেরাটি রাখে। মিনিটে ভালো উত্তর কখনোই-না-পাওয়া নিখুঁত উত্তরের চেয়ে ভালো। মডেল যা জানে না তা পরিকল্পনাকারী ঠিক করে নেয়।')],
     ['note', L('Do not copy solver output blindly. A route that is short on paper may pass a low bridge or a school at the wrong hour.', 'সলভারের ফল অন্ধভাবে নেবেন না। কাগজে ছোট রুট নিচু সেতু বা ভুল সময়ে স্কুলের পাশ দিয়ে যেতে পারে।')]],
    gen: true,
    qs: [
     mc(L('Tour D-A-B-C-D is 10 + 5 + 8 + 12. Its length?', 'ট্যুর D-A-B-C-D = ১০ + ৫ + ৮ + ১২। দৈর্ঘ্য?'), [L('35 km', '৩৫ কিমি'), L('72 km', '৭২ কিমি'), L('25 km', '২৫ কিমি')], 0, L('10 + 5 + 8 + 12 = 35.', '১০ + ৫ + ৮ + ১২ = ৩৫।')),
     mc(L('Demand 20, vehicle capacity 15. Minimum vehicles?', 'চাহিদা ২০, গাড়ির ধারণক্ষমতা ১৫। ন্যূনতম গাড়ি?'), [L('2', '২'), L('1', '১'), L('3', '৩')], 0, L('20 / 15 = 1.33, round up to 2.', '২০ / ১৫ = ১.৩৩, উপরে ২।')),
     mc(L('Which input does a route planner NOT need?', 'রুট পরিকল্পনাকারীর কোন ইনপুট লাগে না?'), [L('The driver\'s favourite colour', 'চালকের প্রিয় রং'), L('Stop demands', 'স্টপের চাহিদা'), L('Vehicle capacity', 'গাড়ির ধারণক্ষমতা')], 0, L('Colour has no effect on the route.', 'রং রুটে প্রভাব ফেলে না।')),
     tf(L('The nearest-neighbour rule always gives the best tour.', 'নিকটতম-প্রতিবেশী নিয়ম সবসময় সেরা ট্যুর দেয়।'), false, L('It is a quick heuristic.', 'এটি দ্রুত হিউরিস্টিক।')),
     tf(L('A planner should check solver routes against local knowledge.', 'পরিকল্পনাকারীর উচিত সলভারের রুট স্থানীয় জ্ঞানের সাথে মেলানো।'), true, L('The model misses bridges, schools and road works.', 'মডেল সেতু, স্কুল ও রাস্তার কাজ জানে না।')),
     fl(L('Separate trips 72 km, one tour 35 km: saving = ______ km.', 'আলাদা ট্রিপ ৭২ কিমি, এক ট্যুর ৩৫ কিমি: সাশ্রয় = ______ কিমি।'), ['37', '৩৭'], L('72 - 35 = 37.', '৭২ - ৩৫ = ৩৭।')),
     fl(L('VRP stands for vehicle ______ problem.', 'VRP মানে ভেহিকল ______ প্রবলেম।'), ['routing', 'রাউটিং'], L('Vehicle routing problem.', 'ভেহিকল রাউটিং প্রবলেম।'))] },
  { t: L('3. ETAs, live data and delays', '৩. ETA, লাইভ ডেটা ও দেরি'),
    blocks: [
     ['p', L('An estimated time of arrival (ETA) tells a customer when to expect a delivery. Map services such as the Google Maps Directions API return route distance and duration, with optional traffic. Such an API is a keyed commercial service, so this course only describes it and does not use it.', 'আনুমানিক পৌঁছানোর সময় (ETA) গ্রাহককে জানায় ডেলিভারি কখন আশা করবেন। Google Maps Directions API-র মতো ম্যাপ সেবা রুটের দূরত্ব ও সময় দেয়, চাইলে ট্রাফিকসহ। এমন API কী-সহ বাণিজ্যিক সেবা, তাই এই কোর্স শুধু বর্ণনা করে, ব্যবহার করে না।')],
     ['h', L('Parts of an ETA', 'ETA-র অংশ')],
     ['ol', [
       L('Drive time from distance and expected speed.', 'দূরত্ব ও প্রত্যাশিত গতি থেকে চালানোর সময়।'),
       L('Legal breaks for drivers, as the rules of the country require.', 'চালকদের আইনি বিরতি, দেশের নিয়ম অনুযায়ী।'),
       L('Waiting: at borders, ports, loading docks.', 'অপেক্ষা: সীমান্ত, বন্দর, লোডিং ডকে।'),
       L('Traffic and weather updates as the trip runs.', 'যাত্রার সময় ট্রাফিক ও আবহাওয়ার হালনাগাদ।')]],
     ['ex', L('Worked example: build an ETA', 'কাজের উদাহরণ: ETA বানানো'), [
       L('180 km at an average of 60 km/h = 3 hours of driving.', '১৮০ কিমি গড়ে ৬০ কিমি/ঘণ্টায় = ৩ ঘণ্টা চালানো।'),
       L('Add a 30-minute break and 1 hour of border waiting: 3 + 0.5 + 1 = 4.5 hours.', '৩০ মিনিট বিরতি ও ১ ঘণ্টা সীমান্তে অপেক্ষা যোগ: ৩ + ০.৫ + ১ = ৪.৫ ঘণ্টা।'),
       L('Depart 08:00, ETA 12:30. If the customer was promised 12:00, you are 30 minutes late on paper, so tell the customer early.', '৮:০০-তে ছাড়লে ETA ১২:৩০। গ্রাহককে ১২:০০ বলা থাকলে কাগজে ৩০ মিনিট দেরি, তাই আগেই জানান।')]],
     ['ex', L('Worked example: an ETA range', 'কাজের উদাহরণ: ETA-র পরিসর'), [
       L('Past trips on this route took 4.0 to 5.5 hours, with most near 4.5. A single "12:30" hides the spread.', 'এই রুটের আগের ট্রিপে ৪.০ থেকে ৫.৫ ঘণ্টা লেগেছে, বেশিরভাগ ৪.৫-এর কাছে। একটি "১২:৩০" ব্যবধান লুকায়।'),
       L('Better to say "between 12:00 and 13:30, most likely about 12:30". The range is 1.5 hours.', 'ভালো: "১২:০০ থেকে ১৩:৩০-এর মধ্যে, সম্ভবত ১২:৩০"। পরিসর ১.৫ ঘণ্টা।')]],
     ['h', L('Where AI helps', 'AI কোথায় সাহায্য করে')],
     ['ul', [
       L('Learning real speeds by road and hour from past GPS trips.', 'আগের GPS ট্রিপ থেকে রাস্তা ও ঘণ্টা অনুযায়ী আসল গতি শেখা।'),
       L('Flagging trips that will miss a window early enough to act.', 'কোন ট্রিপ জানালা মিস করবে তা আগেই চিহ্নিত করা।'),
       L('Writing the customer message, which a person approves.', 'গ্রাহকের বার্তা লেখা, যা মানুষ অনুমোদন করে।')]],
     ['note', L('Driver location is personal data. Collect only what you need, say so, and follow local privacy rules.', 'চালকের অবস্থান ব্যক্তিগত ডেটা। যা দরকার শুধু তাই নিন, জানিয়ে নিন এবং স্থানীয় গোপনীয়তার নিয়ম মানুন।')]],
    qs: [
     mc(L('180 km at 60 km/h is how many hours of driving?', '১৮০ কিমি ৬০ কিমি/ঘণ্টায় কত ঘণ্টা চালানো?'), [L('3', '৩'), L('4.5', '৪.৫'), L('0.33', '০.৩৩')], 0, L('180 / 60 = 3.', '১৮০ / ৬০ = ৩।')),
     mc(L('3 h driving + 0.5 h break + 1 h border wait. Total?', '৩ ঘণ্টা চালানো + ০.৫ ঘণ্টা বিরতি + ১ ঘণ্টা সীমান্ত। মোট?'), [L('4.5 h', '৪.৫ ঘণ্টা'), L('3.5 h', '৩.৫ ঘণ্টা'), L('5.5 h', '৫.৫ ঘণ্টা')], 0, L('3 + 0.5 + 1 = 4.5.', '৩ + ০.৫ + ১ = ৪.৫।')),
     mc(L('Which is a part of an ETA?', 'ETA-র একটি অংশ কোনটি?'), [L('Waiting at borders and docks', 'সীমান্ত ও ডকে অপেক্ষা'), L('The driver\'s age', 'চালকের বয়স'), L('The truck colour', 'ট্রাকের রং')], 0, L('Waiting adds real time.', 'অপেক্ষা আসল সময় যোগ করে।')),
     tf(L('Showing an ETA range can be more honest than a single time.', 'একটি সময়ের চেয়ে ETA-র পরিসর দেখানো বেশি সৎ হতে পারে।'), true, L('Trips vary.', 'ট্রিপে ব্যবধান থাকে।')),
     tf(L('Driver location data is not personal data.', 'চালকের অবস্থান ডেটা ব্যক্তিগত ডেটা নয়।'), false, L('It is personal data.', 'এটি ব্যক্তিগত ডেটা।')),
     fl(L('Depart 08:00 and the trip takes 4.5 hours: ETA = ______ (hh:mm).', '৮:০০-তে ছাড়লে ৪.৫ ঘণ্টা লাগে: ETA = ______ (hh:mm)।'), ['12:30', '১২:৩০'], L('08:00 + 4:30 = 12:30.', '০৮:০০ + ৪:৩০ = ১২:৩০।')),
     fl(L('ETA stands for estimated time of ______.', 'ETA মানে estimated time of ______।'), ['arrival', 'আগমন', 'পৌঁছানো'], L('Arrival.', 'পৌঁছানো।'))] },
  { t: L('4. Carrier performance and transport KPIs', '৪. ক্যারিয়ারের কর্মদক্ষতা ও পরিবহন KPI'),
    blocks: [
     ['p', L('You cannot manage a carrier by feel. Pick a few measures, compute them the same way every month, and review them with the carrier.', 'অনুভূতি দিয়ে ক্যারিয়ার চালানো যায় না। কয়েকটি মাপ বাছুন, প্রতি মাসে একইভাবে হিসাব করুন এবং ক্যারিয়ারের সাথে পর্যালোচনা করুন।')],
     ['tbl', [L('KPI', 'KPI'), L('Formula', 'সূত্র')], [
       [L('On-time delivery', 'সময়মতো ডেলিভারি'), L('On-time shipments / all shipments x 100', 'সময়মতো চালান / মোট চালান × ১০০')],
       [L('Damage rate', 'ক্ষতির হার'), L('Damaged shipments / all shipments x 100', 'ক্ষতিগ্রস্ত চালান / মোট চালান × ১০০')],
       [L('Cost per unit delivered', 'ডেলিভারি এককপ্রতি খরচ'), L('Transport cost / units delivered', 'পরিবহন খরচ / ডেলিভারি একক')],
       [L('Claims paid back', 'ক্লেইমে ফেরত'), L('Value of claims / freight paid x 100', 'ক্লেইমের মূল্য / পরিশোধিত ফ্রেইট × ১০০')]]],
     ['ex', L('Worked example: compare two carriers', 'কাজের উদাহরণ: দুই ক্যারিয়ার তুলনা'), [
       L('Carrier 1: 50 shipments, 46 on time, 1 damaged, cost 20,000 for 10,000 units.', 'ক্যারিয়ার ১: ৫০ চালান, ৪৬ সময়মতো, ১টি ক্ষতিগ্রস্ত, ১০,০০০ এককের জন্য খরচ ২০,০০০।'),
       L('On time = 46 / 50 = 92%. Damage = 1 / 50 = 2%. Cost per unit = 20,000 / 10,000 = 2.00.', 'সময়মতো = ৪৬ / ৫০ = ৯২%। ক্ষতি = ১ / ৫০ = ২%। এককপ্রতি খরচ = ২০,০০০ / ১০,০০০ = ২.০০।'),
       L('Carrier 2: 50 shipments, 49 on time, 0 damaged, cost 22,500 for 10,000 units.', 'ক্যারিয়ার ২: ৫০ চালান, ৪৯ সময়মতো, ০ ক্ষতিগ্রস্ত, ১০,০০০ এককের জন্য খরচ ২২,৫০০।'),
       L('On time 98%, damage 0%, cost per unit 2.25.', 'সময়মতো ৯৮%, ক্ষতি ০%, এককপ্রতি খরচ ২.২৫।'),
       L('Carrier 2 costs 0.25 more a unit, 2,500 in total. Is it worth it? Compare with the cost of 3 extra late shipments and 1 damaged one in your business.', 'ক্যারিয়ার ২-এর এককপ্রতি ০.২৫ বেশি, মোট ২,৫০০। লাভজনক কি? আপনার ব্যবসায় ৩টি বাড়তি দেরি ও ১টি ক্ষতির খরচের সাথে তুলনা করুন।')]],
     ['note', L('Use the same data and the same definition of "on time" with every carrier, and share it with them. Fair rules build better relationships.', 'প্রতিটি ক্যারিয়ারের জন্য একই ডেটা ও "সময়মতো"-র একই সংজ্ঞা ব্যবহার করুন এবং তাদের জানান। ন্যায্য নিয়মে সম্পর্ক ভালো হয়।')]],
    qs: [
     mc(L('46 of 50 shipments on time. On-time rate?', '৫০টির ৪৬টি সময়মতো। সময়মতো হার?'), [L('92%', '৯২%'), L('46%', '৪৬%'), L('8%', '৮%')], 0, L('46 / 50 = 92%.', '৪৬ / ৫০ = ৯২%।')),
     mc(L('Cost 22,500 for 10,000 units. Cost per unit?', '১০,০০০ এককে খরচ ২২,৫০০। এককপ্রতি?'), [L('2.25', '২.২৫'), L('0.44', '০.৪৪'), L('22.5', '২২.৫')], 0, L('22,500 / 10,000.', '২২,৫০০ / ১০,০০০।')),
     mc(L('Best way to share KPIs with carriers?', 'ক্যারিয়ারদের সাথে KPI ভাগ করার সেরা উপায়?'), [L('Share the data and definitions openly', 'ডেটা ও সংজ্ঞা খোলাখুলি ভাগ করা'), L('Keep them secret', 'গোপন রাখা'), L('Change definitions every month', 'প্রতি মাসে সংজ্ঞা বদলানো')], 0, L('Fair and transparent.', 'ন্যায্য ও স্বচ্ছ।')),
     tf(L('Carriers should be measured with the same definitions each month.', 'ক্যারিয়ারদের প্রতি মাসে একই সংজ্ঞায় মাপা উচিত।'), true, L('Otherwise comparisons mislead.', 'নইলে তুলনা বিভ্রান্ত করে।')),
     tf(L('The cheapest carrier is always the best.', 'সবচেয়ে সস্তা ক্যারিয়ার সবসময় সেরা।'), false, L('Late and damaged shipments add cost.', 'দেরি ও ক্ষতি খরচ বাড়ায়।')),
     fl(L('1 damaged shipment of 50 = ______ % damage rate.', '৫০-এর ১টি ক্ষতিগ্রস্ত = ______ % ক্ষতির হার।'), ['2', '২'], L('1 / 50 = 2%.', '১ / ৫০ = ২%।')),
     fl(L('Carrier 2 costs 0.25 more per unit on 10,000 units: ______ more in total.', 'ক্যারিয়ার ২ এককপ্রতি ০.২৫ বেশি, ১০,০০০ এককে মোট ______ বেশি।'), ['2500', '2,500', '২৫০০', '২,৫০০'], L('10,000 x 0.25 = 2,500.', '১০,০০০ × ০.২৫ = ২,৫০০।'))] }
  ],
  reality: L('Reality check: map data is often wrong on small roads, GPS has gaps indoors and in tunnels, and solvers do not know local rules. Treat an ETA as an estimate, plan buffers, and let planners override.', 'বাস্তব যাচাই: ছোট রাস্তায় ম্যাপ ডেটা প্রায়ই ভুল, ভবনের ভেতরে ও টানেলে GPS হারায়, সলভার স্থানীয় নিয়ম জানে না। ETA-কে অনুমান ধরুন, বাফার রাখুন এবং পরিকল্পনাকারীকে বদলানোর সুযোগ দিন।'),
  cs: L('Illustrative case (made-up numbers): a distributor runs 3 separate trips of 72 km a day to three shops. A planner groups them into one 35 km tour when the load fits, saving 37 km a day. The ETA message gives a window rather than one time. Quarterly carrier reviews use on-time rate, damage and cost per unit, and the firm keeps the carrier at 98% on time although it costs 0.25 more a unit. Lesson: group loads, state ETAs honestly and judge carriers on total outcome.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একজন পরিবেশক তিনটি দোকানে দৈনিক মোট ৭২ কিমির আলাদা ট্রিপ চালায়। লোড মিললে পরিকল্পনাকারী একটি ৩৫ কিমির ট্যুরে গুচ্ছ করে, দৈনিক ৩৭ কিমি সাশ্রয়। ETA বার্তায় একটি সময়ের বদলে জানালা দেওয়া হয়। ত্রৈমাসিক ক্যারিয়ার পর্যালোচনায় সময়মতো হার, ক্ষতি ও এককপ্রতি খরচ দেখা হয়, এবং এককপ্রতি ০.২৫ বেশি হলেও ৯৮% সময়মতো ক্যারিয়ারকে রাখা হয়। শিক্ষা: লোড গুচ্ছ করুন, ETA সৎভাবে বলুন, ক্যারিয়ারকে সামগ্রিক ফলে বিচার করুন।'),
  src: [['Google OR-Tools, Vehicle Routing Problem guide, read 2026-11-29', 'https://developers.google.com/optimization/routing/vrp'], ['Google Maps Platform, Directions API overview (commercial keyed service; described only), read 2026-11-29', 'https://developers.google.com/maps/documentation/directions/overview'], ['Introduction to Supply Chain Management, open textbook, University of Arkansas Pressbooks (CC BY-NC 4.0; reference only), read 2026-11-29', 'https://uark.pressbooks.pub/210h3scmtbbultra25/']]
};

D.m8 = { id: 'm8', n: L('8. IoT, tracking and the cold chain', '৮. IoT, ট্র্যাকিং ও কোল্ড চেইন'), svg: 'iot',
  intro: L('Four chapters: sensors and data, cold chain rules, predictive maintenance, and data quality with privacy.', 'চারটি অধ্যায়: সেন্সর ও ডেটা, কোল্ড চেইনের নিয়ম, প্রেডিক্টিভ মেইনটেন্যান্স, এবং ডেটার মান ও গোপনীয়তা।'),
  chapters: [
  { t: L('1. Sensors, tags and the data they make', '১. সেন্সর, ট্যাগ ও তাদের ডেটা'),
    blocks: [
     ['p', L('The Internet of Things (IoT) means small devices that sense and send data: location, temperature, shock, door opening, fuel. Supply chains use them to see goods and equipment without waiting for a phone call.', 'ইন্টারনেট অব থিংস (IoT) মানে ছোট ডিভাইস যা অনুভব করে ও ডেটা পাঠায়: অবস্থান, তাপমাত্রা, ঝাঁকুনি, দরজা খোলা, জ্বালানি। সাপ্লাই চেইন এগুলো দিয়ে ফোন কলের অপেক্ষা ছাড়াই পণ্য ও যন্ত্র দেখে।')],
     ['tbl', [L('Device', 'ডিভাইস'), L('Measures', 'মাপে'), L('Typical use', 'সাধারণ ব্যবহার')], [
       [L('Barcode / QR', 'বারকোড / QR'), L('Identity when scanned', 'স্ক্যানে পরিচয়'), L('Receiving, picking', 'গ্রহণ, পিকিং')],
       [L('RFID tag', 'RFID ট্যাগ'), L('Identity at short range without line of sight', 'দৃষ্টিরেখা ছাড়া কাছ থেকে পরিচয়'), L('Pallet counts at a dock door', 'ডক দরজায় প্যালেট গণনা')],
       [L('GPS tracker', 'GPS ট্র্যাকার'), L('Location', 'অবস্থান'), L('Vehicles, containers', 'গাড়ি, কনটেইনার')],
       [L('Temperature logger', 'তাপমাত্রা লগার'), L('Temperature over time', 'সময়ের সাথে তাপমাত্রা'), L('Food and medicine', 'খাদ্য ও ওষুধ')]]],
     ['h', L('How much data?', 'কত ডেটা?')],
     ['ex', L('Worked example: the data volume', 'কাজের উদাহরণ: ডেটার পরিমাণ'), [
       L('One logger sends a reading every 5 minutes: 60 / 5 = 12 per hour, 12 x 24 = 288 per day.', 'একটি লগার প্রতি ৫ মিনিটে একটি রিডিং পাঠায়: ৬০ / ৫ = ঘণ্টায় ১২, ১২ × ২৪ = দিনে ২৮৮।'),
       L('In 30 days: 288 x 30 = 8,640 readings. With 50 loggers: 432,000.', '৩০ দিনে: ২৮৮ × ৩০ = ৮,৬৪০ রিডিং। ৫০ লগারে: ৪,৩২,০০০।'),
       L('More readings give a finer picture and use more battery and storage. Choose the interval to match how fast the product can spoil.', 'বেশি রিডিংয়ে ছবি সূক্ষ্ম হয়, ব্যাটারি ও স্টোরেজ বেশি লাগে। পণ্য কত দ্রুত নষ্ট হয় তার সাথে মিলিয়ে ব্যবধান বাছুন।')]],
     ['note', L('Data on its own saves nothing. Decide first which decision the data will change, such as "reroute when a truck is more than 2 hours late".', 'ডেটা নিজে কিছু বাঁচায় না। আগে ঠিক করুন ডেটা কোন সিদ্ধান্ত বদলাবে, যেমন "ট্রাক ২ ঘণ্টার বেশি দেরি হলে রুট বদল"।')]],
    qs: [
     mc(L('A reading every 5 minutes gives how many per hour?', 'প্রতি ৫ মিনিটে একটি রিডিং, ঘণ্টায় কয়টি?'), [L('12', '১২'), L('5', '৫'), L('60', '৬০')], 0, L('60 / 5 = 12.', '৬০ / ৫ = ১২।')),
     mc(L('288 readings a day for 30 days:', 'দিনে ২৮৮ রিডিং, ৩০ দিনে:'), [L('8,640', '৮,৬৪০'), L('864', '৮৬৪'), L('86,400', '৮৬,৪০০')], 0, L('288 x 30 = 8,640.', '২৮৮ × ৩০ = ৮,৬৪০।')),
     mc(L('Before buying sensors, first decide:', 'সেন্সর কেনার আগে প্রথমে ঠিক করুন:'), [L('Which decision the data will change', 'ডেটা কোন সিদ্ধান্ত বদলাবে'), L('The sensor colour', 'সেন্সরের রং'), L('Nothing', 'কিছুই না')], 0, L('Start from the decision.', 'সিদ্ধান্ত থেকে শুরু।')),
     tf(L('RFID can read a tag without a clear line of sight.', 'RFID দৃষ্টিরেখা ছাড়াই ট্যাগ পড়তে পারে।'), true, L('It works by radio.', 'এটি রেডিওতে কাজ করে।')),
     tf(L('Collecting more data always creates savings.', 'বেশি ডেটা সংগ্রহ সবসময় সাশ্রয় আনে।'), false, L('Only decisions change outcomes.', 'শুধু সিদ্ধান্তই ফল বদলায়।')),
     fl(L('A GPS tracker measures ______.', 'GPS ট্র্যাকার মাপে ______।'), ['location', 'position', 'অবস্থান'], L('Location.', 'অবস্থান।')),
     fl(L('50 loggers x 8,640 readings = ______.', '৫০ লগার × ৮,৬৪০ রিডিং = ______।'), ['432000', '432,000', '৪৩২০০০', '৪,৩২,০০০'], L('50 x 8,640.', '৫০ × ৮,৬৪০।'))] },
  { t: L('2. Cold chain rules and excursions', '২. কোল্ড চেইনের নিয়ম ও এক্সকার্শন'),
    blocks: [
     ['p', L('A cold chain keeps temperature-sensitive goods, such as vaccines and fresh food, inside a safe range from factory to user. The PAHO and WHO pages on the vaccine cold chain explain the idea. Many vaccines are kept at 2 to 8 degrees Celsius, but always use the limits on the product label or the maker\'s instructions.', 'কোল্ড চেইন তাপমাত্রা-সংবেদনশীল পণ্য, যেমন ভ্যাকসিন ও তাজা খাদ্য, কারখানা থেকে ব্যবহারকারী পর্যন্ত নিরাপদ সীমায় রাখে। ভ্যাকসিন কোল্ড চেইন নিয়ে PAHO ও WHO পাতা ধারণাটি বোঝায়। অনেক ভ্যাকসিন ২ থেকে ৮ ডিগ্রি সেলসিয়াসে রাখা হয়, তবে সবসময় পণ্যের লেবেল বা প্রস্তুতকারকের সীমা ব্যবহার করুন।')],
     ['def', L('Excursion', 'এক্সকার্শন'), L('A reading outside the allowed range. It needs a record and a decision about the goods, which a qualified person makes.', 'অনুমোদিত সীমার বাইরের রিডিং। এর রেকর্ড রাখতে হয় এবং পণ্য নিয়ে সিদ্ধান্ত যোগ্য ব্যক্তি নেন।')],
     ['ex', L('Worked example: find the excursions', 'কাজের উদাহরণ: এক্সকার্শন খোঁজা'), [
       L('Allowed range 2 to 8 degrees C. Readings every 30 minutes: 5, 6, 9, 7, 3, 1.', 'অনুমোদিত সীমা ২ থেকে ৮ ডিগ্রি C। প্রতি ৩০ মিনিটে রিডিং: ৫, ৬, ৯, ৭, ৩, ১।'),
       L('9 is above 8: an excursion. 1 is below 2: an excursion. 5, 6, 7 and 3 are inside the range.', '৯, ৮-এর উপরে: এক্সকার্শন। ১, ২-এর নিচে: এক্সকার্শন। ৫, ৬, ৭ ও ৩ সীমার ভেতরে।'),
       L('Two readings are out of range: 2 of 6 = 33% of readings. At 30 minutes each, that is about 60 minutes outside the range.', 'দুটি রিডিং সীমার বাইরে: ৬-এর ২ = ৩৩%। প্রতিটি ৩০ মিনিট ধরে প্রায় ৬০ মিনিট সীমার বাইরে।'),
       L('Warm and cold excursions are different problems: heat can spoil, and freezing can damage some products. The maker\'s guidance says what is safe.', 'গরম ও ঠান্ডা এক্সকার্শন আলাদা সমস্যা: তাপ নষ্ট করতে পারে, জমে যাওয়া কিছু পণ্য ক্ষতি করে। নিরাপদ কী তা প্রস্তুতকারকের নির্দেশে থাকে।')]],
     ['h', L('Good practice', 'ভালো চর্চা')],
     ['ul', [
       L('Pre-cool boxes and vehicles before loading.', 'লোডের আগে বাক্স ও গাড়ি আগে ঠান্ডা করুন।'),
       L('Place the logger as the maker advises, and record where.', 'প্রস্তুতকারকের পরামর্শমতো লগার রাখুন এবং কোথায় রেখেছেন লিখুন।'),
       L('Alert a person at the first out-of-range reading, not at the end of the trip.', 'প্রথম সীমার-বাইরের রিডিংয়ে মানুষকে সতর্ক করুন, যাত্রার শেষে নয়।'),
       L('Keep records for audits and complaints.', 'অডিট ও অভিযোগের জন্য রেকর্ড রাখুন।')]],
     ['ex', L('Worked example: alert delay', 'কাজের উদাহরণ: সতর্কতার দেরি'), [
       L('Alert only at delivery after a 6-hour trip: the problem is found up to 6 hours late.', '৬ ঘণ্টার যাত্রা শেষে ডেলিভারিতে সতর্কতা: সমস্যা ৬ ঘণ্টা পর্যন্ত দেরিতে ধরা পড়ে।'),
       L('A live alert at the first excursion lets the driver fix a fridge door in minutes.', 'প্রথম এক্সকার্শনে লাইভ সতর্কতায় চালক কয়েক মিনিটে ফ্রিজের দরজা ঠিক করতে পারে।')]]],
    gen: true,
    qs: [
     mc(L('Range 2 to 8 degrees C. Which reading is an excursion?', 'সীমা ২ থেকে ৮ ডিগ্রি C। কোন রিডিং এক্সকার্শন?'), [L('9', '৯'), L('5', '৫'), L('7', '৭')], 0, L('9 is above 8.', '৯ > ৮।')),
     mc(L('Readings 5, 6, 9, 7, 3, 1 in range 2-8: how many excursions?', 'সীমা ২-৮-এ রিডিং ৫, ৬, ৯, ৭, ৩, ১: কয়টি এক্সকার্শন?'), [L('2', '২'), L('1', '১'), L('3', '৩')], 0, L('9 and 1.', '৯ ও ১।')),
     mc(L('Who decides if goods are still usable after an excursion?', 'এক্সকার্শনের পর পণ্য ব্যবহারযোগ্য কিনা কে ঠিক করে?'), [L('A qualified person using the maker\'s guidance', 'যোগ্য ব্যক্তি, প্রস্তুতকারকের নির্দেশ অনুযায়ী'), L('The software alone', 'শুধু সফটওয়্যার'), L('The driver guessing', 'চালকের অনুমান')], 0, L('A qualified person decides.', 'যোগ্য ব্যক্তি সিদ্ধান্ত নেন।')),
     tf(L('A reading of 1 degree C in a 2-8 range is an excursion.', '২-৮ সীমায় ১ ডিগ্রি C একটি এক্সকার্শন।'), true, L('It is below the lower limit.', 'এটি নিচের সীমার নিচে।')),
     tf(L('Use 2 to 8 degrees for every product.', 'প্রতিটি পণ্যের জন্য ২ থেকে ৮ ডিগ্রি ব্যবহার করুন।'), false, L('Use the product\'s own label.', 'পণ্যের নিজের লেবেল ব্যবহার করুন।')),
     fl(L('2 of 6 readings out of range = ______ % (whole number).', '৬-এর ২ রিডিং সীমার বাইরে = ______ % (পূর্ণ সংখ্যা)।'), ['33', '৩৩'], L('2 / 6 = 33%.', '২ / ৬ = ৩৩%।')),
     fl(L('A reading outside the allowed range is called an ______.', 'অনুমোদিত সীমার বাইরের রিডিংকে বলে ______।'), ['excursion', 'এক্সকার্শন'], L('Excursion.', 'এক্সকার্শন।'))] },
  { t: L('3. Predictive maintenance and alerts', '৩. প্রেডিক্টিভ মেইনটেন্যান্স ও সতর্কতা'),
    blocks: [
     ['p', L('Sensors on forklifts, conveyors and refrigeration units can warn before a breakdown. Predictive maintenance learns normal patterns, such as vibration or motor temperature, and alerts when they drift.', 'ফর্কলিফট, কনভেয়র ও রেফ্রিজারেশন ইউনিটের সেন্সর ভাঙার আগে সতর্ক করতে পারে। প্রেডিক্টিভ মেইনটেন্যান্স স্বাভাবিক প্যাটার্ন, যেমন কম্পন বা মোটরের তাপমাত্রা, শেখে এবং সরে গেলে সতর্ক করে।')],
     ['h', L('Judge an alert system with two numbers', 'দুটি সংখ্যায় সতর্কতা ব্যবস্থা যাচাই')],
     ['ul', [
       L('Precision: of the alerts raised, how many were real problems?', 'প্রিসিশন: সতর্কতাগুলোর কয়টি আসল সমস্যা ছিল?'),
       L('Recall: of all real problems, how many did the system catch?', 'রিকল: সব আসল সমস্যার কয়টি সিস্টেম ধরেছে?')]],
     ['ex', L('Worked example: precision and recall', 'কাজের উদাহরণ: প্রিসিশন ও রিকল'), [
       L('In a quarter there were 20 alerts. 14 were real problems and 6 were false alarms. The system missed 2 real failures.', 'এক ত্রৈমাসিকে ২০টি সতর্কতা। ১৪টি আসল সমস্যা, ৬টি ভুয়া। সিস্টেম ২টি আসল ব্যর্থতা মিস করেছে।'),
       L('Precision = 14 / 20 = 70%.', 'প্রিসিশন = ১৪ / ২০ = ৭০%।'),
       L('Real problems in total = 14 + 2 = 16. Recall = 14 / 16 = 87.5%.', 'মোট আসল সমস্যা = ১৪ + ২ = ১৬। রিকল = ১৪ / ১৬ = ৮৭.৫%।'),
       L('Cost check: a false alarm costs 50 of technician time, a missed failure costs 2,000. False alarms: 6 x 50 = 300. Misses: 2 x 2,000 = 4,000.', 'খরচ: ভুয়া সতর্কতায় টেকনিশিয়ানের সময় ৫০, মিস হওয়া ব্যর্থতায় ২,০০০। ভুয়া: ৬ × ৫০ = ৩০০। মিস: ২ × ২,০০০ = ৪,০০০।'),
       L('Misses cost far more here, so tune toward higher recall even if precision falls a little.', 'এখানে মিস অনেক ব্যয়বহুল, তাই প্রিসিশন সামান্য কমলেও রিকল বাড়ানোর দিকে টিউন করুন।')]],
     ['note', L('Too many false alarms make people ignore alerts. Tune the threshold using real cost, and review it each quarter.', 'বেশি ভুয়া সতর্কতায় মানুষ সতর্কতা অগ্রাহ্য করে। আসল খরচে থ্রেশহোল্ড ঠিক করুন এবং প্রতি ত্রৈমাসিকে দেখুন।')]],
    qs: [
     mc(L('14 real out of 20 alerts. Precision?', '২০ সতর্কতার ১৪ আসল। প্রিসিশন?'), [L('70%', '৭০%'), L('30%', '৩০%'), L('14%', '১৪%')], 0, L('14 / 20.', '১৪ / ২০।')),
     mc(L('Caught 14 of 16 real failures. Recall?', '১৬ আসল ব্যর্থতার ১৪টি ধরা। রিকল?'), [L('87.5%', '৮৭.৫%'), L('70%', '৭০%'), L('12.5%', '১২.৫%')], 0, L('14 / 16 = 0.875.', '১৪ / ১৬ = ০.৮৭৫।')),
     mc(L('When misses cost far more than false alarms, tune for higher:', 'মিসের খরচ ভুয়া সতর্কতার চেয়ে অনেক বেশি হলে টিউন করুন বেশি:'), [L('Recall', 'রিকল'), L('Precision only', 'শুধু প্রিসিশন'), L('Colour', 'রং')], 0, L('Catch more real failures.', 'আরও আসল ব্যর্থতা ধরুন।')),
     tf(L('Too many false alarms can make staff ignore alerts.', 'বেশি ভুয়া সতর্কতায় কর্মীরা সতর্কতা অগ্রাহ্য করতে পারে।'), true, L('Alert fatigue.', 'সতর্কতায় ক্লান্তি।')),
     tf(L('Precision and recall always rise together.', 'প্রিসিশন ও রিকল সবসময় একসাথে বাড়ে।'), false, L('Often one rises while the other falls.', 'প্রায়ই একটি বাড়লে অন্যটি কমে।')),
     fl(L('6 false alarms at 50 each cost ______.', '৫০ করে ৬ ভুয়া সতর্কতার খরচ ______।'), ['300', '৩০০'], L('6 x 50.', '৬ × ৫০।')),
     fl(L('2 missed failures at 2,000 each cost ______.', '২,০০০ করে ২ মিস ব্যর্থতার খরচ ______।'), ['4000', '4,000', '৪০০০', '৪,০০০'], L('2 x 2,000.', '২ × ২,০০০।'))] },
  { t: L('4. Data quality, calibration and privacy', '৪. ডেটার মান, ক্যালিব্রেশন ও গোপনীয়তা'),
    blocks: [
     ['p', L('A wrong reading is worse than no reading because people trust it. Good IoT work checks the devices, the data and the rules for personal data.', 'ভুল রিডিং কোনো রিডিং না থাকার চেয়ে খারাপ, কারণ মানুষ তাতে ভরসা করে। ভালো IoT কাজে ডিভাইস, ডেটা ও ব্যক্তিগত ডেটার নিয়ম যাচাই হয়।')],
     ['h', L('Quality checks', 'মান যাচাই')],
     ['ul', [
       L('Calibration: compare the sensor with a trusted reference on a schedule, for example an ice bath near 0 degrees C.', 'ক্যালিব্রেশন: নির্ধারিত সময়ে সেন্সরকে বিশ্বাসযোগ্য রেফারেন্সের সাথে মেলান, যেমন ০ ডিগ্রি C-এর কাছাকাছি বরফ-জলের স্নান।'),
       L('Drift: watch for a slow shift in readings over months.', 'ড্রিফট: মাসের পর মাস রিডিং ধীরে সরছে কিনা দেখুন।'),
       L('Gaps: flag missing readings, since the sensor may be dead or out of signal.', 'ফাঁক: অনুপস্থিত রিডিং চিহ্নিত করুন, সেন্সর বন্ধ বা সিগন্যালের বাইরে হতে পারে।'),
       L('Outliers: a jump from 5 to 60 degrees in one step is probably an error, not a fire.', 'আউটলায়ার: এক ধাপে ৫ থেকে ৬০ ডিগ্রি সম্ভবত ভুল, আগুন নয়।')]],
     ['ex', L('Worked example: a sensor that reads high', 'কাজের উদাহরণ: বেশি পড়া সেন্সর'), [
       L('A logger reads 1.5 degrees above a reference. A true 7.0 shows as 8.5, so it raises a false alarm above 8.', 'একটি লগার রেফারেন্সের চেয়ে ১.৫ ডিগ্রি বেশি পড়ে। আসল ৭.০ দেখায় ৮.৫, তাই ৮-এর উপরে ভুয়া সতর্কতা।'),
       L('If it reads 1.5 low instead, a true 9.0 shows 7.5 and a real excursion is missed. Both directions are costly.', 'উল্টে ১.৫ কম পড়লে আসল ৯.০ দেখায় ৭.৫ এবং আসল এক্সকার্শন মিস হয়। দুই দিকেই ক্ষতি।')]],
     ['h', L('Privacy and security', 'গোপনীয়তা ও নিরাপত্তা')],
     ['ul', [
       L('Driver and worker location is personal data. Collect the minimum, tell people, and follow local law.', 'চালক ও কর্মীর অবস্থান ব্যক্তিগত ডেটা। ন্যূনতম নিন, মানুষকে জানান এবং স্থানীয় আইন মানুন।'),
       L('Change default passwords on devices and keep their software updated.', 'ডিভাইসের ডিফল্ট পাসওয়ার্ড বদলান এবং সফটওয়্যার হালনাগাদ রাখুন।'),
       L('Keep data only as long as you need it.', 'যতদিন দরকার ততদিনই ডেটা রাখুন।')]]],
    qs: [
     mc(L('A logger reads 1.5 above truth. True 7.0 shows as:', 'লগার সত্যের চেয়ে ১.৫ বেশি পড়ে। আসল ৭.০ দেখায়:'), [L('8.5', '৮.৫'), L('5.5', '৫.৫'), L('7.0', '৭.০')], 0, L('7.0 + 1.5 = 8.5.', '৭.০ + ১.৫ = ৮.৫।')),
     mc(L('Calibration means:', 'ক্যালিব্রেশন মানে:'), [L('Comparing a sensor with a trusted reference', 'সেন্সরকে বিশ্বাসযোগ্য রেফারেন্সের সাথে মেলানো'), L('Painting it', 'রং করা'), L('Selling it', 'বিক্রি করা')], 0, L('Check accuracy on a schedule.', 'নির্ধারিত সময়ে নির্ভুলতা দেখা।')),
     mc(L('Driver location data should be:', 'চালকের অবস্থান ডেটা হবে:'), [L('Kept to the minimum needed, with people told', 'ন্যূনতম, মানুষকে জানিয়ে'), L('Shared with everyone', 'সবার সাথে ভাগ'), L('Kept forever', 'চিরকাল রাখা')], 0, L('Minimum and transparent.', 'ন্যূনতম ও স্বচ্ছ।')),
     tf(L('A jump from 5 to 60 degrees in one step may be a sensor error.', 'এক ধাপে ৫ থেকে ৬০ ডিগ্রি সেন্সরের ভুল হতে পারে।'), true, L('Check outliers.', 'আউটলায়ার দেখুন।')),
     tf(L('Default device passwords can be left unchanged.', 'ডিভাইসের ডিফল্ট পাসওয়ার্ড না বদলালেও চলে।'), false, L('Change them.', 'বদলান।')),
     fl(L('A sensor that reads 1.5 low shows a true 9.0 as ______.', '১.৫ কম পড়া সেন্সর আসল ৯.০ দেখায় ______।'), ['7.5', '৭.৫'], L('9.0 - 1.5 = 7.5.', '৯.০ - ১.৫ = ৭.৫।')),
     fl(L('A slow shift in readings over months is called ______.', 'মাসের পর মাস রিডিংয়ের ধীর সরে যাওয়াকে বলে ______।'), ['drift', 'ড্রিফট'], L('Drift.', 'ড্রিফট।'))] }
  ],
  reality: L('Reality check: cheap sensors drift, batteries die, signals drop and data can be wrong. Plan calibration, spare units and a manual fallback. An alert is a prompt for a person to check, not a verdict.', 'বাস্তব যাচাই: সস্তা সেন্সর সরে যায়, ব্যাটারি শেষ হয়, সিগন্যাল পড়ে, ডেটা ভুল হতে পারে। ক্যালিব্রেশন, বাড়তি ইউনিট ও ম্যানুয়াল বিকল্প রাখুন। সতর্কতা মানুষকে দেখার ইঙ্গিত, রায় নয়।'),
  cs: L('Illustrative case (made-up numbers): a food distributor puts loggers in 50 chilled trucks that send a reading every 5 minutes. A live alert at the first reading above 8 degrees lets drivers fix a door in minutes instead of finding the problem at delivery. A quarterly check finds one logger reading 1.5 high, which is recalibrated. Alerts on refrigeration motors reach 70% precision and 87.5% recall, and the team tunes for recall because a miss costs 2,000 against 50 for a false alarm. Lesson: alert early, calibrate, and weigh the cost of each kind of error.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): একটি খাদ্য পরিবেশক ৫০টি ঠান্ডা ট্রাকে লগার বসায়, প্রতি ৫ মিনিটে রিডিং। ৮ ডিগ্রির উপরে প্রথম রিডিংয়ে লাইভ সতর্কতায় চালক ডেলিভারিতে সমস্যা ধরার বদলে কয়েক মিনিটে দরজা ঠিক করে। ত্রৈমাসিক যাচাইয়ে একটি লগার ১.৫ বেশি পড়ছে ধরা পড়ে, রিক্যালিব্রেট হয়। রেফ্রিজারেশন মোটরের সতর্কতায় প্রিসিশন ৭০% ও রিকল ৮৭.৫%, এবং দল রিকলের দিকে টিউন করে কারণ মিসের খরচ ২,০০০ আর ভুয়া সতর্কতার ৫০। শিক্ষা: আগে সতর্ক করুন, ক্যালিব্রেট করুন, প্রতিটি ভুলের খরচ ওজন করুন।'),
  src: [['PAHO, Cold chain (immunization), read 2026-11-29', 'https://www.paho.org/en/immunization/cold-chain'], ['WHO IRIS, cold chain guidance document, read 2026-11-29', 'https://iris.who.int/server/api/core/bitstreams/87e73054-8634-4c32-b7a4-783ef105be19/content'], ['NIST AI Risk Management Framework, read 2026-11-29', 'https://www.nist.gov/itl/ai-risk-management-framework']]
};

D.m9 = { id: 'm9', n: L('9. Blockchain and traceability', '৯. ব্লকচেইন ও ট্রেসেবিলিটি'), svg: 'chain',
  intro: L('Three chapters: how a chain of records works, traceability and recalls, and when not to use it.', 'তিনটি অধ্যায়: রেকর্ডের চেইন কীভাবে কাজ করে, ট্রেসেবিলিটি ও রিকল, এবং কখন ব্যবহার করবেন না।'),
  chapters: [
  { t: L('1. How a chain of records works', '১. রেকর্ডের চেইন কীভাবে কাজ করে'),
    blocks: [
     ['p', L('The NIST Blockchain Technology Overview describes a blockchain as a shared ledger where records are grouped into blocks that are linked and protected with cryptographic hashes. Here is the idea in plain words.', 'NIST-এর ব্লকচেইন প্রযুক্তি ওভারভিউ ব্লকচেইনকে বলে এমন একটি যৌথ খাতা যেখানে রেকর্ড ব্লকে জমা হয়, ব্লকগুলো জোড়া থাকে এবং ক্রিপ্টোগ্রাফিক হ্যাশে সুরক্ষিত। সহজ ভাষায় ধারণাটি।')],
     ['def', L('Hash', 'হ্যাশ'), L('A short fingerprint computed from data. The same data always gives the same fingerprint. Change one character and the fingerprint changes completely.', 'ডেটা থেকে হিসাব করা ছোট ফিঙ্গারপ্রিন্ট। একই ডেটায় সবসময় একই ফিঙ্গারপ্রিন্ট। একটি অক্ষর বদলালে ফিঙ্গারপ্রিন্ট পুরো বদলে যায়।')],
     ['h', L('Linking blocks', 'ব্লক জোড়া লাগানো')],
     ['ol', [
       L('Block 1 holds records and its own hash, H1.', 'ব্লক ১-এ রেকর্ড ও তার নিজের হ্যাশ H1।'),
       L('Block 2 holds new records AND the hash H1 of block 1, and then its own hash H2.', 'ব্লক ২-এ নতুন রেকর্ড এবং ব্লক ১-এর হ্যাশ H1, তারপর নিজের H2।'),
       L('Block 3 holds H2, and so on.', 'ব্লক ৩-এ H2, এভাবে চলে।')]],
     ['ex', L('Worked example: why edits are visible', 'কাজের উদাহরণ: কেন বদল ধরা পড়ে'), [
       L('Someone changes a quantity in block 1 from 100 to 900. Block 1\'s hash is no longer H1.', 'কেউ ব্লক ১-এ পরিমাণ ১০০ থেকে ৯০০ করল। ব্লক ১-এর হ্যাশ আর H1 নয়।'),
       L('Block 2 still says it follows H1, so the link breaks and every copy that checks will see the mismatch.', 'ব্লক ২ এখনও বলে সে H1-এর পরে, তাই লিংক ভাঙে এবং যে কপি যাচাই করে সে অমিল দেখবে।'),
       L('To hide the edit, the attacker must rewrite block 1 and every block after it, on most copies, at the same time. That is hard when many independent parties hold copies.', 'বদল লুকাতে আক্রমণকারীকে ব্লক ১ ও তার পরের সব ব্লক বেশিরভাগ কপিতে একই সময়ে নতুন করে লিখতে হবে। অনেক স্বাধীন পক্ষের কাছে কপি থাকলে এটি কঠিন।')]],
     ['note', L('A chain shows that a record has not been changed since it was written. It does not prove the record was true when written.', 'চেইন দেখায় রেকর্ড লেখার পরে বদলায়নি। লেখার সময় রেকর্ড সত্য ছিল তা প্রমাণ করে না।')]],
    qs: [
     mc(L('Each block stores the hash of the:', 'প্রতিটি ব্লক সংরক্ষণ করে কোনটির হ্যাশ:'), [L('Previous block', 'আগের ব্লক'), L('Next block', 'পরের ব্লক'), L('Nothing', 'কিছুই না')], 0, L('That is the link.', 'এটিই লিংক।')),
     mc(L('Changing one character in the data changes the hash:', 'ডেটার একটি অক্ষর বদলালে হ্যাশ:'), [L('Completely', 'পুরো বদলে যায়'), L('Not at all', 'একদম না'), L('By one digit', 'এক অঙ্ক')], 0, L('That makes edits visible.', 'তাই বদল ধরা পড়ে।')),
     mc(L('If block 1 is edited, what happens to block 2\'s link?', 'ব্লক ১ বদলালে ব্লক ২-এর লিংকের কী হয়?'), [L('It breaks', 'ভেঙে যায়'), L('Nothing', 'কিছু না'), L('It fixes itself', 'নিজে ঠিক হয়')], 0, L('The stored hash no longer matches.', 'সংরক্ষিত হ্যাশ আর মেলে না।')),
     tf(L('A blockchain proves a record was true when written.', 'ব্লকচেইন প্রমাণ করে রেকর্ড লেখার সময় সত্য ছিল।'), false, L('It only shows it has not changed since.', 'শুধু দেখায় পরে বদলায়নি।')),
     tf(L('Many independent copies make secret edits harder.', 'অনেক স্বাধীন কপি গোপন বদল কঠিন করে।'), true, L('The attacker must change most copies.', 'বেশিরভাগ কপি বদলাতে হবে।')),
     fl(L('A short fingerprint computed from data is called a ______.', 'ডেটা থেকে হিসাব করা ছোট ফিঙ্গারপ্রিন্টকে বলে ______।'), ['hash', 'হ্যাশ'], L('A hash.', 'হ্যাশ।')),
     fl(L('Block 2 contains the hash of block ______ (number).', 'ব্লক ২-এ ব্লক ______-এর হ্যাশ থাকে (সংখ্যা)।'), ['1', '১'], L('Block 1.', 'ব্লক ১।'))] },
  { t: L('2. Traceability and recalls', '২. ট্রেসেবিলিটি ও রিকল'),
    blocks: [
     ['p', L('Traceability means knowing where an item came from and where it went. Food, medicine and electronics need it for safety and recalls. A shared record can help when several companies must trust the same history, but good traceability starts with simple, consistent identifiers such as the GS1 lot number and GTIN.', 'ট্রেসেবিলিটি মানে জানা একটি আইটেম কোথা থেকে এসেছে ও কোথায় গেছে। খাদ্য, ওষুধ ও ইলেকট্রনিক্সে নিরাপত্তা ও রিকলের জন্য এটি দরকার। কয়েকটি কোম্পানিকে একই ইতিহাসে ভরসা করতে হলে যৌথ রেকর্ড সাহায্য করতে পারে, কিন্তু ভালো ট্রেসেবিলিটি শুরু হয় সহজ, সামঞ্জস্যপূর্ণ শনাক্তকারী দিয়ে, যেমন GS1 লট নম্বর ও GTIN।')],
     ['h', L('What to record at each step', 'প্রতি ধাপে কী লিখবেন')],
     ['ul', [
       L('What: product identifier and lot or batch.', 'কী: পণ্যের শনাক্তকারী ও লট বা ব্যাচ।'),
       L('Who: the company and site handing over and receiving.', 'কে: হস্তান্তরকারী ও গ্রহণকারী কোম্পানি ও সাইট।'),
       L('When and where: date, time, location.', 'কখন ও কোথায়: তারিখ, সময়, স্থান।'),
       L('Condition: for example the temperature range, if relevant.', 'অবস্থা: প্রাসঙ্গিক হলে যেমন তাপমাত্রার সীমা।')]],
     ['ex', L('Worked example: a recall', 'কাজের উদাহরণ: রিকল'), [
       L('A shop holds 500 units from 5 lots of 100. Lot 3 is found unsafe.', 'একটি দোকানে ৫টি লটের ১০০ করে ৫০০ একক। লট ৩ অনিরাপদ পাওয়া গেল।'),
       L('With lot records, recall only lot 3: 100 of 500 = 20% of the stock.', 'লটের রেকর্ড থাকলে শুধু লট ৩ রিকল: ৫০০-এর ১০০ = স্টকের ২০%।'),
       L('Without lot records, recall all 500 to be safe. That is 400 more units, 5 times as many.', 'লটের রেকর্ড না থাকলে নিরাপত্তায় সব ৫০০ রিকল। অতিরিক্ত ৪০০ একক, ৫ গুণ।'),
       L('If each unit recalled costs 6 to collect and destroy: 100 x 6 = 600 against 500 x 6 = 3,000.', 'প্রতি রিকল একক সংগ্রহ ও নষ্ট করতে ৬ লাগলে: ১০০ × ৬ = ৬০০ বনাম ৫০০ × ৬ = ৩,০০০।')]],
     ['ex', L('Worked example: a drill', 'কাজের উদাহরণ: মহড়া'), [
       L('Pick a lot, trace it one step back and one step forward, and time it. If it takes 3 days, improve the records before a real recall.', 'একটি লট বেছে এক ধাপ পিছনে ও এক ধাপ সামনে ট্রেস করুন এবং সময় মাপুন। ৩ দিন লাগলে আসল রিকলের আগে রেকর্ড সুধারুন।')]],
     ['note', L('Rules for traceability and recalls differ by product and country. Check the rules that apply to you and ask the authority or a specialist.', 'ট্রেসেবিলিটি ও রিকলের নিয়ম পণ্য ও দেশভেদে আলাদা। প্রযোজ্য নিয়ম দেখুন এবং কর্তৃপক্ষ বা বিশেষজ্ঞকে জিজ্ঞাসা করুন।')]],
    qs: [
     mc(L('5 lots of 100, one lot recalled. Share of stock?', '১০০ করে ৫ লট, একটি রিকল। স্টকের অংশ?'), [L('20%', '২০%'), L('50%', '৫০%'), L('100%', '১০০%')], 0, L('100 / 500.', '১০০ / ৫০০।')),
     mc(L('Recall cost 6 a unit on 100 units:', 'রিকল খরচ এককপ্রতি ৬, ১০০ এককে:'), [L('600', '৬০০'), L('3,000', '৩,০০০'), L('106', '১০৬')], 0, L('100 x 6 = 600.', '১০০ × ৬ = ৬০০।')),
     mc(L('Which should you record at each step?', 'প্রতি ধাপে কী লিখবেন?'), [L('Product, lot, who, when and where', 'পণ্য, লট, কে, কখন ও কোথায়'), L('Only the weather', 'শুধু আবহাওয়া'), L('Nothing', 'কিছুই না')], 0, L('Those answer what, who, when, where.', 'এগুলো কী, কে, কখন, কোথায় জানায়।')),
     tf(L('Lot records let you recall only the affected goods.', 'লটের রেকর্ডে শুধু ক্ষতিগ্রস্ত পণ্য রিকল করা যায়।'), true, L('That limits cost and waste.', 'খরচ ও অপচয় কমে।')),
     tf(L('Recall rules are the same for every product and country.', 'রিকলের নিয়ম প্রতিটি পণ্য ও দেশে একই।'), false, L('They differ.', 'আলাদা।')),
     fl(L('Recalling all 500 instead of 100 means ______ more units.', '১০০-এর বদলে সব ৫০০ রিকল মানে ______ বেশি একক।'), ['400', '৪০০'], L('500 - 100.', '৫০০ - ১০০।')),
     fl(L('The GS1 product identifier is called the ______ (four letters).', 'GS1 পণ্য শনাক্তকারীকে বলে ______ (চার অক্ষর)।'), ['gtin', 'GTIN'], L('Global Trade Item Number.', 'গ্লোবাল ট্রেড আইটেম নাম্বার।'))] },
  { t: L('3. When to use a blockchain, and when not to', '৩. কখন ব্লকচেইন ব্যবহার করবেন, কখন নয়'),
    blocks: [
     ['p', L('A blockchain is a tool for one situation: several parties who do not fully trust each other must share one record without a single owner. In other cases an ordinary shared database is simpler, faster and cheaper.', 'ব্লকচেইন একটি পরিস্থিতির টুল: কয়েকটি পক্ষ যারা পুরোপুরি পরস্পরকে বিশ্বাস করে না, একক মালিক ছাড়া একটি রেকর্ড ভাগ করতে হবে। অন্য ক্ষেত্রে সাধারণ শেয়ার্ড ডেটাবেস সহজ, দ্রুত ও সস্তা।')],
     ['h', L('A four-question test', 'চার প্রশ্নের পরীক্ষা')],
     ['ol', [
       L('Do several parties write to the record?', 'কয়েকটি পক্ষ কি রেকর্ডে লেখে?'),
       L('Do they distrust each other, or is there no neutral owner?', 'তারা কি পরস্পরকে অবিশ্বাস করে বা নিরপেক্ষ মালিক নেই?'),
       L('Must the history be kept without edits?', 'ইতিহাস কি বদল ছাড়া রাখতে হবে?'),
       L('Are the cost, speed and data-sharing effort acceptable?', 'খরচ, গতি ও ডেটা-ভাগের প্রচেষ্টা কি গ্রহণযোগ্য?')]],
     ['ex', L('Worked example: score it', 'কাজের উদাহরণ: স্কোর'), [
       L('One company tracking its own warehouse: answers No, No, Yes, Yes. Only 2 of 4 are yes, so an ordinary database is enough.', 'একটি কোম্পানি নিজের গুদাম ট্র্যাক করছে: উত্তর না, না, হ্যাঁ, হ্যাঁ। ৪-এর মাত্র ২টি হ্যাঁ, তাই সাধারণ ডেটাবেসই যথেষ্ট।'),
       L('Five competing firms in a food chain with no neutral operator: Yes, Yes, Yes, Yes after a cost-sharing agreement. A shared chain may be worth testing.', 'খাদ্য চেইনে পাঁচটি প্রতিযোগী ফার্ম, নিরপেক্ষ পরিচালক নেই: খরচ-ভাগের চুক্তির পর হ্যাঁ, হ্যাঁ, হ্যাঁ, হ্যাঁ। যৌথ চেইন পরীক্ষার যোগ্য হতে পারে।'),
       L('Rule: use a blockchain only if all four are yes. Otherwise use a database.', 'নিয়ম: চারটিই হ্যাঁ হলে তবেই ব্লকচেইন। নইলে ডেটাবেস।')]],
     ['h', L('Limits to remember', 'যা মনে রাখবেন')],
     ['ul', [
       L('Garbage in, garbage out: a false scan stays false forever.', 'ভুল ঢুকলে ভুল বের হয়: ভুল স্ক্যান চিরকাল ভুলই থাকে।'),
       L('Linking physical goods to digital records needs trusted scans, seals or sensors.', 'বাস্তব পণ্যকে ডিজিটাল রেকর্ডের সাথে জোড়া দিতে বিশ্বস্ত স্ক্যান, সিল বা সেন্সর লাগে।'),
       L('Records that cannot be edited can clash with privacy rules that require deletion. Keep personal data off the chain.', 'যে রেকর্ড বদলানো যায় না তা মুছে ফেলার গোপনীয়তা নিয়মের সাথে সংঘাত করতে পারে। ব্যক্তিগত ডেটা চেইনে রাখবেন না।'),
       L('Many projects stalled when partners would not share data. The people part is the hard part.', 'অনেক প্রকল্প আটকেছে যখন অংশীদাররা ডেটা ভাগ করতে চায়নি। মানুষের দিকটাই কঠিন।')]],
     ['note', L('This chapter does not recommend any coin, token or investment. It is about record keeping only.', 'এই অধ্যায় কোনো কয়েন, টোকেন বা বিনিয়োগের সুপারিশ করে না। এটি শুধু রেকর্ড রাখা নিয়ে।')]],
    qs: [
     mc(L('One company tracks its own warehouse. Best tool?', 'একটি কোম্পানি নিজের গুদাম ট্র্যাক করে। সেরা টুল?'), [L('An ordinary database', 'সাধারণ ডেটাবেস'), L('A blockchain', 'ব্লকচেইন'), L('Neither', 'কোনোটিই না')], 0, L('One owner, one trusted party.', 'একজন মালিক, একটি বিশ্বস্ত পক্ষ।')),
     mc(L('Use a blockchain when:', 'ব্লকচেইন ব্যবহার করবেন যখন:'), [L('Several parties who do not fully trust each other share one record', 'কয়েকটি পক্ষ যারা পুরো বিশ্বাস করে না একটি রেকর্ড ভাগ করে'), L('One person edits a file', 'একজন একটি ফাইল সম্পাদনা করে'), L('You want it to sound modern', 'আধুনিক শোনাতে চান')], 0, L('That is the fit.', 'এটাই মানানসই।')),
     mc(L('Which is often the hard part of a shared chain?', 'যৌথ চেইনের কঠিন অংশ প্রায়ই কী?'), [L('Getting partners to share data', 'অংশীদারদের ডেটা ভাগ করানো'), L('Choosing a font', 'ফন্ট বাছা'), L('Paper colour', 'কাগজের রং')], 0, L('People and agreements.', 'মানুষ ও চুক্তি।')),
     tf(L('A false scan stays false even on a blockchain.', 'ব্লকচেইনেও ভুল স্ক্যান ভুলই থাকে।'), true, L('Garbage in, garbage out.', 'ভুল ঢুকলে ভুল বের হয়।')),
     tf(L('Personal data should be put on an unchangeable chain.', 'ব্যক্তিগত ডেটা অপরিবর্তনীয় চেইনে রাখা উচিত।'), false, L('It can clash with deletion rights.', 'মুছে ফেলার অধিকারের সাথে সংঘাত হতে পারে।')),
     fl(L('Use a blockchain only if ______ of the four test answers are yes (a number).', 'ব্লকচেইন ব্যবহার করবেন শুধু যদি চার পরীক্ষার ______টি উত্তর হ্যাঁ (সংখ্যা)।'), ['4', '৪', 'four', 'all'], L('All four.', 'চারটিই।')),
     fl(L('Garbage in, ______ out.', 'Garbage in, ______ out।'), ['garbage', 'গারবেজ'], L('Wrong input gives wrong output.', 'ভুল ইনপুটে ভুল আউটপুট।'))] }
  ],
  reality: L('Reality check: a chain protects a record from later edits, not from wrong data at the start. Many projects stalled because partners would not share data. Start with a simple shared database and a clear data standard, and use a chain only if the four-question test says yes.', 'বাস্তব যাচাই: চেইন রেকর্ডকে পরের বদল থেকে রক্ষা করে, শুরুর ভুল ডেটা থেকে নয়। অনেক প্রকল্প আটকেছে কারণ অংশীদাররা ডেটা ভাগ করেনি। সাধারণ শেয়ার্ড ডেটাবেস ও স্পষ্ট ডেটা স্ট্যান্ডার্ড দিয়ে শুরু করুন, চার প্রশ্নের পরীক্ষা হ্যাঁ বললে তবেই চেইন।'),
  cs: L('Illustrative case (made-up numbers): five food firms agree on a shared record of lot numbers and handovers. In a drill, a lot of 100 units out of 500 is traced in 2 hours instead of 3 days, so a recall covers 20% of the stock, with a collection cost of 600 instead of 3,000. They find most delay came from missing lot numbers at one site, not from technology, so they fix the data standard first. Lesson: identifiers and agreement come before technology.', 'দৃষ্টান্তমূলক কেস (বানানো সংখ্যা): পাঁচটি খাদ্য ফার্ম লট নম্বর ও হস্তান্তরের যৌথ রেকর্ডে সম্মত হয়। মহড়ায় ৫০০-র ১০০ একক লট ৩ দিনের বদলে ২ ঘণ্টায় ট্রেস হয়, তাই রিকল স্টকের ২০%, সংগ্রহ খরচ ৩,০০০-এর বদলে ৬০০। তারা দেখে বেশিরভাগ দেরি এক সাইটে লট নম্বর না থাকায়, প্রযুক্তির কারণে নয়, তাই আগে ডেটা স্ট্যান্ডার্ড ঠিক করে। শিক্ষা: শনাক্তকারী ও সম্মতি প্রযুক্তির আগে।'),
  src: [['NIST, Blockchain Technology Overview (NISTIR 8202), read 2026-11-29', 'https://www.nist.gov/publications/blockchain-technology-overview'], ['GS1, Global Trade Item Number (GTIN), read 2026-11-29', 'https://www.gs1.org/standards/id-keys/gtin']]
};
})();
