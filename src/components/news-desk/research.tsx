import { briefingPath, facilities, nextQuarter, reviewDate, selectEntries, unfiltered } from "@/lib/delivery-calendar";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { MAP_UPDATED, miningSites, type SiteStatus } from "@/lib/mining-sites";
import { deployedUsd, watchUpdated } from "@/lib/reserve-ledger";
import editions from "../../../public/history/changes-2026-12.json";
import report from "../../../public/reports/2026/reserve.json";

const map = "/bitcoin-mining-map-texas";
const annual = "/texas-bitcoin-by-the-numbers-2026";
const latest = [MAP_UPDATED, watchUpdated].sort().at(-1)!;
const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});
const cost = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2,
}).format(deployedUsd);
const metrics = [
  { label: "Reserve purchase cost", value: "≈" + cost, href: "/texas-strategic-bitcoin-reserve#reserve-ledger", action: "Reserve ledger" },
  { label: "Mining & AI sites", value: miningSites.length, href: map, action: "Mining map" },
  { label: "Latest dataset update", value: shortDate.format(new Date(latest)), href: "/research#data", action: "View datasets" },
  { label: "Archived editions", value: editions.reduce((n, d) => n + d.files.length, 0), href: "/research#history", action: "Compare editions" },
];
const labels: Record<SiteStatus, string> = {
  ai: "AI data centers",
  hybrid: "Hybrid or converting",
  mining: "Bitcoin mining",
  announced: "Announced",
  historic: "Historical",
};
const groups = Object.entries(labels).map(([status, title]) => ({
  status, title, sites: miningSites.filter(s => s.status === status),
}));

const upcoming = selectEntries(nextQuarter, "", "");
const briefing = briefingPath({ ...unfiltered, quarter: nextQuarter });

export function ResearchDesk() {
  return (
    <section id="research-desk" aria-labelledby="glance" className="scroll-mt-24 border-b border-border pb-6">
      <div className="flex flex-wrap items-center justify-between gap-x-3 py-2">
        <h2 id="glance" className="font-display text-2xl font-semibold">Texas at a glance</h2>
        <Link href="/research" className="inline-flex min-h-11 items-center gap-1 text-sm text-accent-soft hover:underline">
          Research library <ArrowUpRight size={16} aria-hidden />
        </Link>
      </div>
      <nav aria-label="Research by the numbers" className="grid grid-cols-2 border-y border-star/60 md:grid-cols-4">
        {metrics.map(({ label, value, href, action }) => (
          <Link key={href} href={href} className="group flex min-w-0 flex-col gap-1 py-4 pl-3 pr-1 transition-colors hover:bg-surface border-border max-md:even:border-l max-md:odd:pl-0 md:not-first:border-l max-md:nth-[n+3]:border-t md:px-5 md:first:pl-0">
            <span className="text-xs text-muted">{label}</span>
            <span className="font-display text-[clamp(1.25rem,4.9vw,2rem)] font-semibold leading-tight tabular-nums">{value}</span>
            <span className="mt-auto text-sm text-accent-soft group-hover:underline">{action} →</span>
          </Link>
        ))}
      </nav>
      {upcoming.length > 0 && <section aria-labelledby="ai-outlook" className="border-b border-border py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h3 className="font-display text-2xl font-semibold" id="ai-outlook">AI infrastructure · {nextQuarter}</h3>
          <span className="text-xs text-muted">Reviewed <time dateTime={reviewDate}>{shortDate.format(new Date(reviewDate))}</time></span>
        </div>
        <ul className="mt-3 grid gap-3 text-sm md:grid-cols-2">
          {upcoming.map(row => <li className="border-l-2 border-star/60 pl-3" key={row.id}>
            <p className="font-semibold">{facilities[row.site]} · {row.title}</p>
            <p className="mt-1 text-muted">{row.status} · {row.original !== row.latest ? row.original + " → " : ""}{row.latest}</p>
          </li>)}
        </ul>
        <a href={briefing} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-accent-soft hover:underline">Read the quarterly briefing →</a>
      </section>}

      <div className="mt-6 grid items-start gap-6 md:grid-cols-2 lg:gap-14">
        <article className="md:py-3">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-star">
            Annual report · <time dateTime={report.updated}>{shortDate.format(new Date(report.updated))}</time>
          </p>
          <h3 className="mt-3 max-w-sm text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            <Link href={annual} className="hover:underline">Texas Bitcoin by the Numbers</Link>
          </h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
            Eight of the 13 sites in our 2026 report had AI projects or were shifting toward AI.
            See which sites changed course and how TexasBitcoin estimated the value of the state’s reserve.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
            <Link href={annual} className="inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-[#1a1206] hover:bg-accent-soft">Read the report →</Link>
            <a download href="/reports/2026/texas-bitcoin-2026.pdf" data-action="report_pdf_click" className="inline-flex min-h-11 items-center text-accent-soft underline underline-offset-4">Download PDF ↓</a>
          </div>
          <Link href="/research#reports" className="mt-1 inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4 hover:text-foreground">Source files for the 2026 report</Link>
        </article>

        <section aria-labelledby="site-mix" className="rounded-xl border border-border bg-surface px-4 py-4 sm:px-6">
          <h3 id="site-mix" className="font-display text-2xl font-semibold">Sites by status</h3>
          <p className="mb-3 text-sm text-muted">Mining map · <time dateTime={MAP_UPDATED}>{shortDate.format(new Date(MAP_UPDATED))}</time></p>
          {groups.map(({ status, title, sites }) => sites.length > 0 && (
            <details name="site-mix" key={status} className="group border-t border-border">
              <summary className="grid min-h-12 cursor-pointer list-none grid-cols-[minmax(0,1fr)_25%_1.25rem_1rem] items-center gap-2 text-sm hover:text-accent-soft [&::-webkit-details-marker]:hidden">
                {title}
                <span aria-hidden className="h-1.5 bg-foreground/10">
                  <span className="block h-full bg-star" style={{ width: (100 * sites.length / miningSites.length) + "%" }} />
                </span>
                <span className="text-right font-semibold tabular-nums">{sites.length}</span>
                <Plus aria-hidden size={16} className="text-star group-open:rotate-45" />
              </summary>
              <ul className="pb-2">
                {sites.map(s => (
                  <li key={s.id}>
                    <Link prefetch={false} className="flex min-h-11 items-center justify-between gap-2 text-sm text-accent-soft hover:underline" href={map + "#record-" + s.id}>
                      {s.name}<ArrowUpRight size={16} aria-hidden className="shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <p className="border-t border-border pt-3 text-xs leading-relaxed text-muted">Expand a category to check each site’s capacity and sources.</p>
        </section>
      </div>
    </section>
  );
}
