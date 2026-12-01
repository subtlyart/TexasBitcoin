import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ogImages } from "@/lib/og";
import {
  formatDate,
  formatUsd,
  reviewedForfeitureSummary,
  section1960Summary,
  trackedCases,
  trackedCasesWithSlug,
  trackerDerived,
  trackerStats,
} from "@/lib/case-tracker";
import { CaseDistrictFigure } from "@/components/case-district-figure";
import { CaseTracker } from "@/components/case-tracker";
import { SeamMark } from "@/components/seam-mark";
import { GlossaryProse } from "@/components/glossary-prose";

const pageUrl = `${site.url}/texas-bitcoin-case-tracker`;

export const metadata: Metadata = {
  title: "Texas Bitcoin Case Tracker — § 1960 Cases",
  description: `DOJ releases on federal § 1960 and crypto matters in Texas's four federal districts — ${trackerStats.case_count} tracked announcements, updated nightly.`,
  alternates: { canonical: pageUrl },
  openGraph: {
    images: ogImages("Texas Bitcoin Case Tracker", {
      kicker: "Enforcement",
      stat: `${trackerStats.case_count} DOJ releases`,
    }),
    type: "article",
    title: "Texas Bitcoin Case Tracker",
    description: `DOJ releases on federal § 1960 and crypto matters in Texas on one filterable page — ${trackerStats.case_count} releases across all four federal districts, sourced to the DOJ record and updated nightly.`,
    url: pageUrl,
  },
};

// FAQ — rendered on-page and mirrored 1:1 in FAQPage JSON-LD (never schema-only).
const faqs = [
  {
    q: "What is 18 U.S.C. § 1960?",
    a: section1960Summary,
  },
  {
    q: "Does this tracker mean Bitcoin is illegal in Texas?",
    a: "No — the opposite. Bitcoin is legal to buy, sell, hold, and mine in Texas. These cases involve specific conduct the federal government prosecutes — unlicensed money transmission, laundering, fraud, darknet markets — including matters involving traditional money transmission. The Texas Bitcoin Law Timeline covers the affirmative legal framework.",
  },
  {
    q: "Where does the case data come from?",
    a: `Each record is built from public U.S. Department of Justice press releases — public-domain government records — collected via the open-source project1960 pipeline and filtered to Texas's four federal districts. Each row links to its original DOJ release. The dataset regenerates nightly; this page was last built from data generated ${formatDate(trackerDerived.lastUpdated)}.`,
  },
  {
    q: "Which district has the most tracked releases?",
    a: `As of the current dataset, the ${trackerDerived.busiestDistrict} leads with ${trackerDerived.busiestDistrictCount} of the ${trackerStats.case_count} tracked releases. All four Texas federal districts — Northern (Dallas), Southern (Houston), Eastern (Sherman/Plano), and Western (Austin/San Antonio) — appear in the dataset.`,
  },
];

