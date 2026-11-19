"use client";

import { entryDescriptionKm } from "../lib/i18n";
import { useLanguage } from "./LanguageProvider";

// Renders an entry's description in the current language. The entries table
// stores English descriptions; Khmer mode uses the curated Khmer override
// (keyed by the Khmer title) when one exists, and falls back to the stored
// description otherwise. Place names and contributor names are never
// translated.
export default function EntryDescription({ titleKhmer, description }) {
  const { lang } = useLanguage();
  const text = lang === "km" ? (entryDescriptionKm(titleKhmer) ?? description) : description;
  return text;
}
