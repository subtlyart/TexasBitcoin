"use client";

import { useState } from "react";

export function DatasetCredit({ citation, license, review }: {
  citation: string; license: string; review: string;
}) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(citation);
      setMessage("Citation copied.");
    } catch {
      setMessage("Select the citation above to copy it manually.");
    }
  }

  return (
    <aside id="dataset-credit" aria-label="Dataset citation and reuse"
      className="my-4 min-w-0 scroll-mt-24 border-l-2 border-accent/60 pl-4 text-sm leading-relaxed text-muted">
      <p className="font-medium text-foreground">{review}</p>
      <p className="mt-2 select-all [overflow-wrap:anywhere]" data-citation="dataset">{citation}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        <button type="button" onClick={copy}
          className="min-h-11 cursor-pointer rounded-lg border border-accent/50 px-3 font-semibold text-accent-soft hover:bg-accent/10">
          Copy citation
        </button>
        <a className="text-accent-soft underline" href={license} rel="license">CC BY 4.0 terms</a>
        <a className="text-accent-soft underline" href="/research#data">Research datasets</a>
      </div>
      <span role="status" className="text-foreground">{message}</span>
    </aside>
  );
}
