"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers } from "lucide-react";
import { STACK_LAYERS, layerForPath, type StackLayer } from "@/lib/stack-layers";
import related from "@/data/related-reference.json";

interface RelatedEntry {
  path: string;
  sources: { label: string; source_url: string }[];
  related: { href: string; label: string }[];
  last_verified: string;
}
const RELATED = related.pages as RelatedEntry[];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const fmt = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};

const ORDER: StackLayer[] = ["base", "grid", "law", "programmability"];

/**
 * Subtle per-article metadata: which layer of the stack this page belongs to,
 * the other layers, and the primary-source trackers for this one. Rendered from
 * the root layout, so every indexed article gets it consistently. It is
 * server-rendered (client components render on the server too), so it is in
 * the HTML with no layout shift. Unlisted pages get nothing (see SEAM.md).
 */
export function StackLayerBar() {
  const pathname = usePathname();
  const layer = layerForPath(pathname);
  if (!layer) return null;
  const L = STACK_LAYERS[layer];
  const trackers = pathname === "/buy-and-hold-bitcoin-texas" ? STACK_LAYERS.law.trackers : L.trackers;
  const ref = RELATED.find((r) => r.path === pathname);
  const link = "inline-flex min-h-6 items-center underline decoration-accent/30 underline-offset-2 hover:text-accent-soft";

  return (
    <div className="mx-auto mt-10 max-w-6xl px-5 text-xs text-muted-2">
      {ref && (
        <section
          aria-labelledby="related-reference"
          className="mb-4 rounded-xl border border-border px-4 py-4 sm:px-5"
        >
          <h2
            id="related-reference"
            className="font-display text-base font-semibold tracking-tight text-foreground"
          >
            Primary sources &amp; related reference
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="font-semibold uppercase tracking-[0.15em] text-accent">Primary sources</p>
              <ul className="mt-2 space-y-1.5">
                {ref.sources.map((s) => (
                  <li key={s.source_url}>
                    <a href={s.source_url} target="_blank" rel="noopener noreferrer" className={link}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="no-print">
              <p className="font-semibold uppercase tracking-[0.15em] text-accent">Related reference</p>
              <ul className="mt-2 space-y-1.5">
                {ref.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className={link}>
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-3 text-[11px]">Links checked {fmt(ref.last_verified)}.</p>
        </section>
      )}
    <nav
      aria-label="Stack layer"
      className="no-print"
    >
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Stack layer:</span>
          {ORDER.map((k) => (
            <Link
              key={k}
              href={STACK_LAYERS[k].hub}
              aria-current={k === layer ? "true" : undefined}
              className={
                k === layer
                  ? "rounded-full border border-accent/50 px-2 py-0.5 font-semibold text-accent-soft"
                  : "px-1 hover:text-foreground"
              }
              title={STACK_LAYERS[k].blurb}
            >
              {STACK_LAYERS[k].label}
            </Link>
          ))}
        </p>
        {trackers.length > 0 && (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Primary-source trackers:</span>
            {trackers.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                aria-current={t.href === pathname ? "page" : undefined}
                className="inline-flex min-h-6 items-center underline decoration-accent/30 underline-offset-2 hover:text-accent-soft"
              >
                {t.label}
              </Link>
            ))}
          </p>
        )}
      </div>
    </nav>
    </div>
  );
}
