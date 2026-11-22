import { CAMBODIA_PROVINCES } from "./provinces.js";

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Maps a MIME type to the file extension used in the storage path.
export const EXTENSION_BY_TYPE = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

// English letters, numbers, spaces, and common punctuation (no brackets/angle).
const TITLE_LATIN_RE = /^[A-Za-z0-9 .,!?'"()\-:;@#&%$+=_/]+$/;

// Khmer script block, Khmer symbols, Khmer digits/punctuation, and whitespace.
const TITLE_KHMER_RE = /^[\u1780-\u17FF\u19E0-\u19FF\s]+$/;

// Trims every text field first, checks each rule, and returns the trimmed
// values so the caller saves exactly what was validated.
export function validateEntry(input, mode = "create") {
  const errors = {};

  const values = {
    title: (input.title ?? "").trim(),
    title_khmer: (input.title_khmer ?? "").trim(),
    description: (input.description ?? "").trim(),
    ingredients: (input.ingredients ?? "").trim(),
    how_it_is_made: (input.how_it_is_made ?? "").trim(),
    meaning: (input.meaning ?? "").trim(),
    contributor: (input.contributor ?? "").trim(),
    place: (input.place ?? "").trim(),
    image: input.image ?? null,
  };

  // title: required, 1-120 chars, English letters/numbers/punctuation.
  if (!values.title) {
    errors.title = "Required. / ទាមទារ។";
  } else if (values.title.length > 120) {
    errors.title = `Keep it under 120 characters (${values.title.length}). / សូមរក្សាទុកក្រោម ១២០ តួអក្សរ។`;
  } else if (!TITLE_LATIN_RE.test(values.title)) {
    errors.title = "Use English letters, numbers, and punctuation only. / សូមប្រើតែអក្សរអង់គ្លេស លេខ និងសញ្ញាវណ្ណយុត្តិប៉ុណ្ណោះ។";
  }

  // title_khmer: required, 1-120 chars, Khmer script only.
  if (!values.title_khmer) {
    errors.title_khmer = "Required. / ទាមទារ។";
  } else if (values.title_khmer.length > 120) {
    errors.title_khmer = `Keep it under 120 characters (${values.title_khmer.length}). / សូមរក្សាទុកក្រោម ១២០ តួអក្សរ។`;
  } else if (!TITLE_KHMER_RE.test(values.title_khmer)) {
    errors.title_khmer = "Use Khmer script, spaces, and Khmer numbers. / សូមប្រើអក្សរខ្មែរ ដកឃ្លា និងលេខខ្មែរ។";
  }

  // description: required, 10-1000 chars, any language/script.
  if (!values.description) {
    errors.description = "Required. / ទាមទារ។";
  } else if (values.description.length < 10) {
    errors.description = "Write at least 10 characters. / សូមសរសេរយ៉ាងតិច ១០ តួអក្សរ។";
  } else if (values.description.length > 1000) {
    errors.description = `Keep it under 1000 characters (${values.description.length}). / សូមរក្សាទុកក្រោម ១០០០ តួអក្សរ។`;
  }

  // ingredients / how_it_is_made / meaning: optional, but follow the same
  // style as description — a meaningful minimum when filled and a generous
  // cap. The database columns are plain text, so only the UI rules length.
  const MIN_DETAIL = 10;
  if (values.ingredients) {
    if (values.ingredients.length < MIN_DETAIL) {
      errors.ingredients = `Add a little more detail (at least ${MIN_DETAIL} characters). / សូមបន្ថែមព័ត៌មានបន្តិចទៀត (យ៉ាងតិច ${MIN_DETAIL} តួអក្សរ)។`;
    } else if (values.ingredients.length > 1000) {
      errors.ingredients = `Keep it under 1000 characters (${values.ingredients.length}). / សូមរក្សាទុកក្រោម ១០០០ តួអក្សរ។`;
    }
  }
  if (values.how_it_is_made) {
    if (values.how_it_is_made.length < MIN_DETAIL) {
      errors.how_it_is_made = `Add a little more detail (at least ${MIN_DETAIL} characters). / សូមបន្ថែមព័ត៌មានបន្តិចទៀត (យ៉ាងតិច ${MIN_DETAIL} តួអក្សរ)។`;
    } else if (values.how_it_is_made.length > 3000) {
      errors.how_it_is_made = `Keep it under 3000 characters (${values.how_it_is_made.length}). / សូមរក្សាទុកក្រោម ៣០០០ តួអក្សរ។`;
    }
  }
  if (values.meaning) {
    if (values.meaning.length < MIN_DETAIL) {
      errors.meaning = `Add a little more detail (at least ${MIN_DETAIL} characters). / សូមបន្ថែមព័ត៌មានបន្តិចទៀត (យ៉ាងតិច ${MIN_DETAIL} តួអក្សរ)។`;
    } else if (values.meaning.length > 1500) {
      errors.meaning = `Keep it under 1500 characters (${values.meaning.length}). / សូមរក្សាទុកក្រោម ១៥០០ តួអក្សរ។`;
    }
  }

  // contributor: required, 2-50 chars after trimming (whitespace-only fails).
  if (!values.contributor) {
    errors.contributor = "Required. / ទាមទារ។";
  } else if (values.contributor.length < 2) {
    errors.contributor = "At least 2 characters. / យ៉ាងតិច ២ តួអក្សរ។";
  } else if (values.contributor.length > 50) {
    errors.contributor = `Keep it under 50 characters (${values.contributor.length}). / សូមរក្សាទុកក្រោម ៥០ តួអក្សរ។`;
  }

  // place: required, and must be one of the 25 provinces when chosen.
  if (!values.place) {
    errors.place = "Required. / ទាមទារ។";
  } else if (!CAMBODIA_PROVINCES.includes(values.place)) {
    errors.place = "Choose a province from the list. / សូមជ្រើសរើសខេត្តពីបញ្ជី។";
  }

  // image: required on create, optional on edit. When a file is present it
  // must be exactly one allowed type at most 5 MB.
  const requireImage = mode !== "edit";
  if (requireImage && !values.image) {
    errors.image = "Required. / ទាមទារ។";
  } else if (values.image && !ALLOWED_IMAGE_TYPES.includes(values.image.type)) {
    errors.image = "Use a JPG, PNG, or WebP image. / សូមប្រើរូបភាព JPG, PNG ឬ WebP។";
  } else if (values.image && values.image.size > MAX_IMAGE_BYTES) {
    errors.image = "Keep it under 5 MB. / សូមរក្សាទុកក្រោម ៥ មេកាបៃ។";
  }

  return { errors, values };
}