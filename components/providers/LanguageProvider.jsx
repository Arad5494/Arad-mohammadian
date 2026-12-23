"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_STORAGE_KEY,
  localeMeta,
  translations,
} from "@/lib/i18n/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(DEFAULT_LOCALE);

  // Restore the saved language after mount so server and client HTML match.
  // Syncing from localStorage after hydration is intentional here.
  useEffect(() => {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved && LOCALES.includes(saved)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocale(saved);
    }
  }, []);

  // Keep the document direction, language and stored value in sync with state.
  useEffect(() => {
    const { dir } = localeMeta[locale];
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale]);

  const toggleLocale = useCallback(() => {
    setLocale((current) => (current === "fa" ? "en" : "fa"));
  }, []);

  const value = useMemo(
    () => ({
      locale,
      dir: localeMeta[locale].dir,
      isRtl: localeMeta[locale].dir === "rtl",
      t: translations[locale],
      toggleLocale,
      setLocale,
    }),
    [locale, toggleLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }
  return context;
}
