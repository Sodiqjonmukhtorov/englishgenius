
import React from 'react';
import { Language } from '../App';

interface SidebarProps {
  lang: Language;
  setLang: (l: Language) => void;
  t: any;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ lang, t, isOpen, onClose, setLang }) => {
  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[55] md:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 w-64 lg:w-72 bg-white border-r border-slate-100 z-[60] transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} flex flex-col`}>
        {/* Logo Section */}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-100">
              E
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">EnglishGenius</span>
          </div>

          {/* Main Nav */}
          <nav className="space-y-1">
            <h4 className="text-[10px] font-bold text-slate-300 tracking-[0.2em] mb-4 uppercase px-4">Menu</h4>
            <SidebarItem icon={<GridIcon />} label={t.learningPath} active={false} />
            <SidebarItem icon={<TranslateIcon />} label={t.vocabulary} active={true} />
            <SidebarItem icon={<DocIcon />} label="Grammar Guide" active={false} />
            <SidebarItem icon={<StarIcon />} label="Mastery Stats" active={false} />
          </nav>

          <nav className="mt-10 space-y-1">
            <h4 className="text-[10px] font-bold text-slate-300 tracking-[0.2em] mb-4 uppercase px-4">Practice</h4>
            <SidebarItem icon={<MicIcon />} label="Speaking Lab" active={false} />
            <SidebarItem icon={<PenIcon />} label="Essay Helper" active={false} />
            <SidebarItem icon={<PlayIcon />} label="Video Lessons" active={false} />
          </nav>
        </div>

        {/* Footer Sidebar */}
        <div className="mt-auto p-6 bg-slate-50/50 border-t border-slate-100">
          <div className="flex gap-2">
             <button onClick={() => setLang('en')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${lang === 'en' ? 'bg-[#101827] text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-200'}`}>EN</button>
             <button onClick={() => setLang('uz')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${lang === 'uz' ? 'bg-[#101827] text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-200'}`}>UZ</button>
          </div>
          <p className="text-[9px] text-slate-300 mt-4 text-center font-medium">Native Accent Suppression V2.0</p>
        </div>
      </aside>
    </>
  );
};

const SidebarItem = ({ icon, label, active }: { icon: any, label: string, active: boolean }) => (
  <div className={`flex items-center gap-4 px-4 py-3 rounded-2xl cursor-pointer transition-all ${active ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}>
    <div className={`w-6 h-6 flex items-center justify-center ${active ? 'text-indigo-600' : 'text-slate-400'}`}>
      {icon}
    </div>
    <span className="font-bold text-sm">{label}</span>
  </div>
);

// Icons
const GridIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>;
const DocIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const TranslateIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>;
const StarIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
const MicIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>;
const PenIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>;
const PlayIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