export default function CaseTrackerPage() {
  const largest = trackedCases.reduce((a, c) =>
    c.forfeiture_usd > a.forfeiture_usd ? c : a
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Texas Bitcoin Case Tracker",
    description: `The living dataset of federal § 1960 and crypto prosecutions in Texas — ${trackerStats.case_count} releases from public DOJ press releases, updated nightly.`,
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-07-24",
    dateModified: trackerDerived.lastUpdated,
  };

  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Texas Federal Crypto & § 1960 Prosecutions",
    description: `Structured dataset of ${trackerStats.case_count} announcements about federal money transmission and cryptocurrency in Texas's four federal districts, extracted from public U.S. Department of Justice press releases: case title, date, district, statutes cited, themes, and forfeiture amounts.`,
    url: pageUrl,
    license: "https://creativecommons.org/licenses/by-sa/4.0/",
    isAccessibleForFree: true,
    creator: { "@type": "Organization", name: site.name, url: site.url },
    dateModified: trackerDerived.lastUpdated,
    temporalCoverage: `${trackerDerived.earliestYear}/..`,
    spatialCoverage: { "@type": "Place", name: "Texas, United States" },
    variableMeasured: [
      "case title",
      "filing or announcement date",
      "federal district",
      "statutes cited",
      "forfeiture amount (USD)",
      "themes",
    ],
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${pageUrl}/dataset.json`,
      },
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: `${pageUrl}/dataset.csv`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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
        name: "Texas Bitcoin Case Tracker",
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      {[articleJsonLd, datasetJsonLd, faqJsonLd, breadcrumbJsonLd].map(
        (schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
          />
        )
      )}

      <article className="mx-auto max-w-4xl px-5 py-16">
        <nav className="text-xs text-muted-2">
          <Link href="/" className="hover:text-accent-soft">
            Home
          </Link>{" "}
          / Texas Bitcoin Case Tracker
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Living dataset · The money law
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            The Texas Bitcoin Case Tracker
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            DOJ releases on federal money transmission and cryptocurrency
            in Texas&apos;s four federal districts, extracted from the public
            DOJ record and rebuilt nightly. Where{" "}
            <Link
              href="/texas-bitcoin-law-timeline"
              className="underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
            >
              the law timeline
            </Link>{" "}
            tracks what the law says, this page tracks how it gets enforced.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published July 24, 2026 · Updated{" "}
            {formatDate(trackerDerived.lastUpdated)}
          </p>
        </header>

        {/* At a glance — scannable headline figures, all computed at build time */}
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              value: String(trackerStats.case_count),
              label: "DOJ releases tracked",
            },
            {
              value: formatUsd(trackerStats.total_forfeitures_usd),
              label: "Reviewed Texas forfeitures",
            },
            {
              value: String(trackerDerived.unlicensedCount),
              label: "Releases tagged for unlicensed transmission",
            },
            {
              value: String(trackerStats.districts_active),
              label: "Federal districts",
            },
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

        {/* Direct Answer — self-contained, extractable */}
        <div className="mt-6 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            Each row links to a DOJ announcement about money transmission or cryptocurrency in Texas. Several releases can cover the same proceeding. {reviewedForfeitureSummary} A reviewer checks the order, the Texas proceeding and any earlier announcement before counting an amount.
          </p>
        </div>

        {/* Key facts — each a claim the stat band above doesn't already carry */}
        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              Announcement dates span {trackerDerived.earliestYear} through{" "}
              {formatDate(trackerDerived.latestDate)}, the most recent
              announcement in the dataset.
            </li>
            <li>
              The {trackerDerived.busiestDistrict} leads with{" "}
              {trackerDerived.busiestDistrictCount} releases; the single largest
              forfeiture is &ldquo;{largest.title}&rdquo; at{" "}
              {formatUsd(largest.forfeiture_usd)}.
            </li>
            <li>
              The dataset was generated {formatDate(trackerDerived.lastUpdated)}. Release counts update with the dataset. Dollar totals use the reviewed amounts in the downloads.
            </li>
          </ul>
        </div>

        {/* The tracker */}
        <section className="mt-10" aria-label="Case tracker">
          <h2 className="mb-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            The tracked releases
          </h2>
          <CaseTracker cases={trackedCasesWithSlug} />
          <p className="mt-4 text-xs leading-relaxed text-muted-2">
            Case titles open a full case page built from the DOJ record;
            details reflect DOJ announcements, which describe allegations and
            outcomes as of publication. Defendants are presumed innocent unless
            and until proven guilty. Nothing here is legal advice.
          </p>
        </section>

        <CaseDistrictFigure />

        <GlossaryProse className="prose-tx mt-12">
          <p>
            The rows above are the record; the reading of them — the
            annual release counts, the forfeiture spikes, the charge mix, the
            district map — lives in{" "}
            <Link href="/texas-crypto-enforcement-report">
              the enforcement report
            </Link>
            , recomputed from this dataset on every refresh.
          </p>

          <h2>What is 18 U.S.C. § 1960?</h2>
          <p>
            {section1960Summary} Read the <a href="https://www.law.cornell.edu/uscode/text/18/1960">statute</a> and the Texas prosecution of <Link href="/doctor-bitcoin">Mark Hopkins</Link>.
            <SeamMark to="/bitcoin-mining-map-texas" step={2} />
          </p>

          <h2 id="how-is-this-tracker-built">How is this tracker built?</h2>
          <p>
            The pipeline starts with the Department of Justice&apos;s public
            press-release archive — government works in the public domain. An
            open-source collector (
            <a
              href="https://github.com/actuallyrizzn/project1960"
              target="_blank"
              rel="noopener noreferrer"
            >
              project1960
            </a>
            , CC BY-SA 4.0) scrapes the full archive, filters for § 1960 and
            cryptocurrency cases, and extracts structured fields — district,
            charges, forfeiture amounts, themes — which we then narrow to
            Texas&apos;s four federal districts with strict relevance checks.
            Each row links to the DOJ source. A release can describe an allegation, plea, sentence or civil action. The release date identifies when DOJ announced that stage.
          </p>

          <h2>What kinds of cases appear here?</h2>
          <p>
            Use the district, theme and year filters to find releases on unlicensed transmission, laundering, investment fraud and related civil forfeitures. A theme identifies a subject in the announcement. Read the source for the actual charges and disposition.
          </p>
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

        {/* Sources & licensing */}
        <section className="mt-14 border-t border-border pt-8">
          <h2 className="font-display text-xl font-semibold">
            Sources &amp; licensing
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Case data is sourced from public U.S. Department of Justice press
            releases via{" "}
            <a
              href="https://www.justice.gov/news"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
            >
              justice.gov/news
            </a>{" "}
            (public domain), collected and structured with the open-source{" "}
            <a
              href="https://github.com/actuallyrizzn/project1960"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
            >
              project1960
            </a>{" "}
            pipeline (
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
            >
              CC BY-SA 4.0
            </a>
            ), which we&apos;ve extended for Texas-district filtering. The
            resulting dataset is shared under the same license. This is a
            research and reference page. District counts use the district assigned to each announcement. The forfeiture_review field documents individual decisions about amounts included or excluded.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Download the full dataset —{" "}
            <a
              href={`${pageUrl}/dataset.json`}
              className="underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
            >
              JSON
            </a>{" "}
            ·{" "}
            <a
              href={`${pageUrl}/dataset.csv`}
              className="underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
            >
              CSV
            </a>{" "}
            — all {trackerStats.case_count} releases with source links, generated{" "}
            {formatDate(trackerDerived.lastUpdated)}. Free to reuse with
            attribution to {site.name} ({site.domain}) under CC BY-SA 4.0.
          </p>
        </section>
      </article>
    </>
  );
}
