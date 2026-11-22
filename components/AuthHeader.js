"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { t } from "../lib/i18n";
import { getSupabaseBrowserClient } from "../lib/supabase/client";
import { useLanguage } from "./LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import Icon from "./Icon";

// Module-level cache (the same idea as homeEntriesCache in app/page.js):
// client-side navigation keeps this module alive, so the header renders the
// last known session instantly instead of refetching and flickering.
let headerCache = {
  loaded: false,
  user: null,
  isReviewer: false,
  pendingCount: null,
};

export default function AuthHeader() {
  const [user, setUser] = useState(headerCache.loaded ? headerCache.user : null);
  const [isReviewer, setIsReviewer] = useState(headerCache.loaded ? headerCache.isReviewer : false);
  const [pendingCount, setPendingCount] = useState(headerCache.loaded ? headerCache.pendingCount : null);
  const { dict } = useLanguage();

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    supabase.auth.getUser().then(({ data }) => rememberUser(data.user));

    async function checkReviewer() {
      const { data } = await supabase.rpc("is_reviewer");
      const reviewer = data === true;
      rememberReviewer(reviewer);
      if (reviewer) {
        await loadPendingCount(supabase);
      }
    }

    checkReviewer();

    // Keep the queue badge fresh without needing a page refresh: re-check the
    // reviewer flag and refetch the pending count every few seconds.
    const pollTimer = setInterval(() => {
      void checkReviewer();
    }, 8000);

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      rememberUser(session?.user ?? null);
      if (session?.user) {
        checkReviewer();
      } else {
        rememberReviewer(false);
      }
    });
    return () => {
      listener.subscription.unsubscribe();
      clearInterval(pollTimer);
    };
  }, []);

  // Keep headerCache in sync so the next page renders instantly.
  function rememberUser(value) {
    headerCache.user = value;
    headerCache.loaded = true;
    setUser(value);
  }

  function rememberReviewer(value) {
    headerCache.isReviewer = value;
    headerCache.loaded = true;
    setIsReviewer(value);
  }

  function rememberPendingCount(value) {
    headerCache.pendingCount = value;
    headerCache.loaded = true;
    setPendingCount(value);
  }

  // Reviewer badge count: how many entries are waiting in the queue. Only
  // reviewers see the Review queue link, so the count loads just for them.
  async function loadPendingCount(supabase) {
    const { count, error } = await supabase
      .from("entries")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending");
    if (error) {
      console.error("AuthHeader: could not load the pending count.", error);
      return;
    }
    rememberPendingCount(count ?? 0);
  }

  async function logOut() {
    await getSupabaseBrowserClient().auth.signOut();
  }

  return (
    <header className="archive-header" style={styles.header}>
      <Link href="/" className="text-link" style={styles.brand}>
        <span style={styles.brandBar} aria-hidden="true" />
        <span style={styles.brandText}>
          <strong lang="km" className="km" style={styles.brandTitle}>{t(dict, "brand.nameKhmer")}</strong>
          <small style={styles.brandSubtitle}>{t(dict, "brand.nameEnglish")}</small>
        </span>
      </Link>
      <nav aria-label="Account" className="account-nav" style={styles.nav}>
        {user ? (
          <>
            <Link href="/contribute" className="btn header-action" style={styles.button}>
              <Icon name="plus" size={16} /> {t(dict, "nav.addEntry")}
            </Link>
            <Link href="/my-entries" className="btn header-action-secondary" style={styles.ghostButton}>
              {t(dict, "nav.myEntries")}
            </Link>
            {isReviewer && (
              <Link href="/review" className="btn header-action-secondary" style={styles.ghostButton}>
                {t(dict, "nav.reviewQueue")}
                {pendingCount !== null && (
                  <span style={styles.pendingBadge}>{pendingCount}</span>
                )}
              </Link>
            )}
            <span className="account-divider" style={styles.divider} aria-hidden="true" />
            <span className="user-pill" style={styles.userPill}>
              <span style={styles.avatar} aria-hidden="true">
                <Icon name="user-round" size={16} />
              </span>
              <span style={styles.email}>{user.email}</span>
            </span>
            <button type="button" onClick={logOut} className="btn header-action-secondary" style={styles.ghostButton}>
              {t(dict, "nav.logOut")}
            </button>
            <LanguageSwitcher />
          </>
        ) : (
          <>
            <Link href="/login" className="btn header-action-secondary" style={styles.ghostButton}>
              {t(dict, "nav.logIn")}
            </Link>
            <Link href="/signup" className="btn header-action" style={styles.button}>
              {t(dict, "nav.signUp")}
            </Link>
            <LanguageSwitcher />
          </>
        )}
      </nav>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 20,
    flexWrap: "wrap",
    padding: "16px 0 16px",
    marginBottom: 0,
  },
  brand: {
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    minWidth: 0,
    marginRight: "auto",
    color: "var(--text)",
    textDecoration: "none",
  },
  brandBar: {
    width: 3,
    alignSelf: "stretch",
    flex: "0 0 3px",
    backgroundColor: "var(--accent)",
    borderRadius: 2,
  },
  brandText: {
    display: "grid",
    gap: 2,
    minWidth: 0,
  },
  brandTitle: {
    fontFamily: "inherit",
    fontSize: 15,
    fontWeight: 800,
    letterSpacing: 0.4,
    lineHeight: 1.25,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  brandSubtitle: {
    fontFamily: "inherit",
    color: "var(--muted)",
    fontSize: 11,
    lineHeight: 1.3,
  },
  nav: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10, flexWrap: "wrap" },
  userPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    maxWidth: 210,
    // Match the 44px height of the Log in / Sign up buttons and the language
    // switcher so the account label reads as one row of equal controls.
    minHeight: 44,
    padding: "5px 10px 5px 5px",
    border: "1px solid var(--border)",
    borderRadius: 999,
    color: "var(--muted)",
    fontSize: 13,
  },
  avatar: {
    display: "grid",
    placeItems: "center",
    width: 25,
    height: 25,
    borderRadius: "50%",
    backgroundColor: "var(--leaf)",
    color: "var(--accent-ink)",
  },
  email: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  divider: { width: 1, height: 24, backgroundColor: "var(--border)" },
  link: { color: "var(--muted)", fontSize: 13, fontWeight: 600, textDecoration: "none" },
  pendingBadge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 22,
    marginLeft: 6,
    padding: "0 6px",
    borderRadius: 999,
    backgroundColor: "var(--accent)",
    color: "var(--accent-ink)",
    fontSize: 11,
    fontWeight: 800,
  },
  button: { display: "inline-flex", minHeight: 44, alignItems: "center", justifyContent: "center", gap: 6, padding: "0 19px", border: "1px solid var(--accent)", borderRadius: 999, backgroundColor: "var(--accent)", color: "var(--accent-ink)", fontSize: 13, fontWeight: 700, textDecoration: "none", cursor: "pointer", boxShadow: "none", whiteSpace: "nowrap" },
  ghostButton: { display: "inline-flex", minHeight: 42, alignItems: "center", justifyContent: "center", padding: "0 16px", border: "1px solid var(--accent)", borderRadius: 999, backgroundColor: "transparent", color: "var(--accent)", fontSize: 13, fontWeight: 600, textDecoration: "none", cursor: "pointer", whiteSpace: "nowrap" },
};
