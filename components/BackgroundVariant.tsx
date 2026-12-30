"use client";

import { useEffect } from "react";

const STORAGE_KEY = "jvish-bg";

function variantFromSearch(search: string) {
  const bg = new URLSearchParams(search).get("bg")?.toLowerCase();
  if (bg === "clean" || bg === "b") return "clean";
  if (bg === "tone" || bg === "a") return "tone";
  return null;
}

export function BackgroundVariant() {
  useEffect(() => {
    const fromQuery = variantFromSearch(window.location.search);
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    const fallback =
      process.env.NEXT_PUBLIC_BG_VARIANT === "clean" ? "clean" : "tone";
    const variant = fromQuery ?? (stored === "clean" || stored === "tone" ? stored : fallback);
    document.documentElement.dataset.bg = variant;
    window.sessionStorage.setItem(STORAGE_KEY, variant);
  }, []);

  return null;
}
