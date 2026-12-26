'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Lang } from '@/lib/i18n/content';

export type Theme = 'dark' | 'light';

interface PreferencesContextValue {
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem('tv_theme') as Theme | null;
      const initialTheme: Theme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
      setTheme(initialTheme);
      document.documentElement.setAttribute('data-theme', initialTheme);

      const savedLang = window.localStorage.getItem('tv_lang') as Lang | null;
      const initialLang: Lang = savedLang === 'id' || savedLang === 'en' ? savedLang : 'en';
      setLangState(initialLang);
      document.documentElement.setAttribute('lang', initialLang);
    } catch {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.setAttribute('lang', 'en');
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        window.localStorage.setItem('tv_theme', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.setAttribute('lang', next);
    try {
      window.localStorage.setItem('tv_lang', next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === 'en' ? 'id' : 'en');

  return (
    <PreferencesContext.Provider value={{ theme, toggleTheme, lang, setLang, toggleLang }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used inside PreferencesProvider');
  }
  return ctx;
}
