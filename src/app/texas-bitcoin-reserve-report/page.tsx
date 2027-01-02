import { ledger, watchUpdated } from "@/lib/reserve-ledger";
import { formatIsoDate } from "@/lib/money-law";
import { ReserveStatus } from "@/components/reserve-status";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { cardImages } from "@/lib/reference-cards";
import {
  reportSources,
  reportClauses,
  reportWatch,
} from "@/lib/reserve-report";
import { GlossaryProse } from "@/components/glossary-prose";

const articleUpdated = [watchUpdated, "2026-12-02"].sort().at(-1)!;
const pageUrl = `${site.url}/texas-bitcoin-reserve-report`;

export const metadata: Metadata = {
  title: "The First Texas Bitcoin Reserve Report (Due December 31, 2026)",
  description:
    "The first Texas Strategic Bitcoin Reserve report under SB 21 § 403.708: filing deadline, holdings date and the evidence for the later IBIT purchases.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: cardImages("texas-bitcoin-reserve-report"),
    type: "article",
    title: "The First Texas Bitcoin Reserve Report (Due December 31, 2026)",
    description:
      "The sourced breakdown of the first biennial report on Texas's state Bitcoin reserve — the SB 21 § 403.708 duty, the August 31, 2025 measuring date, and how to interpret the later purchases.",
    url: pageUrl,
  },
};

