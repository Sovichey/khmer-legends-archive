"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_LANG, getDict, LANGS, LANG_STORAGE_KEY } from "../lib/i18n";

// Holds the chosen language for the whole app. The choice is read from and
// written back to localStorage so it survives page visits. Also keeps the
// <html lang> and data-lang attributes in sync for fonts and screen readers.
const LanguageContext = createContext(null);

function readStoredLang() {
  if (typeof window === "undefined") return DEFAULT_LANG;
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return LANGS.includes(stored) ? stored : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(DEFAULT_LANG);

  // Load the persisted choice once on mount (after hydration).
  useEffect(() => {
    setLang(readStoredLang());
  }, []);

  // Persist the choice and keep the document attributes in sync.
  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // localStorage unavailable (private mode, etc.) — language still works.
    }
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, dict: getDict(lang) }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>.");
  }
  return context;
}
