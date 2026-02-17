
import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { VocabularyDashboard } from './components/VocabularyDashboard';

export type Language = 'en' | 'uz';
export type Category = 'main' | 'writing';

const translations = {
  en: {
    learningPath: "Learning Path",
    basics: "Basics",
    vocabulary: "Vocabulary",
    level1: "LEVEL 1",
    level2: "LEVEL 2",
    presSimple: "Pres Simple",
    presCont: "Pres Cont",
    pastSimple: "Past Simple",
    futureSimple: "Future Simple",
    offlineMode: "OFFLINE MODE (LOCAL STORAGE)",
    search: "Search...",
    categories: "CATEGORIES",
    mainTerms: "Main Terms",
    writingWords: "Writing Words",
    masteryExam: "MASTERY EXAM",
    examDesc: "Test your knowledge! 20 questions, 7 minutes. Each correct answer +5 XP.",
    examBtn: "EXAM",
    bannerTitle: "Vocabulary",
    bannerSubtitle: "Bricks for your sentences.",
    tableHash: "#",
    tableWord: "ENGLISH WORD",
    tableTranslation: "O'ZBEKCHA TARJIMA",
    tableType: "TYPE",
    tableAction: "ACTION"
  },
  uz: {
    learningPath: "O'quv Yo'li",
    basics: "Asoslar",
    vocabulary: "Lug'at",
    level1: "DARAJA 1",
    level2: "DARAJA 2",
    presSimple: "Pres Simple",
    presCont: "Pres Cont",
    pastSimple: "Past Simple",
    futureSimple: "Future Simple",
    offlineMode: "OFFLINE MODE (LOCAL STORAGE)",
    search: "Qidirish...",
    categories: "KATEGORIYALAR",
    mainTerms: "Asosiy terminlar",
    writingWords: "Writing so'zlar",
    masteryExam: "MASTERY EXAM",
    examDesc: "Bilimingizni tekshiring! 20 ta savol, 7 daqiqa. Har bir to'g'ri javob +5 XP.",
    examBtn: "EXAM",
    bannerTitle: "Lug'at",
    bannerSubtitle: "Gaplaringiz uchun g'ishtlar.",
    tableHash: "#",
    tableWord: "ENGLISH WORD",
    tableTranslation: "O'ZBEKCHA TARJIMA",
    tableType: "TYPE",
    tableAction: "ACTION"
  }
};

const MAIN_VOCAB = [
  { id: 1, word: "Fundamental", translation: "Asosiy, tub", type: "ADJECTIVE", imgTag: "foundation,structure" },
  { id: 2, word: "Consequence", translation: "Oqibat, natija", type: "NOUN", imgTag: "domino,effect" },
  { id: 3, word: "Persuade", translation: "Ishontirmoq, ko'ndirmoq", type: "VERB", imgTag: "negotiation,talk" },
  { id: 4, word: "Significant", translation: "Muhim, ahamiyatli", type: "ADJECTIVE", imgTag: "success,increase" },
  { id: 5, word: "Inherent", translation: "Xos, ajralmas", type: "ADJECTIVE", imgTag: "dna,nature" },
  { id: 6, word: "Elaborate", translation: "Mukammal ishlangan", type: "VERB", imgTag: "detail,craft" },
];

