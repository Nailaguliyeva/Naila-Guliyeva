import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'az';

const LANGUAGE_STORAGE_KEY = 'naila_journal_language_v1';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  isAz: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => undefined,
  toggleLang: () => undefined,
  isAz: false,
});

function loadInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'az' || saved === 'en') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(loadInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota errors
    }
  };

  const toggleLang = () => setLang(lang === 'en' ? 'az' : 'en');

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.title =
      lang === 'az'
        ? 'Nailənin Kiçik Dünyası — İnteraktiv Rəqəmsal Jurnal'
        : "Naila's Little World — Interactive Digital Journal";
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, isAz: lang === 'az' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
