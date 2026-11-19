"use client";

import { t } from "../lib/i18n";
import { useLanguage } from "./LanguageProvider";

// Shows an entry's review status in the current language. Used by the
// server-rendered /my-entries page, where the status value itself comes from
// the database ("pending" | "published" | "returned").
const STATUS_KEYS = {
  pending: "myEntries.statusPending",
  published: "myEntries.statusPublished",
  returned: "myEntries.statusReturned",
};

export default function StatusLabel({ status }) {
  const { dict } = useLanguage();
  return t(dict, STATUS_KEYS[status] ?? "myEntries.statusUnknown");
}
