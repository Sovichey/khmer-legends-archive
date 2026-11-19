import "./globals.css";
import { Kantumruy_Pro } from "next/font/google";
import collection from "../collection.config.js";
import { LanguageProvider } from "../components/LanguageProvider";

export const metadata = {
  title: `${collection.name} — Khmer Living Archive`,
  description: collection.description,
};

// Kantumruy Pro is loaded for the Khmer script only and exposed as the
// --font-khmer CSS variable. It is applied to Khmer text via globals.css, so
// English text keeps the existing system font. Self-hosted at build time.
const kantumruy = Kantumruy_Pro({
  subsets: ["khmer"],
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
          fontFamily: "-apple-system, 'Segoe UI', Roboto, sans-serif",
          minHeight: "100vh",
        }}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
