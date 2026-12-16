import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { ogImages } from "@/lib/og";
import { aboutGraph } from "@/lib/same-as";
import {
  SCHWERTNER_LAST_VERIFIED,
  schwertnerSources,
  schwertnerTimeline,
  type SchwertnerTimelineKind,
} from "@/lib/schwertner";
import { GlossaryProse } from "@/components/glossary-prose";

const pageUrl = `${site.url}/charles-schwertner-bitcoin`;

export const metadata: Metadata = {
  title: "Charles Schwertner: The Surgeon Who Wrote the Reserve",
  description:
    "Charles Schwertner's Bitcoin record, sourced: the Georgetown orthopedic surgeon and Texas Senate Business and Commerce chair who authored Senate Bill 21, the law that created the Texas Strategic Bitcoin Reserve - from SB 778 (Jan 14, 2025) through the 25–5 Senate vote, the 101–42 House vote, and the June 20, 2025 signing. The design, the floor quotes, the grid bills he wrote alongside it, the fiscal-right opposition, and the red ink.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: ogImages("Charles Schwertner: The Surgeon Who Wrote the Reserve"),
    type: "article",
    title: "Charles Schwertner: The Surgeon Who Wrote the Reserve",
    description:
      "Abbott signed it, Patrick prioritized it, Hancock bought it, Huffines holds it - Schwertner wrote it. The author's record on the Texas Strategic Bitcoin Reserve, and on the grid bills miners read as a leash.",
    url: pageUrl,
  },
};

// FAQ - rendered on-page and mirrored 1:1 in FAQPage JSON-LD (never schema-only).
const faqs = [
  {
    q: "Who is Charles Schwertner?",
    a: "Charles Schwertner is a Republican state senator from Georgetown, Texas, an orthopedic surgeon who has represented Senate District 5 since January 2013 after one term in the Texas House. He chairs the Senate Business and Commerce Committee, carried the 2021 post-Uri electricity-market overhaul, and authored Senate Bill 21, the 2025 law that created the Texas Strategic Bitcoin Reserve.",
  },
  {
    q: "Did Charles Schwertner write the Texas Bitcoin reserve law?",
    a: "Yes. Schwertner filed the first draft as SB 778 on January 14, 2025, then refiled the design as Senate Bill 21 on February 12, 2025 with Senators Hinojosa, Parker, and West as coauthors. He carried it through his own committee 10–0, the Senate 25–5 on March 6, and, with Representative Giovanni Capriglione sponsoring in the House, a 101–42 House vote on May 21. Governor Abbott signed it June 20, 2025, effective immediately.",
  },
  {
    q: "What did Schwertner say about Bitcoin?",
    a: "In committee on February 18, 2025: 'We can buy land, we can buy gold; I think the state of Texas should have the option of evaluating the best performing asset over the last 10 years.' On the Senate floor on March 6: 'Texas cannot expect to put its money in a one-percent savings account and keep up with inflation.' In October 2025: 'We're the only state that actually put sovereign money, taxpayer money, toward the reserve.'",
  },
  {
    q: "Is Charles Schwertner against Bitcoin mining?",
    a: "His record is on the grid, not the miners. Schwertner authored the Senate's 2023 grid package, including a 10,000-megawatt natural-gas 'energy insurance' program, and SB 1751 - the 10% cap on miners in demand response - passed the Senate out of the committee he chairs. In 2025 he joint-authored SB 6, the large-load interconnection and curtailment law, signed the same day as his reserve. The position matches Lieutenant Governor Patrick's: bullish on the asset, tough on the load.",
  },
  {
    q: "Could the Texas reserve hold Ethereum?",
    a: "Only if it clears the floor Schwertner wrote. SB 21 admits any cryptocurrency with an average market capitalization of at least $500 billion over the prior 24 months, which today only Bitcoin meets. In October 2025 Schwertner said that if ether sustained that cap for two years, it would be 'reasonable and prudent to give direction that Ethereum could be added' - a statutory door, not a plan.",
  },
];

const kindStyle: Record<SchwertnerTimelineKind, { color: string; label: string }> = {
  path: { color: "var(--star)", label: "The path" },
  grid: { color: "#c98a4e", label: "The grid" },
  reserve: { color: "var(--accent)", label: "The reserve" },
  watch: { color: "#8a7fb5", label: "The watch" },
};

function C({ n }: { n: number }) {
  return (
    <sup>
      <a href={`#r${n}`} aria-label={`Source ${n}`}>
        [{n}]
      </a>
    </sup>
  );
}

