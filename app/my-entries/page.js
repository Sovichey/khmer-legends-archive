import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import AuthHeader from "../../components/AuthHeader";
import EntryCard from "../../components/EntryCard";
import Icon from "../../components/Icon";
import StatusLabel from "../../components/StatusLabel";
import T from "../../components/T";
import { OWNER_COLUMN } from "../../lib/schema";
import { createSupabaseServerClient } from "../../lib/supabase/server";

// Rendered at render time (not module load) so `styles` is already
// initialised — a top-level JSX const would read styles.backLink too early.
function BackButton() {
  return (
    <Link href="/" className="text-link" style={styles.backLink}>
      <Icon name="arrow-left" size={16} /> <T k="entry.backToArchive" />
    </Link>
  );
}

// The entries table stores machine statuses ("pending", "published", "returned");
// this page shows them as plain words so contributors can read their own review
// state back to us. StatusLabel renders the current language. RLS already limits
// rows to what the logged-in user may see, and the query limits them to the
// session user's own entries.

export default async function MyEntriesPage() {
  const supabase = await createSupabaseServerClient();

  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user ?? null;
  } catch (error) {
    unstable_rethrow(error);
    console.error("My entries: could not check the session.", error);
  }

  if (!user) {
    return (
      <main className="page-shell archive-page archive-top-flush" style={styles.wrap}>
        <AuthHeader />
        <BackButton />
        <h1 style={styles.title}><T k="myEntries.title" /></h1>
        <div className="archive-notice" style={styles.card}>
          <p style={styles.cardText}><T k="myEntries.logIn" /></p>
          <Link href="/login" className="btn" style={styles.loginButton}>
            <T k="nav.logIn" />
          </Link>
        </div>
      </main>
    );
  }

  const { data, error } = await supabase
    .from("entries")
    .select("*")
    .eq(OWNER_COLUMN, user.id)
    .order("created_at", { ascending: false });
  const entries = data ?? [];

  if (error) {
    console.error("My entries: could not load your entries.", error);
  }

  return (
    <main className="page-shell archive-page archive-top-flush" style={styles.wrap}>
      <AuthHeader />
      <BackButton />
      <h1 style={styles.title}><T k="myEntries.title" /></h1>
      <p style={styles.description}><T k="myEntries.description" /></p>

      {error ? (
        <p style={styles.emptyState}><T k="myEntries.loadError" /></p>
      ) : entries.length === 0 ? (
        <p style={styles.emptyState}>
          <T k="myEntries.emptyA" />{" "}
          <Link href="/contribute" className="text-link" style={styles.link}>
            <T k="myEntries.addFirst" />
          </Link>
          .
        </p>
      ) : (
        <section className="entry-grid my-entry-list" style={styles.entries} aria-label="Your entries">
          {entries.map((entry) => (
            <div key={entry.id} style={styles.entryItem}>
              <Link href={`/entries/${entry.id}`} style={styles.entryLink}>
                <EntryCard {...entry} />
              </Link>
              <p className="entry-status" style={styles.statusRow}>
                <span style={styles.statusLabel}><T k="myEntries.statusLabel" /></span>{" "}
                <span style={styles.statusValue}>
                  <StatusLabel status={entry.status} />
                </span>
              </p>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

const styles = {
  wrap: { maxWidth: 820, margin: "0 auto", padding: "36px clamp(32px, 5.5vw, 84px) 72px" },
  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    marginTop: 24,
    color: "var(--muted)",
    fontSize: 14,
    textDecoration: "none",
  },
  title: { fontSize: "clamp(48px, calc(6svh + 14px), 72px)", margin: "20px 0 12px", lineHeight: 0.98, color: "var(--text)", fontWeight: 500, letterSpacing: -5 },
  description: { fontSize: 18, color: "var(--muted)", lineHeight: 1.6, margin: 0 },
  card: {
    marginTop: 32,
    padding: 24,
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 10,
  },
  cardText: { color: "var(--text)", lineHeight: 1.6, margin: "0 0 16px" },
  loginButton: {
    display: "inline-block",
    padding: "12px 16px",
    borderRadius: 8,
    backgroundColor: "var(--accent)",
    color: "var(--accent-ink)",
    fontSize: 16,
    fontWeight: 700,
    textDecoration: "none",
  },
  emptyState: { margin: "28px 0 0", color: "var(--muted)", lineHeight: 1.6 },
  link: { color: "var(--accent)" },
  entries: { display: "grid", gap: 22, marginTop: 28 },
  entryItem: { display: "grid", gridTemplateRows: "1fr auto", gap: 8 },
  entryLink: { display: "flex", textDecoration: "none", color: "inherit" },
  statusRow: { margin: 0, color: "var(--text)", fontSize: 14 },
  statusLabel: { color: "var(--muted)", fontSize: 11, fontWeight: 900, textTransform: "uppercase" },
  statusValue: { display: "inline-flex", fontWeight: 700 },
};
