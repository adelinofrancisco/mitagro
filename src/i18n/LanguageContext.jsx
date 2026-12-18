import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'mitagro-lang';
const SUPPORTED = ['pt', 'en'];

const META = {
  pt: {
    htmlLang: 'pt-AO',
    title: 'MITAGRO — Cultivando Parcerias, Transformando Comunidades',
    description:
      'A Mitagro é uma empresa de direito e capital angolano fundada em 2014, dedicada à produção, compra e distribuição de produtos agrícolas nacionais em grande escala.',
  },
  en: {
    htmlLang: 'en',
    title: 'MITAGRO — Cultivating Partnerships, Transforming Communities',
    description:
      'Mitagro is an Angolan-owned company founded in 2014, dedicated to the production, purchase and large-scale distribution of national agricultural products.',
  },
};

const LanguageContext = createContext({
  lang: 'pt',
  setLang: () => {},
  toggleLang: () => {},
});

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* storage unavailable (private mode, etc.) */
  }
  return 'pt';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  const setLang = useCallback((next) => {
    if (SUPPORTED.includes(next)) setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((current) => (current === 'pt' ? 'en' : 'pt'));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    const meta = META[lang];
    document.documentElement.lang = meta.htmlLang;
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, toggleLang }), [lang, setLang, toggleLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
