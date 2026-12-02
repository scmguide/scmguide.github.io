/* Major world ports for the home-page map. [name, country, lon, lat, label-anchor, label-dx, label-dy, fact EN, fact BN]
   Locations are approximate and illustrative, not for navigation. */
window.SCM_PORTS = [
 ["Shanghai","China",121.5,31.2,"start",10,16,"One of the world's busiest container ports and China's main deep-sea gateway.","পৃথিবীর ব্যস্ততম কন্টেইনার বন্দরগুলোর একটি এবং চীনের প্রধান গভীরসমুদ্র প্রবেশপথ।"],
 ["Busan","South Korea",129.0,35.1,"start",9,-12,"South Korea's largest port and a major transshipment hub for Northeast Asia.","দক্ষিণ কোরিয়ার বৃহত্তম বন্দর এবং উত্তর-পূর্ব এশিয়ার অন্যতম প্রধান ট্রান্সশিপমেন্ট কেন্দ্র।"],
 ["Tokyo / Yokohama","Japan",139.7,35.4,"start",10,15,"The capital region's twin ports, serving Japan's largest consumer market.","রাজধানী অঞ্চলের যুগল বন্দর, জাপানের বৃহত্তম ভোক্তা বাজারের সেবায়।"],
 ["Qingdao","China",120.3,36.1,"end",-9,-10,"Major north China gateway for containers, ore and crude oil.","কন্টেইনার, আকরিক ও অশোধিত তেলের জন্য উত্তর চীনের প্রধান প্রবেশপথ।"],
 ["Hong Kong","China",114.2,22.3,"start",9,14,"Historic free port and a key gateway to the Pearl River Delta.","ঐতিহাসিক মুক্ত বন্দর এবং পার্ল রিভার ডেল্টার অন্যতম প্রধান প্রবেশপথ।"],
 ["Kaohsiung","Taiwan",120.3,22.6,"start",9,-11,"Taiwan's main deep-sea container port, on the Taiwan Strait.","তাইওয়ান প্রণালীর পাশে তাইওয়ানের প্রধান গভীরসমুদ্র কন্টেইনার বন্দর।"],
 ["Manila","Philippines",120.9,14.6,"end",-9,14,"The main gateway for imports into the Philippines.","ফিলিপাইনে আমদানির প্রধান প্রবেশপথ।"],
 ["Laem Chabang","Thailand",100.9,13.1,"end",-9,-11,"Thailand's deep-sea port, serving the Bangkok industrial region.","থাইল্যান্ডের গভীরসমুদ্র বন্দর, ব্যাংকক শিল্পাঞ্চলের সেবায়।"],
 ["Singapore","Singapore",103.8,1.3,"start",9,16,"The transshipment hub of Southeast Asia, on the Strait of Malacca.","মালাক্কা প্রণালীর পাশে দক্ষিণ-পূর্ব এশিয়ার ট্রান্সশিপমেন্ট কেন্দ্র।"],
 ["Port Klang","Malaysia",101.4,3.0,"end",-9,-6,"Malaysia's main container gateway, near Kuala Lumpur.","কুয়ালালামপুরের কাছে মালয়েশিয়ার প্রধান কন্টেইনার প্রবেশপথ।"],
 ["Chattogram","Bangladesh",91.8,22.3,"start",9,-10,"Bangladesh's main seaport; nearly all garment exports pass through it.","বাংলাদেশের প্রধান সমুদ্রবন্দর; প্রায় সব তৈরি পোশাক রপ্তানি এখান দিয়ে যায়।"],
 ["Colombo","Sri Lanka",79.85,6.95,"end",-7,14,"Sri Lanka's hub and a key transshipment stop on the Asia-Europe lane.","শ্রীলঙ্কার কেন্দ্রীয় বন্দর এবং এশিয়া-ইউরোপ পথের গুরুত্বপূর্ণ ট্রান্সশিপমেন্ট স্টপ।"],
 ["Nhava Sheva","India",72.95,18.95,"end",-9,20,"One of India's largest container ports, across the harbour from Mumbai.","মুম্বাই বন্দরের ওপারে ভারতের বৃহত্তম কন্টেইনার বন্দরগুলোর একটি।"],
 ["Mundra","India",69.7,22.7,"start",9,-11,"Major private port on India's north-west coast.","ভারতের উত্তর-পশ্চিম উপকূলের প্রধান বেসরকারি বন্দর।"],
 ["Karachi","Pakistan",67.0,24.8,"end",-9,16,"Pakistan's main seaport, handling most of its overseas trade.","পাকিস্তানের প্রধান সমুদ্রবন্দর, দেশটির বেশিরভাগ বৈদেশিক বাণিজ্য এখান দিয়ে।"],
 ["Jebel Ali","UAE",55.0,25.0,"end",-9,-11,"The Gulf's main container hub, serving Dubai and the wider region.","উপসাগরীয় অঞ্চলের প্রধান কন্টেইনার কেন্দ্র, দুবাই ও আশেপাশের অঞ্চলের সেবায়।"],
 ["Port Said","Egypt",32.3,31.3,"end",-9,14,"The northern entrance to the Suez Canal, linking Asia and Europe.","এশিয়া ও ইউরোপের সংযোগকারী সুয়েজ খালের উত্তর প্রবেশপথ।"],
 ["Piraeus","Greece",23.6,37.9,"start",11,-12,"Greece's main port and a growing container gateway into Europe.","গ্রিসের প্রধান বন্দর এবং ইউরোপে ক্রমবর্ধমান কন্টেইনার প্রবেশপথ।"],
 ["Genoa","Italy",8.9,44.4,"end",-10,-15,"Northern Italy's main port, close to Milan's industrial region.","মিলানের শিল্পাঞ্চলের কাছে উত্তর ইতালির প্রধান বন্দর।"],
 ["Tanger Med","Morocco",-5.5,35.9,"end",-9,-11,"Morocco's hub on the Strait of Gibraltar, linking Africa and Europe.","জিব্রাল্টার প্রণালীতে মরক্কোর কেন্দ্রীয় বন্দর, আফ্রিকা ও ইউরোপের সংযোগস্থল।"],
 ["Rotterdam","Netherlands",4.1,51.9,"start",7,-9,"Europe's main seaport and gateway to the Rhine industrial region.","ইউরোপের প্রধান সমুদ্রবন্দর এবং রাইন শিল্পাঞ্চলের প্রবেশপথ।"],
 ["Hamburg","Germany",10.0,53.5,"start",9,12,"Germany's main seaport, on the River Elbe.","এলবে নদীর তীরে জার্মানির প্রধান সমুদ্রবন্দর।"],
 ["New York / New Jersey","USA",-74.0,40.7,"start",9,-9,"The main container gateway for the US east coast.","যুক্তরাষ্ট্রের পূর্ব উপকূলের প্রধান কন্টেইনার প্রবেশপথ।"],
 ["Savannah","USA",-81.1,32.1,"start",9,13,"A fast-growing container port on the US east coast.","যুক্তরাষ্ট্রের পূর্ব উপকূলের দ্রুত ক্রমবর্ধমান কন্টেইনার বন্দর।"],
 ["Los Angeles / Long Beach","USA",-118.2,33.7,"end",-9,-9,"Twin ports that handle most US imports from Asia.","এশিয়া থেকে যুক্তরাষ্ট্রের বেশিরভাগ আমদানি সামলানো যুগল বন্দর।"],
 ["Vancouver","Canada",-123.1,49.3,"start",9,-11,"Canada's main Pacific gateway.","প্রশান্ত মহাসাগরে কানাডার প্রধান প্রবেশপথ।"],
 ["Balboa / Colon","Panama",-79.5,8.9,"start",9,14,"The Pacific and Atlantic entrances of the Panama Canal.","পানামা খালের প্রশান্ত ও আটলান্টিক প্রবেশপথ।"],
 ["Santos","Brazil",-46.3,-23.95,"start",9,5,"Brazil's main port, serving the Sao Paulo region.","সাও পাওলো অঞ্চলের সেবায় ব্রাজিলের প্রধান বন্দর।"],
 ["Durban","South Africa",31.0,-29.9,"start",9,5,"Southern Africa's main container port.","দক্ষিণ আফ্রিকার প্রধান কন্টেইনার বন্দর।"],
 ["Mombasa","Kenya",39.7,-4.05,"start",9,-12,"East Africa's main gateway, serving Kenya and its neighbours.","কেনিয়া ও প্রতিবেশী দেশগুলোর সেবায় পূর্ব আফ্রিকার প্রধান প্রবেশপথ।"],
 ["Sydney","Australia",151.2,-33.9,"end",-9,-12,"One of Australia's main east coast container ports.","অস্ট্রেলিয়ার পূর্ব উপকূলের অন্যতম প্রধান কন্টেইনার বন্দর।"]
];
/* Stylised trade routes between ports (not actual shipping lanes). Pairs of port names. */
window.SCM_ROUTES = [
 ["Shanghai","Los Angeles / Long Beach"],["Shanghai","Rotterdam"],["Singapore","Rotterdam"],
 ["Busan","Los Angeles / Long Beach"],["Singapore","Jebel Ali"],["Chattogram","Singapore"],
 ["Nhava Sheva","Jebel Ali"],["Santos","Rotterdam"],["New York / New Jersey","Rotterdam"],
 ["Durban","Singapore"]
];
