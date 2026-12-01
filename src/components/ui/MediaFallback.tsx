"use client";

import { useEffect } from "react";

/**
 * Backend media can point at files missing on the server (a 404). Images inside a
 * `[data-media]` container get `.is-broken` when they fail, so CSS can hide them and show the
 * placeholder behind. Also catches images that failed before this script loaded.
 */
export function MediaFallback() {
  useEffect(() => {
    const mark = (img: HTMLImageElement) => {
      if (img.closest("[data-media]")) img.classList.add("is-broken");
    };
    const onError = (e: Event) => {
      if (e.target instanceof HTMLImageElement) mark(e.target);
    };
    document.addEventListener("error", onError, true);
    document.querySelectorAll<HTMLImageElement>("[data-media] img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0) mark(img);
    });
    return () => document.removeEventListener("error", onError, true);
  }, []);
  return null;
}
