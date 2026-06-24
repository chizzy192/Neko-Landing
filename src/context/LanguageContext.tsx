import React, { createContext, useContext, useState, useEffect } from 'react';
import { Locale, useTranslations } from '../i18n/i18n';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem('neko-locale');
    if (saved === 'en' || saved === 'es') {
      return saved as Locale;
    }
    if (navigator.language.startsWith('es')) {
      return 'es';
    }
    return 'en';
  });

  const { t } = useTranslations(locale);

  useEffect(() => {
    localStorage.setItem('neko-locale', locale);
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
