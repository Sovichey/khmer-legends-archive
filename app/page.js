"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import EntryCard from "../components/EntryCard";
import AuthHeader from "../components/AuthHeader";
import Icon from "../components/Icon";
import { entryDescriptionKm, entryDetailKm, t } from "../lib/i18n";
import { useLanguage } from "../components/LanguageProvider";
import collection from "../collection.config.js";
import { getSupabaseBrowserClient } from "../lib/supabase/client";

// Scroll memory for the home page: save where the visitor was when they leave
// for an entry page, and restore it after entries reload on return. Scoped to
// the tab session, so a brand-new tab still opens at the top.
const HOME_SCROLL_KEY = "archive.homeScroll";

function saveHomeScroll() {
  try {
    sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY));
  } catch {
    // sessionStorage unavailable — skip, the page just starts at the top.
  }
}

function readHomeScroll() {
  try {
    return Number(sessionStorage.getItem(HOME_SCROLL_KEY) || 0);
  } catch {
    return 0;
  }
}

// Cache of the fetched published entries for this tab session. Client-side
// navigation keeps this module state alive, so going back to the home page
// renders the cards instantly — content is already on screen when the browser
// restores the scroll position.
let homeEntriesCache = null;

// Long text (the Source stat) — smaller, wrapping like a caption so it sits
// comfortably inside its column without stealing space from the Curator.
const sourceValueStyle = {
  maxWidth: 340,
  fontSize: 15,
  lineHeight: 1.5,
  fontWeight: 500,
  fontFamily: "inherit",
};

export default function Home() {
  const { dict } = useLanguage();
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState(() => homeEntriesCache ?? []);
  const [loading, setLoading] = useState(() => homeEntriesCache === null);
  const [loadError, setLoadError] = useState(null);
  const normalizedQuery = query.trim().normalize("NFC").toLocaleLowerCase();
  const hasQuery = normalizedQuery.length > 0;

  // Builds the searchable text for an entry, covering every language the
  // archive holds: stored fields (English + any Khmer a contributor wrote),
  // plus the curated Khmer translations for the seed entries. Unicode
  // normalization (NFC) makes Khmer combining marks match reliably.
  function entrySearchText(entry) {
    const khmerDetail = entryDetailKm(entry.title_khmer);
    return [
      entry.title,
      entry.title_khmer,
      entry.description,
      entry.contributor,
      entry.place,
      entry.ingredients,
      entry.how_it_is_made,
      entry.meaning,
      entryDescriptionKm(entry.title_khmer),
      khmerDetail?.ingredients,
      khmerDetail?.how_it_is_made,
      khmerDetail?.meaning,
    ]
      .filter(Boolean)
      .join(" ")
      .normalize("NFC")
      .toLocaleLowerCase();
  }

  const visibleEntries = entries.filter((entry) => entrySearchText(entry).includes(normalizedQuery));

  useEffect(() => {
    let cancelled = false;
    const supabase = getSupabaseBrowserClient();
    supabase
      .from("entries")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setLoadError(error.message);
        } else {
          setEntries(data ?? []);
          homeEntriesCache = data ?? null;
        }
        setLoading(false);
      })
      .catch((error) => {
        if (cancelled) return;
        setLoadError(error.message ?? String(error));
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Take over scroll restoration so the browser/Next's own restore doesn't
  // fight the manual restore (which must wait for the entries to load).
  // Save the position when the page is left (click, back, reload, tab hide).
  useEffect(() => {
    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
    } catch {
      // ignore
    }
    const save = () => saveHomeScroll();
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("pagehide", save);
      saveHomeScroll();
    };
  }, []);

  // Once the entries are on screen again on return, go back to where the
  // visitor was instead of the hero. The extra rAF pass covers the moment the
  // layout/images finish settling.
  useEffect(() => {
    if (loading) return;
    const saved = readHomeScroll();
    if (saved > 0) {
      window.scrollTo(0, saved);
      const frame = requestAnimationFrame(() => window.scrollTo(0, saved));
      try {
        sessionStorage.removeItem(HOME_SCROLL_KEY);
      } catch {
        // ignore
      }
      return () => cancelAnimationFrame(frame);
    }
  }, [loading]);

  return (
    <main className="home-page">
      <div className="home-top">
        <AuthHeader />
        <section className="home-hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-kicker"><span lang="km" className="km">នំខ្មែរ</span><span /></p>
            <h1 id="hero-title" className="hero-title">
              {t(dict, "home.heroTitle")}
            </h1>
            <p className="hero-description">{t(dict, "home.heroDescription")}</p>
            <div className="hero-actions">
              <a
                className="hero-button hero-button-primary"
                href="#collection"
                onClick={(event) => {
                  const target = document.getElementById("collection");
                  if (target) {
                    event.preventDefault();
                    target.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                {t(dict, "home.explore")}
              </a>
              <Link className="hero-button hero-button-outline" href="/contribute">
                {t(dict, "home.addStory")}
              </Link>
            </div>
            <div className="archive-stats archive-stats-stack" aria-label="Archive details">
              <div className="stat-row">
                <span className="stat-row-label">{t(dict, "home.curator")}</span>
                <strong className="stat-row-value">{collection.curator}</strong>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">{t(dict, "home.source")}</span>
                <strong className="stat-row-value" style={sourceValueStyle}>
                  {t(dict, "home.sourceValue")}
                </strong>
              </div>
            </div>
          </div>

          <figure className="hero-image">
            <div className="hero-image-frame">
              <img
                src="/assets/hero.png"
                alt={t(dict, "home.heroImageAlt")}
              />
              <span className="image-callout callout-tie">{t(dict, "home.calloutTie")}</span>
              <span className="image-callout callout-wrap">{t(dict, "home.calloutWrap")}</span>
            </div>
            <figcaption>{t(dict, "home.imageCaption")}</figcaption>
          </figure>
        </section>
      </div>

      <section id="collection" className="collection-section" aria-labelledby="collection-title">
        <div className="collection-inner">
          <div className="collection-intro">
            <h2 id="collection-title">{t(dict, "collection.title")}</h2>
            <p>{t(dict, "collection.subtitle")}</p>
          </div>
          <form
            className="collection-search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="search-icon" htmlFor="entry-search">
              <Icon name="search" size={19} />
            </label>
            <input
              id="entry-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t(dict, "collection.placeholder")}
            />
            {hasQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <Icon name="x" size={16} />
              </button>
            )}
          </form>
          <p className="collection-count">
            {loading
              ? t(dict, "collection.loading")
              : loadError
                ? t(dict, "collection.error")
                : t(dict, "collection.count", {
                    visible: visibleEntries.length,
                    total: entries.length,
                  })}
          </p>

          {loading || loadError ? null : visibleEntries.length > 0 ? (
            <section className="entry-grid collection-entries" aria-label="Archive entries">
              {visibleEntries.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/entries/${entry.id}`}
                  className="entry-link"
                  onClick={saveHomeScroll}
                >
                  <EntryCard {...entry} query={query} />
                </Link>
              ))}
            </section>
          ) : hasQuery ? (
            <p className="collection-empty">{t(dict, "collection.noMatch")}</p>
          ) : (
            <p className="collection-empty">{t(dict, "collection.empty")}</p>
          )}
        </div>
      </section>
      <footer className="home-footer">{t(dict, "footer.note")}</footer>
    </main>
  );
}
