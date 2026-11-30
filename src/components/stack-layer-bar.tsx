"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers } from "lucide-react";
import { STACK_LAYERS, layerForPath, type StackLayer } from "@/lib/stack-layers";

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
  const trackers = L.trackers.filter((t) => t.href.split("#")[0] !== pathname);

  return (
    <nav
      aria-label="Stack layer"
      className="no-print mx-auto mt-10 max-w-6xl px-5 text-xs text-muted-2"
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
                className="underline decoration-accent/30 underline-offset-2 hover:text-accent-soft"
              >
                {t.label}
              </Link>
            ))}
          </p>
        )}
      </div>
    </nav>
  );
}
