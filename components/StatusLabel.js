"use client";

import { t } from "../lib/i18n";
import { useLanguage } from "./LanguageProvider";

// Shows an entry's review status as a colored badge in the current language.
// Used by the server-rendered /my-entries page, where the status value itself
// comes from the database ("pending" | "published" | "returned").
const STATUS_KEYS = {
  pending: "myEntries.statusPending",
  published: "myEntries.statusPublished",
  returned: "myEntries.statusReturned",
};

// Text color + subtle badge fill per status:
// Pending = warm amber, Published = fresh emerald, Returned = soft coral.
const STATUS_COLORS = {
  pending: { color: "#FBBF24", backgroundColor: "rgba(245, 184, 46, 0.14)" },
  published: { color: "rgb(155, 214, 167)", backgroundColor: "rgba(155, 214, 167, 0.14)" },
  returned: { color: "#F87171", backgroundColor: "rgba(251, 113, 133, 0.14)" },
};

export default function StatusLabel({ status }) {
  const { dict } = useLanguage();
  const palette = STATUS_COLORS[status] ?? STATUS_COLORS.pending;
  return (
    <span
      style={{
        ...palette,
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 10px",
        borderRadius: 999,
        fontWeight: 700,
      }}
    >
      {t(dict, STATUS_KEYS[status] ?? "myEntries.statusUnknown")}
    </span>
  );
}
