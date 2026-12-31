import { mining as edition } from "@/lib/datasets";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { formatIsoDate } from "@/lib/money-law";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { cardImages } from "@/lib/reference-cards";
import { ReadingRail } from "@/components/reading-rail";
import { MobileReadingBar } from "@/components/mobile-reading-bar";
import {
  MAP_LAST_VERIFIED,
  STATUS_LABELS,
  MAP_UPDATED,
  miningSites,
  miningSources,
} from "@/lib/mining-sites";
import { DatasetCredit } from "@/components/dataset-credit";
import { MapLoader } from "@/components/map-loader";
import { SeamMark } from "@/components/seam-mark";
import { GlossaryProse } from "@/components/glossary-prose";

export const metadata: Metadata = {
  title: "Texas Bitcoin Mining Map and Site Data",
  description:
    "Compare Texas Bitcoin mines and AI campuses by county, operator and capacity. Check each site’s sources and download the records as CSV or JSON.",
  alternates: { canonical: `${site.url}/bitcoin-mining-map-texas` },
  openGraph: {
    images: cardImages("bitcoin-mining-map-texas"),
    type: "article",
    title: "Texas Bitcoin Mining Map",
    description:
      "Every major Bitcoin mine in Texas, mapped and sourced — from Rockdale's 700 MW flagship to the former mines becoming AI data centers.",
    url: `${site.url}/bitcoin-mining-map-texas`,
  },
};

const faqs = [
  {
    q: "What is the largest Bitcoin mine in Texas?",
    a: "Riot's Rockdale facility in Milam County is the largest Bitcoin mine in Texas, with 700 MW of developed capacity — the largest single Bitcoin mining facility in North America. It was built by Whinstone on the site of Alcoa's former aluminum smelter and acquired by Riot in May 2021 for roughly $651 million.",
  },
  {
    q: "Where are Bitcoin mines located in Texas?",
    a: "Texas Bitcoin mines cluster in two zones: central Texas industrial towns like Rockdale (Riot, Bitdeer), Corsicana (Riot), Granbury (MARA), and Denton (Core Scientific), and the wind- and gas-rich west — Odessa and Wink (Cipher), McCamey (Hut 8), and Dickens County (Galaxy Helios).",
  },
  {
    q: "Why are Texas Bitcoin mines becoming AI data centers?",
    a: "Because miners already hold what AI needs most: hundreds of megawatts of grid-approved power. Galaxy's Helios campus signed a 15-year CoreWeave lease and delivered its first 133 MW in July 2026, Core Scientific is converting Denton in a $6.1 billion buildout, and Cipher leased its new Black Pearl site to Amazon.",
  },
  {
    q: "Why is so much Bitcoin mining in West Texas?",
    a: "West Texas has abundant wind and solar generation, cheap land, and transmission that often carries more power than local demand can absorb. Miners act as flexible buyers of that stranded energy — Hut 8's 280 MW King Mountain site sits directly beside a wind farm — and power down when the grid needs the electrons back.",
  },
  {
    q: "Do Bitcoin mines strain the Texas grid?",
    a: "Large miners enroll with ERCOT as interruptible load and are paid to shut off during scarcity. In August 2023, Riot earned $31.7 million in power credits for curtailing during the heat wave. The real local friction has been noise, not power: MARA's Granbury mine faces nuisance lawsuits from neighbors over its cooling fans.",
  },
  {
    q: "What is the Texas data-center queue freeze?",
    a: "On August 4, 2026, Governor Abbott directed the Public Utility Commission and ERCOT to audit every data-center project in the state's interconnection queue, and ERCOT paused its 'Batch Zero' classification of large new loads. Data-center requests had reached roughly 90% of a 474 GW queue. ERCOT filed the audit on December 10: 344 loads totaling about 180 GW qualified and 18 were disqualified, and on December 18 it said approvals to energize would resume. The practical effect is to make already-approved power — including the Bitcoin miners' — more valuable.",
  },
];

function C({ n }: { n: number }) {
  return (
    <sup>
      <a href={`#ms${n}`} aria-label={`Source ${n}`}>
        [{n}]
      </a>
    </sup>
  );
}

