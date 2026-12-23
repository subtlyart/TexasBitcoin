import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { cardImages } from "@/lib/reference-cards";
import { formatIsoDate } from "@/lib/money-law";
import { AS_OF_ISO, coverage, PUBLISHED_ISO, sources, timeline } from "@/lib/puct-58000";
import { CiteLine } from "@/components/cite-line";
import { GlossaryProse } from "@/components/glossary-prose";
import { MinimumBillSimulator } from "@/components/minimum-bill-simulator";
import { MobileReadingBar } from "@/components/mobile-reading-bar";
import { ReadingRail } from "@/components/reading-rail";

const pageUrl = `${site.url}/puct-58000-large-load-grid-fees`;
const TITLE = "Texas Large-Load Grid Fees: 12CP and the 85% Minimum";
const HEADLINE = "How Texas will bill large loads for the grid";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "PUCT Project No. 58000 replaces 4CP with 12CP and sets an 85% minimum bill for new Texas sites of 75 MW or more. Read the rule and test a site.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: cardImages("puct-58000-large-load-grid-fees"),
    type: "article",
    title: TITLE,
    description:
      "What the December 17, 2026 order changes, who it covers, when bills move, and a simulator for the minimum bill.",
    url: pageUrl,
  },
};

// Rendered on the page and mirrored 1:1 in FAQPage JSON-LD.
const faqs = [
  {
    q: "Does the minimum bill apply to Bitcoin mines already running in Texas?",
    a: "Not if the mine was energized by October 8, 2026 and is not expanding. The minimum follows the coverage test in 16 TAC § 25.194, which reaches customers that had not energized by that date and want a new or expanded connection. An expansion that brings a site to 75 megawatts, or adds 75 megawatts or more to a larger site, is covered for the added load under its own formula.",
  },
  {
    q: "Can a new mine still cut its transmission bill by switching off at the peaks?",
    a: "Not below the minimum. A covered new site pays on at least 85% of its contracted peak even if it uses nothing during all twelve monthly peaks. If its own highest demand in the year is above 85%, that higher number sets the bill. Switching off can still save on energy costs or earn demand-response payments, which this rule does not set.",
  },
  {
    q: "When will bills switch from 4CP to 12CP?",
    a: "After new rates are approved, not on January 6, 2027. Investor-owned utilities have until June 1, 2027 to apply for 12CP retail rates. ERCOT's first 12CP report is due December 1, 2027, and wholesale billing changes after the commission approves the new demand figures.",
  },
  {
    q: "What if the grid connection is ready before the site is?",
    a: "Billing starts anyway. It begins with the first billing cycle after ERCOT determines that facilities needed to deliver power to the site are energized, for each megawatt level of service available. A customer that has not energized by then is billed on 85% of its contracted peak.",
  },
  {
    q: "What does it cost to leave early?",
    a: "The rest of the 180 payments. If the interconnection agreement ends within the 15-year term, the customer owes a termination fee equal to the remaining balance, calculated at the rates in effect when the agreement ends. It is due within 90 days. A site that leaves after 60 payments would owe the other 120.",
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

const h2 = "font-display text-2xl font-semibold tracking-tight";

export default function Project58000Page() {
  const org = { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } };
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: site.url + cardImages("puct-58000-large-load-grid-fees")[0].url,
    citation: citations(sources),
    headline: HEADLINE,
    author: org,
    publisher: org,
    mainEntityOfPage: pageUrl,
    datePublished: PUBLISHED_ISO,
    dateModified: AS_OF_ISO,
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    datePublished: PUBLISHED_ISO,
    dateModified: AS_OF_ISO,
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
      { "@type": "ListItem", position: 2, name: "Bitcoin Mining and ERCOT", item: `${site.url}/bitcoin-mining-ercot` },
      { "@type": "ListItem", position: 3, name: "Large-Load Grid Fees", item: pageUrl },
    ],
  };

  return (
    <>
      {[articleJsonLd, faqJsonLd, breadcrumbJsonLd].map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      ))}

      <div className="mx-auto max-w-6xl px-5 py-16 xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12">
        <article className="mx-auto w-full max-w-4xl">
          <MobileReadingBar />
          <nav className="text-xs text-muted-2">
            <Link href="/" className="hover:text-accent-soft">Home</Link>{" / "}
            <Link href="/bitcoin-mining-ercot" className="hover:text-accent-soft">Bitcoin Mining and ERCOT</Link>{" / "}
            Large-Load Grid Fees
          </nav>

          <header className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Reference · Energy &amp; the grid
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              {HEADLINE}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              For years, a Bitcoin mine could cut its share of transmission
              costs by switching off at four summer peaks. The order in PUCT
              Project No. 58000 ends that for large new sites.{" "}
              <a className="underline" href="#simulator">Try the numbers</a> or{" "}
              <a className="underline" href="#coverage">see who is covered</a>.
            </p>
            <p className="mt-4 text-sm text-muted-2">
              By {site.name} · Published {formatIsoDate(PUBLISHED_ISO)} · Record as of{" "}
              <time dateTime={AS_OF_ISO}>{formatIsoDate(AS_OF_ISO)}</time>
            </p>
            <CiteLine title={HEADLINE} updated={formatIsoDate(AS_OF_ISO)} url={pageUrl} />
          </header>

          <div className="mt-8 rounded-xl border border-accent/30 bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">The short answer</p>
            <p className="mt-3 leading-relaxed">
              The Public Utility Commission of Texas voted 5–0 on December 17,
              2026 to replace 4CP, which divides transmission costs by demand
              at four summer peaks, with 12CP, which uses a peak in every month.
              New sites of 75 megawatts or more also get a minimum bill for 15
              years, based on at least 85% of the capacity they contracted for.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-border bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Key facts</p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
              <li>
                Project No. 58000 amends 16 TAC § 25.192 and § 25.193 and adds
                § 25.252.<C n={1} /> The Texas Register receipt lists January 6,
                2027 as the effective date.<C n={4} />
              </li>
              <li>
                12CP uses the highest 30-minute interval of ERCOT system demand
                in each month from October 1 through September 30. Power exports
                and wholesale storage load are left out.<C n={2} />
              </li>
              <li>
                A covered new site is billed on the greatest of 85% of its
                contracted peak, its own highest demand in the 12-month period,
                or its 12CP demand.<C n={2} /><C n={3} />
              </li>
              <li>
                The customer must make 180 consecutive payments on that minimum
                in the first 15 years of billing. The interconnection agreement
                itself runs at least 20 years.<C n={3} />
              </li>
              <li>
                The July 2026 proposal used 100% of contracted peak for 20
                years. The commission lowered both numbers.<C n={1} /><C n={2} />
              </li>
            </ul>
          </div>

          <GlossaryProse className="prose-tx mt-12">
            <h2 id="what-changes">What changes from 4CP to 12CP?</h2>
            <p>
              Texas divides the cost of its high-voltage grid by demand at
              moments when the whole system peaks. Under 4CP there are four
              such moments, one each in June, July, August and September. A
              large customer that predicts them and switches off can shrink its
              share for the next year.
            </p>
            <p>
              12CP measures a peak in every month instead. Each is the highest
              30-minute interval of ERCOT system demand that month, over a year
              that runs October 1 through September 30.<C n={2} /> Twelve peaks
              are harder to predict than four, but a flexible site could still
              try. The minimum bill is what closes that route for new large
              sites. The commission said it wants to ensure they &ldquo;cannot
              avoid all transmission service charges&rdquo; by forecasting the
              12CP intervals and reducing load.<C n={1} />
            </p>
            <h2 id="minimum-bill">How is the minimum bill set?</h2>
            <p>
              The rule calls it the large load minimum billing demand. For a new
              interconnection, the monthly bill uses the greatest of three
              numbers:<C n={2} /><C n={3} />
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li><strong>85% of contracted peak demand.</strong> Contracted peak is the demand the customer asked its utility to serve at the site and ERCOT allocated, as written in the interconnection agreement.<C n={6} /></li>
              <li><strong>Highest non-coincident peak (NCP).</strong> This is the site&apos;s own highest demand at any time in the 12 months ending September 30, whether or not the grid was peaking.</li>
              <li><strong>12CP demand.</strong> This is the site&apos;s demand during ERCOT&apos;s twelve monthly peak intervals.</li>
            </ol>
            <p>
              So 85% is a floor, not a cap. A site that reaches 97% of its
              contracted peak once in the year is billed on 97%.
            </p>
          </GlossaryProse>

          <section id="simulator" className="mt-12 scroll-mt-24" aria-labelledby="simulator-title">
            <h2 id="simulator-title" className={h2}>What would a new site pay?</h2>
            <p className="mb-5 mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              The starting example is a 100 MW mine that averages 70% use,
              touches 90% once in the year and drops to 10% at the ERCOT peaks.
              Change any number.
            </p>
            <MinimumBillSimulator />
            <p className="mt-3 text-sm text-muted">
              To see how the bill responds as a mine skips more peaks, use the{" "}
              <Link className="underline" href="/bitcoin-mining-ercot#grid-fee-simulator">peak-curtailment chart</Link>.
            </p>
          </section>

          <section id="coverage" className="mt-12 scroll-mt-24" aria-labelledby="coverage-title">
            <h2 id="coverage-title" className={h2}>Who is covered?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              The minimum bill applies to customers that must comply with the
              large-load interconnection rule, 16 TAC § 25.194.
            </p>
            <dl className="mt-5 divide-y divide-border border-y border-border">
              {coverage.map((row) => (
                <div key={row.site} className="grid gap-1 py-4 text-sm leading-relaxed sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
                  <dt className="font-semibold">{row.site}</dt>
                  <dd className="text-muted">{row.rule}{row.sourceIds.map((n) => <C key={n} n={n} />)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <GlossaryProse className="prose-tx mt-8">
            <p>
              The wording leaves some room for argument. § 25.194 applies to a
              customer that &ldquo;has not energized&rdquo; by its effective
              date and seeks a new or expanded connection. The commission turned
              down requests to write an exemption for existing energized
              capacity into Project No. 58000, and it also turned down requests
              to extend the minimum to existing large loads.<C n={2} /><C n={6} />{" "}
              An operator planning to expand should ask its utility how the
              test applies to the site.
            </p>
            <p>
              To see how large today&apos;s Texas sites are, use the{" "}
              <Link href="/bitcoin-mining-map-texas#site-capacity">site capacity comparison</Link>.
              It lists developed, contracted and planned capacity as companies
              report it. Those figures are not the contracted peak in an
              interconnection agreement, so they cannot settle whether a site
              is covered.
            </p>
            <h3 id="expansions">Expansions use a different formula</h3>
            <p>
              For an expansion, the minimum is the customer&apos;s 12CP demand
              plus 85% of its contracted peak. It is limited to the site&apos;s
              total interconnection capacity but never falls below the
              customer&apos;s total 12CP demand.<C n={2} /><C n={3} /> Security
              differs too. It is based on 85% of contracted peak instead of the
              minimum billing demand.<C n={3} />
            </p>
          </GlossaryProse>

          <section id="key-dates" className="mt-12 scroll-mt-24" aria-labelledby="key-dates-title">
            <h2 id="key-dates-title" className={h2}>When does it take effect?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              The rule takes effect before the bills change. 4CP billing
              continues until new rates are approved.
            </p>
            <ol className="mt-5 divide-y divide-border border-y border-border">
              {timeline.map((t) => (
                <li key={t.date} className="grid gap-1 py-4 text-sm leading-relaxed sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                  <time dateTime={t.date} className="font-semibold tabular-nums text-accent-soft">{formatIsoDate(t.date)}</time>
                  <div>
                    <h3 className="font-semibold">{t.title}</h3>
                    <p className="mt-1 text-muted">{t.text}{t.sourceIds.map((n) => <C key={n} n={n} />)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <GlossaryProse className="prose-tx mt-12">
            <h2 id="commitment">What does a new site commit to?</h2>
            <p>
              <strong>Billing can start before the machines do.</strong> It
              begins in the first billing cycle after ERCOT determines that
              facilities needed to deliver power to the site are energized. It
              applies to each megawatt level of service as it becomes available,
              whether or not the customer is ready to use it. A customer that has
              not energized by then is billed on 85% of contracted peak.<C n={3} />{" "}
              The utility may also bill back to the date of ERCOT&apos;s
              notice.<C n={2} />
            </p>
            <p>
              <strong>The minimum lasts 180 payments.</strong> They must be
              consecutive, over the first 15 years of billing. Falling below 75
              megawatts during that time does not end them.<C n={3} />
            </p>
            <p>
              <strong>Security is held the whole way.</strong> A new site posts
              its utility&apos;s most recently approved monthly retail
              transmission rate, times its minimum billing demand, times 60. The
              amount is recalculated every year and updated if it has moved by
              10% or more.<C n={3} />
            </p>
            <p>
              <strong>Leaving early means paying the rest.</strong> Ending the
              agreement within the 15-year term brings a termination fee equal
              to the remaining balance of the 180 payments, at the rates in
              effect on that date. It is due within 90 days.<C n={3} />
            </p>

            <h2 id="counterweight">What did the commission give up?</h2>
            <p>
              Large customers argued that a minimum at 100% of contracted peak
              would leave no reason to respond to the grid at all. Steel mills
              made that case in the docket, and the industrial group TIEC asked
              for 75%, citing a study that found that level roughly neutral for
              existing residential customers.<C n={2} /> The commission settled
              on 85%.
            </p>
            <p>
              It also cut the term. Ending the minimum after 15 years, the order
              says, preserves &ldquo;a signal for a voluntary reduction in
              demand&rdquo; while protecting other ratepayers from stranded
              costs.<C n={1} /> For the first 15 years, though, a covered new
              mine has little transmission-bill reason to switch off at a
              system peak. Its remaining reasons are the price of power and
              payments for{" "}
              <Link href="/bitcoin-mining-ercot">demand response</Link>.
            </p>
          </GlossaryProse>

          <section className="mt-14">
            <h2 className={h2}>Frequently asked questions</h2>
            <div className="mt-6 space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14 border-t border-border pt-8">
            <h2 className="font-display text-xl font-semibold">Sources</h2>
            <p className="mt-2 text-sm text-muted">
              The rule terms on this page come from the signed order, Item 89,
              and the Texas Register receipt, Item 90. The 5–0 count is from
              press coverage; the order carries all five commissioners&apos;
              signatures. This is a research and reference article, not
              financial, investment, or legal advice. {site.name} does not
              custody, transmit, or facilitate transactions in any digital
              asset.
            </p>
            <ol className="mt-4 space-y-2 text-sm text-muted">
              {sources.map((s) => (
                <li key={s.id} id={`r${s.id}`} className="flex scroll-mt-24 gap-2">
                  <span className="shrink-0 text-muted-2">[{s.id}]</span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 break-words underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </article>
        <ReadingRail wing="The grid" />
      </div>
    </>
  );
}
