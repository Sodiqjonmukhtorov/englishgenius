
import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { VocabularyDashboard } from './components/VocabularyDashboard';
import { ExamModule } from './components/ExamModule';

export type Language = 'en' | 'uz';
export type Category = 'main' | 'writing';

export interface VocabItem {
  id: number;
  word: string;
  translation: string;
  type: string;
  example: string;
  batch?: number;
}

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
    examDesc: "Test your knowledge with written answers! Each correct answer counts.",
    examBtn: "WRITTEN EXAM",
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
    presCont: "Pres Simple",
    pastSimple: "Past Simple",
    futureSimple: "Future Simple",
    offlineMode: "OFFLINE MODE (LOCAL STORAGE)",
    search: "Qidirish...",
    categories: "KATEGORIYALAR",
    mainTerms: "Asosiy terminlar",
    writingWords: "Writing so'zlar",
    masteryExam: "YOZMA IMTIHON",
    examDesc: "Bilimingizni yozma javoblar bilan tekshiring! To'g'ri yozish muhim.",
    examBtn: "YOZMA TEST",
    bannerTitle: "Lug'at",
    bannerSubtitle: "Gaplaringiz uchun g'ishtlar.",
    tableHash: "#",
    tableWord: "ENGLISH WORD",
    tableTranslation: "O'ZBEKCHA TARJIMA",
    tableType: "TYPE",
    tableAction: "ACTION"
  }
};

const MAIN_VOCAB: VocabItem[] = [];