// people-figs:start
// Two figures - the record and the counterweight - drawn from the dated,
// sourced facts on this page (Sept 2026). Server-rendered SVG, no client JS.
function SchwertnerVotesFigure() {
  return (
    <figure className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 280" role="img">
  <title>{"The vote ledger for SB 21: committee 10 to 0, Senate 25 to 5, House committee 8 to 4, House 101 to 42"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">THE VOTE LEDGER · SB 21 AT EVERY STOP, YES AGAINST NO</text>
<text x="258" y="74" fontSize="12" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">Senate Business &amp; Commerce</text>
<text x="258" y="88" fontSize="9.5" textAnchor="end" fill="var(--muted-2)">Feb 18, 2025</text>
<rect x="270" y="62" width="480.0" height="22" rx="3" fill="#6f9e6a"/>
<rect x="750.0" y="62" width="0.0" height="22" rx="3" fill="#c98a4e"/>
<text x="278" y="77" fontSize="11" fontWeight="600" fill="var(--surface)">10 yes</text>
<text x="758" y="77" fontSize="10" fill="var(--muted-2)">100%</text>
<text x="258" y="120" fontSize="12" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">Texas Senate</text>
<text x="258" y="134" fontSize="9.5" textAnchor="end" fill="var(--muted-2)">Mar 6, 2025</text>
<rect x="270" y="108" width="400.0" height="22" rx="3" fill="#6f9e6a"/>
<rect x="670.0" y="108" width="80.0" height="22" rx="3" fill="#c98a4e"/>
<text x="278" y="123" fontSize="11" fontWeight="600" fill="var(--surface)">25 yes</text>
<text x="742" y="123" fontSize="11" fontWeight="600" textAnchor="end" fill="var(--surface)">5 no</text>
<text x="758" y="123" fontSize="10" fill="var(--muted-2)">83%</text>
<text x="258" y="166" fontSize="12" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">House committee</text>
<text x="258" y="180" fontSize="9.5" textAnchor="end" fill="var(--muted-2)">May 7, 2025</text>
<rect x="270" y="154" width="320.0" height="22" rx="3" fill="#6f9e6a"/>
<rect x="590.0" y="154" width="160.0" height="22" rx="3" fill="#c98a4e"/>
<text x="278" y="169" fontSize="11" fontWeight="600" fill="var(--surface)">8 yes</text>
<text x="742" y="169" fontSize="11" fontWeight="600" textAnchor="end" fill="var(--surface)">4 no</text>
<text x="758" y="169" fontSize="10" fill="var(--muted-2)">67%</text>
<text x="258" y="212" fontSize="12" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">Texas House</text>
<text x="258" y="226" fontSize="9.5" textAnchor="end" fill="var(--muted-2)">May 21, 2025</text>
<rect x="270" y="200" width="339.0" height="22" rx="3" fill="#6f9e6a"/>
<rect x="609.0" y="200" width="141.0" height="22" rx="3" fill="#c98a4e"/>
<text x="278" y="215" fontSize="11" fontWeight="600" fill="var(--surface)">101 yes</text>
<text x="742" y="215" fontSize="11" fontWeight="600" textAnchor="end" fill="var(--surface)">42 no</text>
<text x="758" y="215" fontSize="10" fill="var(--muted-2)">71%</text>
<text x="405.0" y="270" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">Texas Legislature Online, SB 21 (89R) · bipartisan at both floors; 21 Republicans and 21 Democrats among the House no votes</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        The vote ledger. Senate Bill 21 at every stop, yes against no: unanimous out of his committee, 25 to 5 on the Senate floor, 8 to 4 in the House committee where it first stumbled, and 101 to 42 on the House floor. Bipartisan at both floors.
      </figcaption>
    </figure>
  );
}

function SchwertnerBothSidesFigure() {
  return (
    <figure className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 300" role="img">
  <title>{"Bullish on the coin, tough on the load: Schwertner's reserve bills beside his grid bills"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">BULLISH ON THE COIN, TOUGH ON THE LOAD · THE SAME AUTHOR, BOTH SIDES OF THE METER</text>
<rect x="28" y="52" width="370" height="196" rx="10" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="1.25"/>
<text x="44" y="76" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">THE COIN</text>
<circle cx="50" cy="98" r="3.5" fill="var(--accent)"/>
<text x="62" y="102" fontSize="12" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">SB 778 · Jan 14, 2025</text>
<text x="62" y="115" fontSize="10" fill="var(--muted-2)">the first reserve bill, appropriation included</text>
<circle cx="50" cy="132" r="3.5" fill="var(--accent)"/>
<text x="62" y="136" fontSize="12" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">SB 21 · Feb 12 → June 20, 2025</text>
<text x="62" y="149" fontSize="10" fill="var(--muted-2)">the Strategic Bitcoin Reserve, $10M</text>
<circle cx="50" cy="166" r="3.5" fill="var(--accent)"/>
<text x="62" y="170" fontSize="12" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">“We took the full punch”</text>
<text x="62" y="183" fontSize="10" fill="var(--muted-2)">October 2025 · ether if it holds $500B for 24 months</text>
<rect x="412" y="52" width="370" height="196" rx="10" fill="var(--surface-2)" stroke="#c98a4e" strokeWidth="1.25"/>
<text x="428" y="76" fontSize="11" fontWeight="600" letterSpacing="2" fill="#c98a4e">THE LOAD</text>
<circle cx="434" cy="98" r="3.5" fill="#c98a4e"/>
<text x="446" y="102" fontSize="12" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">SB 3 · 2021</text>
<text x="446" y="115" fontSize="10" fill="var(--muted-2)">the post-Uri electricity-market overhaul</text>
<circle cx="434" cy="132" r="3.5" fill="#c98a4e"/>
<text x="446" y="136" fontSize="12" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">SB 6, SB 7 · 2023</text>
<text x="446" y="149" fontSize="10" fill="var(--muted-2)">10 GW of gas “energy insurance”; SB 1751 clears his committee</text>
<circle cx="434" cy="166" r="3.5" fill="#c98a4e"/>
<text x="446" y="170" fontSize="12" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">SB 6 · 2025</text>
<text x="446" y="183" fontSize="10" fill="var(--muted-2)">large-load interconnection and curtailment, joint-authored with King</text>
<text x="405.0" y="290" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">Texas Legislature Online; Lt. Gov. Patrick, April 6, 2023 · the reserve and the leash were signed the same June afternoon</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        Bullish on the coin, tough on the load. The senator who wrote the reserve twice is the senator who wrote the grid packages miners read as a leash, and the 2025 large-load law was signed the same afternoon as SB 21. Read together, it is one position: the state should own the asset, and the grid that mines it should answer to ERCOT.
      </figcaption>
    </figure>
  );
}

// people-figs:end
export default function CharlesSchwertnerBitcoinPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    citation: citations(schwertnerSources),
    headline: "Charles Schwertner: The Surgeon Who Wrote the Reserve",
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-09-01",
    dateModified: "2026-12-16",
    about: aboutGraph([
      { "@type": "Thing", name: "Bitcoin" },
      { "@type": "Person", name: "Charles Schwertner" },
      { "@type": "Thing", name: "Texas Strategic Bitcoin Reserve" },
      { "@type": "Legislation", name: "Texas Senate Bill 21 (89R)" },
    ]),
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
        name: "Charles Schwertner and Bitcoin",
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
          / Charles Schwertner &amp; Bitcoin
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Reference · The Senate
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Charles Schwertner: The Surgeon Who Wrote the Reserve
          </h1>
          <p className="mt-3 text-sm text-muted">
            Election figures use the <a className="underline" href="https://electionresults.sos.state.tx.us/results.html">November 4 returns</a>.
            See the <a className="underline" href="https://www.sos.texas.gov/elections/research-election-data">Secretary of State’s official results archive</a> for the canvass.
          </p>
          <aside className="mt-5 rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-muted">
            <strong>November 3, 2026 general election.</strong> Charles Schwertner (R) defeated Paul Thomasson (D) 197,912 (53.30%) to 173,380 (46.70%) in Senate District 5 (100% of polling locations reporting). <a href="https://electionresults.sos.state.tx.us/results.html" className="underline">Texas Secretary of State results</a>.<C n={25} />
          </aside>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Every other page in this cluster leans on one sentence: Abbott
            signed the reserve, Patrick prioritized it, Hancock bought it,
            Huffines holds it – and Senator Schwertner wrote it. This is the
            page that sentence was owed. An orthopedic surgeon from
            Georgetown who chairs the committee that owns the Texas grid
            drafted the first funded state Bitcoin reserve in America twice,
            argued it through both chambers with a savings-account analogy,
            and signed off on the same day as the law that put a leash on
            the loads that mine it. The design, the debate, and the first
            drawdown are the record.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published September 1, 2026 · Updated{" "}
            {SCHWERTNER_LAST_VERIFIED}
          </p>
        </header>

        {/* Direct Answer - self-contained, extractable */}
        <div className="mt-8 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            Charles Schwertner is the Republican state senator from
            Georgetown who authored Senate Bill 21, the law that created the
            Texas Strategic Bitcoin Reserve. An orthopedic surgeon in the
            Texas Senate since 2013 and chair of its Business and Commerce
            Committee, he filed the first reserve bill on January 14, 2025,
            carried SB 21 through a 25–5 Senate vote on March 6, and saw it
            signed on June 20, 2025 with $10 million behind it.
          </p>
        </div>

        {/* Key facts - one claim per sentence, each dated and sourced */}
        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              Charles Schwertner filed SB 778, the first Texas Strategic
              Bitcoin Reserve bill, on January 14, 2025, and refiled the
              design as Senate Bill 21 on February 12, 2025.<C n={23} />
              <C n={2} />
            </li>
            <li>
              SB 21 passed the Texas Senate 25–5 on March 6, 2025 and the
              Texas House 101–42 on May 21, 2025.<C n={6} /><C n={10} />
            </li>
            <li>
              Governor Abbott signed SB 21 on June 20, 2025, effective
              immediately, with a $10 million appropriation trimmed from
              Schwertner&apos;s proposed $21 million.<C n={2} /><C n={12} />
            </li>
            <li>
              Schwertner has chaired the Senate Business and Commerce
              Committee, which heard SB 21 and passed it 10–0, and through
              which SB 1751&apos;s mining cap cleared the Senate 31–0 in
              April 2023.<C n={1} /><C n={2} /><C n={14} />
            </li>
            <li>
              On June 20, 2025, Abbott also signed SB 6, the large-load
              interconnection and curtailment law Schwertner joint-authored
              with Senator Phil King.<C n={15} />
            </li>
            <li>
              By March 2, 2026 the reserve&apos;s $10 million position,
              deployed in two purchases in November and December 2025, was
              worth roughly $7.8 million.<C n={18} />
            </li>
          </ul>
        </div>

        {/* Timeline - the arc, in order */}
        <section className="mt-10">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              From the grid to the reserve
            </h2>
            <span className="text-xs text-muted-2">2013 → 2026</span>
          </div>
          <ol className="mt-5 space-y-4">
            {schwertnerTimeline.map((e) => {
              const s = kindStyle[e.kind];
              return (
                <li
                  key={e.date}
                  className="relative rounded-xl border border-border bg-surface p-5 pl-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-1 rounded-l-xl"
                    style={{ background: s.color }}
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <time dateTime={e.date} className="text-xs tabular-nums text-muted-2">
                      {e.dateLabel}
                    </time>
                    <span
                      className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        color: s.color,
                        borderColor: `color-mix(in srgb, ${s.color} 50%, transparent)`,
                      }}
                    >
                      {s.label}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug">
                    {e.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {e.detail}{" "}
                    {e.sourceIds.map((n) => (
                      <C key={n} n={n} />
                    ))}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        <GlossaryProse className="prose-tx mt-12">
          <h2>Who is Charles Schwertner, and why is he the reserve&apos;s author?</h2>
          <p>
            Because the reserve is, at bottom, a Business and Commerce bill,
            and he chairs Business and Commerce. Schwertner is a Georgetown
            orthopedic surgeon – pharmacy at UT Austin, medicine at UTMB –
            who served one term in the Texas House and has held Senate
            District 5, eleven counties from Williamson to Brazos, since
            January 2013.<C n={1} /><C n={19} /> His committee owns the grid,
            which made him the author of the 2021 post-Uri electricity
            overhaul and the 2023 grid package before he ever touched a
            digital asset.<C n={19} /><C n={13} /> When the reserve idea
            arrived in the 89th Legislature, it needed a chairman who could
            hear his own bill, a fiscal argument that would survive the
            Finance Committee, and the Lieutenant Governor&apos;s priority
            list. Schwertner supplied the first two; the third is told on{" "}
            <Link href="/dan-patrick-bitcoin">Dan Patrick and Bitcoin</Link>.
          </p>

          <h2>What did Schwertner&apos;s reserve bill actually do?</h2>
          <p>
            Two drafts, one architecture. <strong>SB 778</strong>, filed
            January 14, 2025, was the opening bid: public donations, an
            appropriation ceiling of 1% of general revenue, cold storage,
            regular audits, and Bitcoin named a &ldquo;valuable digital
            asset&rdquo; for hedging inflation.<C n={23} /><C n={7} /> The
            Austin American-Statesman set it against Representative{" "}
            <Link href="/giovanni-capriglione-bitcoin">Giovanni Capriglione</Link>&apos;s
            in-treasury House design two weeks later.<C n={8} /> <strong>SB 21</strong>, filed February 12, kept
            Schwertner&apos;s architecture and added the priority number:
            a reserve held <em>outside</em> the treasury, custody and
            management vested in the comptroller, a five-member advisory
            committee, a biennial public report, and the clause that defines
            the fund – eligibility only for a cryptocurrency averaging at
            least $500 billion in market capitalization over 24 months,
            which today admits Bitcoin alone.<C n={2} /><C n={3} /> What the
            process cut is as telling as what it kept: the donation clause
            was stripped by the Senate, restored by the House, and removed
            again in conference; staking authority left before the final
            vote; and the $21 million seed Schwertner proposed in committee
            became the $10 million that funded the first purchase.<C n={4} />
            <C n={10} /><C n={12} /> The competing designs that died are
            catalogued in{" "}
            <Link href="/texas-bitcoin-bills-that-died">
              the bills that died
            </Link>
            ; the law as it operates is on{" "}
            <Link href="/texas-strategic-bitcoin-reserve">
              the Texas Strategic Bitcoin Reserve reference
            </Link>
            .
          </p>

          <h2>How did Schwertner argue for it?</h2>
          <p>
            As a balance-sheet question, never as a technology pitch. In
            committee on February 18, 2025: &ldquo;We can buy land, we can
            buy gold; I think the state of Texas should have the option of
            evaluating the best performing asset over the last 10
            years&rdquo; – and the bill is &ldquo;a specific signal to our
            federal government that is being echoed by many other
            states.&rdquo;<C n={4} /> Comptroller{" "}
            <Link href="/glenn-hegar-bitcoin">Glenn Hegar</Link> testified that
            the bill &ldquo;takes a measured approach to managing a
            potentially volatile asset.&rdquo;<C n={4} /> On the floor on
            March 6: &ldquo;Texas cannot expect to put its money in a
            one-percent savings account and keep up with inflation
            &hellip; I want Texas to lead in this.&rdquo;<C n={5} /> To the
            Texas Observer, the maximalist line he otherwise avoided:
            &ldquo;All fiat currency eventually goes to its natural worth,
            which is the paper it&apos;s printed on.&rdquo;<C n={9} /> The
            Senate passed it 25–5 with Democratic votes; the House, carried
            by Capriglione, 101–42.<C n={6} /><C n={10} /> And after the
            purchases, to Cointelegraph in October 2025: &ldquo;We&apos;re
            the only state that actually put sovereign money, taxpayer
            money, toward the reserve &hellip; We took the full
            punch.&rdquo;<C n={17} />
          </p>

          <SchwertnerVotesFigure />

          <h2>Why is the grid author also the reserve author?</h2>
          <p>
            Because in Texas they are the same job. Schwertner wrote SB 3 in
            2021, the weatherization-and-governance rewrite that followed
            Winter Storm Uri.<C n={19} /> In April 2023 he authored the
            Senate&apos;s grid package – SB 6, a 10,000-megawatt natural-gas
            &ldquo;Texas Energy Insurance Program&rdquo; with zero-interest
            loans for dispatchable plants, SB 7, and four market-power bills
            – and six days later SB 1751, Senator{" "}
            <Link href="/lois-kolkhorst-bitcoin">Kolkhorst</Link>&apos;s 10% cap
            on miners in demand response, passed the Senate 31–0 out of his
            committee.<C n={13} /><C n={14} /> In 2025 he joint-authored
            SB 6 with Senator{" "}
            <Link href="/phil-king-bitcoin">Phil King</Link>: the large-load law that sets
            interconnection standards for facilities over 75 megawatts and
            lets ERCOT curtail them in an emergency, signed the same June 20
            afternoon as the reserve.<C n={15} /><C n={16} /> Read together,
            the record is not a contradiction but a position – the one the
            Lieutenant Governor holds and this site has called{" "}
            <em>bullish on the coin, tough on the load</em>. The senator who
            wants the state to own Bitcoin is the senator who wants the
            grid that mines it to answer to ERCOT. The mines themselves are
            mapped on{" "}
            <Link href="/bitcoin-mining-map-texas">the Texas mining map</Link>.
          </p>

          <h2>The honest counterweight: the fiscal right, the whales, and the red ink</h2>
          <p>
            The opposition to Schwertner&apos;s bill came from both flanks,
            and both deserve the record. From the right, Texans for Fiscal
            Responsibility urged a no vote the day before Senate passage:
            &ldquo;Using taxpayer dollars to gamble on cryptocurrency is an
            unnecessary financial risk that undermines fiscal responsibility
            and limited government principles,&rdquo; and moving the fund
            outside the treasury &ldquo;limits legislative
            oversight.&rdquo;<C n={11} /> From the left, law professor
            Hilary Allen told the Observer &ldquo;there is simply nothing
            behind Bitcoin,&rdquo; and Senator{" "}
            <Link href="/nathan-johnson-bitcoin">Nathan Johnson</Link> warned that the
            donation clause would let a donor &ldquo;manipulate the market
            using the imprimatur of the state&rdquo; – &ldquo;I don&apos;t
            want billionaire tech bros owning a branch of the state
            government.&rdquo;<C n={9} /><C n={10} /> Then the market
            answered the savings-account analogy: about $5 million bought
            on November 20, 2025 near $91,000 and $5 million on December 15
            near $87,000 were worth roughly $7.8 million by March 2, 2026 –
            the &ldquo;best performing asset over the last 10 years&rdquo;
            spent its first four months in the state&apos;s hands under
            water.<C n={18} /> And the grid record cuts against him with a
            different audience: the mining industry that lobbied for the
            reserve read SB 1751 and 2025&apos;s SB 6 as a leash, and both
            ran through his chair.<C n={14} /><C n={15} />
          </p>
          <p>
            The fair reading is that the design absorbed the criticism
            before the vote. The donation clause Johnson attacked is gone.
            Staking is gone. The floor is $500 billion, the fund is
            ring-fenced outside the treasury, the comptroller reports every
            two years, and $10 million is a rounding error against a
            two-year state budget – a position sized to be wrong without
            consequence and right with it. A drawdown in month four is what
            a ten-year argument looks like in month four. As for the grid,
            a legislator who wanted the miners gone had blunter tools than
            interconnection standards; what Schwertner wrote instead made
            the industry a regulated large load and gave the state a claim
            on the asset it produces. The fair criticism is narrower and
            still open: whether the reserve ever grows past the seed, which
            is a question for the 90th Legislature and the author&apos;s
            next bill.
          </p>

          <SchwertnerBothSidesFigure />

          <h2>Where does the Schwertner record stand today?</h2>
          <p>
            As of September 2026: the law is in force, the $10 million is
            deployed, the custody contract his statute requires is still
            unawarded under Comptroller{" "}
            <Link href="/don-huffines-bitcoin">Don Huffines</Link>, and the
            first biennial report the author wrote into § 403.708 is due by
            December 31 – all tracked on{" "}
            <Link href="/who-holds-the-texas-bitcoin-reserve">
              the custody watch
            </Link>
            .<C n={3} /> Schwertner defeated Paul Thomasson on November 3, 2026 for
            Senate District 5.<C n={25} /> The 90th
            Legislature convenes January 12, 2027, with the expansions
            drafted in 2025&apos;s dead bills waiting for a sponsor and the
            statute&apos;s own door – ether at $500 billion for 24 months –
            standing where he built it.<C n={17} /> The man who bought the
            Bitcoin is on{" "}
            <Link href="/kelly-hancock-bitcoin">Kelly Hancock and Bitcoin</Link>;
            the governor who signed it on{" "}
            <Link href="/greg-abbott-bitcoin">Greg Abbott and Bitcoin</Link>.
            This page is the man who wrote it.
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

        {/* Sources */}
        <section className="mt-14 border-t border-border pt-8">
          <h2 className="font-display text-xl font-semibold">Sources</h2>
          <p className="mt-2 text-sm text-muted">
            Primary record first: the Texas Senate for the bio and the
            committee and floor reporting; Texas Legislature Online for the
            bill history and enrolled text; the Lieutenant Governor&apos;s
            office for the grid package; the Texas Observer, the Statesman,
            and the Dallas Morning News for the debate and the aftermath;
            trade press for the votes and the interviews. This is a research
            and reference article, not financial, investment, or legal
            advice.
          </p>
          <ol className="mt-4 space-y-2 text-sm text-muted">
            {schwertnerSources.map((s) => (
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
