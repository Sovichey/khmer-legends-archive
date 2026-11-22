import "./globals.css";
import { Kantumruy_Pro } from "next/font/google";
import collection from "../collection.config.js";
import { LanguageProvider } from "../components/LanguageProvider";
import ScrollToTop from "../components/ScrollToTop";

export const metadata = {
  title: `${collection.name} — Khmer Living Archive`,
  description: collection.description,
};

// Kantumruy Pro is the single archive font — it covers both Khmer and Latin,
// so English and Khmer both render in it. Self-hosted at build time.
const kantumruy = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  variable: "--font-khmer",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={kantumruy.variable}
        style={{
          margin: 0,
          color: "var(--text)",
          // One font for the whole system: Kantumruy Pro (covers Latin + Khmer).
          fontFamily: "var(--font-khmer)",
          minHeight: "100vh",
        }}
      >
        <LanguageProvider>
          {children}
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
