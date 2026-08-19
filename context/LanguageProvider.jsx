'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_LOCALE, LOCALES, getContent, isSupportedLocale } from '@/content';

const STORAGE_KEY = 'jobzshala.locale';

const LanguageContext = createContext(null);

/**
 * Holds the active locale and hands the matching content dictionary down to
 * the tree. The server always renders DEFAULT_LOCALE so the markup is
 * deterministic; a stored preference is applied after mount.
 */
export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(DEFAULT_LOCALE);

  // Restore the visitor's saved choice once, after hydration.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && isSupportedLocale(saved)) setLocale(saved);
    } catch {
      // Private browsing / storage disabled — the default locale is fine.
    }
  }, []);

  // Keep <html lang> honest for screen readers and search engines.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const changeLocale = useCallback((next) => {
    if (!isSupportedLocale(next)) return;
    setLocale(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Non-fatal: the toggle still works for this session.
    }
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale: changeLocale, locales: LOCALES, content: getContent(locale) }),
    [locale, changeLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside a LanguageProvider');
  return ctx;
}
