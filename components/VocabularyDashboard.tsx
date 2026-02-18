
import React, { useState, useEffect, useRef } from 'react';
import { Category, VocabItem } from '../App';

interface VocabularyDashboardProps {
  lang: string;
  t: any;
  activeCategory: Category;
  setActiveCategory: (c: Category) => void;
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  vocab: VocabItem[];
  mainCount: number;
  writingCount: number;
  isFocusMode: boolean;
  setIsFocusMode: (f: boolean) => void;
  onStartExam: () => void;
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
  writingCount,
  isFocusMode,
  setIsFocusMode,
  onStartExam
}) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isPlaying, setIsPlaying] = useState<number | null>(null);
  
  // Ref to track if current playback loop should stop
  const stopPlayback = useRef(false);
  // Track toggle state for each word (Click 1, Click 2, etc)
  const playbackState = useRef<Record<number, number>>({});
  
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

  const findBestVoice = (langCode: string, gender: 'male' | 'female') => {
    const available = voices.filter(v => v.lang.startsWith(langCode.split('-')[0]));
    
    if (gender === 'male') {
      return available.find(v => 
        v.name.toLowerCase().includes('male') || 
        v.name.toLowerCase().includes('david') || 
        v.name.toLowerCase().includes('guy') || 
        v.name.toLowerCase().includes('mark')
      ) || voices.find(v => v.name.toLowerCase().includes('male')) || voices[0];
    } else {
      // Prioritize female voices
      return available.find(v => 
        v.name.toLowerCase().includes('female') || 
        v.name.toLowerCase().includes('zira') || 
        v.name.toLowerCase().includes('susan') || 
        v.name.toLowerCase().includes('filiz') || 
        v.name.toLowerCase().includes('sibel') ||
        v.name.toLowerCase().includes('rose') ||
        v.name.toLowerCase().includes('ayol')
      ) || voices.find(v => v.name.toLowerCase().includes('female')) || voices[0];
    }
  };

  const speak = (text: string, langCode: string, gender: 'male' | 'female') => {
    if (!synth || stopPlayback.current) return Promise.resolve();
    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = findBestVoice(langCode, gender);
      if (voice) {
        utterance.voice = voice;
      }
      utterance.lang = langCode;
      utterance.rate = 0.9;
      // Force female sound by pitch if specific female voice is not found
      utterance.pitch = gender === 'male' ? 0.8 : 1.4;
      
      utterance.onend = () => resolve(null);
      utterance.onerror = () => resolve(null);
      synth.speak(utterance);
    });
  };

  const handleAudio = async (item: VocabItem) => {
    if (!synth) return;
    
    // If clicking same item while playing, stop it
    if (isPlaying === item.id) {
        stopPlayback.current = true;
        synth.cancel();
        setIsPlaying(null);
        return;
    }
    
    // Stop any current global playback
    stopPlayback.current = false;
    synth.cancel();
    setIsPlaying(item.id);

    // Track click state
    const currentClicks = (playbackState.current[item.id] || 0) + 1;
    playbackState.current[item.id] = currentClicks;

    // First click (odd): EN -> UZ
    // Second click (even): UZ -> EN
    const enFirst = currentClicks % 2 !== 0;

    for (let i = 0; i < 5; i++) {
        if (stopPlayback.current) break;

        if (enFirst) {
            await speak(item.word, 'en-US', 'male');
            if (stopPlayback.current) break;
            await new Promise(r => setTimeout(r, 500));
            await speak(item.translation, 'uz-UZ', 'female');
        } else {
            await speak(item.translation, 'uz-UZ', 'female');
            if (stopPlayback.current) break;
            await new Promise(r => setTimeout(r, 500));
            await speak(item.word, 'en-US', 'male');
        }

        if (i < 4 && !stopPlayback.current) {
            await new Promise(r => setTimeout(r, 1000));
        }
    }
    
    if (isPlaying === item.id) {
        setIsPlaying(null);
    }
  };

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Improved highlighting logic for words like "To educate"
  const renderHighlightedExample = (example: string, word: string) => {
    if (!example) return null;
    
    // Extract base word to match in example (remove "To " and handle suffixes)
    const baseWord = word.toLowerCase().replace(/^to\s+/i, '').trim();
    
    // Regex that catches the word even if it has suffixes like -d, -ed, -s, -ing
    // We try to find the word in the example regardless of case
    const regex = new RegExp(`(${baseWord}[a-z]*)`, 'gi');
    const parts = example.split(regex);
    
    return (
      <p className="text-slate-200 text-lg font-medium leading-relaxed bg-white/5 p-5 rounded-2xl border border-white/10 shadow-inner">
        {parts.map((part, i) => {
            const isMatch = part.toLowerCase().includes(baseWord);
            return isMatch ? (
                <span key={i} className="text-yellow-400 font-black decoration-yellow-400/30 underline underline-offset-4">{part}</span>
            ) : (
                part
            );
        })}
      </p>
    );
  };

  return (
    <div className={`flex flex-col ${isFocusMode ? 'fixed inset-0 z-[100] bg-white h-screen overflow-y-auto' : 'space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700'}`}>
      
      {!isFocusMode && (
        <div className="relative bg-[#0f172a] rounded-[40px] p-8 md:p-14 overflow-hidden shadow-2xl">
          <div className="absolute top-8 left-8">
              <span className="bg-indigo-500/10 backdrop-blur-md border border-indigo-500/20 px-4 py-1.5 rounded-full text-[10px] font-black text-indigo-400 flex items-center gap-2 uppercase tracking-widest">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  EnglishGenius Mastery
              </span>
          </div>
          
          <div className="mt-8">
              <h1 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter leading-none">
                  {t.bannerTitle}
              </h1>
              <p className="text-slate-400 text-lg md:text-xl font-medium max-w-xl">
                  Repetition Mode: 5x (Male EN / Female UZ). Word highlighting active.
              </p>
          </div>
        </div>
      )}

      <div className={`${isFocusMode ? 'flex-1 p-8' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'}`}>
        
        {!isFocusMode && (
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
                          <span className="text-sm font-bold">Main List</span>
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
                          <span className="text-sm font-bold">Writing (Batches)</span>
                          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${activeCategory === 'writing' ? 'bg-white/20' : 'bg-slate-50'}`}>{writingCount}</span>
                      </div>
                  </div>
              </div>

              <div className="bg-indigo-600 p-8 rounded-[30px] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest mb-4 text-indigo-200">Test Your Progress</h5>
                  <h4 className="text-2xl font-black mb-4 leading-tight">Mastery Exam</h4>
                  <button 
                    onClick={onStartExam}
                    disabled={vocab.length === 0}
                    className="w-full py-4 bg-white text-indigo-600 font-black rounded-2xl shadow-xl hover:bg-slate-50 active:scale-95 transition-all text-sm uppercase tracking-widest disabled:opacity-50"
                  >
                    START EXAM
                  </button>
              </div>
          </div>
        )}

        <div className={`${isFocusMode ? 'bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden' : 'lg:col-span-9 bg-white rounded-[40px] border border-slate-100 shadow-xl overflow-hidden min-h-[600px]'}`}>
            <div className={`p-8 border-b border-slate-50 flex flex-wrap items-center justify-between gap-4 ${isFocusMode ? 'bg-slate-900 text-white' : 'bg-white'}`}>
                <div className="relative max-w-md w-full">
                    <input 
                        type="text" 
                        placeholder={t.search} 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`w-full py-4 px-12 rounded-2xl outline-none font-medium text-sm transition-all ${isFocusMode ? 'bg-slate-800 text-white placeholder-slate-500 border-transparent focus:border-indigo-500' : 'bg-slate-50 text-slate-600 border border-transparent focus:border-indigo-100 focus:bg-white'}`}
                    />
                    <svg className="w-5 h-5 text-slate-300 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => setIsFocusMode(!isFocusMode)}
                    className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all shadow-lg ${isFocusMode ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}
                  >
                    {isFocusMode ? "Exit Focus" : "Focus Mode"}
                  </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                {vocab.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-32 text-slate-300 gap-4">
                    <svg className="w-16 h-16 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    <p className="font-bold text-xl uppercase tracking-widest opacity-50">Kutmoqdaman...</p>
                  </div>
                ) : (
                  <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50">
                            <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest w-20">ID</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">English Word</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                            <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Uzbek Translation</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {vocab.map((item, index) => {
                            const nextItem = vocab[index + 1];
                            const isBatchEnd = item.batch && (!nextItem || nextItem.batch !== item.batch);
                            
                            return (
                                <React.Fragment key={item.id}>
                                    <tr 
                                      onClick={() => toggleExpand(item.id)}
                                      className={`hover:bg-indigo-50/20 transition-all group cursor-pointer ${expandedId === item.id ? 'bg-indigo-50/50' : ''}`}
                                    >
                                        <td className="px-8 py-6 text-slate-300 font-black text-xs">{(index + 1).toString().padStart(3, '0')}</td>
                                        <td className="px-8 py-6">
                                            <span className={`font-bold text-slate-800 ${isFocusMode ? 'text-2xl' : 'text-sm'}`}>{item.word}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-[10px] font-black px-2 py-1 bg-slate-100 text-slate-400 rounded-md uppercase tracking-tighter">{item.type}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`font-semibold text-slate-500 italic ${isFocusMode ? 'text-xl' : 'text-sm'}`}>{item.translation}</span>
                                        </td>
                                    </tr>
                                    
                                    {expandedId === item.id && (
                                        <tr>
                                            <td colSpan={4} className="p-0">
                                                <div className="bg-[#0f172a] p-10 relative overflow-hidden animate-in slide-in-from-top-2 duration-300 border-y border-slate-800">
                                                    <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
                                                        <svg className="w-32 h-32 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.017C7.91244 16 7.017 16.8954 7.017 18V21H14.017ZM14.017 21H17.017C18.1216 21 19.017 20.1046 19.017 19V11H21.017V9H19.017V6C19.017 4.89543 18.1216 4 17.017 4H7.017C5.91244 4 5.017 4.89543 5.017 6V9H3.017V11H5.017V19C5.017 20.1046 5.91244 21 7.017 21H10.017" /></svg>
                                                    </div>
                                                    <div className="max-w-4xl mx-auto relative z-10">
                                                        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                                                            <div className="flex-1">
                                                                <div className="flex items-center gap-4 mb-2">
                                                                    <h2 className="font-black text-white text-5xl tracking-tighter">{item.word}</h2>
                                                                    <span className="text-[10px] font-black text-indigo-400 border border-indigo-400/30 px-2 py-1 rounded-md uppercase tracking-widest">{item.type}</span>
                                                                </div>
                                                                <p className="text-2xl text-indigo-300 italic mb-8">"{item.translation}"</p>
                                                                
                                                                <div className="space-y-3">
                                                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                                                        Example Sentence
                                                                    </span>
                                                                    {renderHighlightedExample(item.example, item.word)}
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="shrink-0 group">
                                                                <button 
                                                                    onClick={(e) => { e.stopPropagation(); handleAudio(item); }} 
                                                                    className={`w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all relative overflow-hidden ${isPlaying === item.id ? 'bg-red-500 text-white' : 'bg-white text-indigo-600 hover:scale-105 shadow-2xl active:scale-95'}`}
                                                                >
                                                                    {isPlaying === item.id ? (
                                                                        <div className="flex flex-col items-center">
                                                                            <div className="flex items-center gap-1 mb-1">
                                                                                <span className="w-1.5 h-4 bg-white animate-[bounce_0.6s_infinite] rounded-full"></span>
                                                                                <span className="w-1.5 h-6 bg-white animate-[bounce_0.8s_infinite] rounded-full"></span>
                                                                                <span className="w-1.5 h-3 bg-white animate-[bounce_1s_infinite] rounded-full"></span>
                                                                            </div>
                                                                            <span className="text-[8px] font-bold uppercase tracking-widest">Stop</span>
                                                                        </div>
                                                                    ) : (
                                                                        <>
                                                                            <svg className="w-10 h-10 ml-1 mb-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                                                                            <span className="text-[8px] font-black uppercase tracking-tighter">Listen 5x</span>
                                                                        </>
                                                                    )}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}

                                    {isBatchEnd && item.batch && (
                                        <tr>
                                            <td colSpan={4} className="px-8 py-10">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-px bg-slate-100 flex-1"></div>
                                                    <span className="bg-indigo-600 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">Batch {item.batch} Completed</span>
                                                    <div className="h-px bg-slate-100 flex-1"></div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </tbody>
                  </table>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};