// FAQ — rendered on-page and mirrored 1:1 in FAQPage JSON-LD (never schema-only).
const faqs = [
  {
    q: "When is the first Texas Bitcoin reserve report due?",
    a: "By December 31, 2026. SB 21 § 403.708 requires the Texas Comptroller to publish on the office's website, and submit to the Legislature, a report by December 31 of each even-numbered year. As of January 1, 2027, publication remained unconfirmed.",
  },
  {
    q: "What must the Texas Bitcoin reserve report contain?",
    a: "Four things: the amount of Bitcoin held on the last day of the preceding state fiscal biennium; an estimate of its value on that day; the changes in amount and value over the period the assets have been held, disaggregated by cryptocurrency type; and a description of the Comptroller's actions to administer the reserve.",
  },
  {
    q: "Which purchases fall after the snapshot?",
    a: "The statute measures holdings 'on the last day of the preceding state fiscal biennium.' For a December 2026 report that date is August 31, 2025 — twelve weeks before the first purchase on November 20, 2025. The reported November and December 2025 purchases fall after that date. The filing is the source for the balance and estimated value on the snapshot date.",
  },
  {
    q: "Who has to file the first report?",
    a: "The duty belongs to the Texas Comptroller of Public Accounts. SB 21 requires the office to publish the report on its website and submit it to the Legislature.",
  },
  {
    q: "Where is the Texas Bitcoin reserve report published?",
    a: "On the Texas Comptroller's website and submitted to the Legislature, which convenes January 12, 2027 — about two weeks after the December 31 deadline. The filing and custody watch above tracks publication.",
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

function ReportClauseFigure() {
  const { reporting } = ledger;
  return (
    <figure id="filing-checklist" className="mt-8 border-y border-border py-5">
      <figcaption className="font-display text-2xl">What to check in the filing</figcaption>
      <dl className="my-4 grid gap-4 sm:grid-cols-2">
        {([["Holdings snapshot", reporting.snapshot_date], ["Filing deadline", reporting.due]] as const).map(([label, date]) => (
          <div key={label}><dt className="text-sm text-muted">{label}</dt>
            <dd><time className="tabular-nums" dateTime={date}>{formatIsoDate(date)}</time></dd></div>
        ))}
      </dl>
      <ol className="divide-y divide-border">
        {reportClauses.map(clause => (
          <li key={clause.n} className="grid gap-1 py-3 text-base sm:grid-cols-[8rem_1fr]">
            <span className="font-semibold tabular-nums">{clause.n}</span>
            <span>{clause.requirement} <C n={1} /></span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default function ReserveReportPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    citation: citations(reportSources),
    headline: "The first Texas Bitcoin reserve report",
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-11-19",
    dateModified: articleUpdated,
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
        name: "Texas Strategic Bitcoin Reserve",
        item: `${site.url}/texas-strategic-bitcoin-reserve`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "The First Reserve Report",
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      {[articleJsonLd, faqJsonLd, breadcrumbJsonLd].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      ))}

      <article className="mx-auto max-w-4xl px-5 py-16">
        <nav className="text-xs text-muted-2">
          <Link href="/" className="hover:text-accent-soft">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/texas-strategic-bitcoin-reserve" className="hover:text-accent-soft">
            Texas Strategic Bitcoin Reserve
          </Link>{" "}
          / The First Reserve Report
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Reference · Texas law
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            The first Texas Bitcoin reserve report
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            The first statutory account of the Texas Strategic Bitcoin Reserve was
            due December 31, 2026. Publication remained unconfirmed on January 1, 2027. Here is what SB 21 § 403.708 requires it to
            say, how to read the holdings date, and where the later purchases fit.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published November 19, 2026 · Updated{" "}
            {formatIsoDate(articleUpdated)}
          </p>
        </header>
        <ReserveStatus />

        <section id="filing-watch" aria-labelledby="watch-title" className="mt-8 scroll-mt-24 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-soft">
            Filing watch · Checked {formatIsoDate(ledger.reporting.last_verified)}
          </p>
          <h2 id="watch-title" className="mt-3 font-display text-2xl font-semibold">
            {ledger.reporting.status === "published" ? "The Comptroller’s report is available" :
              ledger.reporting.status === "late" ? "The deadline has passed. Publication remains unconfirmed." :
              "What will the December 31 report tell us?"}
          </h2>
          <p className="mt-3 leading-relaxed">
            {ledger.reporting.status === "published" ?
              <a className="text-accent-soft underline" href={ledger.reporting.filing_url}>Read the official report</a> :
              <>We found no link to the first reserve report in the Comptroller’s news releases or reports index at our last check.<C n={11} /><C n={14} /></>}
            {" "}Texas law requires the Comptroller to publish the report online and submit it to the Legislature by December 31, 2026. A public posting alone cannot confirm when lawmakers received it.<C n={1} />
          </p>
          <p className="mt-3 leading-relaxed">
            The holdings and value figures cover August 31, 2025. Both reported purchases of iShares Bitcoin Trust shares came later, on November 20 and December 15, 2025. A zero balance on the earlier date would tell us nothing about whether Texas later sold shares.<C n={1} /><C n={3} /><C n={5} />
          </p>
          <p className="mt-3 leading-relaxed">
            For evidence of later trades, check the sections on changes and administration. Look for a transaction date and distinguish ETF shares from bitcoin held directly.{" "}
            <a href="#filing-checklist" className="text-accent-soft underline">Review all four requirements</a>.
          </p>
        </section>

        {/* Key facts — one claim per sentence, each dated and sourced */}
        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              SB 21 § 403.708 requires a report by December 31 of each
              even-numbered year; the first was due December 31, 2026. Publication remained unconfirmed on January 1, 2027.<C n={1} />
            </li>
            <li>
              The report must state holdings and value as of the last day of the
              preceding state fiscal biennium — August 31, 2025.<C n={1} /><C n={3} />
            </li>
            <li>
              The reserve made its first purchase on November 20, 2025, twelve
              weeks after that measuring date.
              <C n={4} />
            </li>
            <li>
              A separate clause covers changes over the holding period. The two reported IBIT purchases had a combined acquisition cost of about $10 million.<C n={1} /><C n={5} />
            </li>
            <li>
              The Comptroller must publish the report on the office’s website and submit it to the Legislature.<C n={1} />
            </li>
          </ul>
        </div>

        <ReportClauseFigure />

        <GlossaryProse className="prose-tx mt-12">
          <h2>What is the Texas Bitcoin reserve report?</h2>
          <p>
            It is the statutory account the Texas Comptroller must publish on the
            reserve. Section 403.708 of the Government Code, added by{" "}
            <Link href="/texas-strategic-bitcoin-reserve">Senate Bill 21</Link>,
            directs the Comptroller — not later than{" "}
            <strong>December 31 of each even-numbered year</strong> — to publish
            on the office&apos;s website and submit to the Legislature a report on
            the <Link href="/texas-strategic-bitcoin-reserve">Texas Strategic Bitcoin Reserve</Link>.<C n={1} />{" "}
            The first one in the statute&apos;s life is due{" "}
            <strong>December 31, 2026</strong>. It is the first time the state is
            required to put the reserve&apos;s holdings, value, and management on
            the public record in one document — the reporting duty established by SB 21.<C n={1} />
          </p>

          <h2>What must the report contain?</h2>
          <p>
            Four things, by the text of § 403.708: the amount of Bitcoin and
            other cryptocurrency held in the reserve{" "}
            <strong>on the last day of the preceding state fiscal biennium</strong>;
            an estimate of its monetary value on that day; the changes, if any, in
            amount and value over the period the cryptocurrency has been held,
            disaggregated by cryptocurrency type; and a description of the actions
            the Comptroller took to administer and manage the reserve.<C n={1} />{" "}
            The figure above pairs each clause with the records readers can use to interpret it. Two of the four point at a single date; the other two
            point at the whole history.
          </p>

          <h2>Which purchases fall after the snapshot?</h2>
          <p>
            A Texas fiscal year runs September 1
            through August 31, and the <strong>2024–25 biennium ended August 31,
            2025</strong>.<C n={3} /> That is the &ldquo;last day of the preceding
            state fiscal biennium&rdquo; for a report due in December 2026 — and
            it falls <strong>twelve weeks before</strong> the reserve&apos;s first
            purchase on November 20, 2025.<C n={4} /> The December 15 purchase also falls after the snapshot.
            Together the two reported purchases cost about $10 million. The Dallas Morning News
            valued the shares at roughly $7.8 million on March 2, 2026.<C n={5} /> Each
            figure answers a different question: how much the purchases cost, or what the shares
            were worth on a specified date.
          </p>

          <h2>Who has to file it, and when?</h2>
          <p>
            The duty runs with the office. Don Huffines was sworn in as Comptroller on August 1, 2026, and Sarah Eckhardt was sworn in on January 1, 2027.<C n={9} />
            {" "}The December 31 filing deadline precedes the start of the next regular legislative session
            on January 12, 2027.<C n={12} /> For the custody procurement record, see{" "}
            <Link href="/who-holds-the-texas-bitcoin-reserve">
              who holds the Texas Bitcoin reserve
            </Link>
            .
          </p>

          <h2>How to read the filing</h2>
          <p>Check the date, asset and unit beside each figure in the Comptroller’s report.</p>
          <ul>
            {reportWatch.map((w) => (
              <li key={w.question}>
                <strong>{w.question}</strong> {w.why}
              </li>
            ))}
          </ul>
          <p>
            For the law that created the duty and the position behind it, see{" "}
            <Link href="/texas-strategic-bitcoin-reserve">
              the Texas Strategic Bitcoin Reserve
            </Link>{" "}
            and{" "}
            <Link href="/texas-comptroller-bitcoin">
              the Texas Comptroller and Bitcoin
            </Link>
            .
          </p>
        </GlossaryProse>

        {/* The clause table in text form, for extraction */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            § 403.708, clause by clause
          </h2>
          <div className="mt-5 space-y-px overflow-hidden rounded-2xl border border-border bg-border">
            {reportClauses.map((c) => (
              <div key={c.n} className="bg-surface p-5">
                <p className="font-display text-sm font-semibold text-accent">{c.n}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                  {c.requirement}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-2">
                    What the record shows ·{" "}
                  </span>
                  {c.willShow}{" "}
                  {c.sourceIds.map((n) => (
                    <C key={n} n={n} />
                  ))}
                </p>
              </div>
            ))}
          </div>
        </section>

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
            Primary record first: the SB 21 enrolled text and the Texas
            Comptroller, then the fiscal calendar and reporting on the position
            and the transition. This is a research and reference article, not
            financial, investment, or legal advice.
          </p>
          <ol className="mt-4 space-y-2 text-sm text-muted">
            {reportSources.map((s) => (
              <li key={s.id} id={`r${s.id}`} className="flex scroll-mt-24 gap-2">
                <span className="shrink-0 text-muted-2">[{s.id}]</span>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </>
  );
}