const WRITING_VOCAB: VocabItem[] = [
  // BATCH 1: EDUCATION
  { id: 1, word: "To educate", translation: "ta'lim bermoq", type: "Verb", example: "It is the government's responsibility to educate its citizens.", batch: 1 },
  { id: 2, word: "Compulsory education", translation: "majburiy ta'lim", type: "Noun", example: "In most countries, primary and secondary school is compulsory education.", batch: 1 },
  { id: 3, word: "Preschool education", translation: "maktabgacha ta'lim", type: "Noun", example: "Preschool education helps children develop social skills before they start primary school.", batch: 1 },
  { id: 4, word: "Higher education (tertiary education)", translation: "oliy ta'lim", type: "Noun", example: "He decided to pursue higher education at a top university abroad.", batch: 1 },
  { id: 5, word: "Qualification", translation: "malaka", type: "Noun", example: "You need a professional qualification to work as a legal advisor.", batch: 1 },
  { id: 6, word: "Bachelor's degree", translation: "bakalavr darajasi", type: "Noun", example: "She graduated with a Bachelor's degree in Computer Science last year.", batch: 1 },
  { id: 7, word: "Master's degree", translation: "magistratura", type: "Noun", example: "A Master's degree can help you advance in your career.", batch: 1 },
  { id: 8, word: "Doctorate (PhD)", translation: "doktorantura", type: "Noun", example: "After four years of research, he finally earned his Doctorate.", batch: 1 },
  { id: 9, word: "Headteacher/principal", translation: "maktab direktori", type: "Noun", example: "The headteacher welcomed the new students during the morning assembly.", batch: 1 },
  { id: 10, word: "Tutor", translation: "repetitor", type: "Noun", example: "My parents hired a math tutor to help me prepare for the SATs.", batch: 1 },
  { id: 11, word: "mature student", translation: "yoshi katta talaba", type: "Noun", example: "As a mature student, she felt more focused on her studies than younger classmates.", batch: 1 },
  { id: 12, word: "a graduate", translation: "bitiruvchi", type: "Noun", example: "Every graduate from this college finds a job within six months.", batch: 1 },
  { id: 13, word: "curriculum", translation: "dars jadvali / o'quv dasturi", type: "Noun", example: "The school is updating its curriculum to include more modern technology.", batch: 1 },
  { id: 14, word: "Humanities", translation: "gumanitar fanlar", type: "Noun", example: "Students of humanities study subjects like history, literature, and philosophy.", batch: 1 },
  { id: 15, word: "to play truant", translation: "besabab dars qoldirmoq", type: "Verb", example: "He used to play truant in high school to go to the cinema.", batch: 1 },
  { id: 16, word: "to skip classes", translation: "darslardan qochmoq", type: "Verb", example: "If you skip classes too often, you will fail the final exams.", batch: 1 },
  { id: 17, word: "Bookworm", translation: "kitobxon", type: "Noun", example: "My sister is a real bookworm; she reads at least three novels a week.", batch: 1 },
  { id: 18, word: "rote learning", translation: "yodlash (ko'r-ko'rona)", type: "Noun", example: "Rote learning is not always effective for understanding complex concepts.", batch: 1 },
  { id: 19, word: "Literacy rate", translation: "savodxonlik darajasi", type: "Noun", example: "The country's literacy rate has improved significantly over the last decade.", batch: 1 },
  { id: 20, word: "Literate (illiterate)", translation: "savodli (savodsiz)", type: "Adj", example: "Almost 99% of the population is literate in this region.", batch: 1 },
  { id: 21, word: "extra-curricular activities", translation: "qo'shimcha mashg'ulotlar", type: "Noun", example: "Participating in extra-curricular activities looks good on a university application.", batch: 1 },
  { id: 22, word: "Discipline", translation: "intizom", type: "Noun", example: "The school has very strict discipline regarding school uniforms.", batch: 1 },
  { id: 23, word: "halls of residence / dormitory", translation: "talabalar turar joyi", type: "Noun", example: "Living in the halls of residence is a great way to meet other students.", batch: 1 },
  { id: 24, word: "Assignment", translation: "vazifa, topshiriq", type: "Noun", example: "We have to submit our history assignment by Friday afternoon.", batch: 1 },
  { id: 25, word: "distance learning", translation: "masofaviy ta'lim", type: "Noun", example: "Many universities now offer distance learning courses for busy professionals.", batch: 1 },
  { id: 26, word: "to sit (take) an exam", translation: "imtihon topshirmoq", type: "Verb", example: "I have to sit an exam tomorrow, so I need to go to sleep early.", batch: 1 },
  { id: 27, word: "tuition fee", translation: "kontrakt to'lovi", type: "Noun", example: "The government decided to increase the tuition fee for engineering courses.", batch: 1 },
  { id: 28, word: "a student loan", translation: "ta'lim krediti", type: "Noun", example: "Many students take out a student loan to cover their living costs at university.", batch: 1 },
  { id: 29, word: "Internship", translation: "amaliyot", type: "Noun", example: "I applied for an internship at a law firm to gain some real-world experience.", batch: 1 },
  { id: 30, word: "to work your way through university", translation: "ham o'qib ham ishlamoq", type: "Verb", example: "He had to work his way through university by having a part-time job in a cafe.", batch: 1 },
  { id: 31, word: "to fall behind with your studies", translation: "o'qishda orqada qolmoq", type: "Verb", example: "If you get sick for a week, it's easy to fall behind with your studies.", batch: 1 },
  { id: 32, word: "to learn something by heart / memorize", translation: "yodlamoq", type: "Verb", example: "You need to learn these irregular verbs by heart.", batch: 1 },
  { id: 33, word: "gap year", translation: "akademik ta'til", type: "Noun", example: "She decided to take a gap year to travel around South America.", batch: 1 },
  { id: 34, word: "to drop out", translation: "o'qishni tashlamoq", type: "Verb", example: "He decided to drop out of university and start his own business.", batch: 1 },
  { id: 35, word: "well-educated", translation: "yaxshi ta'lim olgan", type: "Adj", example: "He is a well-educated man who speaks four different languages fluently.", batch: 1 },
  { id: 36, word: "to revise/review", translation: "takrorlamoq", type: "Verb", example: "I need to revise my notes before the final chemistry exam.", batch: 1 },
  { id: 37, word: "to pass with flying colours", translation: "alo baholar bilan o'tmoq", type: "Phrase", example: "She studied very hard and managed to pass with flying colours.", batch: 1 },
  { id: 38, word: "to resit/retake an exam", translation: "imtihonni qayta topshirmoq", type: "Verb", example: "If you fail this time, you will have to resit the exam in August.", batch: 1 },

  // BATCH 2: HOMETOWN & NEIGHBOURHOOD
  { id: 39, word: "To be born and raised in", translation: "tug'ilib katta bo'lmoq", type: "Verb", example: "I was born and raised in a small village near the mountains.", batch: 2 },
  { id: 40, word: "To be located in", translation: "da joylashmoq", type: "Verb", example: "Our company is located in the city center for better accessibility.", batch: 2 },
  { id: 41, word: "in the southern part of the country", translation: "davlatning janubiy qismida", type: "Phrase", example: "Most of the cotton is grown in the southern part of the country.", batch: 2 },
  { id: 42, word: "coastal city", translation: "qirg'oq shahar", type: "Noun", example: "Living in a coastal city allows you to enjoy the sea breeze every day.", batch: 2 },
  { id: 43, word: "commercial center", translation: "tijoriy markaz", type: "Noun", example: "The new commercial center has hundreds of international shops and cafes.", batch: 2 },
  { id: 44, word: "suburbs/outskirts", translation: "shahar tashqarisi", type: "Noun", example: "Many families prefer living in the suburbs because it's quieter than the city.", batch: 2 },
  { id: 45, word: "residential area", translation: "turar joy", type: "Noun", example: "This residential area is perfect for families with young children.", batch: 2 },
  { id: 46, word: "city center/inner city", translation: "shahar markazi", type: "Noun", example: "The city center is always crowded with tourists and business people.", batch: 2 },
  { id: 47, word: "to be famous for", translation: "bilan mashhur", type: "Verb", example: "Samarkand is famous for its beautiful historical architecture.", batch: 2 },
  { id: 48, word: "good atmosphere", translation: "yaxshi atmosfera", type: "Noun", example: "The local cafe has a very good atmosphere for studying.", batch: 2 },
  { id: 49, word: "colourful/vibrant city", translation: "zavqli shahar", type: "Noun", example: "Tashkent is a vibrant city with a rich cultural history.", batch: 2 },
  { id: 50, word: "well-developed", translation: "yaxshi rivojlangan", type: "Adj", example: "The public transport system in London is very well-developed.", batch: 2 },
  { id: 51, word: "good infrastructure", translation: "yaxshi infrastruktura", type: "Noun", example: "Good infrastructure is essential for the economic growth of any city.", batch: 2 },
  { id: 52, word: "good facilities", translation: "yaxshi qulayliklar", type: "Noun", example: "The university offers good facilities including a huge gym and library.", batch: 2 },
  { id: 53, word: "lively markets", translation: "jo'shqin bozorlar", type: "Noun", example: "I love visiting the lively markets where you can find fresh local produce.", batch: 2 },
  { id: 54, word: "great nightlife", translation: "ajoyib tungi hayot", type: "Noun", example: "The coastal town is known for its great nightlife during the summer.", batch: 2 },
  { id: 55, word: "friendly neighbours", translation: "do'stona qo'shnilar", type: "Noun", example: "We are lucky to have friendly neighbours who always help us.", batch: 2 },
  { id: 56, word: "traffic congestion", translation: "mashinalar tirbandligi", type: "Noun", example: "Traffic congestion is a major problem in many large cities.", batch: 2 },
  { id: 57, word: "air pollution", translation: "havo ifloslanishi", type: "Noun", example: "Air pollution can lead to many respiratory problems for citizens.", batch: 2 },
  { id: 58, word: "to be densely populated", translation: "aholi zich joylashgan", type: "Verb", example: "Many Asian capitals are densely populated cities.", batch: 2 },
  { id: 59, word: "Touristic", translation: "turistik", type: "Adj", example: "The historical square is a very touristic area with many gift shops.", batch: 2 },
  { id: 60, word: "Bustling", translation: "gavjum", type: "Adj", example: "The bustling streets of New York are filled with yellow taxis.", batch: 2 },
  { id: 61, word: "Hectic", translation: "juda band", type: "Adj", example: "I need a holiday to escape from my hectic lifestyle in the city.", batch: 2 },
  { id: 62, word: "Contemporary", translation: "zamonaviy", type: "Adj", example: "The museum features contemporary art from famous local painters.", batch: 2 },
  { id: 63, word: "Sprawling", translation: "keng hududga cho'zilgan", type: "Adj", example: "Los Angeles is a sprawling city that takes hours to drive across.", batch: 2 },
  { id: 64, word: "Orchard", translation: "mevazor", type: "Noun", example: "We spent the afternoon picking apples in my grandfather's orchard.", batch: 2 },
  { id: 65, word: "Picturesque", translation: "chiroyli", type: "Adj", example: "The mountain village is very picturesque, especially in winter.", batch: 2 },
  { id: 66, word: "High-rise", translation: "ko'p qavatli", type: "Adj", example: "Living in a high-rise apartment gives you a great view of the skyline.", batch: 2 },
  { id: 67, word: "Close-knit", translation: "ahil", type: "Adj", example: "People in this close-knit community always look out for each other.", batch: 2 },
  { id: 68, word: "Upmarket", translation: "yuqori tabaqa", type: "Adj", example: "The boutique sells upmarket clothes that are quite expensive.", batch: 2 },
  { id: 69, word: "Out-of-town", translation: "shahar tashqarisidagi", type: "Adj", example: "They recently opened an out-of-town shopping mall with free parking.", batch: 2 },
  { id: 70, word: "Pop-up shop", translation: "vaqtinchalik do'kon", type: "Noun", example: "A new pop-up shop selling handmade crafts opened for just a week.", batch: 2 },
  { id: 71, word: "Rural", translation: "qishloqqa oid", type: "Adj", example: "Life in rural areas is much slower compared to the city.", batch: 2 },

  // BATCH 3: HOUSING & ACCOMMODATION
  { id: 72, word: "Property", translation: "mulk", type: "Noun", example: "The price of property in the capital has increased by 10% this year.", batch: 3 },
  { id: 73, word: "Single-storey", translation: "bir qavatli", type: "Adj", example: "My grandparents live in a single-storey house because they find stairs difficult.", batch: 3 },
  { id: 74, word: "Two-storey", translation: "ikki qavatli", type: "Adj", example: "Most of the residential buildings in this street are two-storey houses.", batch: 3 },
  { id: 75, word: "Flat/apartment", translation: "ko'p qavatli xonadon", type: "Noun", example: "We decided to move into a modern apartment near the subway station.", batch: 3 },
  { id: 76, word: "fully-furnished flat / apartment", translation: "to'liq jihozlangan kvartira", type: "Noun", example: "It is much easier to rent a fully-furnished flat when you move to a new city.", batch: 3 },
  { id: 77, word: "block of flats / tower block", translation: "ko'p qavatli kvartira", type: "Noun", example: "He lives on the 10th floor of a massive tower block overlooking the park.", batch: 3 },
  { id: 78, word: "penthouse", translation: "bino tepasidagi qimmat uy", type: "Noun", example: "The penthouse suite has a private swimming pool and a panoramic view.", batch: 3 },
  { id: 79, word: "mansion", translation: "hashamatli uy, koshona", type: "Noun", example: "The billionaire owns a huge mansion with twenty bedrooms and a cinema.", batch: 3 },
  { id: 80, word: "downtown", translation: "shahar markazi", type: "Noun", example: "Parking in downtown area is usually very expensive and limited.", batch: 3 },
  { id: 81, word: "housing estate", translation: "bir xildagi uylar kvartali", type: "Noun", example: "They live on a new housing estate on the edge of the town.", batch: 3 },
  { id: 82, word: "to be within walking distance", translation: "yaqinda joylashgan", type: "Phrase", example: "The school is within walking distance, so we don't need to take the bus.", batch: 3 },
  { id: 83, word: "dining room", translation: "ovqatlanadigan xona", type: "Noun", example: "We always have our Sunday lunch together in the dining room.", batch: 3 },
  { id: 84, word: "hall / hallway", translation: "koridor", type: "Noun", example: "Please leave your coats and shoes in the hallway before entering.", batch: 3 },
  { id: 85, word: "basement / cellar", translation: "yerto'la", type: "Noun", example: "We store our old furniture and winter clothes in the basement.", batch: 3 },
  { id: 86, word: "attic / loft", translation: "boloxona", type: "Noun", example: "He converted the attic into a quiet home office.", batch: 3 },
  { id: 87, word: "balcony", translation: "balkon", type: "Noun", example: "I love drinking coffee on the balcony while watching the sunrise.", batch: 3 },
  { id: 88, word: "to rent out / let out", translation: "uyini ijaraga bermoq", type: "Verb", example: "They decided to rent out their spare room to a university student.", batch: 3 },
  { id: 89, word: "landlord / landlady", translation: "ijara beruvchi", type: "Noun", example: "Our landlord is very kind and fixed the leaking roof immediately.", batch: 3 },
  { id: 90, word: "tenant", translation: "ijarada turuvchi odam", type: "Noun", example: "The new tenant moved in last weekend with all his belongings.", batch: 3 },
  { id: 91, word: "evict", translation: "uydan haydab chiqarmoq", type: "Verb", example: "If you don't pay your rent for three months, the owner can evict you.", batch: 3 },
  { id: 92, word: "estate agent (UK) / real estate agent (US)", translation: "makler", type: "Noun", example: "The estate agent showed us three different houses this morning.", batch: 3 },
  { id: 93, word: "mortgage", translation: "ipoteka krediti", type: "Noun", example: "They took out a 20-year mortgage to buy their first family home.", batch: 3 },
  { id: 94, word: "(all the) mod cons", translation: "barcha uy jihozlari", type: "Noun", example: "The kitchen is equipped with all the mod cons, including a dishwasher.", batch: 3 },
  { id: 95, word: "fitted kitchen", translation: "to'liq jihozlangan oshxona", type: "Noun", example: "A fitted kitchen adds a lot of value to a property when selling.", batch: 3 },
  { id: 96, word: "utilities", translation: "kommunal xizmatlar", type: "Noun", example: "The rent includes all utilities like electricity, water, and heating.", batch: 3 },
  { id: 97, word: "spacious", translation: "keng", type: "Adj", example: "The living room is very spacious and gets a lot of natural light.", batch: 3 },
  { id: 98, word: "cosy", translation: "shinam", type: "Adj", example: "I love our cosy little apartment, especially in the winter months.", batch: 3 },
  { id: 99, word: "elevator (US) / lift (UK)", translation: "lift", type: "Noun", example: "The elevator was out of order, so we had to use the stairs.", batch: 3 },
  { id: 100, word: "lawn", translation: "gazon", type: "Noun", example: "My father spends every Saturday morning mowing the lawn in the garden.", batch: 3 },
  { id: 101, word: "terrace / patio", translation: "ayvon", type: "Noun", example: "We had a barbecue on the terrace with our friends last night.", batch: 3 },
  { id: 102, word: "fence", translation: "to'siq", type: "Noun", example: "We put up a new wooden fence around our backyard for more privacy.", batch: 3 },
  { id: 103, word: "to redecorate", translation: "qayta dekoratsiyalamoq", type: "Verb", example: "We are planning to redecorate the kids' bedroom next month.", batch: 3 },
  { id: 104, word: "to renovate", translation: "remont qilmoq", type: "Verb", example: "They bought an old house and spent a year to renovate it completely.", batch: 3 },
  { id: 105, word: "to do up a property", translation: "eski uyni tamirlamoq", type: "Verb", example: "He makes a living by buying old houses and doing them up to sell for profit.", batch: 3 },
  { id: 106, word: "to paper the walls", translation: "devorga gulqog'oz yopishtirmoq", type: "Verb", example: "Instead of painting, we decided to paper the walls in the hallway.", batch: 3 },
  { id: 107, word: "dream home", translation: "orzudagi uy", type: "Noun", example: "A quiet house by the beach has always been my dream home.", batch: 3 },
  { id: 108, word: "house-warming party", translation: "uy bazmi", type: "Noun", example: "We are having a house-warming party this Friday, hope you can come!", batch: 3 },
  { id: 109, word: "to move in/out", translation: "ko'chib kirmoq/chiqmoq", type: "Verb", example: "We will move in to our new apartment as soon as the painting is finished.", batch: 3 },
  { id: 110, word: "downsize", translation: "kichikroq uyga ko'chmoq", type: "Verb", example: "Now that the children have left home, my parents want to downsize.", batch: 3 },
  { id: 111, word: "to feel homesick", translation: "uyni sog'inmoq", type: "Verb", example: "When I first moved abroad, I used to feel homesick every single day.", batch: 3 },
  { id: 112, word: "there's no place like home", translation: "o'z uying o'lan to'shaging", type: "Phrase", example: "After a long business trip, I finally realized that there's no place like home.", batch: 3 },

  // BATCH 4: HOBBIES & INTERESTS
  { id: 113, word: "Spare time", translation: "bo'sh vaqt", type: "Noun", example: "In my spare time, I enjoy reading historical novels and painting.", batch: 4 },
  { id: 114, word: "Unwind", translation: "zavqlanmoq, rohat olmoq", type: "Verb", example: "Listening to jazz is the best way for me to unwind after a stressful day.", batch: 4 },
  { id: 115, word: "To blow off steam", translation: "xordiq chiqarmoq", type: "Verb", example: "Going to the gym helps me blow off steam when I'm feeling frustrated.", batch: 4 },
  { id: 116, word: "Can't get enough of", translation: "dan to'ymaslik", type: "Verb", example: "I can't get enough of this new series; I've watched five episodes already.", batch: 4 },
  { id: 117, word: "To take up a hobby", translation: "yangi hobbini boshlamoq", type: "Verb", example: "I've decided to take up a hobby like photography to be more creative.", batch: 4 },
  { id: 118, word: "To be passionate about", translation: "ga judayam qiziqmoq", type: "Verb", example: "She is passionate about environmental protection and volunteers every weekend.", batch: 4 },
  { id: 119, word: "Pastime", translation: "bo'sh vaqt", type: "Noun", example: "Playing chess is a popular pastime among the elderly in our village.", batch: 4 },
  { id: 120, word: "Work out", translation: "shug'ullanmoq, mashq qilmoq", type: "Verb", example: "I usually work out three times a week to keep myself fit.", batch: 4 },
  { id: 121, word: "To relieve stress", translation: "stresni chiqarmoq", type: "Verb", example: "Yoga is a great way to relieve stress and improve your flexibility.", batch: 4 },
  { id: 122, word: "Get into nature", translation: "tabiat qo'yniga chiqmoq", type: "Verb", example: "Whenever I feel tired, I like to get into nature and go for a long hike.", batch: 4 },
  { id: 123, word: "Hang out", translation: "sayr qilmoq (maqsadsiz)", type: "Verb", example: "We usually hang out at the mall on Saturday afternoons.", batch: 4 },
  { id: 124, word: "Catch up with friends", translation: "do'stlar bilan uchrashmoq", type: "Verb", example: "I'm going to the cafe to catch up with friends I haven't seen in months.", batch: 4 },
  { id: 125, word: "Uplifting", translation: "kayfiyatni ko'taruvchi", type: "Adj", example: "I found the movie very uplifting and positive.", batch: 4 },
  { id: 126, word: "Adrenaline pumping", translation: "adrenalin beruvchi", type: "Adj", example: "Skydiving is an adrenaline pumping activity that isn't for everyone.", batch: 4 },
  { id: 127, word: "Energizing", translation: "shijoatli, quvvatli", type: "Adj", example: "A cold shower in the morning is very energizing.", batch: 4 },
  { id: 128, word: "Music/arts/computer buff", translation: "musiqa/san'at/kompyuter bilimdoni", type: "Noun", example: "As a computer buff, he can fix almost any software problem.", batch: 4 },
  { id: 129, word: "Surf the net", translation: "internetda o'tirmoq", type: "Verb", example: "I often surf the net to find new recipes to try at home.", batch: 4 },
  { id: 130, word: "Cinemagoer/movie buff", translation: "kino ixlosmandi", type: "Noun", example: "A true movie buff knows the names of all the famous directors.", batch: 4 },
  { id: 131, word: "Fight boredom", translation: "zerikishga qarshi kurashmoq", type: "Verb", example: "Learning a new language is a productive way to fight boredom.", batch: 4 },
  { id: 132, word: "Distract", translation: "chalg'itmoq", type: "Verb", example: "Watching comedy shows helps to distract me from my worries.", batch: 4 },
  { id: 133, word: "Calming/therapeutic", translation: "tinchlantiruvchi", type: "Adj", example: "I find gardening to be very therapeutic and relaxing.", batch: 4 },
  { id: 134, word: "Bucket list", translation: "orzulari ro'yxati", type: "Noun", example: "Visiting the Great Wall of China is at the top of my bucket list.", batch: 4 },
  { id: 135, word: "Socialize", translation: "odamlarga qo'shilmoq", type: "Verb", example: "Parties are a great opportunity to socialize and make new friends.", batch: 4 },
  { id: 136, word: "Back then", translation: "avvallari", type: "Phrase", example: "Back then, we didn't have smartphones and used to play outside all day.", batch: 4 },
  { id: 137, word: "Out-of-the-box thinking", translation: "noodatiy fikrlash", type: "Noun", example: "His out-of-the-box thinking helped the team find a creative solution.", batch: 4 },
  { id: 138, word: "Set aside some time", translation: "biroz vaqt ajratmoq", type: "Verb", example: "You should set aside some time every day for physical exercise.", batch: 4 },
  { id: 139, word: "To have a stroll", translation: "sayr qilmoq", type: "Verb", example: "Let's have a stroll in the park before it gets dark.", batch: 4 },
  { id: 140, word: "Meet up with friends", translation: "do'stlar bilan uchrashmoq", type: "Verb", example: "We are going to meet up with friends for dinner tonight.", batch: 4 },
  { id: 141, word: "Let my hair down", translation: "dam olmoq", type: "Verb", example: "After the exams are over, I'm going to let my hair down and party.", batch: 4 },
  { id: 142, word: "Jogging", translation: "yugurish", type: "Noun", example: "I go jogging every morning to stay healthy and active.", batch: 4 },
  { id: 143, word: "Beekeeping", translation: "asalarichilik", type: "Noun", example: "My uncle started beekeeping as a hobby and now sells his own honey.", batch: 4 },

  // BATCH 5: PERSONALITY & APPEARANCE
  { id: 144, word: "Broad-minded", translation: "keng fikrli", type: "Adj", example: "Being broad-minded is essential when you travel to different countries.", batch: 5 },
  { id: 145, word: "Easy-going", translation: "yuragi keng", type: "Adj", example: "My sister is very easy-going and never gets stressed about work.", batch: 5 },
  { id: 146, word: "Extrovert", translation: "chiquvchan", type: "Noun", example: "As an extrovert, he loves meeting new people at every party.", batch: 5 },
  { id: 147, word: "Fair-minded", translation: "adolatli", type: "Adj", example: "A good leader should be fair-minded and treat everyone equally.", batch: 5 },
  { id: 148, word: "Fun-loving", translation: "xushchaqchaq", type: "Adj", example: "Our group is very fun-loving and we go out every weekend.", batch: 5 },
  { id: 149, word: "Good company", translation: "yaxshi xamroh", type: "Noun", example: "She is good company because she always has interesting stories to tell.", batch: 5 },
  { id: 150, word: "Have a sense of humour", translation: "hazilkash", type: "Verb", example: "It's much easier to work with someone who has a sense of humour.", batch: 5 },
  { id: 151, word: "Introvert", translation: "odamovi", type: "Noun", example: "Being an introvert doesn't mean you are shy; it just means you enjoy quiet time.", batch: 5 },
  { id: 152, word: "Laid-back", translation: "yuragi keng", type: "Adj", example: "He has a very laid-back attitude towards his exams, which worries his parents.", batch: 5 },
  { id: 153, word: "To lose one's temper", translation: "tez jahli chiqmoq", type: "Verb", example: "You should learn to stay calm and not lose your temper in traffic.", batch: 5 },
  { id: 154, word: "Narrow-minded", translation: "tor fikrlovchi", type: "Adj", example: "It is difficult to discuss politics with narrow-minded people.", batch: 5 },
  { id: 155, word: "Painfully shy", translation: "judayam uyatchang", type: "Adj", example: "She was painfully shy as a child and rarely spoke to strangers.", batch: 5 },
  { id: 156, word: "To put others first", translation: "boshqalarni o'ylamoq", type: "Verb", example: "Mothers often put others first and neglect their own needs.", batch: 5 },
  { id: 157, word: "Quick-tempered", translation: "qiziqqon", type: "Adj", example: "His quick-tempered nature makes him get into arguments very often.", batch: 5 },
  { id: 158, word: "Reserved", translation: "uyatchang", type: "Adj", example: "He is quite reserved and takes time to open up to new friends.", batch: 5 },
  { id: 159, word: "Self-assured", translation: "o'ziga ishonchi baland", type: "Adj", example: "The candidate gave a very self-assured performance during the interview.", batch: 5 },
  { id: 160, word: "Self-centred", translation: "xudbin", type: "Adj", example: "Stop being so self-centred and try to think about how your actions affect others.", batch: 5 },
  { id: 161, word: "Self-confident", translation: "o'ziga ishonadigan", type: "Adj", example: "A self-confident person is more likely to succeed in public speaking.", batch: 5 },
  { id: 162, word: "Self-effacing", translation: "oddiy, sipo", type: "Adj", example: "Despite his great success, he remains very self-effacing and humble.", batch: 5 },
  { id: 163, word: "To take after / resemble", translation: "o'xshamoq", type: "Verb", example: "People say I take after my father because we have the same eyes.", batch: 5 },
  { id: 164, word: "Thick-skinned", translation: "terisi qalin", type: "Adj", example: "You need to be thick-skinned to survive in the world of politics.", batch: 5 },
  { id: 165, word: "Trustworthy", translation: "ishonchli", type: "Adj", example: "He is a trustworthy employee who has never missed a deadline.", batch: 5 },
  { id: 166, word: "Two-faced/hypocritical", translation: "ikkiyuzlamachi", type: "Adj", example: "I can't stand people who are two-faced and talk behind your back.", batch: 5 },
  { id: 167, word: "Supportive", translation: "g'amxo'r", type: "Adj", example: "My parents were very supportive when I decided to change my career.", batch: 5 },
  { id: 168, word: "Cheerful", translation: "quvnoq", type: "Adj", example: "She gave me a cheerful smile when she entered the room.", batch: 5 },
  { id: 169, word: "Stingy, mean", translation: "xasis", type: "Adj", example: "He is so stingy that he never buys gifts for his friends' birthdays.", batch: 5 },
  { id: 170, word: "Overweight/chubby", translation: "semiz, lo'ppia", type: "Adj", example: "The doctor advised him to exercise more because he is slightly overweight.", batch: 5 },
  { id: 171, word: "Brunette", translation: "qorasoch", type: "Noun", example: "She was a tall brunette with deep brown eyes.", batch: 5 },
  { id: 172, word: "Curly", translation: "jingalak", type: "Adj", example: "I wish I had curly hair like my mother instead of my straight hair.", batch: 5 },
  { id: 173, word: "Moody", translation: "injiq", type: "Adj", example: "Teenagers are often moody because of all the hormonal changes they go through.", batch: 5 },
  { id: 174, word: "Courteous/polite", translation: "odobli", type: "Adj", example: "The waiter was very courteous and provided excellent service.", batch: 5 },
  { id: 175, word: "Night owl", translation: "tungi odam", type: "Noun", example: "I am a total night owl; I usually do my best work after midnight.", batch: 5 },
  { id: 176, word: "Early bird", translation: "erta turuvchi", type: "Noun", example: "My roommate is an early bird who wakes up at 5 AM every day.", batch: 5 },
  { id: 177, word: "Look young for your age", translation: "yosh ko'rinmoq", type: "Verb", example: "You look young for your age; I thought you were in your twenties.", batch: 5 },
  { id: 178, word: "Bear a striking resemblance to", translation: "ga judayam o'xshamoq", type: "Verb", example: "He bears a striking resemblance to his grandfather.", batch: 5 },
  { id: 179, word: "Good-looking", translation: "chiroyli", type: "Adj", example: "He is a very good-looking man who works as a fashion model.", batch: 5 },
  { id: 180, word: "Well-built", translation: "baquvvat", type: "Adj", example: "He is well-built and plays rugby for the local team.", batch: 5 },
  { id: 181, word: "Blonde hair", translation: "sariq soch", type: "Noun", example: "She has long blonde hair that reaches her waist.", batch: 5 },
  { id: 182, word: "Charismatic/attractive", translation: "jozibali", type: "Adj", example: "The speaker was so charismatic that the entire audience was listening carefully.", batch: 5 },
  { id: 183, word: "(low, high) self-esteem", translation: "o'ziga bo'lgan hurmat", type: "Noun", example: "Winning the competition really helped to boost his high self-esteem.", batch: 5 },

  // BATCH 6: FAMILY
  { id: 184, word: "Nuclear family", translation: "kichik oila", type: "Noun", example: "Most modern households consist of a small nuclear family living in the city.", batch: 6 },
  { id: 185, word: "Extended family", translation: "katta oila", type: "Noun", example: "During holidays, our whole extended family gathers at my grandparents' house.", batch: 6 },
  { id: 186, word: "Dysfunctional family", translation: "og'ir oila", type: "Noun", example: "Growing up in a dysfunctional family can be challenging for a child's development.", batch: 6 },
  { id: 187, word: "Relative/kin", translation: "qarindosh", type: "Noun", example: "She invited every living relative to her wedding ceremony.", batch: 6 },
  { id: 188, word: "Distant relative", translation: "uzoq qarindosh", type: "Noun", example: "I recently discovered that a famous writer is actually my distant relative.", batch: 6 },
  { id: 189, word: "Descendant", translation: "davomchi, avlod", type: "Noun", example: "He is a direct descendant of the royal family.", batch: 6 },
  { id: 190, word: "Ancestor", translation: "ajdod", type: "Noun", example: "Our ancestors lived in these mountains for hundreds of years.", batch: 6 },
  { id: 191, word: "Household", translation: "xo'jalik, oila xonadon", type: "Noun", example: "Managing a large household requires great organizational skills.", batch: 6 },
  { id: 192, word: "Spouse", translation: "turmush o'rtoq", type: "Noun", example: "Please provide the name and contact details of your spouse on the form.", batch: 6 },
  { id: 193, word: "Sibling", translation: "aka, uka, opa yoki singil", type: "Noun", example: "I have three siblings, but I am the only one who lives abroad.", batch: 6 },
  { id: 194, word: "Identical twins", translation: "o'xshash egizaklar", type: "Noun", example: "They are identical twins and even their parents sometimes confuse them.", batch: 6 },
  { id: 195, word: "An only child", translation: "yolg'iz farzand", type: "Noun", example: "Being an only child, he often felt lonely during summer breaks.", batch: 6 },
  { id: 196, word: "Mother-in-law", translation: "qaynona", type: "Noun", example: "My mother-in-law is a fantastic cook and taught me many recipes.", batch: 6 },
  { id: 197, word: "Father-in-law", translation: "qaynota", type: "Noun", example: "My father-in-law enjoys fishing and we often go together on weekends.", batch: 6 },
  { id: 198, word: "Son-in-law", translation: "kuyov", type: "Noun", example: "They welcomed their new son-in-law into the family with open arms.", batch: 6 },
  { id: 199, word: "Daughter-in-law", translation: "kelin", type: "Noun", example: "Her daughter-in-law is a doctor and works at the city hospital.", batch: 6 },
  { id: 200, word: "Brother-in-law", translation: "pochcha", type: "Noun", example: "My brother-in-law helped us move into our new apartment.", batch: 6 },
  { id: 201, word: "Sister-in-law", translation: "yanga", type: "Noun", example: "I get along very well with my sister-in-law and we go shopping together.", batch: 6 },
  { id: 202, word: "Step", translation: "o'gay", type: "Adj", example: "She has two step-sisters from her father's second marriage.", batch: 6 },
  { id: 203, word: "Stepmother", translation: "o'gay ona", type: "Noun", example: "Cinderella's stepmother was very unkind to her in the fairy tale.", batch: 6 },
  { id: 204, word: "To start a family", translation: "oila qurmoq", type: "Verb", example: "They want to travel the world before they decide to start a family.", batch: 6 },
  { id: 205, word: "To give birth", translation: "bola tug'moq", type: "Verb", example: "She is expected to give birth to her first child in May.", batch: 6 },
  { id: 206, word: "Offspring", translation: "bola, farzand", type: "Noun", example: "Animals are very protective of their young offspring.", batch: 6 },
  { id: 207, word: "To bring up (a child)", translation: "ulg'aytimoq, o'stirmoq", type: "Verb", example: "It's hard work to bring up children in today's digital world.", batch: 6 },
  { id: 208, word: "Up upbringing", translation: "tarbiya", type: "Noun", example: "His strict upbringing taught him the value of hard work and honesty.", batch: 6 },
  { id: 209, word: "Breadwinner", translation: "oila boquvchi", type: "Noun", example: "In many traditional families, the father is the main breadwinner.", batch: 6 },
  { id: 210, word: "To adopt a child", translation: "bola asrab olmoq", type: "Verb", example: "They were unable to have children, so they decided to adopt a child.", batch: 6 },
  { id: 211, word: "To foster", translation: "otaliqqa olmoq", type: "Verb", example: "They decided to foster a child until a permanent home could be found.", batch: 6 },
  { id: 212, word: "Overprotective parents", translation: "bolasini o'ta himoya qiladigan ota-onalar", type: "Noun", example: "Overprotective parents might prevent their children from becoming independent.", batch: 6 },
  { id: 213, word: "Spoilt child", translation: "taltayib ketgan farzand", type: "Noun", example: "A spoilt child often throws tantrums when they don't get what they want.", batch: 6 },
  { id: 214, word: "Single parent", translation: "yolg'iz ota yoki ona", type: "Noun", example: "Being a single parent is a difficult but rewarding job.", batch: 6 },
  { id: 215, word: "Strict", translation: "qattiqqo'l", type: "Adj", example: "My history teacher was very strict but we learned a lot from her.", batch: 6 },
  { id: 216, word: "generation gap", translation: "avlodlar o'rtasidagi farq", type: "Noun", example: "There is a significant generation gap between me and my grandparents regarding technology.", batch: 6 },
  { id: 217, word: "hereditary", translation: "irsiy", type: "Adj", example: "Some diseases are hereditary and are passed down from parents to children.", batch: 6 },
  { id: 218, word: "family gathering / family get-together", translation: "oilaviy yig'in", type: "Noun", example: "We have a large family gathering every Christmas to celebrate together.", batch: 6 },
  { id: 219, word: "close-knit family", translation: "ahil oila", type: "Noun", example: "We are a very close-knit family and we talk to each other every day.", batch: 6 },
  { id: 220, word: "Widow/widower", translation: "beva ayol/erkak", type: "Noun", example: "The elderly widow lived alone in the large house after her husband passed away.", batch: 6 },
  { id: 221, word: "get on with / get along with", translation: "yaxshi chiqishmoq", type: "Verb", example: "I really get on with my new colleagues at the office.", batch: 6 },
  { id: 222, word: "to fall out with / to have a falling out", translation: "arazlashmoq", type: "Verb", example: "It's sad when siblings fall out with each other over small arguments.", batch: 6 },
  { id: 223, word: "spitting image", translation: "quyib qo'ygan nusxasi", type: "Noun", example: "He is the spitting image of his father when he was that age.", batch: 6 },
  { id: 224, word: "to follow in someone's footsteps", translation: "birovning izidan yurmoq", type: "Verb", example: "He decided to follow in his father's footsteps and become a lawyer.", batch: 6 },
  { id: 225, word: "black sheep (of the family)", translation: "oilaga isnod olib kelgan oila azosi", type: "Noun", example: "He was always considered the black sheep of the family because of his rebellious nature.", batch: 6 },

  // BATCH 7: FRIENDS
  { id: 226, word: "Keep in touch with friends", translation: "do'stlar aloqada bo'lmoq", type: "Verb", example: "I try to keep in touch with friends from high school through social media.", batch: 7 },
  { id: 227, word: "Lose touch with friends", translation: "do'stlar bilan aloqani uzmoq", type: "Verb", example: "It's easy to lose touch with friends when you move to a different city.", batch: 7 },
  { id: 228, word: "Drift apart (with)", translation: "uzoqlashmoq", type: "Verb", example: "We used to be best friends, but we started to drift apart after graduation.", batch: 7 },
  { id: 229, word: "Lifelong friend", translation: "bir umrlik do'st", type: "Noun", example: "He is my lifelong friend; we have known each other since we were five.", batch: 7 },
  { id: 230, word: "Hit it off", translation: "tezda til topishmoq", type: "Verb", example: "I met my new neighbor yesterday and we really hit it off immediately.", batch: 7 },
  { id: 231, word: "Stick together through thick and thin", translation: "yaxshi-yomon kunlarda birga bo'lmoq", type: "Verb", example: "True friends are those who stick together through thick and thin.", batch: 7 },
  { id: 232, word: "Have a lot in common / have similar interests", translation: "o'xshash jihatlari bor bo'lmoq", type: "Verb", example: "The reason we get along so well is that we have a lot in common.", batch: 7 },
  { id: 233, word: "A back stabber", translation: "ortdan pichoq uruvchi", type: "Noun", example: "Watch out for him; he is known for being a back stabber in the office.", batch: 7 },
  { id: 234, word: "Vindictive", translation: "kek saqlovchi", type: "Adj", example: "She is quite vindictive and never forgets even the smallest insult.", batch: 7 },
  { id: 235, word: "Spiteful", translation: "ichi qora", type: "Adj", example: "The spiteful comment he made really hurt her feelings.", batch: 7 },
  { id: 236, word: "Shoulder to cry on", translation: "suyanchiq", type: "Noun", example: "Whenever I'm feeling down, she is always there as a shoulder to cry on.", batch: 7 },
  { id: 237, word: "Confide in", translation: "ishonmoq, suyanmoq", type: "Verb", example: "He is the only person I feel comfortable enough to confide in with my secrets.", batch: 7 },
  { id: 238, word: "Sympathetic", translation: "hamdard", type: "Adj", example: "My teacher was very sympathetic when I told her about my family problems.", batch: 7 },
  { id: 239, word: "Respect your privacy", translation: "shaxsiy hayotingizni hurmat qilmoq", type: "Verb", example: "A good roommate should always respect your privacy when you are in your room.", batch: 7 },
  { id: 240, word: "Mentor", translation: "maslahatgo'y", type: "Noun", example: "My first boss acted as a mentor and guided me throughout my early career.", batch: 7 },
  { id: 241, word: "Inspiring", translation: "ruhlantiradigan", type: "Adj", example: "Her life story is incredibly inspiring to everyone who meets her.", batch: 7 },
  { id: 242, word: "Gifted/talented", translation: "talantli", type: "Adj", example: "The young pianist is extremely gifted and has already won many awards.", batch: 7 },
  { id: 243, word: "Daredevil/risk-taker", translation: "tavakkalchi odam", type: "Noun", example: "As a daredevil, he enjoys extreme sports like bungee jumping and skydiving.", batch: 7 },
  { id: 244, word: "Don't see eye to eye", translation: "bir-birini tushunmaslik", type: "Phrase", example: "My brother and I don't see eye to eye on many political issues.", batch: 7 },
  { id: 245, word: "Fair-weather friend", translation: "faqat yaxshi kunlarda bo'ladigan do'st", type: "Noun", example: "A fair-weather friend will leave you as soon as you run into trouble.", batch: 7 },
  { id: 246, word: "To have friends in high places", translation: "yuqori joylarda do'stlari bo'lmoq", type: "Verb", example: "It's useful to have friends in high places when you are starting a new project.", batch: 7 },
  { id: 247, word: "a pal, a buddy (US) mate (UK)", translation: "do'st, og'ayni", type: "Noun", example: "He's been my best buddy since we were in primary school together.", batch: 7 },
  { id: 248, word: "An acquaintance", translation: "tanish", type: "Noun", example: "He isn't exactly a friend, just a professional acquaintance from my old job.", batch: 7 },
  { id: 249, word: "circle of friends", translation: "do'stlar davrasi", type: "Noun", example: "She has a very large circle of friends from many different walks of life.", batch: 7 },
  { id: 250, word: "bump into", translation: "to'satdan uchrashib qolmoq", type: "Verb", example: "I didn't expect to bump into my former teacher at the grocery store.", batch: 7 },
  { id: 251, word: "Count on/rely on", translation: "ishonmoq, suyanmoq", type: "Verb", example: "You can always count on me to help you with your homework.", batch: 7 },
  { id: 252, word: "Bestie/ best buddy", translation: "eng yaxshi do'st", type: "Noun", example: "I tell my bestie everything because I know she will never judge me.", batch: 7 },
  { id: 253, word: "Make friends", translation: "do'stlashmoq", type: "Verb", example: "Joining a club is a great way to make friends in a new city.", batch: 7 },
  { id: 254, word: "to go in different directions / to lead separate lives", translation: "boshqa-boshqa yo'llardan bormoq", type: "Verb", example: "After high school, we all decided to go in different directions to pursue our careers.", batch: 7 },
  { id: 255, word: "To know someone inside out", translation: "birovni juda yaxshi bilmoq", type: "Verb", example: "My mother knows me inside out; she can tell if I'm lying in a second.", batch: 7 },

  // BATCH 8: TECHNOLOGY/TELEVISION
  { id: 256, word: "Technophile", translation: "texnologiyani xush ko'ruvchi odam", type: "Noun", example: "As a true technophile, he buys the newest smartphone every year.", batch: 8 },
  { id: 257, word: "Techie/tech-savvy", translation: "texnologiyalarni yaxshi biladigan odam", type: "Noun", example: "My brother is very tech-savvy; he fixed my computer in five minutes.", batch: 8 },
  { id: 258, word: "Technophobe", translation: "texnologiyalardan qo'rquvchi odam", type: "Noun", example: "My grandmother is a bit of a technophobe and refuses to use a smartphone.", batch: 8 },
  { id: 259, word: "cutting-edge", translation: "juda zamonaviy", type: "Adj", example: "The lab is equipped with cutting-edge technology for cancer research.", batch: 8 },
  { id: 260, word: "state-of-the-art", translation: "eng so'nggi rusumdagi", type: "Adj", example: "This new hospital features state-of-the-art medical equipment.", batch: 8 },
  { id: 261, word: "advanced", translation: "rivojlangan, zamonaviy", type: "Adj", example: "We use advanced software to track our company's global sales.", batch: 8 },
  { id: 262, word: "outdated/obsolete", translation: "eskirgan", type: "Adj", example: "Typewriters are now largely outdated in modern offices.", batch: 8 },
  { id: 263, word: "computer literate", translation: "kompyuter savodxonligi", type: "Adj", example: "In today's job market, being computer literate is no longer an option but a necessity.", batch: 8 },
  { id: 264, word: "computer buff", translation: "kompyuter bilimdoni", type: "Noun", example: "Being a computer buff, he spends his weekends building custom gaming PCs.", batch: 8 },
  { id: 265, word: "laptop", translation: "noutbuk", type: "Noun", example: "I prefer working on my laptop because it allows me to work from anywhere.", batch: 8 },
  { id: 266, word: "PC (personal computer)", translation: "shaxsiy kompyuter", type: "Noun", example: "My desktop PC is much more powerful than my tablet for video editing.", batch: 8 },
  { id: 267, word: "to boot up", translation: "kompyuterni yoqmoq", type: "Verb", example: "It takes almost five minutes for my old computer to boot up.", batch: 8 },
  { id: 268, word: "to crash", translation: "qotmoq", type: "Verb", example: "If you open too many programs at once, the system might crash.", batch: 8 },
  { id: 269, word: "to surf the internet", translation: "internetda qidirmoq", type: "Verb", example: "I spent the whole afternoon to surf the internet for holiday deals.", batch: 8 },
  { id: 270, word: "viral", translation: "mashhur, trendda", type: "Adj", example: "The funny video of the cat playing the piano went viral within hours.", batch: 8 },
  { id: 271, word: "e-commerce", translation: "elektron tijorat", type: "Noun", example: "The rise of e-commerce has made physical shopping less popular.", batch: 8 },
  { id: 272, word: "censorship", translation: "senzura, taqiq", type: "Noun", example: "Strong government censorship can limit the freedom of information online.", batch: 8 },
  { id: 273, word: "internet safety", translation: "internet xavfsizligi", type: "Noun", example: "Schools should teach children about internet safety to protect them from scammers.", batch: 8 },
  { id: 274, word: "hacker", translation: "haker", type: "Noun", example: "A skilled hacker managed to gain access to the bank's database.", batch: 8 },
  { id: 275, word: "cyber", translation: "kiber", type: "Adj", example: "We need stronger laws to combat various cyber threats in the digital age.", batch: 8 },
  { id: 276, word: "cybersecurity", translation: "kiber xavfsizlik", type: "Noun", example: "Investing in cybersecurity is vital for protecting sensitive customer data.", batch: 8 },
  { id: 277, word: "cybercrime", translation: "kiber jinoyat", type: "Noun", example: "Identity theft is a common type of cybercrime that affects millions of people.", batch: 8 },
  { id: 278, word: "user-friendly", translation: "foydalanishga qulay", type: "Adj", example: "The new app has a very user-friendly interface that even kids can navigate.", batch: 8 },
  { id: 279, word: "AI (artificial intelligence)", translation: "suniy intellekt", type: "Noun", example: "AI (artificial intelligence) is transforming the way we analyze large amounts of data.", batch: 8 },
  { id: 280, word: "To be glued to the screen", translation: "ekranga yopishib qolmoq", type: "Verb", example: "Children shouldn't be glued to the screen for more than two hours a day.", batch: 8 },
  { id: 281, word: "Broadcast", translation: "efirga uzatmoq", type: "Verb/Noun", example: "The Olympic opening ceremony was broadcast to millions of viewers worldwide.", batch: 8 },
  { id: 282, word: "Commercial", translation: "reklama, e'lon", type: "Noun", example: "I hate it when an exciting movie is interrupted by a long commercial.", batch: 8 },
  { id: 283, word: "Cheap source of entertainment", translation: "arzon ko'ngil ochish manbasi", type: "Noun", example: "Watching YouTube is a cheap source of entertainment compared to going to the cinema.", batch: 8 },
  { id: 284, word: "Current affairs", translation: "dolzarb mavzular", type: "Noun", example: "I watch the evening news to stay informed about international current affairs.", batch: 8 },
  { id: 285, word: "Propaganda", translation: "targ'ibot", type: "Noun", example: "The documentary was criticized for being a piece of political propaganda.", batch: 8 },
  { id: 286, word: "Sedentary lifestyle", translation: "kamharakat turmush tarsi", type: "Noun", example: "Working in an office often leads to a sedentary lifestyle and back problems.", batch: 8 },
  { id: 287, word: "A couch potato", translation: "ko'p tv ko'radigan odam", type: "Noun", example: "Stop being a couch potato and go for a walk outside!", batch: 8 },

  // BATCH 9: BOOKS & MOVIES
  { id: 288, word: "Avid reader", translation: "ko'p kitob o'quvchi odam", type: "Noun", example: "As an avid reader, she finishes at least two novels every week.", batch: 9 },
  { id: 289, word: "Fiction book", translation: "badiiy kitob", type: "Noun", example: "I prefer reading fiction book because it takes me to imaginary worlds.", batch: 9 },
  { id: 290, word: "Non-fiction book", translation: "ilmiy kitob", type: "Noun", example: "Reading a non-fiction book is a great way to learn about history or science.", batch: 9 },
  { id: 291, word: "Paperback/hardback", translation: "qog'oz muqovali/qattiq muqovali", type: "Noun", example: "I usually buy the paperback version because it's cheaper and lighter.", batch: 9 },
  { id: 292, word: "Plot", translation: "senariy, voqealar rivoji", type: "Noun", example: "The plot of the movie was so complicated that I had to watch it twice.", batch: 9 },
  { id: 293, word: "Page-turner", translation: "o'qiging sari o'qiging kelaveradigan", type: "Noun", example: "This thriller is a real page-turner; I couldn't put it down until 3 AM.", batch: 9 },
  { id: 294, word: "Very readable", translation: "juda o'qishga arziydigan", type: "Adj", example: "The author's style is very readable, making complex topics easy to understand.", batch: 9 },
  { id: 295, word: "Engrossing", translation: "o'ziga rom etadigan", type: "Adj", example: "It was such an engrossing story that I completely forgot about the time.", batch: 9 },
  { id: 296, word: "Thought-provoking", translation: "o'ylantirib qo'yadigan", type: "Adj", example: "The documentary was very thought-provoking and changed my view on climate change.", batch: 9 },
  { id: 297, word: "Protagonist", translation: "ijobiy obraz", type: "Noun", example: "The protagonist of the story is a young girl living in a small village.", batch: 9 },
  { id: 298, word: "Antagonist", translation: "salbiy obraz", type: "Noun", example: "Every great story needs a powerful antagonist to challenge the hero.", batch: 9 },
  { id: 299, word: "Highly recommended", translation: "ko'p tavsiya etiladigan", type: "Adj", example: "This new Italian restaurant is highly recommended by all my friends.", batch: 9 },
  { id: 300, word: "Bestseller", translation: "ko'p sotilgan kitob", type: "Noun", example: "His latest novel became an immediate bestseller in over twenty countries.", batch: 9 },
  { id: 301, word: "Provide a window to the world", translation: "dunyoga oyna tutmoq", type: "Verb", example: "Travel books provide a window to the world for those who cannot go abroad.", batch: 9 },
  { id: 302, word: "Escape into another world", translation: "boshqa dunyoga qochmoq", type: "Verb", example: "I love to escape into another world through fantasy literature.", batch: 9 },
  { id: 303, word: "Broaden your knowledge", translation: "bilimingizni kengaytirmoq", type: "Verb", example: "Reading widely helps to broaden your knowledge about different cultures.", batch: 9 },
  { id: 304, word: "Strain on the eye", translation: "ko'zga bo'lgan bosim", type: "Noun", example: "Reading in low light can cause a significant strain on the eye.", batch: 9 },
  { id: 305, word: "Worth seeing", translation: "ko'rishga arziydigan", type: "Adj", example: "The new art exhibition is definitely worth seeing if you are in the city.", batch: 9 },
  { id: 306, word: "Dubbed", translation: "dublyaj qilingan", type: "Adj", example: "I prefer watching movies with subtitles rather than dubbed versions.", batch: 9 },
  { id: 307, word: "Blockbuster", translation: "katta muvaffaqiyat qozongan film", type: "Noun", example: "The latest superhero movie is expected to be a massive summer blockbuster.", batch: 9 },
  { id: 308, word: "A big budget production", translation: "katta budjetli mahsulot", type: "Noun", example: "It was a big budget production with amazing special effects and famous actors.", batch: 9 },
  { id: 309, word: "Award-winning film", translation: "sovrindor film", type: "Noun", example: "We decided to watch the award-winning film that won three Oscars last year.", batch: 9 },
  { id: 310, word: "Lead role", translation: "bosh rol", type: "Noun", example: "She was chosen for the lead role after a very successful audition.", batch: 9 },
  { id: 311, word: "Star", translation: "bosh rolni ijro etmoq", type: "Verb", example: "He is set to star in a new romantic comedy coming out next month.", batch: 9 },
  { id: 312, word: "Totally believable performance", translation: "juda ishonarli ijro", type: "Noun", example: "The actor gave a totally believable performance as a tired detective.", batch: 9 },
  { id: 313, word: "Favourite scene", translation: "sevimli sahna", type: "Noun", example: "My favourite scene is the one where the two main characters finally meet.", batch: 9 },
  { id: 314, word: "Based on real life", translation: "real hayotga asoslangan", type: "Adj", example: "The movie is based on real life events that happened during the war.", batch: 9 },
  { id: 315, word: "Predictable", translation: "zerikarli, oldindan nima bo'lishini biladigan", type: "Adj", example: "The ending was so predictable that I knew exactly what would happen after ten minutes.", batch: 9 },
  { id: 316, word: "Stunning visual effects", translation: "lol qoldiruvchi visual effektlar", type: "Noun", example: "The stunning visual effects made the alien planet look incredibly real.", batch: 9 },
  { id: 317, word: "Memorable soundtrack", translation: "esda qolarli soundtrack", type: "Noun", example: "The film has a very memorable soundtrack that perfectly fits the mood.", batch: 9 },
  { id: 318, word: "Gripping", translation: "qiziqarli, etiborni o'ziga tortadigan", type: "Adj", example: "It was such a gripping story that I forgot to eat my dinner.", batch: 9 },
  { id: 319, word: "Nail-biting", translation: "hayajonli, nima bo'lishi xavotirli", type: "Adj", example: "The final match was a nail-biting experience for all the fans.", batch: 9 },
  { id: 320, word: "Remake", translation: "qaytadan olingan film", type: "Noun", example: "The new remake of the classic movie is surprisingly better than the original.", batch: 9 },
  { id: 321, word: "Sequel", translation: "film yoki kitobning keyingi qismi", type: "Noun", example: "Fans are eagerly waiting for the sequel to the popular fantasy series.", batch: 9 },
  { id: 322, word: "Extraterrestrial", translation: "o'zga sayyoradagi", type: "Adj", example: "The movie explores the possibility of extraterrestrial life visiting Earth.", batch: 9 },
  { id: 323, word: "Premiere of the film", translation: "film premyerasi", type: "Noun", example: "All the main actors attended the premiere of the film in London.", batch: 9 },
  { id: 324, word: "Not my cup of tea", translation: "mening qiziqishimga to'g'ri kelmaydi", type: "Phrase", example: "Horror movies are not my cup of tea; I prefer comedies or dramas.", batch: 9 },
  { id: 325, word: "Mimic bad behaviour", translation: "yomon xulqni o'zlashtirmoq", type: "Verb", example: "Parents worry that children might mimic bad behaviour they see on TV.", batch: 9 },
  { id: 326, word: "Time consuming", translation: "ko'p vaqt oladigan", type: "Adj", example: "Building this model ship was very time consuming but rewarding.", batch: 9 },
  { id: 327, word: "Superficial", translation: "yuzaki", type: "Adj", example: "His understanding of the problem was quite superficial and lacked depth.", batch: 9 },
  { id: 328, word: "Bedtime reading", translation: "uyqudan oldingi mutolaa", type: "Noun", example: "I usually choose something light and relaxing for my bedtime reading.", batch: 9 },
  { id: 329, word: "Tear-jerking", translation: "yig'latuvchi", type: "Adj", example: "The final scene of the movie was so tear-jerking that everyone in the cinema cried.", batch: 9 },
  { id: 330, word: "(Read) From cover to cover", translation: "boshidan oxirigacha", type: "Verb", example: "I loved the book so much that I read it from cover to cover in one day.", batch: 9 },

  // BATCH 10: FOOD & COOKING
  { id: 331, word: "Favourite dish", translation: "sevimli ovqat", type: "Noun", example: "My favourite dish is traditional plov made with lamb and carrots.", batch: 10 },
  { id: 332, word: "Delicacy", translation: "noyob taom", type: "Noun", example: "Caviar is considered a delicacy in many high-end restaurants.", batch: 10 },
  { id: 333, word: "Dine out", translation: "tashqarida ovqatlanmoq", type: "Verb", example: "On Fridays, my family likes to dine out at the local Italian bistro.", batch: 10 },
  { id: 334, word: "Staple food", translation: "eng ko’p yeyiladigan ovqat", type: "Noun", example: "Rice is the staple food for more than half of the world's population.", batch: 10 },
  { id: 335, word: "Delicious/delectable/yummy/mouth-watering", translation: "mazali", type: "Adj", example: "The chocolate cake looked absolutely delicious and smelled like heaven.", batch: 10 },
  { id: 336, word: "Terrific flavour", translation: "ajoyib tam", type: "Noun", example: "The soup had a terrific flavour thanks to the secret blend of spices.", batch: 10 },
  { id: 337, word: "Lovely aroma", translation: "xushbo’y hid", type: "Noun", example: "The lovely aroma of fresh bread filled the entire house.", batch: 10 },
  { id: 338, word: "Nutritious", translation: "to’yimli", type: "Adj", example: "Eggs and nuts are very nutritious and provide long-lasting energy.", batch: 10 },
  { id: 339, word: "Have a healthy diet", translation: "sog’lom ovqatlanmoq", type: "Verb", example: "It is important to have a healthy diet full of fruits and vegetables.", batch: 10 },
  { id: 340, word: "Home-cooked food", translation: "uyda qilingan ovqat", type: "Noun", example: "Nothing beats the taste of home-cooked food after a long day at work.", batch: 10 },
  { id: 341, word: "Vegan", translation: "vegetarian", type: "Noun", example: "Since becoming a vegan, she has discovered many new vegetable recipes.", batch: 10 },
  { id: 342, word: "Fussy eater", translation: "chimxo’r", type: "Noun", example: "My younger brother is a fussy eater who refuses to touch green vegetables.", batch: 10 },
  { id: 343, word: "Wide menu", translation: "keng menyu", type: "Noun", example: "The restaurant has a wide menu featuring dishes from around the world.", batch: 10 },
  { id: 344, word: "Beverage", translation: "ichimlik", type: "Noun", example: "The waiter brought us a refreshing beverage made with lime and mint.", batch: 10 },
  { id: 345, word: "Season", translation: "tuzlamoq, tuz qo’shmoq", type: "Verb", example: "You should season the meat with salt and pepper before grilling it.", batch: 10 },
  { id: 346, word: "Greasy/fatty", translation: "yog’li, moyli", type: "Adj", example: "I try to avoid greasy food like fried chicken to keep my heart healthy.", batch: 10 },
  { id: 347, word: "Overeating", translation: "keragidan ko’p ovqat yemoq", type: "Noun", example: "Overeating during the holidays can lead to stomach pain and weight gain.", batch: 10 },
  { id: 348, word: "Food poisoning", translation: "ovqatdan zaharlanish", type: "Noun", example: "Be careful with raw seafood, as it can cause serious food poisoning.", batch: 10 },
  { id: 349, word: "Obese", translation: "semiz", type: "Adj", example: "The doctor warned him that being obese increases the risk of diabetes.", batch: 10 },
  { id: 350, word: "Overcooked", translation: "ko’p pishirib yuborilgan", type: "Adj", example: "The steak was overcooked and felt like rubber when I tried to chew it.", batch: 10 },
  { id: 351, word: "Underdone", translation: "keragidan kam pishirilgan, xom", type: "Adj", example: "I sent the chicken back to the kitchen because it was still underdone.", batch: 10 },
  { id: 352, word: "Grab a bite to eat", translation: "bir tishlam yeb olmoq", type: "Verb", example: "Let's grab a bite to eat before the movie starts.", batch: 10 },
  { id: 353, word: "Have a sweet tooth", translation: "shirinxo’r, shirinlik ko’p yeyuvchi", type: "Verb", example: "I have a sweet tooth, so I can never say no to a piece of cake.", batch: 10 },
  { id: 354, word: "Tuck in/into", translation: "ko’p yemoq, paqqos tushirmoq", type: "Verb", example: "As soon as the pizza arrived, we all began to tuck in.", batch: 10 },
  { id: 355, word: "Comfort food", translation: "siqilganda kayfiyatni ko’tarish uchun yeyiladigan taom", type: "Noun", example: "Ice cream is my ultimate comfort food when I'm feeling stressed.", batch: 10 },
  { id: 356, word: "Processed food", translation: "qayta ishlangan ovqat", type: "Noun", example: "You should limit the amount of processed food in your daily diet.", batch: 10 },
  { id: 357, word: "Cuisine", translation: "oshxona,ovqat", type: "Noun", example: "I love exploring different types of international cuisine, especially Thai.", batch: 10 },
  { id: 358, word: "Ready meal", translation: "tayyor ovqat", type: "Noun", example: "When I don't have time to cook, I usually heat up a ready meal.", batch: 10 },
  { id: 359, word: "Restrain one's hunger", translation: "nafsini tiymoq", type: "Verb", example: "He tried to restrain one's hunger until the late dinner guests arrived.", batch: 10 },
  { id: 360, word: "Takeaway", translation: "olib ketish uchun tayyorlangan ovqat", type: "Noun", example: "We ordered a Chinese takeaway for dinner since we were too tired to cook.", batch: 10 },
  { id: 361, word: "To be dying of hunger", translation: "juda och qolmoq", type: "Verb", example: "I'm to be dying of hunger! Is the food ready yet?", batch: 10 },
  { id: 362, word: "To be full-up", translation: "judayam to’yib ketmoq", type: "Verb", example: "I can't eat another bite, I'm already to be full-up.", batch: 10 },
  { id: 363, word: "Bolt something down", translation: "yamlamay yutmoq", type: "Verb", example: "Don't bolt something down so quickly; you should enjoy the taste.", batch: 10 },
  { id: 364, word: "To eat like a horse", translation: "juda ko’p ovqat yemoq", type: "Verb", example: "He is quite thin, but he can eat like a horse at every meal.", batch: 10 },
  { id: 365, word: "To spoil appetite", translation: "ishtahani buzmoq", type: "Verb", example: "Eating snacks right before dinner will definitely to spoil appetite.", batch: 10 },
];

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('uz');
  const [activeCategory, setActiveCategory] = useState<Category>('writing');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [showExam, setShowExam] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const t = translations[lang];

  const vocab = useMemo(() => {
    const base = activeCategory === 'main' ? MAIN_VOCAB : WRITING_VOCAB;
    if (!searchTerm) return base;
    return base.filter(v => 
      v.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
      v.translation.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [activeCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-['Inter']">
      {!isFocusMode && !showExam && (
        <Sidebar 
          lang={lang} 
          setLang={setLang} 
          t={t} 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
        />
      )}
      
      {!isFocusMode && !showExam && (
        <div className="md:hidden bg-white border-b border-slate-100 p-4 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
              <span className="font-bold text-slate-800">EnglishGenius</span>
            </div>
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
            </button>
        </div>
      )}

      <main className={`flex-1 transition-all duration-300 ${isFocusMode || showExam ? '' : 'md:ml-64 lg:ml-72 p-4 md:p-8 lg:p-12'}`}>
        {showExam ? (
          <div className="animate-in fade-in duration-500">
            <div className="max-w-4xl mx-auto py-10">
                <ExamModule 
                    vocab={WRITING_VOCAB} 
                    onClose={() => setShowExam(false)} 
                />
            </div>
          </div>
        ) : (
          <VocabularyDashboard 
            lang={lang}
            t={t}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            vocab={vocab}
            mainCount={MAIN_VOCAB.length}
            writingCount={WRITING_VOCAB.length}
            isFocusMode={isFocusMode}
            setIsFocusMode={setIsFocusMode}
            onStartExam={() => setShowExam(true)}
          />
        )}
      </main>
    </div>
  );
};

export default App;
