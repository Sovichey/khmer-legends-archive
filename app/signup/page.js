import Link from "next/link";
import AuthForm from "../../components/AuthForm";
import T from "../../components/T";

export default function SignupPage() {
  return (
    <main className="page-shell archive-page archive-page-narrow" style={styles.wrap}>
      <p className="eyebrow" style={styles.kicker}><T k="eyebrow" /></p>
      <h1 style={styles.title}><T k="signup.title" /></h1>
      <p style={styles.description}><T k="signup.description" /></p>
      <AuthForm mode="signup" />
      <p style={styles.prompt}>
        <T k="signup.promptA" />{" "}
        <Link href="/login" className="text-link" style={styles.link}>
          <T k="signup.promptLink" />
        </Link>
      </p>
    </main>
  );
}

const styles = {
  wrap: { maxWidth: 480, margin: "0 auto", padding: "72px 24px" },
  kicker: { margin: 0 },
  title: { fontSize: "clamp(32px, 8vw, 48px)", margin: "16px 0 12px", color: "var(--text)", fontWeight: 600 },
  description: { color: "var(--muted)", lineHeight: 1.6 },
  prompt: { color: "var(--muted)", fontSize: 14, marginTop: 24 },
  link: { color: "var(--accent)" },
};
