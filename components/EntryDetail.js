"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { t } from "../lib/i18n";
import { getSupabaseBrowserClient } from "../lib/supabase/client";
import { useLanguage } from "./LanguageProvider";
import { deleteEntry } from "../lib/deleteEntry";

// Renders nothing unless the logged-in user owns the entry (isOwner is
// computed in the server page). Delete asks for confirmation first, then
// deletes through supabase-js and checks a row actually came back.
export default function EntryDetail({ entryId, isOwner }) {
  const router = useRouter();
  const { dict } = useLanguage();
  const [status, setStatus] = useState("");
  const [deleting, setDeleting] = useState(false);

  if (!isOwner) {
    return null;
  }

  async function handleDelete() {
    if (deleting) return;
    if (!window.confirm("Delete this entry? This cannot be undone.")) return;

    setDeleting(true);
    setStatus("Deleting…");
    const result = await deleteEntry(getSupabaseBrowserClient(), entryId);
    if (!result.ok) {
      setStatus(result.message);
      setDeleting(false);
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <div style={styles.bar}>
      <Link href={`/entries/${entryId}/edit`} className="btn detail-edit" style={styles.edit}>
        {t(dict, "entry.edit")}
      </Link>
      <button
        type="button"
        className="btn detail-delete"
        onClick={handleDelete}
        disabled={deleting}
        style={deleting ? styles.deleteDisabled : styles.delete}
      >
        {deleting ? t(dict, "entry.deleting") : t(dict, "entry.delete")}
      </button>
      {status && (
        <p role="status" style={styles.status}>
          {status}
        </p>
      )}
    </div>
  );
}

const styles = {
  bar: { display: "flex", alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end", gap: 10, margin: 0 },
  edit: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "10px 14px",
    borderRadius: 999,
    backgroundColor: "var(--accent)",
    color: "var(--accent-ink)",
    fontSize: 15,
    fontWeight: 700,
    textDecoration: "none",
  },
  delete: { padding: "10px 14px", border: "1px solid var(--error)", borderRadius: 999, backgroundColor: "transparent", color: "var(--error)", fontSize: 15, fontWeight: 700, cursor: "pointer" },
  deleteDisabled: { padding: "10px 14px", border: "1px solid var(--muted-bg)", borderRadius: 999, backgroundColor: "transparent", color: "var(--muted)", fontSize: 15, fontWeight: 700, cursor: "not-allowed" },
  status: { color: "var(--muted)", fontSize: 14, margin: 0 },
};