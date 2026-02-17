
import React from 'react';

interface FooterProps {
  lang: 'en' | 'uz';
  translations: any;
}

export const Footer: React.FC<FooterProps> = ({ lang, translations }) => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              English<span className="text-indigo-600">Genius</span>
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm text-slate-500 font-medium">
            <a href="#vocabulary" className="hover:text-indigo-600">{translations[lang].vocabulary}</a>
            <a href="#grammar" className="hover:text-indigo-600">{translations[lang].grammar}</a>
            <a href="#practice" className="hover:text-indigo-600">{translations[lang].practice}</a>
          </div>

          <p className="text-sm text-slate-400 text-center">
            © {new Date().getFullYear()} EnglishGenius.
          </p>
        </div>
      </div>
    </footer>
  );
};
