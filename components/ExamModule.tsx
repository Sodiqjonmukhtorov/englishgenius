
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { VocabItem } from '../App';

interface ExamModuleProps {
  vocab: VocabItem[];
  onClose: () => void;
}

interface Question {
  type: 'en-to-uz' | 'uz-to-en';
  item: VocabItem;
}

interface UserAnswer {
  question: Question;
  userInput: string;
  isCorrect: boolean;
}

export const ExamModule: React.FC<ExamModuleProps> = ({ vocab, onClose }) => {
  const [step, setStep] = useState<'config' | 'quiz' | 'result'>('config');
  const [selectedBatches, setSelectedBatches] = useState<number[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [currentValue, setCurrentValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Updated to match the user's specific batches
  const BATCH_RANGES = [
    { label: 'Batch 1 (Education)', range: [1, 38] },
    { label: 'Batch 2 (Hometown)', range: [39, 71] },
    { label: 'Batch 3 (Housing)', range: [72, 112] },
    { label: 'Batch 4 (Hobbies)', range: [113, 143] },
    { label: 'Batch 5 (Personality)', range: [144, 183] },
    { label: 'Batch 6 (Family)', range: [184, 225] },
    { label: 'Batch 7 (Friends)', range: [226, 255] },
    { label: 'Batch 8 (Technology)', range: [256, 287] },
    { label: 'Batch 9 (Books & Movies)', range: [288, 330] },
    { label: 'Batch 10 (Food & Cooking)', range: [331, 365] },
  ];

  useEffect(() => {
    if (step === 'quiz' && inputRef.current) {
        inputRef.current.focus();
    }
  }, [step, currentIdx]);

  const toggleBatch = (idx: number) => {
    if (selectedBatches.includes(idx)) {
      setSelectedBatches(selectedBatches.filter(b => b !== idx));
    } else {
      setSelectedBatches([...selectedBatches, idx]);
    }
  };

  const startExam = () => {
    let pool = vocab;
    if (selectedBatches.length > 0) {
      pool = vocab.filter(v => {
        return selectedBatches.some(bIdx => {
          const [start, end] = BATCH_RANGES[bIdx].range;
          return v.id >= start && v.id <= end;
        });
      });
    }

    if (pool.length === 0) {
        alert("Tanlangan bo'limlar bo'sh!");
        return;
    }

    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    const pickedCount = Math.min(pool.length, 20); // Show 20 questions
    const picked = shuffled.slice(0, pickedCount);

    const generated: Question[] = picked.map(item => ({
      type: Math.random() > 0.5 ? 'en-to-uz' : 'uz-to-en',
      item
    }));

    setQuestions(generated);
    setAnswers([]);
    setCurrentIdx(0);
    setCurrentValue('');
    setStep('quiz');
  };

  const normalize = (str: string) => str.toLowerCase().replace(/\(.*\)/g, '').trim();

  const handleNext = () => {
    const q = questions[currentIdx];
    const correctVal = q.type === 'en-to-uz' ? q.item.translation : q.item.word;
    
    const isCorrect = normalize(currentValue) === normalize(correctVal);

    setAnswers([...answers, { question: q, userInput: currentValue, isCorrect }]);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setCurrentValue('');
    } else {
      setStep('result');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentValue.trim()) {
        handleNext();
    }
  };

  const score = answers.filter(a => a.isCorrect).length;

  return (
    <div className="fixed inset-0 bg-slate-50 z-[100] flex flex-col overflow-hidden animate-in fade-in duration-500">
      <div className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">E</div>
              <span className="font-bold text-slate-800 tracking-tight">Writing Mastery (Written)</span>
          </div>
          <button 
            onClick={onClose}
            className="p-3 text-slate-400 hover:bg-slate-50 rounded-xl transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-10">
        <div className="max-w-4xl mx-auto w-full">
            {step === 'config' && (
              <div className="bg-white rounded-[40px] p-8 md:p-14 shadow-2xl shadow-indigo-100 border border-indigo-50/50 animate-in zoom-in-95 duration-500 text-center">
                <h2 className="text-4xl font-black text-slate-900 mb-4">Yozma Imtihon</h2>
                <p className="text-slate-500 font-medium mb-10">
                  Bo'limni tanlang va tarjimani o'zingiz yozing.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                    {BATCH_RANGES.map((b, i) => (
                        <div 
                          key={i}
                          onClick={() => toggleBatch(i)}
                          className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex flex-col items-center gap-3 ${selectedBatches.includes(i) ? 'border-indigo-600 bg-indigo-50 shadow-lg' : 'border-slate-100 hover:border-indigo-200'}`}
                        >
                            <span className={`text-xs font-black uppercase tracking-widest ${selectedBatches.includes(i) ? 'text-indigo-600' : 'text-slate-300'}`}>{b.label}</span>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedBatches.includes(i) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-200'}`}>
                                {selectedBatches.includes(i) && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col md:flex-row gap-4">
                    <button onClick={() => setSelectedBatches(BATCH_RANGES.map((_, i) => i))} className="flex-1 py-5 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all uppercase tracking-widest text-xs">Hammasi</button>
                    <button onClick={startExam} disabled={selectedBatches.length === 0} className="flex-1 py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl hover:bg-indigo-700 active:scale-95 transition-all uppercase tracking-widest text-xs disabled:opacity-50">Boshlash</button>
                </div>
              </div>
            )}

            {step === 'quiz' && (
                <div className="animate-in slide-in-from-bottom-10 duration-500">
                    <div className="mb-10 text-center">
                        <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">So'z {currentIdx + 1} / {questions.length}</span>
                        <h3 className="text-6xl font-black text-slate-900 mt-6 tracking-tighter mb-12">
                            {questions[currentIdx].type === 'en-to-uz' 
                              ? questions[currentIdx].item.word 
                              : questions[currentIdx].item.translation}
                        </h3>
                        
                        <div className="max-w-xl mx-auto space-y-4">
                            <input 
                                ref={inputRef}
                                type="text"
                                placeholder="Tarjimani yozing..."
                                value={currentValue}
                                onChange={(e) => setCurrentValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                className="w-full py-6 px-10 rounded-[30px] border-4 border-slate-100 focus:border-indigo-600 outline-none text-2xl font-bold text-slate-800 transition-all shadow-inner bg-slate-50"
                            />
                            <div className="flex items-center justify-between px-4">
                                <span className="text-xs text-slate-400 font-medium">Davom etish uchun 'Enter' bosing</span>
                                <button 
                                    onClick={handleNext}
                                    disabled={!currentValue.trim()}
                                    className="px-10 py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 active:scale-95 disabled:opacity-30 transition-all uppercase tracking-widest text-xs"
                                >
                                    Keyingisi
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {step === 'result' && (
                <div className="animate-in zoom-in-95 duration-700 space-y-12 pb-20">
                    <div className="bg-white rounded-[40px] p-10 md:p-14 shadow-2xl border border-slate-100 text-center">
                        <h2 className="text-5xl font-black text-slate-900 mb-2 tracking-tighter">Natija</h2>
                        <div className="inline-block py-6 px-12 bg-indigo-50 rounded-[35px] mt-6">
                            <span className="text-8xl font-black text-indigo-600">{score}</span>
                            <span className="text-2xl font-bold text-indigo-300 ml-4">/ {questions.length}</span>
                        </div>
                        <div className="mt-12 flex gap-4 max-w-sm mx-auto">
                            <button onClick={() => setStep('config')} className="flex-1 py-5 bg-[#101827] text-white font-black rounded-2xl shadow-xl hover:bg-slate-800 transition-all">Restart</button>
                            <button onClick={onClose} className="flex-1 py-5 bg-white border-2 border-slate-100 text-slate-600 font-black rounded-2xl">Dashboard</button>
                        </div>
                    </div>

                    <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-xl border border-slate-100">
                        <h3 className="text-2xl font-black text-slate-900 mb-8 px-2 flex items-center gap-3">
                            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                            Xatolar tahlili
                        </h3>
                        <div className="space-y-4">
                            {answers.map((a, i) => (
                                <div key={i} className={`p-6 rounded-3xl border flex flex-col md:flex-row md:items-start justify-between gap-6 transition-all ${a.isCorrect ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
                                    <div className="flex gap-5 flex-1">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Question</span>
                                                {a.isCorrect ? (
                                                    <span className="text-emerald-600 font-bold text-[10px] uppercase">✓ TO'G'RI</span>
                                                ) : (
                                                    <span className="text-rose-600 font-bold text-[10px] uppercase">✗ XATO</span>
                                                )}
                                            </div>
                                            <p className="text-xl font-black text-slate-800">
                                                {a.question.type === 'en-to-uz' ? a.question.item.word : a.question.item.translation}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="md:text-right shrink-0">
                                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Siz yozganingiz:</p>
                                        <p className={`text-lg font-bold ${a.isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>{a.userInput || '(bo\'sh)'}</p>
                                        {!a.isCorrect && (
                                            <>
                                                <p className="text-xs font-bold text-slate-400 uppercase mt-3 mb-1">Aslida:</p>
                                                <p className="text-lg font-black text-indigo-600">
                                                    {a.question.type === 'en-to-uz' ? a.question.item.translation : a.question.item.word}
                                                </p>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