const WRITING_VOCAB = [
  // --- BATCH 1 (38 ITEMS) ---
  { id: 101, word: "To educate", translation: "Ta'lim bermoq", type: "VERB", imgTag: "uzbekistan,teacher,classroom" },
  { id: 102, word: "Compulsory education", translation: "Majburiy ta'lim", type: "NOUN", imgTag: "school,uniform" },
  { id: 103, word: "Preschool education", translation: "Maktabgacha ta'lim", type: "NOUN", imgTag: "kindergarten,toys" },
  { id: 104, word: "Higher education", translation: "Oliy ta'lim", type: "NOUN", imgTag: "university,campus" },
  { id: 105, word: "Qualification", translation: "Malaka", type: "NOUN", imgTag: "certificate,achievement" },
  { id: 106, word: "Bachelor's degree", translation: "Bakalavr darajasi", type: "NOUN", imgTag: "graduation,diploma" },
  { id: 107, word: "Master's degree", translation: "Magistratura", type: "NOUN", imgTag: "academic,research" },
  { id: 108, word: "Doctorate (PhD)", translation: "Doktorantura", type: "NOUN", imgTag: "scientist,lab" },
  { id: 109, word: "Principal", translation: "Maktab direktori", type: "NOUN", imgTag: "director,office" },
  { id: 110, word: "Tutor", translation: "Repetitor", type: "NOUN", imgTag: "private,lesson,teacher" },
  { id: 111, word: "Mature student", translation: "Yoshi katta talaba", type: "NOUN", imgTag: "adult,student" },
  { id: 112, word: "Graduate", translation: "Bitiruvchi", type: "NOUN", imgTag: "student,celebration" },
  { id: 113, word: "Curriculum", translation: "Dars jadvali", type: "NOUN", imgTag: "textbooks,syllabus" },
  { id: 114, word: "Humanities", translation: "Gumanitar fanlar", type: "NOUN", imgTag: "history,art,museum" },
  { id: 115, word: "To play truant", translation: "Besabab dars qoldirmoq", type: "VERB", imgTag: "escaping,street" },
  { id: 116, word: "To skip classes", translation: "Darslardan qochmoq", type: "VERB", imgTag: "absent,chair" },
  { id: 117, word: "Bookworm", translation: "Kitobsevar", type: "NOUN", imgTag: "library,reading" },
  { id: 118, word: "Rote learning", translation: "Yodaki yodlamoq", type: "NOUN", imgTag: "repetition,memory" },
  { id: 119, word: "Literacy rate", translation: "Savodxonlik darajasi", type: "NOUN", imgTag: "writing,global" },
  { id: 120, word: "Literate", translation: "Savodli", type: "ADJECTIVE", imgTag: "knowledge,books" },
  { id: 121, word: "Extra-curricular activities", translation: "Qo'shimcha mashg'ulotlar", type: "NOUN", imgTag: "football,music" },
  { id: 122, word: "Discipline", translation: "Intizom", type: "NOUN", imgTag: "military,order" },
  { id: 123, word: "Dormitory", translation: "Yotoqxona", type: "NOUN", imgTag: "hostel,bed" },
  { id: 124, word: "Assignment", translation: "Topshiriq", type: "NOUN", imgTag: "essay,writing" },
  { id: 125, word: "Distance learning", translation: "Masofaviy ta'lim", type: "NOUN", imgTag: "webinar,laptop" },
  { id: 126, word: "To take an exam", translation: "Imtihon topshirmoq", type: "VERB", imgTag: "exam,pencil" },
  { id: 127, word: "Tuition fee", translation: "Kontrakt to'lovi", type: "NOUN", imgTag: "money,bank" },
  { id: 128, word: "Student loan", translation: "Ta'lim krediti", type: "NOUN", imgTag: "finance,education" },
  { id: 129, word: "Internship", translation: "Amaliyot", type: "NOUN", imgTag: "office,intern" },
  { id: 130, word: "Work through university", translation: "Ham o'qib ham ishlamoq", type: "VERB", imgTag: "part-time,job" },
  { id: 131, word: "Fall behind", translation: "O'qishda orqada qolmoq", type: "VERB", imgTag: "slow,progress" },
  { id: 132, word: "Learn by heart", translation: "Yodlamoq", type: "VERB", imgTag: "memory,mind" },
  { id: 133, word: "Gap year", translation: "Akademik ta'til", type: "NOUN", imgTag: "backpack,travel" },
  { id: 134, word: "Drop out", translation: "O'qishni tashlamoq", type: "VERB", imgTag: "quitting,school" },
  { id: 135, word: "Well-educated", translation: "Yaxshi ta'lim olgan", type: "ADJECTIVE", imgTag: "intellectual,glasses" },
  { id: 136, word: "Revise", translation: "Takrorlamoq", type: "VERB", imgTag: "review,studying" },
  { id: 137, word: "Pass with flying colours", translation: "A'lo baho bilan o'tmoq", type: "VERB", imgTag: "celebration,a-grade" },
  { id: 138, word: "Retake an exam", translation: "Qayta topshirmoq", type: "VERB", imgTag: "test,retry" },

  // --- BATCH 2 (33 ITEMS) ---
  { id: 201, word: "To be born and raised/bred in", translation: "Tug'ilib katta bo'lmoq", type: "VERB", imgTag: "childhood,home,house" },
  { id: 202, word: "To be located/situated in", translation: "da joylashmoq", type: "VERB", imgTag: "map,marker,location" },
  { id: 203, word: "In the southern/northern part of the country", translation: "Davlatning janubiy/shimoliy qismida", type: "PHRASE", imgTag: "compass,country,map" },
  { id: 204, word: "Coastal city", translation: "Qirg'oq shahar", type: "NOUN", imgTag: "coast,beach,shoreline" },
  { id: 205, word: "Commercial center", translation: "Tijoriy markaz", type: "NOUN", imgTag: "shopping,center,business" },
  { id: 206, word: "Suburbs/outskirts", translation: "Shahar tashqarisi", type: "NOUN", imgTag: "suburb,residential,quiet" },
  { id: 207, word: "Residential area", translation: "Turar joy", type: "NOUN", imgTag: "apartment,houses,living" },
  { id: 208, word: "City center/inner city", translation: "Shahar markazi", type: "NOUN", imgTag: "downtown,city,skyscrapers" },
  { id: 209, word: "To be famous for/renown for", translation: "bilan mashhur", type: "VERB", imgTag: "famous,star,celebrity" },
  { id: 210, word: "Good atmosphere", translation: "Yaxshi atmosfera", type: "NOUN", imgTag: "cozy,ambiance,cafe" },
  { id: 211, word: "Colourful/vibrant city", translation: "Rangdor/zavqli shahar", type: "NOUN", imgTag: "vibrant,neon,culture" },
  { id: 212, word: "Well-developed", translation: "Yaxshi rivojlangan", type: "ADJECTIVE", imgTag: "modern,urban,growth" },
  { id: 213, word: "Good infrastructure", translation: "Yaxshi infrastruktura", type: "NOUN", imgTag: "highway,bridge,modern" },
  { id: 214, word: "Good facilities", translation: "Yaxshi qulayliklar", type: "NOUN", imgTag: "amenities,gym,pool" },
  { id: 215, word: "Lively markets/bars/restaurants", translation: "Jo'shqin bozorlar/barlar/restorantlar", type: "NOUN", imgTag: "market,lively,crowd" },
  { id: 216, word: "Great nightlife", translation: "Ajoyib tungi hayot", type: "NOUN", imgTag: "nightlife,party,club" },
  { id: 217, word: "Friendly neighbours", translation: "Do'stona qo'shnilar", type: "NOUN", imgTag: "neighbors,friends,smile" },
  { id: 218, word: "Traffic congestion", translation: "Mashinalar tirbandligi", type: "NOUN", imgTag: "traffic,jam,cars" },
  { id: 219, word: "Air pollution", translation: "Havo ifloslanishi", type: "NOUN", imgTag: "smog,pollution,smoke" },
  { id: 220, word: "To be densely populated/overcrowded", translation: "Aholi zich joylashgan", type: "VERB", imgTag: "crowded,people,street" },
  { id: 221, word: "Touristic", translation: "Touristic", type: "ADJECTIVE", imgTag: "tourist,monument,travel" },
  { id: 222, word: "Bustling", translation: "Gavjum, jo'shqin (bustling place/city)", type: "ADJECTIVE", imgTag: "busy,metropolis,energy" },
  { id: 223, word: "Hectic", translation: "Juda band (hectic lifestyle)", type: "ADJECTIVE", imgTag: "busy,running,fast" },
  { id: 224, word: "Contemporary", translation: "Zamonaviy", type: "ADJECTIVE", imgTag: "modern,minimalist,art" },
  { id: 225, word: "Sprawling", translation: "Keng hududga cho'zilgan (sprawling city)", type: "ADJECTIVE", imgTag: "sprawl,vast,cityscape" },
  { id: 226, word: "Orchard", translation: "Mevazor", type: "NOUN", imgTag: "orchard,fruit,trees" },
  { id: 227, word: "Picturesque", translation: "Chiroyli (picturesque place)", type: "ADJECTIVE", imgTag: "beautiful,view,scenic" },
  { id: 228, word: "High-rise", translation: "Ko'p qavatli", type: "ADJECTIVE", imgTag: "high-rise,skyscraper,building" },
  { id: 229, word: "Close-knit", translation: "Ahil", type: "ADJECTIVE", imgTag: "community,bond,family" },
  { id: 230, word: "Upmarket", translation: "Yuqori tabaqa insonlar uchun mo'ljallangan", type: "ADJECTIVE", imgTag: "luxury,exclusive,boutique" },
  { id: 231, word: "Out-of-town", translation: "Shahar tashqarisidagi", type: "ADJECTIVE", imgTag: "road,countryside,drive" },
  { id: 232, word: "Pop-up shop", translation: "Yarmarka, vaqtinchalik do'konlar", type: "NOUN", imgTag: "booth,temporary,market" },
  { id: 233, word: "Rural", translation: "Qishloqqa oid (rural area - qishloq joy)", type: "ADJECTIVE", imgTag: "farm,rural,greenery" },

  // --- BATCH 3 (41 ITEMS) ---
  { id: 301, word: "Property", translation: "Mulk", type: "NOUN", imgTag: "realestate,property" },
  { id: 302, word: "Single-storey", translation: "Bir qavatli", type: "ADJECTIVE", imgTag: "house,bungalow" },
  { id: 303, word: "Two-storey", translation: "Ikki qavatli", type: "ADJECTIVE", imgTag: "house,2-story" },
  { id: 304, word: "Flat/apartment", translation: "Ko'p qavatli xonadon", type: "NOUN", imgTag: "apartment,flat" },
  { id: 305, word: "Fully-furnished flat / apartment", translation: "To'liq jihozlangan kvartira", type: "NOUN", imgTag: "interior,furnished" },
  { id: 306, word: "Block of flats / tower block", translation: "Ko'p qavatli kvartira", type: "NOUN", imgTag: "building,residential" },
  { id: 307, word: "Penthouse", translation: "Bino tepasidagi qimmat uy", type: "NOUN", imgTag: "luxury,penthouse" },
  { id: 308, word: "Mansion", translation: "Hashamatli uy, koshona", type: "NOUN", imgTag: "mansion,villa" },
  { id: 309, word: "Downtown", translation: "Shahar markazi", type: "NOUN", imgTag: "downtown,city" },
  { id: 310, word: "Housing estate", translation: "Bir nechta bir xildagi uylar kvartali", type: "NOUN", imgTag: "housing,estate,suburb" },
  { id: 311, word: "To be within walking distance", translation: "Yaqinda joylashgan", type: "PHRASE", imgTag: "walking,distance,map" },
  { id: 312, word: "Dining room", translation: "Ovqatlanadigan xona", type: "NOUN", imgTag: "dining,table,room" },
  { id: 313, word: "Hall / hallway", translation: "Koridor", type: "NOUN", imgTag: "hallway,corridor" },
  { id: 314, word: "Basement / cellar", translation: "Yerto'la", type: "NOUN", imgTag: "basement,underground" },
  { id: 315, word: "Attic / loft", translation: "Boloxona", type: "NOUN", imgTag: "attic,roof" },
  { id: 316, word: "Balcony", translation: "Balkon", type: "NOUN", imgTag: "balcony,view" },
  { id: 317, word: "To rent out / let out", translation: "Uyini ijaraga bermoq", type: "VERB", imgTag: "rent,house,keys" },
  { id: 318, word: "Landlord / landlady", translation: "Ijara beruvchi", type: "NOUN", imgTag: "landlord,keys" },
  { id: 319, word: "Tenant", translation: "Ijarada turuvchi odam", type: "NOUN", imgTag: "tenant,apartment" },
  { id: 320, word: "Evict", translation: "Uydan haydab chiqarmoq", type: "VERB", imgTag: "eviction,boxes" },
  { id: 321, word: "Estate agent (UK) / real estate agent (US)", translation: "Makler", type: "NOUN", imgTag: "realtor,agent" },
  { id: 322, word: "Mortgage", translation: "Ipoteka krediti", type: "NOUN", imgTag: "mortgage,finance" },
  { id: 323, word: "(all the) mod cons", translation: "Barcha uy jihozlari (gaz, muzlatkich, pech va hokazolar)", type: "NOUN", imgTag: "appliances,modern" },
  { id: 324, word: "Fitted kitchen", translation: "To'liq jihozlangan oshxona", type: "NOUN", imgTag: "kitchen,modern" },
  { id: 325, word: "Utilities", translation: "Kommunal taminotlar/xizmatlar (gaz, elektr, svet)", type: "NOUN", imgTag: "utilities,bill" },
  { id: 326, word: "Spacious", translation: "Keng", type: "ADJECTIVE", imgTag: "spacious,room" },
  { id: 327, word: "Cosy", translation: "Shinam", type: "ADJECTIVE", imgTag: "cozy,fireplace" },
  { id: 328, word: "Elevator (US) / lift (UK)", translation: "Lift", type: "NOUN", imgTag: "elevator,lift" },
  { id: 329, word: "Lawn", translation: "Gazon", type: "NOUN", imgTag: "lawn,grass" },
  { id: 330, word: "Terrace / patio", translation: "Ayvon, peshayvon", type: "NOUN", imgTag: "terrace,patio" },
  { id: 331, word: "Fence", translation: "To'siq", type: "NOUN", imgTag: "fence,garden" },
  { id: 332, word: "To redecorate", translation: "Qayta dekoratsiyalamoq", type: "VERB", imgTag: "painting,decor" },
  { id: 333, word: "To renovate", translation: "Remont qilmoq", type: "VERB", imgTag: "renovation,tools" },
  { id: 334, word: "To do up a property", translation: "Eski uyni tamirlamoq", type: "VERB", imgTag: "repair,house" },
  { id: 335, word: "To paper the walls", translation: "Devorga gulqog'oz yopishtirmoq (oboylamoq)", type: "VERB", imgTag: "wallpaper,worker" },
  { id: 336, word: "Dream home", translation: "Orzudagi uy", type: "NOUN", imgTag: "dream-house,luxury" },
  { id: 337, word: "House-warming party", translation: "Uy bazmi (yangi uy qurilganda)", type: "NOUN", imgTag: "party,housewarming" },
  { id: 338, word: "To move in/out", translation: "Ko'chib kirmoq/chiqmoq", type: "VERB", imgTag: "moving,boxes" },
  { id: 339, word: "Downsize", translation: "Kichikroq uyga ko'chmoq", type: "VERB", imgTag: "packing,small-house" },
  { id: 340, word: "To feel homesick", translation: "Uyni sog'inmoq", type: "VERB", imgTag: "homesick,sad" },
  { id: 341, word: "There's no place like home", translation: "O'z uying o'lan to'shaging", type: "PHRASE", imgTag: "home,cozy,livingroom" },

  // --- BATCH 4 (31 ITEMS) ---
  { id: 401, word: "Spare time", translation: "Bo'sh vaqt", type: "NOUN", imgTag: "relaxing,beach,lounge" },
  { id: 402, word: "Unwind", translation: "Zavqlanmoq, rohat olmoq", type: "VERB", imgTag: "relax,spa,calm" },
  { id: 403, word: "To blow off steam", translation: "Xordiq chiqarmoq", type: "VERB", imgTag: "running,boxing,energy" },
  { id: 404, word: "Can't get enough of ...", translation: "... dan to'ymaslik (biror mashg'ulotni judayam yoqtirmoq)", type: "PHRASE", imgTag: "obsessed,hobby,love" },
  { id: 405, word: "To take up a hobby", translation: "Yangi hobbini boshlamoq", type: "VERB", imgTag: "painting,guitar,start" },
  { id: 406, word: "To be passionate about/ keen on", translation: "ga judayam qiziqmoq", type: "VERB", imgTag: "passion,heart,hobby" },
  { id: 407, word: "Pastime", translation: "Bo'sh vaqt mashg'uloti", type: "NOUN", imgTag: "leisure,reading,chess" },
  { id: 408, word: "Work out", translation: "Shug'ullanmoq, mashq qilmoq", type: "VERB", imgTag: "gym,fitness,weights" },
  { id: 409, word: "To relieve stress", translation: "Stresni chiqarmoq", type: "VERB", imgTag: "yoga,meditation,peace" },
  { id: 410, word: "Get into nature", translation: "Tabiat qo'yniga chiqmoq", type: "VERB", imgTag: "forest,hiking,mountain" },
  { id: 411, word: "Hang out", translation: "Sayr qilmoq (shunchaki maqsadsiz)", type: "VERB", imgTag: "friends,mall,walking" },
  { id: 412, word: "Catch up with friends", translation: "Do'stlar bilan uchrashmoq", type: "VERB", imgTag: "coffee,chatting,friends" },
  { id: 413, word: "Uplifting", translation: "Kayfiyatni ko'taruvchi", type: "ADJECTIVE", imgTag: "happy,smile,music" },
  { id: 414, word: "Adrenaline pumping", translation: "Adrenalin beruvchi", type: "ADJECTIVE", imgTag: "skydiving,race,extreme" },
  { id: 415, word: "Energizing", translation: "Shijoatli, quvvatli", type: "ADJECTIVE", imgTag: "energy,drink,running" },
  { id: 416, word: "Music/arts/computer buff", translation: "Musiqa/san'at/kompyuter bilimdoni", type: "NOUN", imgTag: "expert,geek,artist" },
  { id: 417, word: "Surf the net", translation: "Internetda o'tirmoq", type: "VERB", imgTag: "internet,laptop,browsing" },
  { id: 418, word: "Cinemagoer/movie buff", translation: "Kino ixlosmandi", type: "NOUN", imgTag: "cinema,movie,popcorn" },
  { id: 419, word: "Fight boredom", translation: "Zerikishga qarshi kurashmoq", type: "VERB", imgTag: "gaming,reading,fun" },
  { id: 420, word: "Distract", translation: "Chalg'itmoq", type: "VERB", imgTag: "distraction,phone,music" },
  { id: 421, word: "Calming/therapeutic", translation: "Tinchlantiruvchi", type: "ADJECTIVE", imgTag: "spa,water,therapy" },
  { id: 422, word: "(on my) Bucket list", translation: "O'lguncha bajarishni xohlagan ishlar ro'yxati", type: "NOUN", imgTag: "dreams,travel,list" },
  { id: 423, word: "Socialize", translation: "Odamlarga qo'shilmoq, odamlar bilan gaplashmoq", type: "VERB", imgTag: "party,social,group" },
  { id: 424, word: "Back then", translation: "Avvallari, o'tmishda", type: "PHRASE", imgTag: "old,history,retro" },
  { id: 425, word: "Out-of-the-box thinking", translation: "Noodatiy fikrlash", type: "NOUN", imgTag: "creative,idea,lightbulb" },
  { id: 426, word: "Set aside some time", translation: "Biroz vaqt ajratmoq", type: "VERB", imgTag: "clock,schedule,calendar" },
  { id: 427, word: "To have a stroll", translation: "Sayr qilmoq, aylanmoq", type: "VERB", imgTag: "walking,park,nature" },
  { id: 428, word: "Meet up with friends", translation: "Do'stlar bilan uchrashmoq", type: "VERB", imgTag: "cafe,meeting,friends" },
  { id: 429, word: "Let my hair down", translation: "Dam olmoq, hordiq chiqarmoq", type: "VERB", imgTag: "dancing,freedom,relax" },
  { id: 430, word: "Jogging", translation: "Yugurish", type: "NOUN", imgTag: "jogging,runner,morning" },
  { id: 431, word: "Beekeeping", translation: "Asalarichilik", type: "NOUN", imgTag: "bee,honey,beekeeper" },

  // --- BATCH 5 (40 ITEMS) ---
  { id: 501, word: "Broad-minded", translation: "Keng fikrli", type: "ADJECTIVE", imgTag: "open-mind,flexible" },
  { id: 502, word: "Easy-going", translation: "Yuragi keng (tez asabiylashmaydigan)", type: "ADJECTIVE", imgTag: "relaxed,chill" },
  { id: 503, word: "Extrovert", translation: "Chiqishuvchan, kirishuvchan", type: "NOUN", imgTag: "social,outgoing" },
  { id: 504, word: "Fair-minded", translation: "Adolatli, xolis", type: "ADJECTIVE", imgTag: "justice,balanced" },
  { id: 505, word: "Fun-loving", translation: "Xushchaqchaq", type: "ADJECTIVE", imgTag: "playful,fun" },
  { id: 506, word: "Good company", translation: "Yaxshi xamroh", type: "NOUN", imgTag: "friendship,together" },
  { id: 507, word: "Have a sense of humour", translation: "Hazilkash", type: "VERB", imgTag: "laughing,humor" },
  { id: 508, word: "Introvert", translation: "Odamovi, kamgap", type: "NOUN", imgTag: "quiet,solitude" },
  { id: 509, word: "Laid-back", translation: "Yuragi keng", type: "ADJECTIVE", imgTag: "lounging,calm" },
  { id: 510, word: "To lose one's temper", translation: "Tez jahli chiqmoq", type: "VERB", imgTag: "angry,furious" },
  { id: 511, word: "Narrow-minded", translation: "Tor fikrlovchi", type: "ADJECTIVE", imgTag: "closed-mind,judgmental" },
  { id: 512, word: "Painfully shy", translation: "Judayam uyatchang", type: "ADJECTIVE", imgTag: "shy,blushing" },
  { id: 513, word: "To put others first", translation: "Boshqalarni o'ylamoq", type: "VERB", imgTag: "kindness,helping" },
  { id: 514, word: "Quick-tempered", translation: "Qiziqqon", type: "ADJECTIVE", imgTag: "impulsive,mood" },
  { id: 515, word: "Reserved", translation: "Uyatchang", type: "ADJECTIVE", imgTag: "quiet,reserved" },
  { id: 516, word: "Self-assured", translation: "O'ziga ishonchi baland", type: "ADJECTIVE", imgTag: "confidence,proud" },
  { id: 517, word: "Self-centred", translation: "Xudbin", type: "ADJECTIVE", imgTag: "selfish,mirror" },
  { id: 518, word: "Self-confident", translation: "O'ziga ishonadigan", type: "ADJECTIVE", imgTag: "hero,confident" },
  { id: 519, word: "Self-effacing", translation: "Oddiy, sipo (etibor tortmay chetda yuradi)", type: "ADJECTIVE", imgTag: "humble,modest" },
  { id: 520, word: "To take after / resemble", translation: "O'xshamoq", type: "VERB", imgTag: "parent,child,resemble" },
  { id: 521, word: "Thick-skinned", translation: "Terisi qalin", type: "ADJECTIVE", imgTag: "tough,resilient" },
  { id: 522, word: "Trustworthy", translation: "Ishonchli, ishonsa bo'ladigan", type: "ADJECTIVE", imgTag: "trust,handshake" },
  { id: 523, word: "Two-faced/hypocritical", translation: "Ikkiyuzlamachi, munofiq", type: "ADJECTIVE", imgTag: "mask,deception" },
  { id: 524, word: "Supportive", translation: "G'amxo'r, dalda beradigan", type: "ADJECTIVE", imgTag: "support,hugging" },
  { id: 525, word: "Cheerful", translation: "Quvnoq", type: "ADJECTIVE", imgTag: "joyful,smiling" },
  { id: 526, word: "Stingy, mean", translation: "Xasis", type: "ADJECTIVE", imgTag: "greedy,money" },
  { id: 527, word: "Overweight/chubby", translation: "Semiz, lo'ppia", type: "ADJECTIVE", imgTag: "chubby,body" },
  { id: 528, word: "Brunette", translation: "Qorasoch", type: "ADJECTIVE", imgTag: "brunette,hair" },
  { id: 529, word: "Curly", translation: "Jingalak", type: "ADJECTIVE", imgTag: "curly,hair" },
  { id: 530, word: "Moody", translation: "Injiq", type: "ADJECTIVE", imgTag: "grumpy,moody" },
  { id: 531, word: "Courteous/polite", translation: "Odobli", type: "ADJECTIVE", imgTag: "polite,gentleman" },
  { id: 532, word: "Night owl", translation: "Kechasi kech uxlaydigan odam", type: "NOUN", imgTag: "owl,night,laptop" },
  { id: 533, word: "Early bird", translation: "Ertalab erta turadigan odam", type: "NOUN", imgTag: "sunrise,morning,coffee" },
  { id: 534, word: "Look young for your age", translation: "Yoshiga nisbatan yosh ko'rinmoq", type: "VERB", imgTag: "youthful,skin" },
  { id: 535, word: "Bear a striking resemblance to", translation: "ga judayam o'xshamoq", type: "VERB", imgTag: "twin,look-alike" },
  { id: 536, word: "Good-looking", translation: "Chiroyli, xushro'y", type: "ADJECTIVE", imgTag: "beautiful,handsome" },
  { id: 537, word: "Well-built", translation: "Baquvvat", type: "ADJECTIVE", imgTag: "muscular,strong" },
  { id: 538, word: "Blonde hair", translation: "Sariq soch", type: "ADJECTIVE", imgTag: "blonde,hair" },
  { id: 539, word: "Charismatic/attractive", translation: "Jozibali", type: "ADJECTIVE", imgTag: "charismatic,charming" },
  { id: 540, word: "(low, high) self-esteem", translation: "O'ziga bo'lgan hurmat", type: "NOUN", imgTag: "self-esteem,mirror" },

  // --- BATCH 6 (42 ITEMS) ---
  { id: 601, word: "Nuclear family", translation: "Kichik oila (faqat ota-ona va bolalar bor oila)", type: "NOUN", imgTag: "nuclear-family,parents,children" },
  { id: 602, word: "Extended family", translation: "Katta oila (bobo-buvi, amakilar ham bor oila)", type: "NOUN", imgTag: "extended-family,grandparents,relatives" },
  { id: 603, word: "Dysfunctional family", translation: "Og'ir oila (namunasiz)", type: "NOUN", imgTag: "family-argument,unhappy" },
  { id: 604, word: "Relative/kin", translation: "Qarindosh", type: "NOUN", imgTag: "relatives,family-tree" },
  { id: 605, word: "Distant relative", translation: "Uzoq qarindosh", type: "NOUN", imgTag: "cousins,reunion" },
  { id: 606, word: "Descendant", translation: "Davomchi, avlod", type: "NOUN", imgTag: "baby,offspring" },
  { id: 607, word: "Ancestor", translation: "Ajdod", type: "NOUN", imgTag: "ancestors,old-photos" },
  { id: 608, word: "Household", translation: "Xo'jalik, oila xonadon", type: "NOUN", imgTag: "house,home,daily-life" },
  { id: 609, word: "Spouse", translation: "Turmush o'rtoq", type: "NOUN", imgTag: "couple,husband,wife" },
  { id: 610, word: "Sibling", translation: "Aka,uka,opa yoki singil", type: "NOUN", imgTag: "brothers,sisters" },
  { id: 611, word: "Identical twins", translation: "O'xshash egizaklar", type: "NOUN", imgTag: "twins,look-alike" },
  { id: 612, word: "An only child", translation: "Yolg'iz farzand", type: "NOUN", imgTag: "child,alone,playing" },
  { id: 613, word: "Mother-in-law", translation: "Qaynona", type: "NOUN", imgTag: "mother-in-law,senior" },
  { id: 614, word: "Father-in-law", translation: "Qaynota", type: "NOUN", imgTag: "father-in-law,senior" },
  { id: 615, word: "Son-in-law", translation: "Kuyov (o'zingizning)", type: "NOUN", imgTag: "son-in-law,wedding" },
  { id: 616, word: "Daughter-in-law", translation: "Kelin (o'zingizning)", type: "NOUN", imgTag: "daughter-in-law,wedding" },
  { id: 617, word: "Brother-in-law", translation: "Pochcha", type: "NOUN", imgTag: "brother-in-law,relative" },
  { id: 618, word: "Sister-in-law", translation: "Yanga", type: "NOUN", imgTag: "sister-in-law,relative" },
  { id: 619, word: "Step", translation: "O'gay", type: "ADJECTIVE", imgTag: "step-family,blended" },
  { id: 620, word: "Stepmother", translation: "O'gay ona", type: "NOUN", imgTag: "stepmother,family" },
  { id: 621, word: "To start a family", translation: "Oila qurmoq", type: "VERB", imgTag: "wedding,pregnant" },
  { id: 622, word: "To give birth", translation: "Bola tug'moq", type: "VERB", imgTag: "newborn,hospital" },
  { id: 623, word: "Offspring", translation: "Bola, farzand", type: "NOUN", imgTag: "children,kids" },
  { id: 624, word: "To bring up (a child)", translation: "Ulg'aytirmoq, o'stirmoq", type: "VERB", imgTag: "raising-child,parenting" },
  { id: 625, word: "Upbringing", translation: "Tarbiya", type: "NOUN", imgTag: "education,manners" },
  { id: 626, word: "Breadwinner", translation: "Oila boquvchi", type: "NOUN", imgTag: "work,income,family-support" },
  { id: 627, word: "To adopt a child", translation: "Bola asrab olmoq", type: "VERB", imgTag: "adoption,happy-family" },
  { id: 628, word: "To foster", translation: "Otaliqqa olmoq, qaramog'iga olmoq", type: "VERB", imgTag: "foster-care,helping" },
  { id: 629, word: "Overprotective parents", translation: "Bolasini o'ta himoya qiladigan ota-onalar", type: "NOUN", imgTag: "helicopter-parents,safety" },
  { id: 630, word: "Spoilt child", translation: "Tarbiyasi buzilgan, taltayib ketgan farzand", type: "NOUN", imgTag: "spoiled-brat,toys" },
  { id: 631, word: "Single parent", translation: "Yolg'iz ota yoki ona", type: "NOUN", imgTag: "single-mother,single-father" },
  { id: 632, word: "Strict", translation: "Qattiqqo'l", type: "ADJECTIVE", imgTag: "strict-parent,discipline" },
  { id: 633, word: "Generation gap", translation: "Avlodlar o'rtasidagi farq", type: "NOUN", imgTag: "old-young,clash" },
  { id: 634, word: "Hereditary", translation: "Irsiy, avloddan avlodga o'tuvchi", type: "ADJECTIVE", imgTag: "genetics,dna,family-trait" },
  { id: 635, word: "Family gathering / family get-together", translation: "Oilaviy yig'in", type: "NOUN", imgTag: "family-dinner,celebration" },
  { id: 636, word: "Close-knit family", translation: "Ahil oila", type: "NOUN", imgTag: "hugging,united-family" },
  { id: 637, word: "Widow/widower", translation: "Beva ayol/erkak", type: "NOUN", imgTag: "sadness,bereavement" },
  { id: 638, word: "Get on with / get along with", translation: "Yaxshi chiqishmoq", type: "VERB", imgTag: "friends,laughing" },
  { id: 639, word: "To fall out with / to have a falling out", translation: "Arazlashmoq, urishib qolmoq", type: "VERB", imgTag: "argument,conflict" },
  { id: 640, word: "Spitting image", translation: "Quyib qo'ygan nusxasi", type: "NOUN", imgTag: "father-son,identical" },
  { id: 641, word: "To follow in someone's footsteps", translation: "Birovning izidan yurmoq", type: "VERB", imgTag: "father-son-career,legacy" },
  { id: 642, word: "Black sheep (of the family)", translation: "Oilaga isnod olib kelgan oila azosi", type: "NOUN", imgTag: "outsider,different" },

  // --- BATCH 7 (30 ITEMS) ---
  { id: 701, word: "Keep in touch with friends", translation: "do'stlar aloqada bo'lmoq", type: "VERB", imgTag: "calling,friends,phone" },
  { id: 702, word: "Lose touch with friends", translation: "do'stlar bilan aloqani uzmoq", type: "VERB", imgTag: "old-friends,distant" },
  { id: 703, word: "Drift apart (with)", translation: "uzoqlashmoq, uzoqlashib ketmoq", type: "VERB", imgTag: "distance,separating" },
  { id: 704, word: "Lifelong friend", translation: "bir umrlik do'st", type: "NOUN", imgTag: "old-friends,bond" },
  { id: 705, word: "Hit it off", translation: "tezda til topishmoq", type: "VERB", imgTag: "meeting,connection" },
  { id: 706, word: "Stick together through thick and thin", translation: "yaxshi-yomon kunlarda birga bo'lmoq, yelkadosh bo'lmoq", type: "VERB", imgTag: "loyal,togetherness" },
  { id: 707, word: "Have a lot in common / have similar interests", translation: "ko'plab o'xshash jihatlari bor bo'lmoq", type: "VERB", imgTag: "hobbies,similar" },
  { id: 708, word: "A back stabber", translation: "ortdan pichoq uruvchi", type: "NOUN", imgTag: "betrayal,whispering" },
  { id: 709, word: "Vindictive", translation: "kek saqlovchi, gina saqlovchi", type: "ADJECTIVE", imgTag: "revenge,grudge" },
  { id: 710, word: "Spiteful", translation: "ichi qora, xusumatli", type: "ADJECTIVE", imgTag: "mean,hostile" },
  { id: 711, word: "Shoulder to cry on", translation: "suyanchiq, dardkash", type: "NOUN", imgTag: "comforting,hugging" },
  { id: 712, word: "Confide in", translation: "ishonmoq, suyanmoq", type: "VERB", imgTag: "secrets,trust" },
  { id: 713, word: "Sympathetic", translation: "Hamdard, dilkash", type: "ADJECTIVE", imgTag: "empathy,feeling" },
  { id: 714, word: "Respect your privacy", translation: "shaxsiy hayotingizni hurmat qilmoq", type: "VERB", imgTag: "privacy,boundaries" },
  { id: 715, word: "Mentor", translation: "maslahatgo'y", type: "NOUN", imgTag: "mentor,guidance" },
  { id: 716, word: "Inspiring", translation: "ruhlantiradigan, ilhombaxsh", type: "ADJECTIVE", imgTag: "motivational,speech" },
  { id: 717, word: "Gifted/talented", translation: "talantli", type: "ADJECTIVE", imgTag: "talented,expert" },
  { id: 718, word: "Daredevil/risk-taker", translation: "tavakkalchi odam", type: "NOUN", imgTag: "stunt,extreme" },
  { id: 719, word: "Don't see eye to eye", translation: "bir-birini tushunmaslik", type: "VERB", imgTag: "disagreement,different-view" },
  { id: 720, word: "Fair-weather friend", translation: "faqat yaxshi kunlarda yoningda bo'ladigan do'st", type: "NOUN", imgTag: "leaving,abandon" },
  { id: 721, word: "To have friends in high places", translation: "yuqori joylarda ishlaydigan do'stlari bo'lmoq", type: "VERB", imgTag: "vip,connection" },
  { id: 722, word: "a pal, a buddy (US) mate (UK)", translation: "do'st, og'ayni", type: "NOUN", imgTag: "mates,friends" },
  { id: 723, word: "An acquaintance", translation: "tanish", type: "NOUN", imgTag: "greeting,known" },
  { id: 724, word: "circle of friends", translation: "do'stlar davrasi", type: "NOUN", imgTag: "group-friends,socializing" },
  { id: 725, word: "bump into", translation: "to'satdan uchrashib qolmoq", type: "VERB", imgTag: "surprise-meeting,street" },
  { id: 726, word: "Count on/rely on", translation: "ishonmoq, suyanmoq", type: "VERB", imgTag: "rely,trust" },
  { id: 727, word: "Bestie/ best buddy", translation: "eng yaxshi do'st", type: "NOUN", imgTag: "besties,selfie" },
  { id: 728, word: "Make friends", translation: "do'stlashmoq, do'st topmoq", type: "VERB", imgTag: "making-friends,smile" },
  { id: 729, word: "to go in different directions / to lead separate lives", translation: "boshqa-boshqa yo'llardan bormoq", type: "VERB", imgTag: "parting-ways,road" },
  { id: 730, word: "To know someone inside out", translation: "birovni juda yaxshi bilmoq", type: "VERB", imgTag: "close-bond,knowledge" },

  // --- BATCH 8 (32 ITEMS) ---
  { id: 801, word: "Technophile", translation: "texnologiyani xush ko'ruvchi odam", type: "NOUN", imgTag: "gadget,tech-lover" },
  { id: 802, word: "Techie/tech-savvy", translation: "texnologiyalarni yaxshi biladigan odam", type: "ADJECTIVE", imgTag: "developer,it-pro" },
  { id: 803, word: "Technophobe", translation: "texnologiyalardan qo'rquvchi odam", type: "NOUN", imgTag: "afraid,old-tech" },
  { id: 804, word: "cutting-edge", translation: "juda zamonaviy, so'nggi rusumdagi", type: "ADJECTIVE", imgTag: "futuristic,modern" },
  { id: 805, word: "state-of-the-art", translation: "eng so'nggi rusumdagi", type: "ADJECTIVE", imgTag: "advanced-tech,modern" },
  { id: 806, word: "advanced", translation: "rivojlangan, zamonaviy", type: "ADJECTIVE", imgTag: "complex,advanced" },
  { id: 807, word: "outdated/ obsolete", translation: "eskirgan, boshqa foydalanilmaydigan", type: "ADJECTIVE", imgTag: "vintage,old-pc" },
  { id: 808, word: "computer literate", translation: "kompyuter savodxonligi", type: "ADJECTIVE", imgTag: "typing,it-skills" },
  { id: 809, word: "computer buff", translation: "kompyuter bilimdoni", type: "NOUN", imgTag: "it-specialist,expert" },
  { id: 810, word: "laptop", translation: "noutbuk", type: "NOUN", imgTag: "notebook,laptop" },
  { id: 811, word: "PC (personal computer)", translation: "shaxsiy kompyuter", type: "NOUN", imgTag: "desktop,computer" },
  { id: 812, word: "to boot up", translation: "kompyuterni yoqmoq", type: "VERB", imgTag: "loading,start-pc" },
  { id: 813, word: "to crash", translation: "qotmoq", type: "VERB", imgTag: "error,blue-screen" },
  { id: 814, word: "to surf the internet", translation: "internetda qidirmoq", type: "VERB", imgTag: "web-browsing,online" },
  { id: 815, word: "viral", translation: "mashhur, trendda ( video,rasm va boshqalar)", type: "ADJECTIVE", imgTag: "trending,social-media" },
  { id: 816, word: "e-commerce", translation: "electron tijorat", type: "NOUN", imgTag: "online-shopping,cart" },
  { id: 817, word: "censorship", translation: "senzura, taqiq", type: "NOUN", imgTag: "blocked,forbidden" },
  { id: 818, word: "internet safety", translation: "internet xavfsizligi", type: "NOUN", imgTag: "privacy,safety" },
  { id: 819, word: "hacker", translation: "haker", type: "NOUN", imgTag: "cyber-criminal,hacker" },
  { id: 820, word: "cyber", translation: "kiber", type: "ADJECTIVE", imgTag: "digital,network" },
  { id: 821, word: "cybersecurity", translation: "kiber xavfsizlik", type: "NOUN", imgTag: "security,firewall" },
  { id: 822, word: "cybercrime", translation: "kiber jinoyat", type: "NOUN", imgTag: "digital-theft,crime" },
  { id: 823, word: "user-friendly", translation: "foydalanishga qulay", type: "ADJECTIVE", imgTag: "easy-to-use,ui" },
  { id: 824, word: "AI (artificial intelligence)", translation: "suniy intellekt", type: "NOUN", imgTag: "artificial-intelligence,robot" },
  { id: 825, word: "To be glued to the screen", translation: "ekranga yopishib qolmoq", type: "VERB", imgTag: "addicted,looking-at-phone" },
  { id: 826, word: "Broadcast", translation: "efirga uzatmoq", type: "VERB", imgTag: "streaming,on-air" },
  { id: 827, word: "Commercial", translation: "reklama, e'lon", type: "NOUN", imgTag: "advertising,ad" },
  { id: 828, word: "Cheap source of entertainment", translation: "ko'ngil ochishning arzon manbasi", type: "NOUN", imgTag: "low-cost,fun" },
  { id: 829, word: "Current affairs", translation: "dolzarb mavzular", type: "NOUN", imgTag: "news,breaking" },
  { id: 830, word: "Propaganda", translation: "targ'ibot", type: "NOUN", imgTag: "political,message" },
  { id: 831, word: "Sedentary lifestyle", translation: "kamharakat turmush tarsi", type: "NOUN", imgTag: "sitting,inactive" },
  { id: 832, word: "A couch potato", translation: "ko'p tv ko'radigan odam", type: "NOUN", imgTag: "lazy,watching-tv" },
];

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('uz');
  const [activeCategory, setActiveCategory] = useState<Category>('main');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredVocab = useMemo(() => {
    const data = activeCategory === 'main' ? MAIN_VOCAB : WRITING_VOCAB;
    return data.filter(item => 
      item.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.translation.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, activeCategory]);

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-['Inter'] overflow-x-hidden">
      <Sidebar 
        lang={lang} 
        setLang={setLang} 
        t={t} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      <main className="flex-1 min-w-0 transition-all duration-300 md:ml-64 lg:ml-72 flex flex-col">
        <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
            <span className="font-bold text-slate-800">EnglishGenius</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>

        <div className="p-4 md:p-8 lg:p-10 max-w-[1400px] w-full mx-auto">
          <VocabularyDashboard 
            lang={lang}
            t={t}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            vocab={filteredVocab}
            mainCount={MAIN_VOCAB.length}
            writingCount={WRITING_VOCAB.length}
          />
        </div>
      </main>

      <div className="fixed top-6 right-6 z-[60] hidden md:flex gap-2 bg-white/50 backdrop-blur-md p-1 rounded-xl border border-white/80 shadow-sm">
        <button 
          onClick={() => setLang('en')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${lang === 'en' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-white'}`}
        >
          EN
        </button>
        <button 
          onClick={() => setLang('uz')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${lang === 'uz' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-white'}`}
        >
          UZ
        </button>
      </div>
    </div>
  );
};

export default App;
