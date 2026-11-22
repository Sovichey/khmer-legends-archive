import Link from "next/link";
import AuthHeader from "../../components/AuthHeader";
import Icon from "../../components/Icon";
import ReviewQueue from "../../components/ReviewQueue";
import T from "../../components/T";
import { createSupabaseServerClient } from "../../lib/supabase/server";

export const metadata = {
  title: "Review queue — khmer-ricecakes-archive",
};

// Rendered at render time (not module load) so `styles` is already
// initialised — a top-level JSX const would read styles.backLink too early.
function BackButton() {
  return (
    <Link href="/" className="text-link" style={styles.backLink}>
      <Icon name="arrow-left" size={16} /> <T k="entry.backToArchive" />
    </Link>
  );
}

export default async function ReviewPage() {
  const supabase = await createSupabaseServerClient();

  // The is_reviewer() database function — not app code — decides who may open
  // the queue. Anyone it does not confirm gets the message below and nothing
  // else; no pending entries are fetched or shown.
  const { data: isReviewer } = await supabase.rpc("is_reviewer");

  if (isReviewer !== true) {
    return (
      <main className="page-shell archive-page archive-top-flush" style={styles.wrap}>
        <AuthHeader />
        <div style={styles.column}>
          <BackButton />
          <p className="archive-notice" style={styles.permission}>
            <T k="review.permission" />
          </p>
        </div>
      </main>
    );
  }

  // RLS already limits which pending rows a reviewer can read; we just ask for
  // the pending ones, oldest first so nothing waits too long.
  const { data: entries, error } = await supabase
    .from("entries")
    .select("id, title, title_khmer, description, place, image, created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Review: could not load the pending queue.", error);
  }

  return (
    <main className="page-shell archive-page archive-top-flush" style={styles.wrap}>
      <AuthHeader />
      <div style={styles.column}>
        <BackButton />
        <h1 style={styles.title}><T k="review.title" /></h1>
        <p style={styles.description}><T k="review.description" /></p>
        <ReviewQueue entries={entries ?? []} />
      </div>
    </main>
  );
}

const styles = {
  wrap: { maxWidth: 900, margin: "0 auto", padding: "36px clamp(32px, 5.5vw, 84px) 72px" },
  /* Keep the header full width; narrow the queue content like /contribute. */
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
  permission: {
    marginTop: 40,
    padding: 22,
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    color: "var(--text)",
    lineHeight: 1.6,
  },
  title: { fontSize: "clamp(48px, calc(6svh + 14px), 72px)", margin: "20px 0 12px", lineHeight: 0.98, color: "var(--text)", fontWeight: 500, letterSpacing: -5 },
  description: { fontSize: 17, color: "var(--muted)", lineHeight: 1.6, margin: 0 },
};