"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  MONEY_LAW_CATEGORIES,
  STATUS_LABELS,
  formatIsoDate,
  type MoneyLawCategory,
  type MoneyLawMilestone,
} from "@/lib/money-law";

export interface ReserveStatusRow {
  label: string;
  value: string;
  sources: { label: string; url: string }[];
}

const CATEGORY_COLORS: Record<MoneyLawCategory, string> = {
  Statute: "var(--accent-soft)",
  "Reserve Custody": "var(--positive)",
  "Regulatory Guidance": "var(--star)",
  "Case Law": "var(--negative)",
};

type Filter = MoneyLawCategory | "All";

/**
 * Filterable Money Law & Reserve tracker.
 *
 * Progressive enhancement: the server-rendered HTML lists every milestone and
 * the full custody panel, so it reads completely without JavaScript. The
 * filter only toggles `hidden` on rows, so nothing is re-fetched or re-laid
 * out above the fold, and the chip row has a fixed height (no layout shift).
 */
export function MoneyLawTracker({
  milestones,
  reserveStatus,
  reserveVerified,
}: {
  milestones: MoneyLawMilestone[];
  reserveStatus: ReserveStatusRow[];
  reserveVerified: string;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const counts = Object.fromEntries(
    MONEY_LAW_CATEGORIES.map((c) => [
      c,
      milestones.filter((m) => m.category === c).length,
    ])
  ) as Record<MoneyLawCategory, number>;
  const visible =
    filter === "All"
      ? milestones.length
      : milestones.filter((m) => m.category === filter).length;
  const pending = milestones.filter((m) => m.status === "pending").length;

  return (
    <figure className="money-law-tracker" aria-label="Texas Money Law and Strategic Reserve tracker">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
        {MONEY_LAW_CATEGORIES.map((c) => (
          <div key={c} className="bg-surface p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-2">
              {c}
            </p>
            <p
              className="mt-1 font-display text-2xl font-semibold tabular-nums"
              style={{ color: CATEGORY_COLORS[c] }}
            >
              {counts[c]}
            </p>
          </div>
        ))}
      </div>

      {/* Reserve custody status: the scannable "right now" panel. */}
      <section
        aria-labelledby="mlt-reserve"
        className="mt-6 rounded-2xl border border-accent/30 bg-surface p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3
            id="mlt-reserve"
            className="font-display text-lg font-semibold tracking-tight"
          >
            Reserve custody status
          </h3>
          <p className="text-xs text-muted-2">
            Verified {reserveVerified} · {pending} open item
            {pending === 1 ? "" : "s"}
          </p>
        </div>
        <dl className="mt-4 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
          {reserveStatus.map((row) => (
            <div key={row.label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-accent">
                {row.label}
              </dt>
              <dd className="mt-1 leading-relaxed text-muted">
                {row.value}
                {row.sources.map((s, i) => (
                  <sup key={s.url + i}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={s.label}
                      aria-label={`[${i + 1}] Source: ${s.label}`}
                      className="px-px text-[0.7em] text-accent-soft no-underline hover:text-accent"
                    >
                      [{i + 1}]
                    </a>
                  </sup>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Filter chips */}
      <div
        role="toolbar"
        aria-label="Filter milestones by category"
        className="no-print mt-8 flex flex-wrap gap-2"
      >
        {(["All", ...MONEY_LAW_CATEGORIES] as Filter[]).map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`inline-flex min-h-11 items-center rounded-full border px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                active
                  ? "border-accent bg-accent text-[#1a1206]"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {c}
              {c !== "All" && (
                <span className="ml-1.5 tabular-nums opacity-70">
                  {counts[c as MoneyLawCategory]}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible} of {milestones.length} milestones
        {filter === "All" ? "" : ` in ${filter}`}.
      </p>

      <ol className="mt-5 space-y-3">
        {milestones.map((m) => {
          const color = CATEGORY_COLORS[m.category];
          const sources = [
            { label: m.source_label, url: m.source_url },
            ...(m.additional_sources ?? []).map(s => ({ label: s.label, url: s.source_url })),
          ];
          return (
            <li
              key={m.id}
              id={`ml-${m.id}`}
              hidden={filter !== "All" && filter !== m.category}
              className="rounded-xl border border-border bg-surface p-5"
              style={{ borderLeft: `3px solid ${color}` }}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <time dateTime={m.date} className="text-xs tabular-nums text-muted-2">
                  {formatIsoDate(m.date)}
                </time>
                <span
                  className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    color,
                    borderColor: `color-mix(in srgb, ${color} 45%, transparent)`,
                  }}
                >
                  {m.category}
                </span>
                <span className="text-[11px] text-muted-2">
                  {STATUS_LABELS[m.status]}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug">
                {m.title}
              </h3>
              <p className="mt-0.5 text-xs text-muted-2">{m.actor}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{m.summary}</p>
              <details className="group mt-3 text-xs">
                <summary className="cursor-pointer list-none text-accent-soft hover:text-accent">
                  <span className="group-open:hidden">Show primary source</span>
                  <span className="hidden group-open:inline">Hide source</span>
                  {sources.length > 1 ? ` (${sources.length})` : ""}
                </summary>
                <ul className="mt-2 space-y-1.5 border-t border-border pt-2 text-muted">
                  {sources.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1 underline decoration-accent/30 underline-offset-2 hover:text-accent-soft"
                      >
                        {s.label}
                        <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0" />
                      </a>
                    </li>
                  ))}
                  <li className="text-muted-2">
                    Last verified {formatIsoDate(m.last_verified)}
                    {m.related_href && (
                      <>
                        {" · "}
                        <Link
                          href={m.related_href}
                          className="underline decoration-accent/30 underline-offset-2 hover:text-accent-soft"
                        >
                          Read the full page
                        </Link>
                      </>
                    )}
                  </li>
                </ul>
              </details>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
