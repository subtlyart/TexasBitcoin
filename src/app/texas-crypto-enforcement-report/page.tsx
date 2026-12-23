import { forfeitureReviews } from "@/lib/forfeiture-reviews";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ogImages } from "@/lib/og";
import { ReadingRail } from "@/components/reading-rail";
import { MobileReadingBar } from "@/components/mobile-reading-bar";
import {
  enforcementReport as r,
  formatUsd,
  formatDate,
  shortDistrict,
  themeLabel,
} from "@/lib/enforcement-report";
import { districtSlug, reviewedForfeitureSummary, section1960Summary, trackedCases } from "@/lib/case-tracker";
import { GlossaryProse } from "@/components/glossary-prose";

const pageUrl = `${site.url}/texas-crypto-enforcement-report`;

const reportImages = ogImages("The Enforcement Ledger: Texas Money Transmission and Cryptocurrency Announcements", {
  kicker: "Enforcement",
  stat: `${r.caseCount} DOJ Releases`,
});

export const metadata: Metadata = {
  title: "Texas Crypto Enforcement and Forfeitures",
  description:
    "Compare federal crypto and money transmission announcements across Texas districts and years. See which DOJ forfeitures count toward the reviewed total.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: reportImages,
    type: "article",
    title: "The Enforcement Ledger: Texas Money Transmission and Cryptocurrency Announcements",
    description:
      "Texas DOJ announcements by year, district and theme, with source-reviewed forfeiture amounts.",
    url: pageUrl,
  },
};

// FAQ - rendered on-page and mirrored 1:1 in FAQPage JSON-LD (never schema-only).
const faqs = [
  {
    q: "How many DOJ releases does the tracker cover?",
    a: `The tracker holds ${r.caseCount} Department of Justice press releases covering money transmission or cryptocurrency matters across Texas's four federal districts, from ${r.firstYear} through the present, with ${formatUsd(r.totalForfeituresUsd)} in reviewed Texas forfeitures. The count reflects DOJ announcements - charges, convictions, sentences, and seizures - not a docket census.`,
  },
  {
    q: "How has announcement volume changed?",
    a: `Tracked announcements climbed from ${r.years[0].cases} in ${r.firstYear} to ${r.peakYear.cases} in ${r.peakYear.year}, the busiest completed year in the dataset${r.currentYear ? `, and ${r.currentYear.year} had already logged ${r.currentYear.cases} announcements by the dataset's latest refresh` : ""}.`,
  },
  {
    q: "What is 18 U.S.C. § 1960?",
    a: section1960Summary,
  },
  {
    q: "Which district has the most tracked announcements?",
    a: `The ${r.districts[0].district} leads the dataset with ${r.districts[0].count} announcements, followed by the ${r.districts[1].district} with ${r.districts[1].count}.`,
  },
  {
    q: "What are the largest forfeitures in the tracker?",
    a: `The largest announced forfeiture in the dataset is ${formatUsd(r.largestCase.forfeitureUsd)} (${r.largestCase.district}, ${r.largestCase.date ? r.largestCase.date.slice(0, 4) : ""}). Forfeiture totals are lumpy: a single landmark case can dominate a year, which is why the report reads case counts as the trend line and forfeitures as spikes.`,
  },
];

function C({ n }: { n: number }) {
  return (
    <sup>
      <a href={`#r${n}`} aria-label={`Source ${n}`}>
        [{n}]
      </a>
    </sup>
  );
}

