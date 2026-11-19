"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { t } from "../lib/i18n";
import { getSupabaseBrowserClient } from "../lib/supabase/client";
import { useLanguage } from "./LanguageProvider";

export default function AuthForm({ mode }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { dict } = useLanguage();
  const isLogin = mode === "login";

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    setError("");
    setMessage("");
    setSubmitting(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const result = isLogin
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

      if (result.error) {
        console.error("AuthForm: authentication request failed.", result.error);
        setError(isLogin ? t(dict, "auth.invalid") : t(dict, "auth.unable"));
      } else if (isLogin || result.data.session) {
        router.push("/");
        router.refresh();
      } else {
        setMessage(t(dict, "auth.created"));
      }
    } catch (requestError) {
      console.error("AuthForm: unexpected authentication failure.", requestError);
      setError(t(dict, "auth.reach"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="archive-form-panel" style={styles.form}>
      <label htmlFor="email" style={styles.label}>{t(dict, "auth.email")}</label>
      <input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} style={styles.input} />
      <label htmlFor="password" style={styles.label}>{t(dict, "auth.password")}</label>
      <input id="password" type="password" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} style={styles.input} />
      <button type="submit" className="btn" disabled={submitting} style={styles.button}>
        {submitting ? t(dict, "auth.wait") : isLogin ? t(dict, "auth.logIn") : t(dict, "auth.signUp")}
      </button>
      {error && <p role="alert" style={styles.error}>{error}</p>}
      {message && <p role="status" style={styles.message}>{message}</p>}
    </form>
  );
}

const styles = {
  form: { display: "grid", gap: 12, marginTop: 28, padding: 24, backgroundColor: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, boxShadow: "var(--shadow)" },
  label: { color: "var(--muted)", fontSize: 14 },
  input: { padding: "13px 14px", border: "1px solid var(--border)", borderRadius: 10, backgroundColor: "var(--bg)", color: "var(--text)", fontSize: 16 },
  button: { marginTop: 10, padding: "13px 16px", border: 0, borderRadius: 10, backgroundColor: "var(--accent)", color: "var(--accent-ink)", fontSize: 16, fontWeight: 800, cursor: "pointer" },
  error: { color: "var(--error)", margin: "8px 0 0" },
  message: { color: "var(--accent)", margin: "8px 0 0" },
};
