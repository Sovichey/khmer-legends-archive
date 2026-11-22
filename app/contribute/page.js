import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import AuthHeader from "../../components/AuthHeader";
import EntryForm from "../../components/EntryForm";
import Icon from "../../components/Icon";
import T from "../../components/T";
import { createSupabaseServerClient } from "../../lib/supabase/server";

export default async function ContributePage() {
  // Logged-in users see the form; logged-out visitors get a link to log in.
  let user = null;
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.auth.getUser();
    user = data.user ?? null;
  } catch (error) {
    unstable_rethrow(error);
    console.error("Contribute: could not check the session.", error);
  }

  return (
    <main className="page-shell archive-page archive-top-flush" style={styles.wrap}>
      <AuthHeader />
      <div style={styles.column}>
        <Link href="/" className="text-link" style={styles.backLink}>
          <Icon name="arrow-left" size={16} /> <T k="entry.backToArchive" />
        </Link>
        <h1 style={styles.title}><T k="contribute.title" /></h1>
        <p style={styles.description}><T k="contribute.description" /></p>

        {user ? (
          <EntryForm mode="create" />
        ) : (
          <div className="archive-notice" style={styles.card}>
            <p style={styles.loginText}>
              <T k="contribute.loginFirst" />
            </p>
            <Link href="/login" className="btn" style={styles.loginButton}>
              <T k="contribute.logInButton" />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

const styles = {
  wrap: { maxWidth: 760, margin: "0 auto", padding: "36px clamp(32px, 5.5vw, 84px) 72px" },
  /* Narrow the page content (back link, title, and the form) into a centered
     column so the fill-in boxes don't stretch across the whole page. */
  column: { maxWidth: 760, margin: "0 auto" },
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
  loginText: { color: "var(--text)", lineHeight: 1.6, margin: "0 0 16px" },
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
};