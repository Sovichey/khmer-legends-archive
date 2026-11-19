"use client";

import { placeKm } from "../lib/i18n";
import { useLanguage } from "./LanguageProvider";

// Shows a stored place string (English province/city) translated into Khmer
// in Khmer mode. The database keeps English; this only changes the display.
export default function PlaceLabel({ place }) {
  const { lang } = useLanguage();
  return lang === "km" ? (placeKm(place) ?? place) : place;
}