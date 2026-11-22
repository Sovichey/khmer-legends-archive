"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

// Floating helper, fixed in the bottom-right corner. It stays hidden at the
// top of a page and fades in once the visitor has scrolled down a little, so
// it never covers the header or hero. Rendered once in app/layout.js, so every
// page gets the same behaviour.
export default function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Called once on mount too, so pages that load mid-scroll (e.g. the home
    // page restores its scroll position) show the button right away.
    const update = () => setShow(window.scrollY > 280);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      className="scroll-top"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={show ? styles.visible : styles.hidden}
    >
      <Icon name="arrow-up" size={18} />
    </button>
  );
}

// Shared look; only opacity/transform/pointer-events change with visibility.
// Kept as its own object (not styles.button) so nothing reads `styles` before
// the const initialises — the same TDZ pitfall the BackButton pattern avoided.
const base = {
  position: "fixed",
  bottom: 24,
  right: "clamp(24px, 3vw, 44px)",
  zIndex: 50,
  display: "grid",
  placeItems: "center",
  width: 44,
  height: 44,
  borderRadius: "50%",
  backgroundColor: "var(--accent)",
  color: "var(--accent-ink)",
  border: "1px solid rgba(244, 239, 223, 0.2)",
  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.32)",
  cursor: "pointer",
};

const styles = {
  visible: {
    ...base,
    opacity: 1,
    transform: "none",
    pointerEvents: "auto",
  },
  hidden: {
    ...base,
    opacity: 0,
    transform: "translateY(10px)",
    pointerEvents: "none",
  },
};