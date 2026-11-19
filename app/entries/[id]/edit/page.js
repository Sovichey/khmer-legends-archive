import Link from "next/link";
import AuthHeader from "../../../../components/AuthHeader";
import EntryForm from "../../../../components/EntryForm";
import T from "../../../../components/T";
import { OWNER_COLUMN } from "../../../../lib/schema";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";

export default async function EditEntryPage({ params }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();

  let user = null;
  try {
    const { data: sessionData } = await supabase.auth.getUser();
    user = sessionData?.user ?? null;
  } catch (sessionError) {
    console.error("Edit entry: could not check the session.", sessionError);
  }

  const { data: entry, error } = await supabase
    .from("entries")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Edit entry: could not load the entry.", error);
  }
  if (error || !entry) {
    return (
      <main className="page-shell archive-page" style={styles.wrap}>
        <AuthHeader />
        <p className="eyebrow" style={styles.kicker}><T k="eyebrow" /></p>
        <h1 style={styles.title}><T k="entry.notFoundTitle" /></h1>
        <p style={styles.description}><T k="entry.notFoundDesc" /></p>
        <p style={styles.backLink}>
          <Link href="/" className="text-link" style={styles.link}>
            <T k="entry.backToArchive" />
          </Link>
        </p>
      </main>
    );
  }

  const isOwner = Boolean(user && entry[OWNER_COLUMN] === user.id);

  return (
    <main className="page-shell archive-page" style={styles.wrap}>
      <AuthHeader />
      <p className="eyebrow" style={styles.kicker}><T k="eyebrow" /></p>
      <h1 style={styles.title}><T k="edit.title" /></h1>
      {isOwner ? (
        <EntryForm mode="edit" entryId={entry.id} initialValues={entry} />
      ) : (
        <div className="archive-notice" style={styles.card}>
          <p style={styles.cardText}><T k="edit.onlyOwner" /></p>
          <Link href={`/entries/${entry.id}`} className="text-link" style={styles.link}>
            <T k="edit.backToEntry" />
          </Link>
        </div>
      )}
    </main>
  );
}

const styles = {
  wrap: { maxWidth: 760, margin: "0 auto", padding: "36px 24px 72px" },
  kicker: { margin: 0 },
  title: { fontSize: "clamp(32px, 8vw, 48px)", margin: "16px 0 12px", lineHeight: 1.1, color: "var(--text)", fontWeight: 600 },
  description: { fontSize: 17, color: "var(--muted)", lineHeight: 1.7, margin: 0 },
  card: { marginTop: 32, padding: 24, backgroundColor: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10 },
  cardText: { color: "var(--text)", lineHeight: 1.6, margin: "0 0 16px" },
  backLink: { marginTop: 28 },
  link: { color: "var(--accent)" },
};