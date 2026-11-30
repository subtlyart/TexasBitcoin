"use client";

import { useEffect } from "react";

// WCAG 1.4.13: content shown on hover or focus must be dismissible without
// moving the pointer or focus. Escape hides any open glossary popover until
// the pointer leaves or focus moves on. Renders nothing.
export function GlossaryDismiss() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      document.querySelectorAll<HTMLElement>(".gloss:hover, .gloss:focus-within").forEach((el) => {
        el.dataset.dismissed = "";
        const reset = () => {
          delete el.dataset.dismissed;
          el.removeEventListener("mouseleave", reset);
          el.removeEventListener("focusout", reset);
        };
        el.addEventListener("mouseleave", reset);
        el.addEventListener("focusout", reset);
      });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
