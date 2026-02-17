
import React from 'react';

interface HeroProps {
  lang: 'en' | 'uz';
  translations: any;
}

export const Hero: React.FC<HeroProps> = ({ lang, translations }) => {
  return (
    <div className="relative overflow-hidden bg-slate-50 pt-12 pb-20 lg:pt-24 lg:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-extrabold text-slate-900 tracking-tight mb-6 sm:mb-8 px-4">
            {translations[lang].heroTitle} <br />
            <span className="text-indigo-600 leading-tight block sm:inline">{translations[lang].heroSubtitle}</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-600 mb-10 sm:mb-12 px-6">
            {translations[lang].heroDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-8">
            <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200">
              {translations[lang].practice}
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-bold rounded-2xl border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 transition-all">
              {translations[lang].vocabulary}
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative Blobs - Optimized for mobile performance */}
      <div className="absolute top-0 -left-4 w-48 h-48 sm:w-72 sm:h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute top-0 -right-4 w-48 h-48 sm:w-72 sm:h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute -bottom-8 left-20 w-48 h-48 sm:w-72 sm:h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
    </div>
  );
};