// Build-time SVG: announcements per year. Pure geometry from the dataset -
// no client JS. Theme-aware via CSS variables.
function CasesPerYearChart() {
  const W = 720;
  const H = 240;
  const padL = 34;
  const padB = 28;
  const padT = 18;
  const chartW = W - padL - 12;
  const chartH = H - padT - padB;
  const max = Math.max(...r.years.map((y) => y.cases));
  const step = chartW / r.years.length;
  const barW = Math.min(34, step * 0.62);
  const nowYear = r.generatedAt.slice(0, 4);

  return (
    <figure className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface p-5">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Bar chart of tracked DOJ announcements in Texas per year, ${r.firstYear} to ${nowYear}, rising from ${r.years[0].cases} to a peak of ${r.peakYear.cases} in ${r.peakYear.year}.`}
        className="min-w-[560px]"
      >
        <title>{`Bar chart of tracked DOJ announcements in Texas per year, ${r.firstYear} to ${nowYear}, rising from ${r.years[0].cases} to a peak of ${r.peakYear.cases} in ${r.peakYear.year}.`}</title>
        {[0.25, 0.5, 0.75, 1].map((f) => {
          const v = Math.round(max * f);
          const y = padT + chartH - chartH * f;
          return (
            <g key={f}>
              <line
                x1={padL}
                x2={W - 12}
                y1={y}
                y2={y}
                stroke="var(--border)"
                strokeWidth="1"
              />
              <text
                x={padL - 6}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="var(--muted-2, #888)"
              >
                {v}
              </text>
            </g>
          );
        })}
        {r.years.map((yr, i) => {
          const h = (yr.cases / max) * chartH;
          const x = padL + i * step + (step - barW) / 2;
          const y = padT + chartH - h;
          const partial = yr.year === nowYear;
          return (
            <g key={yr.year}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={h}
                rx="3"
                fill={partial ? "color-mix(in srgb, var(--accent) 45%, transparent)" : "var(--accent)"}
              />
              <text
                x={x + barW / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="11"
                fill="var(--muted, #666)"
              >
                {yr.cases}
              </text>
              <text
                x={x + barW / 2}
                y={H - 10}
                textAnchor="middle"
                fontSize="10"
                fill="var(--muted-2, #888)"
              >
                {"’" + yr.year.slice(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-xs text-muted-2">
        Tracked DOJ announcements in Texas per year, {r.firstYear}
        &ndash;{nowYear}. The {nowYear} bar is a partial year (dataset
        refreshed {formatDate(r.generatedAt)}). Announcement dates, not filing
        dates. Source: the {site.name} case tracker dataset.
      </figcaption>
    </figure>
  );
}

// enforcement-figs:start
// Four figures, one per chapter. Unlike the static figures elsewhere on the
// site these compute from the report object at build time, so the weekly
// dataset refresh redraws them. Server-rendered SVG, no client JS.
const FIG_FRAME =
  "mt-8 overflow-x-auto rounded-xl border border-border bg-surface p-4 sm:p-6";
const KICKER = { fontSize: 11, fontWeight: 600, letterSpacing: 2, fill: "var(--accent)" } as const;

function ChargeMixFigure() {
  const W = 810;
  const rows = r.topThemes;
  const H = 70 + rows.length * 30 + 36;
  const max = Math.max(...rows.map((t) => t.count));
  const bx = 300;
  const wpc = (W - bx - 70) / max;
  const hot = new Set(["money_laundering", "unlicensed_money_transmitting_business"]);
  return (
    <figure className={FIG_FRAME}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Release themes: the ${rows.length} most common themes across ${r.caseCount} Texas announcements`} className="h-auto w-full min-w-[640px]">
        <title>{`Release themes: the ${rows.length} most common themes across ${r.caseCount} Texas announcements`}</title>
        <text x="28" y="30" {...KICKER}>THEMES ACROSS {r.caseCount} DOJ ANNOUNCEMENTS</text>
        {rows.map((t, i) => {
          const y = 56 + i * 30;
          const isHot = hot.has(t.theme);
          return (
            <g key={t.theme}>
              <text x={bx - 12} y={y + 14} fontSize="11.5" fontWeight="600" textAnchor="end" fill={isHot ? "var(--foreground)" : "var(--muted)"} fontFamily="var(--font-display)">{themeLabel(t.theme)}</text>
              <rect x={bx} y={y} width={t.count * wpc} height="20" rx="3" fill={isHot ? "var(--accent)" : "var(--muted-2)"} />
              <text x={bx + t.count * wpc + 8} y={y + 14} fontSize="11" fill="var(--muted)">{t.count}</text>
            </g>
          );
        })}
        <text x={W / 2} y={H - 10} fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">the two in orange are the movement of money – laundering and § 1960 – not the asset · computed from the dataset, {formatDate(r.generatedAt)}</text>
      </svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        A release counts once for each theme it carries. Theme counts can therefore add up to more than the number of releases.
      </figcaption>
    </figure>
  );
}

function ForfeitureWeatherFigure() {
  const W = 810;
  const H = 300;
  const x0 = 64, x1 = 790, base = 236, top = 76;
  const max = Math.max(...r.years.map((y) => y.forfeituresUsd), 1);
  const slot = (x1 - x0) / r.years.length;
  const bw = Math.min(30, slot * 0.6);
  const sc = (base - top) / max;
  const yearOf = (d: string | null) => (d ? d.slice(0, 4) : "");
  const callouts = r.topForfeitures.slice(0, 3);
  return (
    <figure className={FIG_FRAME}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Reviewed Texas forfeitures by year, ${r.firstYear} to ${r.generatedAt.slice(0, 4)}, with the largest cases marked`} className="h-auto w-full min-w-[640px]">
        <title>{`Reviewed Texas forfeitures by year, ${r.firstYear} to ${r.generatedAt.slice(0, 4)}, with the largest cases marked`}</title>
        <text x="28" y="30" {...KICKER}>FORFEITURES AS WEATHER · {formatUsd(r.totalForfeituresUsd)} ANNOUNCED, BY YEAR</text>
        <line x1={x0} x2={x1} y1={base} y2={base} stroke="var(--muted-2)" />
        {r.years.map((y, i) => {
          const cx = x0 + slot * (i + 0.5);
          const h = y.forfeituresUsd * sc;
          return (
            <g key={y.year}>
              <rect x={cx - bw / 2} y={base - h} width={bw} height={h} rx="3" fill={y.forfeituresUsd > 0 ? "var(--accent)" : "var(--border)"} fillOpacity={y.forfeituresUsd > 0 ? 0.85 : 1} />
              {y.forfeituresUsd === 0 && <rect x={cx - bw / 2} y={base - 3} width={bw} height="3" fill="var(--border)" />}
              <text x={cx} y={base + 16} fontSize="10" textAnchor="middle" fill="var(--muted-2)">{y.year.slice(2)}</text>
              {y.forfeituresUsd > 0 && <text x={cx} y={base - h - 6} fontSize="9.5" textAnchor="middle" fill="var(--muted)">{formatUsd(y.forfeituresUsd)}</text>}
            </g>
          );
        })}
        {callouts.map((c, i) => {
          const idx = r.years.findIndex((y) => y.year === yearOf(c.date));
          if (idx < 0) return null;
          const cx = x0 + slot * (idx + 0.5);
          const h = r.years[idx].forfeituresUsd * sc;
          const ly = 52 + i * 15;
          return (
            <g key={c.slug}>
              <circle cx={cx} cy={base - h - 22} r="7" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.25" />
              <text x={cx} y={base - h - 18.5} fontSize="9" fontWeight="600" textAnchor="middle" fill="var(--accent)">{i + 1}</text>
              <circle cx={x0 + 8} cy={ly - 3.5} r="7" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.25" />
              <text x={x0 + 8} y={ly} fontSize="9" fontWeight="600" textAnchor="middle" fill="var(--accent)">{i + 1}</text>
              <text x={x0 + 22} y={ly} fontSize="10" fill="var(--foreground)">{formatUsd(c.forfeitureUsd)} · {shortDistrict(c.district)} · {yearOf(c.date)}</text>
            </g>
          );
        })}
        <text x={W / 2} y={H - 10} fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">the three largest single matters, marked · years with zero reviewed dollars shown flat · forfeitures as announced, not as collected</text>
      </svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        Reviewed amounts are grouped by the year of the contributing announcement. An order can predate its announcement.
      </figcaption>
    </figure>
  );
}

function DistrictFigure() {
  const W = 810;
  const H = 60 + r.districts.length * 40 + 44;
  const bx = 250;
  const max = r.districts[0]?.count ?? 1;
  const wpc = (W - bx - 110) / max;
  const total = r.districts.reduce((s, d) => s + d.count, 0);
  return (
    <figure className={FIG_FRAME}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Announcements by federal district: ${r.districts.map((d) => `${shortDistrict(d.district)} ${d.count}`).join(", ")}`} className="h-auto w-full min-w-[640px]">
        <title>{`Announcements by federal district: ${r.districts.map((d) => `${shortDistrict(d.district)} ${d.count}`).join(", ")}`}</title>
        <text x="28" y="30" {...KICKER}>{total} DOJ RELEASES ACROSS TEXAS&apos;S FOUR FEDERAL DISTRICTS</text>
        {r.districts.map((d, i) => {
          const y = 56 + i * 40;
          const pct = Math.round((d.count / total) * 100);
          return (
            <g key={d.district}>
              <text x={bx - 12} y={y + 12} fontSize="12.5" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">{shortDistrict(d.district)}</text>
              <text x={bx - 12} y={y + 26} fontSize="9.5" textAnchor="end" fill="var(--muted-2)">{i === 0 ? "Dallas–Fort Worth" : d.district.startsWith("Southern") ? "Houston" : d.district.startsWith("Eastern") ? "Sherman–Plano" : "Austin–San Antonio–El Paso"}</text>
              <rect x={bx} y={y} width={d.count * wpc} height="24" rx="4" fill={i === 0 ? "var(--accent)" : i === 1 ? "var(--accent-soft)" : "var(--star)"} fillOpacity={1 - i * 0.15} />
              <text x={bx + d.count * wpc + 8} y={y + 16} fontSize="11.5" fontWeight="600" fill="var(--foreground)">{d.count}</text>
              <text x={bx + d.count * wpc + 8 + 24} y={y + 16} fontSize="10.5" fill="var(--muted-2)">{pct}%</text>
            </g>
          );
        })}
        <text x={W / 2} y={H - 10} fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">district shares use the full set of tracked announcements</text>
      </svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        Each bar gives the number of tracked DOJ announcements assigned to that district and its share of all tracked releases.
      </figcaption>
    </figure>
  );
}

function CoverageFigure() {
  const W = 810;
  const H = 230;
  const n = r.caseCount;
  const dated = n - r.undatedCount;
  const withForfeiture = trackedCases.filter((c) => (c.forfeiture_usd || 0) > 0).length;
  const withThemes = trackedCases.filter((c) => c.themes.length > 0).length;
  const rows: [string, number, string][] = [
    ["Carry an announcement date", dated, "the year charts count these"],
    ["Carry at least one theme", withThemes, "the charge mix counts these"],
    ["Contribute a reviewed amount", withForfeiture, "reviewed Texas forfeitures"],
  ];
  const bx = 280;
  const wpc = (W - bx - 60) / n;
  return (
    <figure className={FIG_FRAME}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`What the dataset measures: of ${n} DOJ press releases, ${dated} carry a date, ${withThemes} carry a theme, ${withForfeiture} contribute a reviewed amount`} className="h-auto w-full min-w-[640px]">
        <title>{`What the dataset measures: of ${n} DOJ press releases, ${dated} carry a date, ${withThemes} carry a theme, ${withForfeiture} contribute a reviewed amount`}</title>
        <text x="28" y="30" {...KICKER}>WHAT THE LEDGER MEASURES · OF {n} DOJ PRESS RELEASES, HOW MANY…</text>
        <rect x={bx} y="52" width={n * wpc} height="10" rx="2" fill="var(--surface-2)" stroke="var(--border)" />
        <text x={bx + n * wpc} y="48" fontSize="9.5" textAnchor="end" fill="var(--muted-2)">all {n}</text>
        {rows.map(([label, v, note], i) => {
          const y = 78 + i * 44;
          return (
            <g key={label}>
              <text x={bx - 12} y={y + 14} fontSize="12" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">{label}</text>
              <rect x={bx} y={y} width={n * wpc} height="20" rx="3" fill="var(--surface-2)" stroke="var(--border)" />
              <rect x={bx} y={y} width={v * wpc} height="20" rx="3" fill={i === 2 ? "var(--star)" : "var(--accent)"} fillOpacity={i === 2 ? 0.9 : 0.75} />
              {v * wpc > (W - bx) * 0.6 ? (
                <text x={bx + 10} y={y + 14} fontSize="10.5" fontWeight="600" fill="var(--surface)">{v} · {note}</text>
              ) : (
                <>
                  <text x={bx + Math.max(v * wpc, 30) + 8} y={y + 14} fontSize="11" fontWeight="600" fill="var(--foreground)">{v}</text>
                  <text x={bx + Math.max(v * wpc, 30) + 8 + 28} y={y + 14} fontSize="10" fill="var(--muted-2)">{note}</text>
                </>
              )}
            </g>
          );
        })}
        <text x={W / 2} y={H - 10} fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">press releases, not dockets: announcement dates, prosecutor summaries, forfeitures as announced · counts recompute on every refresh</text>
      </svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        A zero dollar contribution can reflect pending review, an unpriced order, or an amount already counted on another release.
      </figcaption>
    </figure>
  );
}
// enforcement-figs:end

export default function EnforcementReportPage() {
  const updated = r.generatedAt > "2026-12-23" ? r.generatedAt : "2026-12-23";
  const completed = r.years.filter(row => row.year < r.generatedAt.slice(0, 4));
  const previous = completed.at(-2);
  const latest = completed.at(-1);
  const headline = `The Enforcement Ledger: ${r.caseCount} Texas Money Transmission and Cryptocurrency Announcements`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: new URL(reportImages[0].url, site.url).href,
    citation: [site.url + "/texas-bitcoin-case-tracker/dataset.json"],
    headline,
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-08-29",
    dateModified: updated,
    // Every figure here is computed from the case-tracker dataset.
    isBasedOn: `${site.url}/texas-bitcoin-case-tracker`,
    about: [
      { "@type": "Thing", name: "Cryptocurrency" },
      { "@type": "Thing", name: "18 U.S.C. § 1960" },
      { "@type": "Thing", name: "Asset forfeiture" },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    datePublished: articleJsonLd.datePublished,
    dateModified: articleJsonLd.dateModified,
    citation: articleJsonLd.citation,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Texas Crypto Enforcement Report",
        item: pageUrl,
      },
    ],
  };

  const nowYear = r.generatedAt.slice(0, 4);

  return (
    <>
      {[articleJsonLd, faqJsonLd, breadcrumbJsonLd].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      ))}

      <div className="mx-auto max-w-6xl px-5 py-16 xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12">
        <article className="mx-auto w-full max-w-4xl">
          <MobileReadingBar />
        <nav className="text-xs text-muted-2">
          <Link href="/" className="hover:text-accent-soft">
            Home
          </Link>{" "}
          /{" "}
          <Link
            href="/texas-bitcoin-case-tracker"
            className="hover:text-accent-soft"
          >
            Case Tracker
          </Link>{" "}
          / Enforcement Report
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Analysis · Texas law
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {headline}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            <Link href="/texas-bitcoin-case-tracker">The case tracker</Link>{" "}
            links each announcement to its DOJ source. This report groups those releases by date, district and subject.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published August 29, 2026 · Updated {formatDate(updated)} · Data refreshed{" "}
            {formatDate(r.generatedAt)}
          </p>
        </header>

        {/* At a glance - scannable headline figures, all computed at build time */}
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { value: String(r.caseCount), label: "DOJ announcements tracked" },
            {
              value: formatUsd(r.totalForfeituresUsd),
              label: "Reviewed Texas forfeitures",
            },
            {
              value: String(r.umtbCount),
              label: "Releases tagged for unlicensed transmission",
            },
            { value: String(r.districts.length), label: "Federal districts" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <dd className="font-display text-3xl font-semibold leading-none tracking-tight">
                {stat.value}
              </dd>
              <dt className="mt-2 text-xs font-medium leading-snug text-muted-2">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>

        {/* Direct Answer - self-contained, extractable */}
        <div className="mt-6 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            {reviewedForfeitureSummary} The dataset covers public DOJ announcements since {r.firstYear}. One prosecution can generate several releases. The dollar total counts a reviewed obligation once.
          </p>
        </div>

        {/* Key facts - one claim per sentence, each computed from the dataset */}
        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key figures · computed from the dataset
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              The {r.caseCount} tracked releases span {r.firstYear}&ndash;{nowYear};{" "}
              {r.peakYear.year} is the busiest completed year with{" "}
              {r.peakYear.cases} announcements
              {r.currentYear
                ? `; ${r.currentYear.year} had logged ${r.currentYear.cases} by ${formatDate(r.generatedAt)}`
                : ""}
              .<C n={1} />
            </li>
            <li>
              Money laundering appears in {r.launderingCount} releases and
              unlicensed money transmission - the § 1960 offense - in{" "}
              {r.umtbCount} tagged releases.<C n={1} />
            </li>
            <li>
              The {r.districts[0].district} leads with {r.districts[0].count}{" "}
              releases; the {r.districts[1].district} follows with{" "}
              {r.districts[1].count}; all four Texas districts are active.
              <C n={1} />
            </li>
            <li>
              The largest announced forfeiture is{" "}
              {formatUsd(r.largestCase.forfeitureUsd)}, from a{" "}
              {r.largestCase.date ? r.largestCase.date.slice(0, 4) : ""}{" "}
              {shortDistrict(r.largestCase.district)} release.<C n={1} /><C n={2} />
            </li>
          </ul>
        </div>

        {/* The chart - visual-first */}
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            DOJ announcements by year
          </h2>
          {latest && previous && Number(latest.year) === Number(previous.year) + 1 && (
            <p className="mt-3 text-muted">
              The tracker recorded {latest.cases} announcements in {latest.year} and {previous.cases} in {previous.year},{" "}
              {latest.cases === previous.cases
                ? "the same count in both years."
                : `a ${latest.cases > previous.cases ? "rise" : "fall"} of ${Math.abs(latest.cases - previous.cases)} releases.`}{" "}
              This comparison excludes the partial year. A single case can generate
              separate announcements for charges, a plea and sentencing.<C n={1} />
            </p>
          )}
          <CasesPerYearChart />
        </section>

        <GlossaryProse className="prose-tx mt-12">
          <h2>How has announcement volume changed?</h2>
          <p>
            The tracker includes {r.years[0].cases} releases in {r.firstYear}. Its busiest completed year was {r.peakYear.year}, with {r.peakYear.cases} releases. Coverage and agency publication practices affect these counts.<C n={1} />
          </p>

          <h2>Which subjects appear in the releases?</h2>
          <p>Money laundering appears in {r.launderingCount} releases and unlicensed money transmission in {r.umtbCount}. A release can carry several tags. The linked DOJ source gives the charges and procedural stage.<C n={1} /></p>

          <ChargeMixFigure />

          <h2>Which forfeitures enter the total?</h2>
          <p>The reviewed releases account for <strong>{r.totalForfeituresUsd.toLocaleString("en-US", { style: "currency", currency: "USD" })}</strong> in Texas forfeitures. Count a dollar amount once when DOJ reports a forfeiture at sentencing or an entered judgment. Use the stated floor for lower bounds. Unpriced assets, overlapping property, proposals and amounts without a confirmed Texas proceeding contribute zero. New releases enter the dollar total after source review.</p>
          <ul>
            {Object.entries(forfeitureReviews).map(([url, review]) => (
              <li key={url}><a href={url}>{review.title}</a>. {review.note}</li>
            ))}
          </ul>

          <h2>Where does the money go? Reading the forfeiture spikes</h2>
          <p>
            Reviewed Texas forfeitures total{" "}
            <strong>{formatUsd(r.totalForfeituresUsd)}</strong>, but the
            total is the least informative number on this page - forfeitures
            are lumpy, and single cases dominate whole years. The largest
            matter in the dataset,{" "}
            <Link
              href={`/texas-bitcoin-case-tracker/${r.topForfeitures[0].slug}`}
            >
              a {formatUsd(r.topForfeitures[0].forfeitureUsd)}{" "}
              {shortDistrict(r.topForfeitures[0].district)} case announced in{" "}
              {formatDate(r.topForfeitures[0].date)}
            </Link>
            , accounts for {Math.round(100 * r.topForfeitures[0].forfeitureUsd / r.totalForfeituresUsd)}% of the total by itself.
            <C n={2} /> The next tier runs through{" "}
            {r.topForfeitures.slice(1, 3).map((c, i) => (
              <span key={c.slug}>
                {i > 0 ? " and " : ""}
                <Link href={`/texas-bitcoin-case-tracker/${c.slug}`}>
                  a {formatUsd(c.forfeitureUsd)}{" "}
                  {shortDistrict(c.district)} matter (
                  {c.date ? c.date.slice(0, 4) : ""})
                </Link>
              </span>
            ))}
            .<C n={1} />
          </p>

          <ForfeitureWeatherFigure />

          <h2>Which district carries the docket?</h2>
          <p>
            Releases by district:{" "}
            {r.districts.map((d, i) => (
              <span key={d.district}>
                {i > 0 ? (i === r.districts.length - 1 ? ", and " : ", ") : ""}
                <Link
                  href={`/texas-bitcoin-case-tracker/district/${districtSlug(d.district)}`}
                >
                  the {shortDistrict(d.district)} district
                </Link>{" "}
                holds {d.count}
              </span>
            ))}
            .<C n={1} /> Each count uses the district assigned to the release.
          </p>

          <DistrictFigure />

          <h2>What this dataset is - and is not</h2>
          <p>
            Each row represents a DOJ announcement. Several announcements can describe stages of one prosecution.
            The <a href="/texas-bitcoin-case-tracker/dataset.json">downloadable records</a> reproduce the totals:
            count the rows and sum their forfeiture_usd values. Reviewed amounts are assigned once across related releases. The crypto_mention field identifies an explicit currency term
            in the title, summary, or reviewed DOJ release. Blank values require source review.<C n={1} /> It is also federal only:
            the state&apos;s own chief lawyer has a separate, and much
            thinner, record on{" "}
            <Link href="/texas-attorney-general-bitcoin">
              the Texas Attorney General and Bitcoin
            </Link>
            .
          </p>

          <CoverageFigure />

        </GlossaryProse>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sources */}
        <section className="mt-14 border-t border-border pt-8">
          <h2 className="font-display text-xl font-semibold">Sources</h2>
          <p className="mt-2 text-sm text-muted">
            Every figure on this page is computed at build time from the case
            tracker&apos;s dataset - itself assembled from Department of
            Justice press releases, each row linking its primary source. This
            is a research and reference article, not financial, investment, or
            legal advice.
          </p>
          <ol className="mt-4 space-y-2 text-sm text-muted">
            <li id="r1" className="flex scroll-mt-24 gap-2">
              <span className="shrink-0 text-muted-2">[1]</span>
              <span>
                {site.name} -{" "}
                <Link
                  href="/texas-bitcoin-case-tracker"
                  className="underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
                >
                  Texas Bitcoin &amp; Crypto Case Tracker
                </Link>{" "}
                dataset ({r.caseCount} releases, refreshed{" "}
                {formatDate(r.generatedAt)}); every case row links its DOJ
                press release.
              </span>
            </li>
            <li id="r2" className="flex scroll-mt-24 gap-2">
              <span className="shrink-0 text-muted-2">[2]</span>
              <span>
                U.S. Department of Justice -{" "}
                <Link
                  href={`/texas-bitcoin-case-tracker/${r.largestCase.slug}`}
                  className="underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
                >
                  {r.largestCase.title}
                </Link>{" "}
                ({shortDistrict(r.largestCase.district)},{" "}
                {formatDate(r.largestCase.date)};{" "}
                {formatUsd(r.largestCase.forfeitureUsd)} announced
                forfeiture).
              </span>
            </li>
          </ol>
        </section>
      </article>
      <ReadingRail wing="Enforcement" />
      </div>
    </>
  );
}
