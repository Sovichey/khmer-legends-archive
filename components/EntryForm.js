"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import FormField from "./FormField";
import { PROVINCES_KM, t } from "../lib/i18n";
import { getSupabaseBrowserClient } from "../lib/supabase/client";
import { useLanguage } from "./LanguageProvider";
import { validateEntry, ALLOWED_IMAGE_TYPES } from "../lib/validateEntry";
import { saveContributedEntry } from "../lib/saveContributedEntry";
import { saveEditedEntry } from "../lib/saveEditedEntry";
import { CAMBODIA_PROVINCES } from "../lib/provinces";

// One form for both /contribute (mode "create") and /entries/[id]/edit
// (mode "edit"). Edit pre-fills from the entry row and keeps the current
// photo unless a new file is picked.
export default function EntryForm({ mode = "create", entryId = null, initialValues = null }) {
  const router = useRouter();
  const { lang, dict } = useLanguage();
  const isEdit = mode === "edit";
  const existingImage = initialValues?.image ?? "";

  const [values, setValues] = useState(() => ({
    title: initialValues?.title ?? "",
    title_khmer: initialValues?.title_khmer ?? "",
    description: initialValues?.description ?? "",
    ingredients: initialValues?.ingredients ?? "",
    how_it_is_made: initialValues?.how_it_is_made ?? "",
    meaning: initialValues?.meaning ?? "",
    contributor: initialValues?.contributor ?? "",
    place: initialValues?.place ?? "",
    image: null,
  }));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  function update(field, value) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError("");

    const result = validateEntry(values, mode);
    setErrors(result.errors);
    if (Object.keys(result.errors).length > 0) return;

    setSubmitting(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const saveResult = isEdit
        ? await saveEditedEntry(supabase, entryId, result.values, existingImage)
        : await saveContributedEntry(supabase, result.values);

      if (!saveResult.ok) {
        setSubmitError(saveResult.message);
        return;
      }
      if (isEdit) {
        router.push(`/entries/${saveResult.entryId}`);
        router.refresh();
      } else {
        // New contributions go into review instead of showing the entry page.
        setSuccessMessage(t(dict, "form.submitted"));
      }
    } catch (error) {
      console.error("EntryForm: unexpected failure while saving.", error);
      setSubmitError("Something went wrong while saving. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (successMessage) {
    return (
      <div className="archive-notice" style={styles.successCard}>
        <p role="status" style={styles.successMessage}>
          {successMessage}
        </p>
        <Link href="/" className="text-link" style={styles.homeLink}>
          {t(dict, "form.backToArchive")}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="archive-form-panel" style={styles.form}>
      <FormField label={t(dict, "form.titleEn")} htmlFor="title" error={errors.title}>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(event) => update("title", event.target.value)}
          maxLength={120}
          placeholder={t(dict, "form.titleEnPlaceholder")}
          style={styles.input}
          aria-invalid={Boolean(errors.title)}
        />
      </FormField>

      <FormField label={t(dict, "form.titleKhmer")} htmlFor="title_khmer" error={errors.title_khmer}>
        <input
          id="title_khmer"
          type="text"
          required
          value={values.title_khmer}
          onChange={(event) => update("title_khmer", event.target.value)}
          maxLength={120}
          placeholder="នំអង្ករ"
          style={styles.input}
          aria-invalid={Boolean(errors.title_khmer)}
        />
      </FormField>

      <FormField label={t(dict, "form.description")} htmlFor="description" error={errors.description}>
        <textarea
          id="description"
          required
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
          maxLength={1000}
          rows={6}
          placeholder={t(dict, "form.descriptionPlaceholder")}
          style={styles.textarea}
          aria-invalid={Boolean(errors.description)}
        />
      </FormField>

      <FormField label={t(dict, "entry.ingredients")} htmlFor="ingredients" error={errors.ingredients}>
        <textarea
          id="ingredients"
          value={values.ingredients}
          onChange={(event) => update("ingredients", event.target.value)}
          maxLength={1000}
          rows={4}
          placeholder={t(dict, "form.ingredientsPlaceholder")}
          style={styles.textarea}
          aria-invalid={Boolean(errors.ingredients)}
        />
      </FormField>

      <FormField label={t(dict, "entry.howItIsMade")} htmlFor="how_it_is_made" error={errors.how_it_is_made}>
        <textarea
          id="how_it_is_made"
          value={values.how_it_is_made}
          onChange={(event) => update("how_it_is_made", event.target.value)}
          maxLength={3000}
          rows={6}
          placeholder={t(dict, "form.howItIsMadePlaceholder")}
          style={styles.textarea}
          aria-invalid={Boolean(errors.how_it_is_made)}
        />
      </FormField>

      <FormField label={t(dict, "entry.meaning")} htmlFor="meaning" error={errors.meaning}>
        <textarea
          id="meaning"
          value={values.meaning}
          onChange={(event) => update("meaning", event.target.value)}
          maxLength={1500}
          rows={4}
          placeholder={t(dict, "form.meaningPlaceholder")}
          style={styles.textarea}
          aria-invalid={Boolean(errors.meaning)}
        />
      </FormField>

      <FormField label={t(dict, "form.contributor")} htmlFor="contributor" error={errors.contributor}>
        <input
          id="contributor"
          type="text"
          required
          value={values.contributor}
          onChange={(event) => update("contributor", event.target.value)}
          maxLength={50}
          placeholder={t(dict, "form.contributorPlaceholder")}
          style={styles.input}
          aria-invalid={Boolean(errors.contributor)}
        />
      </FormField>

      <FormField label={t(dict, "form.place")} htmlFor="place" error={errors.place}>
        <select
          id="place"
          value={values.place}
          onChange={(event) => update("place", event.target.value)}
          style={styles.select}
          aria-invalid={Boolean(errors.place)}
        >
          <option value="">{t(dict, "form.selectPlace")}</option>
          {CAMBODIA_PROVINCES.map((name) => (
            <option key={name} value={name}>
              {lang === "km" ? (PROVINCES_KM[name] ?? name) : name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        label={isEdit ? t(dict, "form.photoOptional") : t(dict, "form.photo")}
        htmlFor="image"
        error={errors.image}
      >
        {isEdit && existingImage && (
          <img src={existingImage} alt={t(dict, "form.currentPhoto")} style={styles.preview} />
        )}
        <input
          id="image"
          type="file"
          required={!isEdit}
          accept={ALLOWED_IMAGE_TYPES.join(",")}
          onChange={(event) => update("image", event.target.files?.[0] ?? null)}
          style={styles.fileInput}
          aria-invalid={Boolean(errors.image)}
        />
        {isEdit ? (
          <p style={styles.fileName}>{t(dict, "form.photoHintEdit")}</p>
        ) : (
          values.image && (
            <p style={styles.fileName}>
              {values.image.name} — {t(dict, "form.photoReady")}
            </p>
          )
        )}
      </FormField>

      {submitError && (
        <p role="alert" style={styles.submitError}>
          {submitError}
        </p>
      )}

      <button
        type="submit"
        className="btn"
        disabled={submitting}
        style={submitting ? styles.buttonDisabled : styles.button}
      >
        {submitting
          ? t(dict, "form.saving")
          : isEdit
            ? t(dict, "form.saveChanges")
            : t(dict, "form.saveEntry")}
      </button>
    </form>
  );
}

const styles = {
  form: { display: "grid", gap: 18, marginTop: 32, padding: 26, backgroundColor: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18, boxShadow: "var(--shadow)" },
  input: { boxSizing: "border-box", width: "100%", padding: "13px 14px", border: "1px solid var(--border)", borderRadius: 10, backgroundColor: "var(--bg)", color: "var(--text)", fontSize: 16 },
  textarea: { boxSizing: "border-box", width: "100%", padding: "13px 14px", border: "1px solid var(--border)", borderRadius: 10, backgroundColor: "var(--bg)", color: "var(--text)", fontSize: 16, fontFamily: "inherit", minHeight: 140, resize: "vertical" },
  select: { boxSizing: "border-box", width: "100%", padding: "13px 14px", border: "1px solid var(--border)", borderRadius: 10, backgroundColor: "var(--bg)", color: "var(--text)", fontSize: 16 },
  fileInput: { color: "var(--muted)", fontSize: 14 },
  fileName: { margin: 0, color: "var(--muted)", fontSize: 13, lineHeight: 1.5 },
  preview: { width: 160, height: 120, objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" },
  submitError: { color: "var(--error)", margin: 0, lineHeight: 1.5 },
  successCard: {
    marginTop: 32,
    padding: 24,
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 10,
  },
  successMessage: { color: "var(--text)", lineHeight: 1.6, margin: "0 0 16px" },
  homeLink: { color: "var(--accent)" },
  button: { padding: "12px 16px", border: 0, borderRadius: 8, backgroundColor: "var(--accent)", color: "var(--accent-ink)", fontSize: 16, fontWeight: 700, cursor: "pointer" },
  buttonDisabled: { padding: "12px 16px", border: 0, borderRadius: 8, backgroundColor: "var(--muted-bg)", color: "var(--muted)", fontSize: 16, fontWeight: 700, cursor: "not-allowed" },
};