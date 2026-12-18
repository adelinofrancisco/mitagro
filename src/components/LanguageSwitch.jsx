import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * PT | EN toggle for the navbar. A single button: click anywhere to swap language.
 * `solid` mirrors the navbar state (white bar vs. transparent over the hero).
 */
export default function LanguageSwitch({ solid, className = '' }) {
  const { lang, toggleLang } = useLanguage();
  const isEn = lang === 'en';
  const label = isEn ? 'Mudar para português' : 'Switch to English';

  const trackClass = solid
    ? 'bg-slate-100 text-slate-500 hover:bg-slate-200/70 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.06)]'
    : 'bg-white/10 text-white/80 hover:bg-white/15 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)] backdrop-blur-md';

  const segment = (active) =>
    `relative z-10 text-center leading-[30px] transition-colors duration-300 ${active ? 'text-agro-800' : ''}`;

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={label}
      title={label}
      className={`relative grid grid-cols-2 items-center h-9 w-[84px] shrink-0 rounded-full p-[3px] text-[12px] font-bold tracking-[0.08em] select-none outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-agro-500/50 ${trackClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-[3px] bottom-[3px] left-[3px] w-[calc(50%-3px)] rounded-full bg-white shadow-[0_1px_3px_rgba(15,23,42,0.18)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isEn ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      <span className={segment(!isEn)} lang="pt">PT</span>
      <span className={segment(isEn)} lang="en">EN</span>
    </button>
  );
}
