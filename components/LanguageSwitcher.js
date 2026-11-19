"use client";

import { useLanguage } from "./LanguageProvider";

// English / Khmer switcher. The active language gets a highlighted pill so
// the current choice is visible at a glance. Both buttons stay in the header
// on every page, and the choice persists via localStorage (LanguageProvider).
export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-switcher" role="group" aria-label="Language — ភាសា">
      <button
        type="button"
        className={lang === "en" ? "lang-option lang-active" : "lang-option"}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={lang === "km" ? "lang-option lang-active" : "lang-option"}
        aria-pressed={lang === "km"}
        onClick={() => setLang("km")}
      >
        ខ្មែរ
      </button>
    </div>
  );
}
