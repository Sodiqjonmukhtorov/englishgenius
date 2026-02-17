
import React, { useState } from 'react';

interface NavbarProps {
  lang: 'en' | 'uz';
  setLang: (lang: 'en' | 'uz') => void;
  translations: any;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, translations }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              English<span className="text-indigo-600">Genius</span>
            </span>
          </div>

          {/* Desktop Menus */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#vocabulary" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">{translations[lang].vocabulary}</a>
            <a href="#grammar" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">{translations[lang].grammar}</a>
            <a href="#practice" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">{translations[lang].practice}</a>
          </div>

          {/* Language Switcher & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'uz' : 'en')}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors flex items-center gap-2"
            >
              <span className={lang === 'en' ? 'text-indigo-600' : 'text-slate-400'}>EN</span>
              <span className="text-slate-300">|</span>
              <span className={lang === 'uz' ? 'text-indigo-600' : 'text-slate-400'}>UZ</span>
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 py-4 px-4 space-y-4 shadow-xl">
          <a href="#vocabulary" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 hover:text-indigo-600">{translations[lang].vocabulary}</a>
          <a href="#grammar" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 hover:text-indigo-600">{translations[lang].grammar}</a>
          <a href="#practice" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 hover:text-indigo-600">{translations[lang].practice}</a>
        </div>
      )}
    </nav>
  );
};
