"use client";

import { entryDetailKm, t } from "../lib/i18n";
import { useLanguage } from "./LanguageProvider";

// Renders an entry's Ingredients / How it is made / What it means to me
// sections. In Khmer mode the curated Khmer text overrides the stored English
// text (keyed by the entry's Khmer title); entries without detail render
// nothing. Section labels follow the current language.
export default function EntryDetailSections({ titleKhmer, ingredients, howItIsMade, meaning }) {
  const { lang, dict } = useLanguage();
  const khmer = lang === "km" ? (entryDetailKm(titleKhmer) ?? {}) : {};

  const sections = [
    { key: "ingredients", label: t(dict, "entry.ingredients"), text: khmer.ingredients ?? ingredients },
    { key: "how", label: t(dict, "entry.howItIsMade"), text: khmer.how_it_is_made ?? howItIsMade },
    { key: "meaning", label: t(dict, "entry.meaning"), text: khmer.meaning ?? meaning },
  ].filter((section) => section.text);

  if (sections.length === 0) return null;

  return (
    <div style={styles.details}>
      {sections.map((section) => (
        <section key={section.key} style={styles.detailSection}>
          <h2 style={styles.detailHeading}>{section.label}</h2>
          <p
            lang={lang === "km" ? "km" : "en"}
            className={lang === "km" ? "km" : undefined}
            style={styles.detailText}
          >
            {section.text}
          </p>
        </section>
      ))}
    </div>
  );
}

const styles = {
  details: { display: "grid", gap: 16, marginTop: 0 },
  detailSection: { display: "grid", gap: 7, paddingTop: 16, borderTop: "1px solid var(--border)" },
  detailHeading: {
    margin: 0,
    color: "var(--accent)",
    fontFamily: "inherit",
    fontSize: 11,
    fontWeight: 900,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  detailText: { margin: 0, color: "var(--muted)", fontSize: 15, lineHeight: 1.75, overflowWrap: "break-word" },
};