"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

// Only send fixed event names. Never forward link targets, text or input values.
const actions = new Set([
  "reserve_csv_click", "reserve_json_click", "map_csv_click", "map_json_click",
  "newsletter_email_click", "newsletter_hosted_click",
  "report_pdf_click", "milestones_json_click", "milestones_csv_click",
]);

export function ReaderActions() {
  useEffect(() => {
    function record(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const name = event.target.closest("a[data-action]")?.getAttribute("data-action");
      if (name && actions.has(name)) track(name);
    }
    document.addEventListener("click", record, true);
    return () => document.removeEventListener("click", record, true);
  }, []);
  return null;
}
