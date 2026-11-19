"use client";

import { t } from "../lib/i18n";
import { useLanguage } from "./LanguageProvider";

// Renders the translated string for a dictionary key. Works inside server
// components too: it is a client boundary that reconnects to the language
// context provided by the root layout.
export default function T({ k, params }) {
  const { dict } = useLanguage();
  return t(dict, k, params);
}
