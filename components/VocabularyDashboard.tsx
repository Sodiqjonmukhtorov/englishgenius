
import React, { useState, useEffect } from 'react';
import { Category } from '../App';

interface VocabularyDashboardProps {
  lang: string;
  t: any;
  activeCategory: Category;
  setActiveCategory: (c: Category) => void;
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  vocab: any[];
  mainCount: number;
  writingCount: number;
}

export const VocabularyDashboard: React.FC<VocabularyDashboardProps> = ({ 
  lang, 
  t, 
  activeCategory, 
  setActiveCategory, 
  searchTerm, 
  setSearchTerm, 
  vocab,
  mainCount,
  writingCount
}) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [audioClickCount, setAudioClickCount] = useState<Record<number, number>>({});
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isPlaying, setIsPlaying] = useState<number | null>(null);
  
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

  useEffect(() => {
    if (!synth) return;
    const loadVoices = () => {
      const v = synth.getVoices();
      setVoices(v);
    };
    loadVoices();
    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = loadVoices;
    }
  }, [synth]);

  const findBestVoice = (type: 'en_male' | 'uz_female') => {
    if (type === 'en_male') {
      return voices.find(v => 
        v.lang.startsWith('en') && 
        (v.name.toLowerCase().includes('male') || 
         v.name.toLowerCase().includes('david') || 
         v.name.toLowerCase().includes('guy') || 
         v.name.toLowerCase().includes('mark'))
      ) || voices.find(v => v.lang.startsWith('en'));
    } else {
      const trFemale = voices.find(v => 
        v.lang.startsWith('tr') && 
        (v.name.toLowerCase().includes('female') || 
         v.name.toLowerCase().includes('sibel') || 
         v.name.toLowerCase().includes('filiz') || 
         v.name.toLowerCase().includes('emine'))
      );
      return trFemale || 
             voices.find(v => v.lang.startsWith('tr')) || 
             voices.find(v => v.name.toLowerCase().includes('female'));
    }
  };

  const speak = (text: string, voiceType: 'en_male' | 'uz_female') => {
    if (!synth) return;
    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = findBestVoice(voiceType);
      
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = voiceType === 'en_male' ? 'en-US' : 'tr-TR';
      }

      if (voiceType === 'en_male') {
        utterance.rate = 0.9;
        utterance.pitch = 0.85;
      } else {
        utterance.rate = 0.8;
        utterance.pitch = 1.3;
      }

      utterance.onend = () => setTimeout(resolve, 500);
      utterance.onerror = () => resolve(null);
      synth.speak(utterance);
    });
  };

  const handleAudio = async (item: any) => {
    if (!synth || isPlaying === item.id) return;
    synth.cancel();
    setIsPlaying(item.id);

    const currentCount = audioClickCount[item.id] || 0;
    const isFirstMode = currentCount % 2 === 0;
    setAudioClickCount(prev => ({ ...prev, [item.id]: currentCount + 1 }));

    for (let i = 0; i < 5; i++) {
      if (isFirstMode) {
        await speak(item.word, 'en_male');
        await speak(item.translation, 'uz_female');
      } else {
        await speak(item.translation, 'uz_female');
        await speak(item.word, 'en_male');
      }
      if (i < 4) await new Promise(r => setTimeout(r, 700));
    }
    setIsPlaying(null);
  };

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getImageUrl = (item: any) => {
    const tags = item.imgTag || item.word.split(' ')[0];
    return `https://loremflickr.com/600/450/${encodeURIComponent(tags)}/all?lock=${item.id}`;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Banner */}
      <div className="relative bg-[#0f172a] rounded-[40px] p-8 md:p-14 overflow-hidden shadow-2xl">
        <div className="absolute top-8 left-8">
            <span className="bg-indigo-500/10 backdrop-blur-md border border-indigo-500/20 px-4 py-1.5 rounded-full text-[10px] font-black text-indigo-400 flex items-center gap-2 uppercase tracking-widest">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h14a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                Contextual Learning
            </span>
        </div>
        
        <div className="mt-8">
            <h1 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter leading-none">
                {t.bannerTitle}
            </h1>
            <p className="text-slate-400 text-lg md:text-xl font-medium max-w-xl">
                So'zlarni <span className="text-indigo-400 font-bold underline decoration-indigo-500/30">haqiqiy hayotiy rasmlar</span> va to'g'ri talaffuz orqali o'rganing.
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Nav Sidebar */}
        <div className="lg:col-span-3 space-y-6">
            <div className="bg-white p-6 rounded-[30px] border border-slate-100 shadow-sm">
                <h4 className="text-[10px] font-bold text-slate-300 tracking-[0.2em] mb-6 uppercase px-2">{t.categories}</h4>
                <div className="space-y-3">
                    <div 
                        onClick={() => setActiveCategory('main')}
                        className={`p-4 rounded-2xl flex items-center justify-between transition-all cursor-pointer ${
                            activeCategory === 'main' 
                            ? 'bg-[#101827] text-white shadow-xl' 
                            : 'bg-white border border-slate-100 text-slate-600'
                        }`}
                    >
                        <span className="text-sm font-bold">Vocabulary List</span>
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${activeCategory === 'main' ? 'bg-white/20' : 'bg-slate-50'}`}>{mainCount}</span>
                    </div>
                    
                    <div 
                        onClick={() => setActiveCategory('writing')}
                        className={`p-4 rounded-2xl flex items-center justify-between transition-all cursor-pointer ${
                            activeCategory === 'writing'
                            ? 'bg-[#101827] text-white shadow-xl'
                            : 'bg-white border border-slate-100 text-slate-600'
                        }`}
                    >
                        <span className="text-sm font-bold">Writing Special</span>
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${activeCategory === 'writing' ? 'bg-white/20' : 'bg-slate-50'}`}>{writingCount}</span>
                    </div>
                </div>
            </div>

            <div className="bg-[#1e1b4b] p-6 rounded-[30px] text-white shadow-lg border border-white/5">
               <h5 className="text-[10px] font-black uppercase tracking-widest mb-4 text-indigo-400">Vizual Xotira</h5>
               <p className="text-xs font-medium leading-relaxed opacity-70">
                 Biz har bir so'zga uning ma'nosini ochib beruvchi <span className="text-indigo-300">maxsus rasmlarni</span> biriktirdik. Ko'ring, eshiting va takrorlang!
               </p>
            </div>
        </div>

        {/* Content Table */}
        <div className="lg:col-span-9 bg-white rounded-[40px] border border-slate-100 shadow-xl overflow-hidden min-h-[600px]">
            <div className="p-8 border-b border-slate-50">
                <div className="relative max-w-md">
                    <input 
                        type="text" 
                        placeholder={t.search} 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full py-4 px-12 bg-slate-50 rounded-2xl outline-none text-slate-600 font-medium text-sm border border-transparent focus:border-indigo-100 focus:bg-white transition-all"
                    />
                    <svg className="w-5 h-5 text-slate-300 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50">
                            <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest w-20">ID</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">English</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Uzbek</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Visuals</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {vocab.map((item, index) => (
                            <React.Fragment key={item.id}>
                                <tr 
                                  onClick={() => toggleExpand(item.id)}
                                  className={`hover:bg-indigo-50/20 transition-all group cursor-pointer ${expandedId === item.id ? 'bg-indigo-50/50' : ''}`}
                                >
                                    <td className="px-8 py-8 text-xs text-slate-300 font-black">{(index + 1).toString().padStart(2, '0')}</td>
                                    <td className="px-8 py-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-lg group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                                {item.word.charAt(0)}
                                            </div>
                                            <span className="text-sm font-bold text-slate-800">{item.word}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-8">
                                        <span className="text-sm font-semibold text-slate-400 italic">{item.translation}</span>
                                    </td>
                                    <td className="px-8 py-8 text-center">
                                        <div className={`w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center transition-all mx-auto ${expandedId === item.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-300 group-hover:text-indigo-600 group-hover:border-indigo-100'}`}>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                                        </div>
                                    </td>
                                </tr>
                                {expandedId === item.id && (
                                    <tr>
                                        <td colSpan={4} className="p-0 border-b border-slate-100">
                                            <div className="bg-[#0f172a] p-8 md:p-14 animate-in slide-in-from-top-2 duration-500 overflow-hidden relative">
                                                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.08),transparent)]"></div>
                                                
                                                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-6xl mx-auto relative z-10">
                                                    
                                                    {/* Contextual Illustration */}
                                                    <div className="md:col-span-4">
                                                        <div className="relative">
                                                            <div className="absolute -inset-2 bg-indigo-500/20 blur-xl rounded-[40px]"></div>
                                                            <div className="relative aspect-square w-full bg-slate-800 rounded-[35px] overflow-hidden border border-white/10 shadow-2xl group">
                                                                <img 
                                                                    src={getImageUrl(item)} 
                                                                    alt={item.word}
                                                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                                                />
                                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                                                                <div className="absolute bottom-6 left-6 flex items-center gap-2">
                                                                    <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse"></div>
                                                                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Real-world Reference</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Contextual Details */}
                                                    <div className="md:col-span-5 text-center md:text-left space-y-6">
                                                        <div className="space-y-2">
                                                            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">{item.type}</span>
                                                            <h2 className="text-6xl font-black text-white tracking-tighter leading-none">{item.word}</h2>
                                                            <div className="flex items-center justify-center md:justify-start gap-4">
                                                                <div className="h-px w-8 bg-indigo-500/50"></div>
                                                                <p className="text-3xl font-medium text-indigo-300 italic">"{item.translation}"</p>
                                                            </div>
                                                        </div>
                                                        <p className="text-sm text-slate-400 leading-relaxed font-medium">
                                                            Ushbu rasm "{item.word}" tushunchasini to'liq ifodalaydi. Vizual yondashuv so'zni kontekstda tushunishga yordam beradi.
                                                        </p>
                                                        
                                                        <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-4">
                                                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                                                                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                                                <span className="text-[10px] font-bold text-slate-300 uppercase">En: Male</span>
                                                            </div>
                                                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                                                                <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                                                                <span className="text-[10px] font-bold text-slate-300 uppercase">Uz: Female (Tr Engine)</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Play Session */}
                                                    <div className="md:col-span-3 flex flex-col items-center">
                                                        <button 
                                                            onClick={(e) => { e.stopPropagation(); handleAudio(item); }}
                                                            className={`w-36 h-36 bg-white rounded-full flex items-center justify-center shadow-2xl transition-all relative group ${isPlaying === item.id ? 'scale-110' : 'hover:scale-105 active:scale-95'}`}
                                                        >
                                                            {isPlaying === item.id ? (
                                                                <div className="flex items-end gap-2 h-12">
                                                                    <div className="w-3 h-6 bg-indigo-600 rounded-full animate-bounce"></div>
                                                                    <div className="w-3 h-12 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                                                    <div className="w-3 h-8 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                                                                </div>
                                                            ) : (
                                                                <svg className="w-20 h-20 text-indigo-600 translate-x-1" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                                                            )}
                                                            {isPlaying === item.id && (
                                                                <div className="absolute -inset-4 border border-indigo-500/20 rounded-full animate-ping"></div>
                                                            )}
                                                        </button>
                                                        <p className="mt-8 text-[11px] font-black text-slate-500 uppercase tracking-[0.3em]">
                                                            {isPlaying === item.id ? "Play Cycle active" : "Play 5x Repetition"}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                                
                                {/* Visual Separators for Writing category batches */}
                                {activeCategory === 'writing' && index === 37 && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-12">
                                            <div className="relative flex items-center justify-center">
                                                <div className="absolute inset-0 flex items-center">
                                                    <div className="w-full border-t-[3px] border-dashed border-indigo-100"></div>
                                                </div>
                                                <div className="relative px-6 bg-white flex flex-col items-center gap-2">
                                                    <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
                                                        Batch #1 Complete
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                                {activeCategory === 'writing' && index === 70 && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-12">
                                            <div className="relative flex items-center justify-center">
                                                <div className="absolute inset-0 flex items-center">
                                                    <div className="w-full border-t-[3px] border-dashed border-indigo-100"></div>
                                                </div>
                                                <div className="relative px-6 bg-white flex flex-col items-center gap-2">
                                                    <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
                                                        Batch #2 Complete
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                                {activeCategory === 'writing' && index === 111 && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-12">
                                            <div className="relative flex items-center justify-center">
                                                <div className="absolute inset-0 flex items-center">
                                                    <div className="w-full border-t-[3px] border-dashed border-indigo-100"></div>
                                                </div>
                                                <div className="relative px-6 bg-white flex flex-col items-center gap-2">
                                                    <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
                                                        Batch #3 Complete
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                                {activeCategory === 'writing' && index === 142 && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-12">
                                            <div className="relative flex items-center justify-center">
                                                <div className="absolute inset-0 flex items-center">
                                                    <div className="w-full border-t-[3px] border-dashed border-indigo-100"></div>
                                                </div>
                                                <div className="relative px-6 bg-white flex flex-col items-center gap-2">
                                                    <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
                                                        Batch #4 Complete
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                                {activeCategory === 'writing' && index === 182 && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-12">
                                            <div className="relative flex items-center justify-center">
                                                <div className="absolute inset-0 flex items-center">
                                                    <div className="w-full border-t-[3px] border-dashed border-indigo-100"></div>
                                                </div>
                                                <div className="relative px-6 bg-white flex flex-col items-center gap-2">
                                                    <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
                                                        Batch #5 Complete
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                                {activeCategory === 'writing' && index === 224 && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-12">
                                            <div className="relative flex items-center justify-center">
                                                <div className="absolute inset-0 flex items-center">
                                                    <div className="w-full border-t-[3px] border-dashed border-indigo-100"></div>
                                                </div>
                                                <div className="relative px-6 bg-white flex flex-col items-center gap-2">
                                                    <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
                                                        Batch #6 Complete
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                                {activeCategory === 'writing' && index === 254 && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-12">
                                            <div className="relative flex items-center justify-center">
                                                <div className="absolute inset-0 flex items-center">
                                                    <div className="w-full border-t-[3px] border-dashed border-indigo-100"></div>
                                                </div>
                                                <div className="relative px-6 bg-white flex flex-col items-center gap-2">
                                                    <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
                                                        Batch #7 Complete
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};