// mining-figs:start
// Five figures, one per chapter, generated from lib/mining-sites.ts and the
// figures the chapters cite (Sept 2026). Server-rendered SVG, no client JS.
function MiningRankFigure() {
  const ranked = [...miningSites].sort((a, b) => b.mw - a.mw);
  return (
    <figure id="site-capacity" className="my-8 border-y border-border py-5">
      <figcaption className="font-display text-2xl">Mapped sites by reported capacity</figcaption>
      <p className="mt-2 text-sm text-muted">Bars share a megawatt scale. The labels distinguish developed, contracted and planned capacity. Each record carries its own check date below.</p>
      <ol className="mt-4 divide-y divide-border">
        {ranked.map(s => (
          <li key={s.id} className="grid gap-1 py-3 sm:grid-cols-2 sm:gap-x-6">
            <div><strong>{s.name}</strong><p className="text-sm text-muted">{s.location} · {STATUS_LABELS[s.status]}</p></div>
            <div className="text-sm tabular-nums">
              {s.mwLabel} {s.sourceIds.map(n => <C key={n} n={n} />)}
              <div aria-hidden="true" className="mt-2 h-2 bg-surface-2">
                <div className="h-full bg-accent" style={{ width: `${100 * s.mw / ranked[0].mw}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function MiningCurtailFigure() {
  return (
    <figure className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 300" role="img">
  <title>{"Mine cheap, curtail high: how a Texas mine responds to a grid price spike"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">MINE CHEAP, CURTAIL HIGH · A HOT TEXAS DAY, SCHEMATICALLY</text>
<path d="M64.0,206.1 L180.0,212.7 L296.0,201.1 L412.0,184.5 L470.0,167.9 L499.0,109.8 L528.0,68.3 L557.0,60.0 L586.0,76.6 L615.0,126.4 L644.0,167.9 L702.0,196.1 L760.0,206.1" fill="none" stroke="var(--star)" strokeWidth="2"/>
<path d="M64.0,134.7 L499.0,134.7 L504.8,217.7 L615.0,217.7 L620.8,134.7 L760.0,134.7" fill="none" stroke="var(--accent)" strokeWidth="2.5"/>
<rect x="499.0" y="60" width="116.0" height="166" fill="var(--accent)" fillOpacity="0.08"/>
<text x="64.0" y="242" fontSize="10" textAnchor="middle" fill="var(--muted-2)">00:00</text>
<text x="238.0" y="242" fontSize="10" textAnchor="middle" fill="var(--muted-2)">06:00</text>
<text x="412.0" y="242" fontSize="10" textAnchor="middle" fill="var(--muted-2)">12:00</text>
<text x="586.0" y="242" fontSize="10" textAnchor="middle" fill="var(--muted-2)">18:00</text>
<text x="760.0" y="242" fontSize="10" textAnchor="middle" fill="var(--muted-2)">24:00</text>
<line x1="64" x2="760" y1="226" y2="226" stroke="var(--muted-2)"/>
<text x="151.0" y="123.1" fontSize="10.5" fontWeight="600" fill="var(--accent)">mine load · full</text>
<text x="151.0" y="192.8" fontSize="10.5" fontWeight="600" fill="var(--star)">wholesale price</text>
<text x="557.0" y="176.2" fontSize="11.5" fontWeight="600" textAnchor="middle" fill="var(--foreground)" fontFamily="var(--font-display)">curtailed</text>
<text x="557.0" y="189.5" fontSize="10" textAnchor="middle" fill="var(--muted-2)">power sold back or demand</text>
<text x="557.0" y="201.1" fontSize="10" textAnchor="middle" fill="var(--muted-2)">response paid by ERCOT</text>
<text x="557.0" y="52" fontSize="10.5" textAnchor="middle" fill="var(--star)">the evening peak</text>
<text x="64" y="268" fontSize="11" fill="var(--muted)">Layer1 ran this play in Ward County in 2020; Riot earned $31.7M doing it at Rockdale in August 2023 – more than its bitcoin that month.</text>
<text x="405.0" y="290" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">schematic, not a real day · ERCOT demand-response and 4CP programs pay large loads to power down when the grid is stressed</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        Mine cheap, curtail high, schematically. A Texas mine runs flat out on cheap overnight and midday power, then powers down through the evening peak, selling its electricity back or collecting demand-response payments from ERCOT. The playbook Layer1 proved in 2020 became the industry&apos;s standard grid pitch.
      </figcaption>
    </figure>
  );
}

function MiningAiTurnFigure() {
  const conversions = miningSites.filter(s => s.pivotYear).sort((a,b) => a.pivotYear! - b.pivotYear!);
  return (
    <figure className="my-8 border-y border-border py-5">
      <figcaption className="font-display text-2xl">From mining to computing tenants</figcaption>
      <p className="mt-2 text-sm text-muted">The year marks the reported transition or first evidence of a change in use. Leased capacity can include projects under construction.</p>
      <ol className="mt-4 divide-y divide-border">
        {conversions.map(s => (
          <li key={s.id} className="grid grid-cols-[3rem_1fr] gap-3 py-3 text-sm">
            <span className="text-accent-soft">{s.pivotYear}</span>
            <div><strong>{s.name}</strong> · {s.mwLabel} {s.sourceIds.map(n => <C key={n} n={n} />)}</div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function MiningQueueFigure() {
  return (
    <figure className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 260" role="img">
  <title>{"ERCOT interconnection queue, early 2026 versus August 2026, against the mapped sites"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">THE QUEUE · WHAT THE AUGUST 2026 AUDIT IS SORTING</text>
<text x="218" y="76" fontSize="12" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">Queue, early 2026</text>
<rect x="230" y="60" width="257.5" height="24" rx="4" fill="var(--muted)"/>
<text x="497.5" y="76" fontSize="11" fill="var(--muted)">≈ 226 GW of interconnection requests</text>
<text x="218" y="120" fontSize="12" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">Queue, August 2026</text>
<rect x="230" y="104" width="540.0" height="24" rx="4" fill="var(--accent)"/>
<rect x="230" y="104" width="486.0" height="24" rx="4" fill="var(--surface)" fillOpacity="0.18"/>
<text x="240" y="120" fontSize="11" fontWeight="600" fill="var(--surface)">≈ 474 GW · about 90% data centers</text>
<text x="218" y="164" fontSize="12" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">This map, developed + approved</text>
<rect x="230" y="148" width="5.5" height="24" rx="4" fill="var(--star)"/>
<text x="245.5" y="164" fontSize="11" fill="var(--muted)">≈ 4.8 GW · the sites already holding power</text>
<text x="230" y="198" fontSize="11" fill="var(--muted)">No grid can build 474 GW. An approved interconnection stops being paperwork and becomes the moat –</text>
<text x="230" y="216" fontSize="11" fill="var(--muted)">“if MWs are scarce, it makes sense to earn more per MW.”</text>
<text x="405.0" y="250" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">ERCOT queue figures as reported August 2026; Abbott’s audit order, Aug 4, 2026 · bars to scale</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        The queue, to scale. ERCOT&apos;s interconnection requests roughly doubled in eight months to about 474 gigawatts, most of it data centers, against a few gigawatts of miner-built capacity already holding approved power. The audit ordered in August 2026 was the state sorting the real projects from the speculative ones; 344 loads, about 180 gigawatts, qualified in December.
      </figcaption>
    </figure>
  );
}

function MiningDealsFigure() {
  const deals = [
    { site: "Hut 8 Beacon Point", amount: "$19.6 billion", basis: "Base-term value of two 15-year leases.", source: 21 },
    { site: "Riot Rockdale", amount: "$9.1 billion", basis: "Initial term of a 20-year, 191 MW lease.", source: 25 },
    { site: "Cipher Barber Lake", amount: "Over $9 billion", basis: "Contracted revenue following the September 2026 extension to 20 years.", source: 28 },
    { site: "Core Scientific Denton", amount: "$1.2 billion", basis: "February 2025 expansion of the CoreWeave agreement at Denton.", source: 13 },
  ];
  return (
    <figure id="site-agreements" className="my-8 border-y border-border py-5">
      <figcaption className="font-display text-2xl">What the operators disclosed</figcaption>
      <p className="mt-2 text-sm text-muted">Each figure covers the agreement or expansion named below. Payments extend over the contract term.</p>
      <dl className="mt-4 divide-y divide-border">
        {deals.map(deal => (
          <div key={deal.site} className="grid gap-1 py-3 sm:grid-cols-2">
            <dt className="font-semibold">{deal.site}</dt>
            <dd><strong className="tabular-nums">{deal.amount}</strong><p className="text-sm">{deal.basis} <C n={deal.source} /></p></dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
// mining-figs:end
export default function MiningMapPage() {
  const pageUrl = `${site.url}/bitcoin-mining-map-texas`;

  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    ...edition.schema,
    description:
      "This dataset covers Texas mining sites, proposed projects and AI conversions. Each record lists its operator, location, capacity context, actual or proposed start year and status. Map marker sizes cannot be added to estimate grid demand.",
    variableMeasured: [
      "operator",
      "location",
      "capacity (MW)",
      "Actual or proposed start year",
      "status",
    ],
    distribution: [
      { "@type": "DataDownload", contentUrl: pageUrl + "/sites.json", encodingFormat: "application/json" },
      { "@type": "DataDownload", name: "All sites", contentUrl: pageUrl + "/sites.csv", encodingFormat: "text/csv" },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: site.url + cardImages("bitcoin-mining-map-texas")[0].url,
    citation: citations(miningSources),
    headline: "The Texas Bitcoin Mining Map",
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-07-22",
    dateModified: MAP_UPDATED,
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
        name: "Texas Bitcoin Mining Map",
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      {[datasetJsonLd, articleJsonLd, faqJsonLd, breadcrumbJsonLd].map(
        (schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
          />
        )
      )}

      <div className="mx-auto max-w-6xl px-5 py-16 xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12">
        <article className="mx-auto w-full max-w-4xl">
          <MobileReadingBar />
        <nav className="text-xs text-muted-2">
          <Link href="/" className="hover:text-accent-soft">
            Home
          </Link>{" "}
          / Texas Bitcoin Mining Map
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Data asset · Interactive
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            The Texas Bitcoin Mining Map
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Compare {miningSites.length} Texas sites by operator, location and capacity.
            Use the timeline to see changes since 2019, or jump to the{" "}
            <a href="#site-capacity" className="underline">capacity comparison</a> and{" "}
            <a href="#site-records" className="underline">individual site records</a>.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published July 22, 2026 · Updated {formatIsoDate(MAP_UPDATED)}
          </p>
          <p className="mt-3 text-sm text-muted">
            Last full source review · {MAP_LAST_VERIFIED} · {miningSites.length} sites.{" "}
            <a className="text-accent-soft underline" href="/bitcoin-mining-map-texas/sites.csv" data-action="map_csv_click" download>Download all sites (CSV)</a>{" · "}
            <a className="text-accent-soft underline" href="/bitcoin-mining-map-texas/sites.json" data-action="map_json_click" download>Download all sites and sources (JSON)</a>
          </p>
          <a className="text-sm text-accent-soft underline" href="#dataset-credit">Cite and reuse the dataset</a>
        </header>

        {/* Direct Answer — self-contained, extractable */}
        <div className="mt-8 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            Texas hosts the largest concentration of industrial Bitcoin mining
            in the United States. The biggest sites are Riot&apos;s 700 MW
            Rockdale facility in Milam County — the largest in North America —
            Riot&apos;s Corsicana campus, MARA&apos;s Granbury mine, and Hut
            8&apos;s 280 MW King Mountain site. Several former Bitcoin mines,
            led by Galaxy&apos;s Helios campus, are now converting to AI data
            centers, and the same operators are building AI-native campuses like
            Hut 8&apos;s 1 GW Beacon Point beside them.
          </p>
        </div>

        {/* Key facts */}
        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              Riot&apos;s Rockdale facility has 700 MW of developed capacity —
              the largest single Bitcoin mining facility in North America.
              <C n={1} />
            </li>
            <li>
              Riot reported 400 MW developed for mining at Corsicana. Its lease with Anthropic for 910 MW of future computing capacity took effect November 4, 2026.<C n={29} />
            </li>
            <li>
              On July 6, 2026, Galaxy delivered the first 133 MW of its former
              Helios Bitcoin mine to CoreWeave under a 15-year, 526 MW AI
              lease.<C n={11} />
            </li>
            <li>
              <Link href="/mara-holdings-bitcoin">MARA</Link> bought its
              Granbury mine in January 2024 as part of a $178.6 million, 390 MW
              two-site acquisition from Generate Capital, closed at $189.6
              million.
              <C n={6} />
            </li>
            <li>
              In August 2023, Riot booked $31.7 million in power credits for
              curtailing during the Texas heat wave – about $7.4 million from{" "}
              <Link href="/ercot-bitcoin">ERCOT</Link>&apos;s ancillary services
              and $24.2 million under its retail power contract.<C n={17} />
            </li>
            <li>
              By August 2026, ERCOT&apos;s interconnection queue had reached
              about 474 GW — roughly 90% data centers — and the state ordered an
              audit that paused new large-load classifications. The audit, filed
              December 10, qualified 344 loads and disqualified
              18.<C n={20} /><C n={37} />
            </li>
          </ul>
        </div>

        {/* The map */}
        <div className="mt-10">
          <MapLoader />
          <p className="mt-3 text-sm text-muted">
            Where these sites sit is half the story; when they switch off is the
            other.{" "}
            <Link
              href="/bitcoin-mining-ercot#curtailment-explorer"
              className="underline decoration-accent/30 underline-offset-2 hover:text-accent-soft"
            >
              Try the mine-or-curtail explorer
            </Link>
            .
          </p>
        </div>

        <GlossaryProse className="prose-tx mt-10">
          <h2>What does this map show?</h2>
          <p>
            This map tracks {miningSites.length} of the most consequential
            industrial sites in Texas&apos;s Bitcoin-and-AI power story — the
            active mines, sites switching to computing tenants and proposed developments. Capacity figures use different measures. Adding them would overstate demand on the grid.
            Every capacity figure is the operator&apos;s own
            published number or reputable trade-press reporting, cited below.
            Smaller and off-grid operations — including the flare-gas miners of
            the Permian Basin — aren&apos;t pinned here, so treat this as the
            industrial backbone, not a census. These are real sites running their
            own hardware — not the rented-hashrate and cloud-mining contracts sold
            to the public, which are a different proposition entirely (
            <Link href="/rented-hashrate-cloud-mining">
              how to evaluate one
            </Link>
            ). The last full review was{" "}
            {MAP_LAST_VERIFIED}, and we re-verify it quarterly alongside{" "}
            <Link href="/history-of-bitcoin-in-texas">
              the history of Bitcoin in Texas
            </Link>
            .
          </p>

          <h2>Where are the biggest Bitcoin mines in Texas?</h2>
          <p>
            Major current and former Bitcoin mining sites in Texas include{" "}
            <Link href="/riot-platforms-bitcoin">Riot</Link>&apos;s Rockdale
            facility (700 MW developed) and Corsicana campus (400 MW developed for mining)<C n={29} />, MARA&apos;s Granbury site (~300 MW), Cipher&apos;s
            former mine at Black Pearl (300 MW gross lease) and Odessa (207 MW)<C n={31} />, and Hut 8&apos;s King
            Mountain (280 MW).<C n={1} /><C n={2} /><C n={9} /><C n={12} />{" "}
            Rockdale is where the industrial era began: Bitmain broke ground on
            the former Alcoa aluminum smelter land in 2019, Whinstone built the
            giant next door, and Riot bought it in May 2021 for roughly $651
            million.<C n={3} /><C n={4} /> One town in Milam County — hollowed
            out when the smelter closed — became the mining capital of the
            Western Hemisphere.
          </p>

          <MiningRankFigure />

          <h2>Why is Bitcoin mining concentrated in West Texas?</h2>
          <p>
            Because that&apos;s where the stranded power is. West Texas
            generates enormous wind and solar output that transmission lines
            can&apos;t always carry to the cities, and miners are the buyers of
            last resort for those electrons. Hut 8&apos;s King Mountain site
            sits directly beside a wind farm on a mesa outside McCamey.
            <C n={12} /> Layer1 proved the model first: in February 2020 —
            before Riot, before China&apos;s ban — the Peter Thiel-backed
            startup was mining in liquid-cooled containers off its own 100 MW
            substation in Ward County, powering down to sell energy back when
            prices spiked.<C n={15} /><C n={16} /> That playbook — mine cheap,
            curtail high — became standard practice through ERCOT&apos;s{" "}
            <strong>demand response</strong> programs, which pay large loads to
            power down when the grid is stressed.<C n={17} /> The physics
            underneath it — miners as a buyer of last resort for stranded power,
            flare-gas capture, and heat reuse — is the subject of{" "}
            <Link href="/bitcoin-energy-engineering-texas">
              Bitcoin as a thermodynamic battery
            </Link>
            .
          </p>

          <MiningCurtailFigure />

          <h2>Why are Bitcoin mines turning into AI data centers?</h2>
          <p>
            Because the scarcest resource in computing is no longer chips —
            it&apos;s connected power, and miners spent a decade accumulating
            it. <Link href="/galaxy-digital-bitcoin">Galaxy</Link> bought the distressed Argo Helios mine in Dickens County
            for $65 million in December 2022; on July 6, 2026, it delivered the
            first 133 MW to CoreWeave under a 15-year lease projected to
            generate over $1 billion a year at full buildout.<C n={11} />{" "}
            <Link href="/core-scientific-bitcoin">Core Scientific</Link> is
            converting its Denton campus in a $6.1 billion
            buildout.<C n={13} /><C n={14} />{" "}
            <Link href="/cipher-mining-bitcoin">Cipher</Link> ended mining at Black Pearl in February 2026 and began phased delivery to a computing tenant in August.<C n={31} /> ERCOT&apos;s
            interconnection queue swelled from roughly 226 GW in early 2026 to
            about 474 GW by that August — most of it AI — enough to force the
            state&apos;s hand.<C n={19} /><C n={20} /> This is not Bitcoin losing
            to AI — it&apos;s the
            infrastructure Bitcoin built becoming the on-ramp for the next
            compute frontier, while mining stays the anchor tenant at sites
            like Rockdale.
          </p>

          <MiningAiTurnFigure />

          <h2>What did Texas&apos;s August 2026 data-center audit change?</h2>
          <p>
            On August 4, 2026, Governor Greg Abbott ordered the Public Utility
            Commission and ERCOT to audit every data-center project in the
            state&apos;s interconnection queue, and ERCOT paused &ldquo;Batch
            Zero,&rdquo; the first classification of its largest new loads.
            <C n={20} /> The queue had swelled to roughly 474 gigawatts of
            requests — about 90% of it data centers — a figure no grid can
            physically build, so the audit was Texas sorting the real projects
            from the speculative ones. For the sites already on this map, that
            reframes the whole board: an ERCOT-approved interconnection stops
            being paperwork and becomes the moat. As Bernstein put it,
            &ldquo;if MWs are scarce, it makes sense to earn more per MW&rdquo;
            — and the operators with power already in hand, Riot&apos;s 700 MW
            at Rockdale and its approved gigawatt at Corsicana among them, are
            the ones holding it.<C n={20} />
          </p>
          <p>
            ERCOT filed the audit on December 10, 2026. It qualified 344
            loads, about 180 gigawatts, and disqualified 18. Qualifying is
            not power: 136 of the 344 must still be studied for whatever
            transmission capacity is available.<C n={37} /> On December 18
            ERCOT said it would resume approving verified base loads to
            energize.<C n={38} />
          </p>

          <MiningQueueFigure />


          <p>
            What the audit screened is a Texas land-grab for
            miner-built AI capacity. <Link href="/hut-8-bitcoin">Hut 8</Link> has fully contracted its 1-gigawatt{" "}
            <strong>Beacon Point</strong> campus in Nueces County to a single
            unnamed high-grade tenant — NVIDIA designed the halls; the
            releases do not name the lessee — across two 15-year, 352
            MW leases with a $19.6 billion base-term contract value.<C n={21} /> Cipher leased its
            300 MW <strong>Barber Lake</strong> site in Mitchell County to
            Fluidstack, a deal Google agreed to backstop. On September 25,
            2026 Cipher extended that lease from 10 years to 20 and raised
            contracted revenue at the site from $3.8 billion to over $9
            billion. Data halls are now scheduled from the fourth quarter of
            2026 through the first quarter of 2027. On November 2, Cipher&apos;s
            chief executive said the first 51 MW of computing load there had
            just been declared ready for service.<C n={23} /><C n={28} /><C n={39} /> MARA signed to acquire a{" "}
            <strong>Matagorda County</strong> site carrying up to 2 GW of power
            for a campus that will blend high-performance computing with
            flexible Bitcoin mining, paying out as milestones — grid
            authorization among them — are met.<C n={22} /> Even{" "}
            <Link href="/bitdeer-bitcoin">Bitdeer</Link> reported 563 MW online at Rockdale in its November update. A further 179 MW was under construction, and the company was still evaluating a transition to AI.<C n={32} />
          </p>

          <MiningDealsFigure />

          <h2>The counterweight: Granbury&apos;s noise fight</h2>
          <p>
            The record isn&apos;t all triumph, and we keep the hard parts in.{" "}
            <Link href="/mara-holdings-bitcoin">MARA</Link>&apos;s Granbury mine
            runs behind-the-meter at the 1,115 MW
            Wolf Hollow gas plant, and its cooling fans have made it the most
            litigated Bitcoin site in Texas: neighbors report sleep disruption
            and hearing problems, a Hood County constable issued 37 noise
            citations, and residents have filed nuisance suits in both state
            and federal court.<C n={7} /><C n={8} /> How MARA answers — with
            sound walls, immersion cooling, or a settlement — will shape how
            close to homes the next generation of sites gets built.
          </p>

          <p>For the legislative history, read <Link href="/what-texas-law-says-about-bitcoin#mining-law">what happened to SB 1751</Link>. To discuss mining in North Texas, find <Link href="/events/dallas-fort-worth">Dallas–Fort Worth Bitcoin meetups</Link>.</p>

          <p>Why does Helios have several capacity figures? <Link href="/bitcoin-country#helios">Read the Dickens County story in Bitcoin Country</Link>.</p>
          <h2>How to cite this map</h2>
          <p>{datasetJsonLd.description}</p>
          <DatasetCredit {...edition.metadata} review={edition.review} />
          <p>
            Corrections and additions are welcome — reach us via{" "}
            <Link href="/about">the about page</Link>. Looking for the people
            behind the machines? Start with{" "}
            <Link href="/events">Texas Bitcoin meetups and conferences</Link>.
            <SeamMark to="/rockdale-texas-bitcoin" step={3} />
          </p>
        </GlossaryProse>

        {/* Server-rendered dataset — readable without JS */}
        <section className="mt-12">
          <h2 id="site-records" className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight">
            Texas mining and data center site records
          </h2>
          <p className="mt-2 text-sm text-muted-2">
            Each record gives the date of its last capacity check. Compare the{" "}
            <Link href="/texas-bitcoin-by-the-numbers-2026#sites" className="underline">2026 annual report snapshot</Link>{" "}
            or check the <Link href="/texas-bitcoin-public-records#tracker" className="underline">county tax agreements for Rockdale and Corsicana</Link>.
          </p>
          <div className="mt-5 space-y-3">
            {miningSites.map((s) => (
              <div
                key={s.id}
                id={"record-" + s.id}
                className="scroll-mt-24 rounded-xl border border-border bg-surface p-5 target:border-accent"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold">
                    {s.name}{" "}
                    <span className="font-normal text-muted-2">
                      · {s.operator}
                    </span>
                  </p>
                  <p className="text-xs text-muted-2">
                    {s.location} · {s.status === "announced" ? "proposed" : "map year"} {s.yearOnline} · Checked {s.verified}
                  </p>
                </div>
                <p className="mt-1 text-sm font-medium text-accent-soft">
                  {s.mwLabel} · {STATUS_LABELS[s.status]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.story}{" "}
                  {s.id === "cipher-barber-lake" && (
                    <a className="text-accent-soft underline" href="/research?compare=mining&filter=Operations&field=capacity-context&field=operator-update#history-mining">Compare the December 2026 capacity updates</a>
                  )}{" "}
                  {s.sourceIds.map((n) => (
                    <C key={n} n={n} />
                  ))}
                </p>
                <a className="inline-flex min-h-11 items-center text-sm text-accent-soft underline underline-offset-4"
                  href={"?facility=" + s.id + "#interactive-map"}>Show {s.name} on the map →</a>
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
          <ol className="mt-4 space-y-2 text-sm text-muted">
            {miningSources.map((s) => (
              <li key={s.id} id={`ms${s.id}`} className="flex gap-2">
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
      <ReadingRail wing="The grid" />
      </div>
    </>
  );
}
