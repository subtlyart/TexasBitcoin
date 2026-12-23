import { GridPlate } from "@/components/reference-plates";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { cardImages } from "@/lib/reference-cards";
import { ReadingRail } from "@/components/reading-rail";
import { MobileReadingBar } from "@/components/mobile-reading-bar";
import { CurtailmentExplorer } from "@/components/curtailment-explorer";
import { GridFeeSimulator } from "@/components/grid-fee-simulator";
import { gridScenarios, constant } from "@/lib/grid-scenarios";
import { GlossaryProse } from "@/components/glossary-prose";

const pageUrl = `${site.url}/bitcoin-mining-ercot`;

export const metadata: Metadata = {
  title: "ERCOT and Bitcoin Mining on the Texas Grid",
  description:
    "When does a Texas Bitcoin mine earn more by switching off? Test power prices, curtailment and transmission fees in two interactive ERCOT examples.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: cardImages("bitcoin-mining-ercot"),
    type: "article",
    title: "Bitcoin Mining and ERCOT: How the Texas Grid Treats Miners",
    description:
      "The sourced explainer on miners as flexible load: real-time prices, curtailment economics, the Riot August 2023 numbers, LFL rules, and SB 6.",
    url: pageUrl,
  },
};

const LAST_VERIFIED = "December 22, 2026";

const sources = [
  { id: 1, label: "Husch Blackwell — Integrating Bitcoin Miners into ERCOT: the Large Flexible Load Task Force, first meeting April 14, 2022", url: "https://www.huschblackwell.com/newsandinsights/integrating-bitcoin-miners-into-ercot-critical-issues-come-into-focus-for-large-flexible-load-task-force" },
  { id: 2, label: "McGuireWoods — Crypto-Miners, Large Loads Subject to New Interim Interconnection Process in ERCOT (March 25, 2022 notice)", url: "https://www.mcguirewoods.com/client-resources/alerts/2022/4/crypto-miners-large-loads-subject-new-interim-interconnection-process-ercot/" },
  { id: 3, label: "ERCOT — Large Flexible Load Task Force deck (September 2022): LFL defined at ≥75 MW expected peak demand", url: "https://www.ercot.com/files/docs/2022/09/23/LFLTF%20Deck%20Sept%2026.pdf" },
  { id: 4, label: "U.S. Energy Information Administration — Data centers and cryptocurrency mining in Texas drive strong power demand growth (October 3, 2024): 54 billion kWh LFL forecast for 2025, ~10% of ERCOT consumption; 5,479 MW approved, 26,500 MW in the pipeline", url: "https://www.eia.gov/todayinenergy/detail.php?id=63344" },
  { id: 5, label: "Riot Platforms — August 2023 Production and Operations Update: $31.7M in power and demand-response credits ($24.2M curtailment, $7.4M demand response) vs. 333 BTC mined", url: "https://www.riotplatforms.com/riot-announces-august-2023-production-and-operations-updates/" },
  { id: 6, label: "CNBC — Texas paid Bitcoin miner Riot $31.7 million to shut down during August 2023 heat wave (September 6, 2023)", url: "https://www.cnbc.com/2023/09/06/texas-paid-bitcoin-miner-riot-31point7-million-to-shut-down-in-august.html" },
  { id: 7, label: "Hashrate Index — Bitcoin Mining and Demand Response: why mining fleets fit ERCOT's flexibility programs (curtailment speed, ancillary services, 4CP)", url: "https://hashrateindex.com/blog/bitcoin-mining-and-demand-response-why-mining-fleets-are-well-suited-for-ercots-flexibility-programs/" },
  { id: 8, label: "Texas Legislature Online — SB 6 (89R) bill history: signed June 20, 2025, effective immediately", url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB6" },
  { id: 9, label: "Utility Dive — Texas law gives grid operator power to disconnect data centers during crisis (SB 6's remote-disconnection authority)", url: "https://www.utilitydive.com/news/texas-law-gives-grid-operator-power-to-disconnect-data-centers-during-crisi/751587/" },
  { id: 10, label: "Pillsbury — Texas SB 6 establishes new transmission fees and interconnection standards for large load customers and co-located loads", url: "https://www.pillsburylaw.com/en/news-and-insights/texas-sb6-transmission-fees-interconnected-standards-large-load-customers-colocated-loads.html" },
  { id: 11, label: "Texas Legislature Online — SB 1751 (88R) bill history: passed the Senate April 2023, died in House committee", url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=88R&Bill=SB1751" },
  { id: 12, label: "Office of the Texas Governor — Governor Abbott Directs PUC and ERCOT to Shield Texans From Data Center Infrastructure Costs (June 10, 2026)", url: "https://gov.texas.gov/news/post/governor-abbott-directs-puc-and-ercot-to-shield-texans-from-data-center-infrastructure-costs" },
  { id: 13, label: "CryptoSlate — Bitcoin miners saved the Texas power grid, but the pivot to AI is stripping away the emergency brake (on the flexibility trade-off as miners convert capacity to AI compute)", url: "https://cryptoslate.com/bitcoin-miners-saved-the-texas-power-grid-from-collapse-but-their-lucrative-pivot-to-ai-is-stripping-away-the-emergency-brake/" },
  { id: 14, label: "ERCOT — December 2022 cold-weather operations public report (March 27, 2023, PDF), § 12: large flexible loads curtailed from 1,530 MW to 130 MW (91.5%) at peak demand; all twenty known sites curtailed, most once prices passed $70 to $110 per MWh", url: "https://www.ercot.com/files/docs/2023/03/27/December-2022-Cold-Weather-Operations-Public-Report.pdf" },
  { id: 15, label: "ERCOT — System operations update to the board (February 2026, revised, PDF): in Winter Storm Fern, cryptocurrency mining began reducing ~4,100 MW", url: "https://www.ercot.com/files/docs/2026/02/04/9.3-System-Operations-Update-REVISED.pdf" },
  { id: 16, label: "Potomac Economics — 2025 State of the Market report for ERCOT (June 2026, PDF): crypto demand about 4,600 MW; crypto more than 64% of ERS capacity; \"allowing them to provide ERS essentially pays them to do what they would already do\"; flexible loads \"can shift a disproportionate share of transmission costs onto other consumers\"", url: "https://www.potomaceconomics.com/wp-content/uploads/2026/06/2025-State-of-the-Market-Report-for-ERCOT.pdf" },
  { id: 17, label: "ERCOT — ERS crypto-mining load presentation (January 7, 2026, PPTX): crypto mining 64% of ERS capacity procured for December 2025 to March 2026; on September 6, 2023 about 60% of ERS self-deployed before instruction", url: "https://www.ercot.com/files/docs/2026/01/05/05.-ERS-Crypto-Mining-Load-Presentation.pptx" },
  { id: 18, label: "ERCOT — PUCT approves ERCOT's new large-load interconnection process (June 18, 2026): Batch Zero; 438 GW in the queue, about 89% data centers", url: "https://www.ercot.com/news/release/06182026-puct-approves-ercots" },
  { id: 19, label: "Utility Dive — ERCOT, Texas PUC launch data center audit (August 21, 2026): a community-impact review of crypto facilities of 25 MW and above", url: "https://www.utilitydive.com/news/ercot-texas-puc-data-center-audit/828472/" },
  { id: 20, label: "Earthjustice — Granbury residents sue local Bitcoin mine over noise (October 2024)", url: "https://earthjustice.org/press/2024/granbury-residents-sue-local-bitcoin-mine-over-health-threatening-noise-pollution" },
  { id: 21, label: "MARA Granbury — Sound survey results (July–November 2024): all eleven points below 63 decibels, down from 78; containers deactivated; immersion 20% to 50%; the wall completed October 2024", url: "https://www.maragranbury.com/posts/sound-survey-results-for-maras-granbury-data-center" },
  { id: 22, label: "San Angelo LIVE — Data center and AI companies pay to upgrade Colorado City's water system (September 11, 2026)", url: "https://sanangelolive.com/news/business/2026-09-11/data-center-ai-companies-pay-upgrade-colorado-citys-water-system" },
  { id: 23, label: "Texas Legislature, SB 6 as enrolled", url: "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00006F.htm" },
  { id: 24, label: "Texas Legislature, HB 591 as enrolled, Tax Code §201.061", url: "https://capitol.texas.gov/tlodocs/88R/billtext/html/HB00591F.htm" },
  { id: 25, label: "Riot, third quarter 2026 Form 10-Q, data center leases and power credits", url: "https://www.sec.gov/Archives/edgar/data/1167419/000110465926122417/riot-20260930x10q.htm" },
  { id: 26, label: "Galaxy, third quarter 2026 Form 10-Q, Helios", url: "https://www.sec.gov/Archives/edgar/data/1859392/000185939226000112/glxy-20260930.htm" },
  { id: 27, label: "Public Utility Commission of Texas — Project No. 58000, order adopting amendments to 16 TAC § 25.192 and § 25.193 and new § 25.252 (December 17, 2026, PDF, part 1 of 3): preamble and responses to comments", url: "https://interchange.puc.texas.gov/Documents/58000_89_1711275.PDF" },
  { id: 28, label: "Public Utility Commission of Texas — Project No. 58000, same order (PDF, part 2 of 3): adopted text of § 25.192 and § 25.193, from page 174 of 207", url: "https://interchange.puc.texas.gov/Documents/58000_89_1711276.PDF" },
  { id: 29, label: "Public Utility Commission of Texas — Project No. 58000, same order (PDF, part 3 of 3): § 25.252 tariff terms and the five commissioners' signatures", url: "https://interchange.puc.texas.gov/Documents/58000_89_1711277.PDF" },
  { id: 30, label: "Public Utility Commission of Texas — Project No. 58000 docket, all filings", url: "https://interchange.puc.texas.gov/search/filings/?ControlNumber=58000" },
  { id: 31, label: "Public Utility Commission of Texas — Project No. 58481, order adopting 16 TAC § 25.194 (September 2026, PDF, part 3 of 3): the 75 MW applicability test and the definition of contracted peak demand, pages 224 to 226 of 270", url: "https://interchange.puc.texas.gov/Documents/58481_218_1684656.PDF" },
  { id: 32, label: "The Center Square via Newsline Local — Texas approves data center grid cost rules in 5-0 vote (December 17, 2026)", url: "https://www.newslinelocal.com/2026/12/17/texas-approves-data-center-grid-cost-rules-in-5-0-vote/" },
];

const faqs = [
  {
    q: "How does ERCOT treat Bitcoin miners?",
    a: "As large flexible loads. ERCOT classifies facilities with an expected peak demand of 75 megawatts or more as Large Flexible Loads, runs them through a dedicated interconnection process created in March 2022, and integrates them through demand-response and ancillary-service programs that pay them to curtail. Since Senate Bill 6 (June 2025), new large loads also face firm financial commitments and an ERCOT-controlled disconnection switch for grid emergencies.",
  },
  {
    q: "Are Texans paying miners to do what they would do anyway?",
    a: "Partly, says ERCOT's own market monitor. Potomac Economics found crypto mines held more than 64% of Emergency Response Service capacity and concluded that \"allowing them to provide ERS essentially pays them to do what they would already do\": a mine curtails when power costs more than mining earns, with or without a payment. ERCOT's data shows the pattern: on September 6, 2023 about 60% of ERS switched itself off before ERCOT asked. The other side of the ledger is that the curtailment is real and fast, and in August 2023 Riot Platforms booked $31.7 million in power and demand-response credits, against about $8.9 million of Bitcoin mined that month.",
  },
  {
    q: "How much power does Bitcoin mining use in Texas?",
    a: "Large flexible loads — primarily cryptocurrency miners, plus data centers — were forecast by the U.S. Energy Information Administration to consume about 54 billion kWh in 2025, roughly 10% of all electricity used on the ERCOT grid. Approved large-load capacity stood at 5,479 MW in late 2024, with about 26,500 MW more in the application pipeline.",
  },
  {
    q: "What is 4CP and why do miners care?",
    a: "Four Coincident Peak: ERCOT allocates transmission costs to large consumers based on their usage during the single highest 15-minute demand interval in each of June, July, August, and September. A miner that powers down during those four peaks avoids a year of transmission charges — one more reason mining load reliably disappears exactly when the Texas grid is most stressed. On December 17, 2026 the Public Utility Commission adopted a replacement, 12CP, which uses the highest 30-minute interval of every month; 4CP billing continues until new rates are approved.",
  },
  {
    q: "Can ERCOT turn off Bitcoin mines?",
    a: "For new facilities, yes. Senate Bill 6, signed June 20, 2025 and effective immediately, requires large loads interconnecting after December 31, 2025 to install equipment letting ERCOT remotely disconnect them during grid emergencies, with 24-hour notice provisions. Existing mines participate through voluntary curtailment programs rather than a mandatory switch.",
  },
  {
    q: "Do mines keep curtailing through a long freeze, or only for price spikes?",
    a: "The record covers peaks and single events, not a week-long emergency. In Winter Storm Elliott (December 2022), ERCOT reports large flexible loads cut from 1,530 MW to 130 MW at peak demand, a 91.5% reduction, most once prices passed $70 to $110 a megawatt-hour. In Winter Storm Fern (January 2026), ERCOT's operations chief reported mining reducing about 4,100 MW. Winter Storm Uri in February 2021 came before most of today's fleet was connected, so there is no direct test of a multi-day blackout-scale event with today's load.",
  },
  {
    q: "Who pays for the transmission built for large loads?",
    a: "That is the live dispute. ERCOT's market monitor warns that flexible loads \"can shift a disproportionate share of transmission costs onto other consumers\", in part because transmission charges follow usage at the four summer peaks (4CP) that curtailing mines avoid. Senate Bill 6 (2025) added new transmission fees and interconnection standards for large loads, and Governor Abbott's June 10, 2026 directive told the PUC and ERCOT to shield Texans from data-center infrastructure costs. The PUC's December 17, 2026 order in Project No. 58000 answers part of it: covered new and expanded interconnections of 75 megawatts or more owe a minimum billing demand for at least 15 years, whether or not they curtail.",
  },
  {
    q: "Did Texas try to limit Bitcoin miners' grid payments?",
    a: "Once, and it failed. Senate Bill 1751 (2023) would have capped miners' share of ERCOT demand-response programs at 10% and rolled back tax abatements. It passed the Texas Senate 31–0 in April 2023 but died in a House committee that May. The scrutiny returned in different form: SB 6 (2025) and Governor Abbott's June 2026 ratepayer directive regulate all large loads, miners included.",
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

export default function ErcotMiningPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: site.url + cardImages("bitcoin-mining-ercot")[0].url,
    citation: citations(sources),
    headline: "Bitcoin mining and ERCOT, in one page",
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-08-30",
    dateModified: "2026-12-23",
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
        name: "Bitcoin Mining and ERCOT",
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

      <div className="mx-auto max-w-6xl px-5 py-16 xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12">
        <article className="mx-auto w-full max-w-4xl">
          <MobileReadingBar />
        <nav className="text-xs text-muted-2">
          <Link href="/" className="hover:text-accent-soft">
            Home
          </Link>{" "}
          / Bitcoin Mining and ERCOT
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Reference · Energy &amp; the grid
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Bitcoin mining and ERCOT, in one page
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            When does it pay a Texas mine to stop mining? Use the{" "}
            <a className="underline" href="#curtailment-explorer">curtailment explorer</a>{" "}
            to compare mining revenue with power prices. Then try the{" "}
            <a className="underline" href="#grid-fee-simulator">grid fee simulator</a>{" "}
            to see how peak demand changes the transmission bill. For a single machine, use the{" "}
            <Link className="underline" href="/bitcoin-mining-calculator-texas">Texas Bitcoin mining calculator</Link>.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published August 30, 2026 · Updated December 23, 2026 · Sources checked {LAST_VERIFIED}
          </p>
        </header>

        {/* Direct Answer — self-contained, extractable */}
        <div className="mt-8 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            ERCOT, the Texas grid operator, treats Bitcoin miners as Large
            Flexible Loads – facilities of 75 megawatts or more that can shut
            off almost instantly. Miners buy cheap power in ERCOT&apos;s
            energy-only market, curtail when prices spike, and earn payments
            through demand-response and ancillary-service programs for doing
            so. Since Senate Bill 6 (signed June 20, 2025), new large loads
            must also accept remote disconnection by ERCOT during grid
            emergencies.
          </p>
        </div>

        {/* Key facts */}
        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              ERCOT created a dedicated interim interconnection process for
              crypto miners and other large loads on March 25, 2022, and its
              Large Flexible Load Task Force first met April 14, 2022.
              <C n={2} /><C n={1} />
            </li>
            <li>
              ERCOT defines a Large Flexible Load as a facility with an
              expected peak demand of 75 MW or more.<C n={3} />
            </li>
            <li>
              The U.S. Energy Information Administration forecast large
              flexible loads – primarily crypto miners – would consume about
              54 billion kWh in 2025, roughly 10% of ERCOT consumption.
              <C n={4} />
            </li>
            <li>
              In August 2023, Riot Platforms earned $31.7 million in power and
              demand-response credits for curtailing during the heat wave –
              versus about $8.9 million worth of Bitcoin mined that month.
              <C n={5} /><C n={6} />
            </li>
            <li>
              Governor Abbott signed Senate Bill 6 on June 20, 2025, effective immediately –
              the same day as SB 21, the reserve law – imposing financial
              commitments, disclosure, and an ERCOT-controlled disconnection
              switch on new large loads.<C n={8} /><C n={9} />
            </li>
            <li>
              Senate Bill 1751, which would have capped miners at 10% of
              ERCOT demand-response programs, passed the Senate 31–0 in April
              2023 and died in a House committee.<C n={11} />
            </li>
          </ul>
        </div>

        <GridPlate />

        {/* Interactive: src/data/grid-scenarios.json */}
        <section id="curtailment-explorer" className="mt-12 scroll-mt-24" aria-labelledby="ce-title">
          <h2 id="ce-title" className="font-display text-2xl font-semibold tracking-tight">
            Mine or curtail? Try it
          </h2>
          <p className="mb-5 mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Pick a scenario or move the sliders to see when a flexible mine
            keeps running, when it hands its power back to Texas, and how much
            comes back.
          </p>
          <CurtailmentExplorer
            scenarios={gridScenarios}
            fleet={constant("fleet_mw")}
            share={constant("curtail_share")}
            eea={constant("eea")}
            cap={constant("offer_cap")}
          />
        </section>

        <section id="grid-fee-simulator" className="mt-12 scroll-mt-24" aria-labelledby="gf-title">
          <h2 id="gf-title" className="font-display text-2xl font-semibold tracking-tight">
            What does skipping the peak save under 12CP?
          </h2>
          <p className="mb-5 mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Under 4CP, a mine that switched off at four summer peaks could
            shrink a year of transmission charges. The rule adopted December
            17, 2026 gives new large sites a minimum bill that skipping peaks
            cannot lower.<C n={28} /> Set a site and compare.
          </p>
          <GridFeeSimulator />
        </section>

        <GlossaryProse className="prose-tx mt-12">
          <h2 id="power-handoff">What changes when an AI tenant takes over?</h2>
          <p>Start with three figures. How much power can the site draw? How much has a tenant contracted to use for computing? How much load can the operator switch off? At Helios in West Texas, Galaxy reported using about 200 megawatts of gross capacity for 133 megawatts of computing capacity. Those two numbers describe the same project. Adding them would double count it.<C n={26} /></p>
          <p>At Rockdale, Riot reported roughly 700 megawatts developed for mining and leasing. Two commitments for computing equipment covered 50 and 191 megawatts, with future deliveries in the larger contract. A lease alone tells us little about the load available for demand response at the next summer peak.<C n={25} /></p>
          <h3>Which number matters to the grid?</h3>
          <p>For new or expanded connections, SB 6 sets a single-site demand threshold of 75 megawatts for the interconnection standards unless the commission sets a lower one. The law applies those standards above the threshold. ERCOT’s Batch Zero groups requests for study. Read <Link href="/kristi-hobbs-ercot">Kristi Hobbs on the changing queue</Link> before treating applications as consumption.<C n={23} /><C n={18} /></p>
          <p>For a mine weighing curtailment, a high price can make unused contracted power worth more than the mining revenue forgone. A separate grid service can pay for the ability to reduce demand. Riot reports power credits separately from demand response credits. Use the <a href="#curtailment-explorer">cost example</a> to compare the two incentives.<C n={25} /></p>
          <h3>What about stranded gas in West Texas?</h3>
          <p>A bottleneck can strand gas at a well before it ever reaches a generator. HB 591 gives qualifying gas consumed near the well a severance tax exemption if it would otherwise have been lawfully vented or flared and meets the other conditions. For an on-site generator running a mine, check the well record and the grid connection separately. On-site fuel use alone cannot establish how much demand ERCOT could call off.<C n={24} /></p>
          <p>Follow the <Link href="/bitcoin-energy-engineering-texas">flare gas evidence</Link> and compare the <Link href="/bitcoin-mining-map-texas#site-capacity">site capacity records</Link>.</p>
          <h2>Why did Bitcoin mining move to the ERCOT grid?</h2>
          <p>
            Because ERCOT runs the only major <strong>energy-only
            market</strong> in the country: generators are paid for the power
            they actually sell, prices float in real time, and scarcity –
            not a capacity auction – does the signaling. That design produces
            some of the cheapest around-the-clock power in America
            punctuated by short, violent price spikes, and it is close to a
            purpose-built habitat for a load with Bitcoin mining&apos;s one
            strange property: it can stop. A mining fleet can curtail to near
            zero in seconds, with no minimum runtime and no restart penalty –
            faster than almost any industrial load on the grid.<C n={7} />{" "}
            Cheap power when the grid is long, instant retreat when it is
            short. The migration that followed – Rockdale, Corsicana, the
            West Texas wind belt – is mapped on{" "}
            <Link href="/bitcoin-mining-map-texas">the mining map</Link> and
            told in{" "}
            <Link href="/history-of-bitcoin-in-texas">the history</Link>.
          </p>

          <h2>What is demand response, and how do miners get paid to turn off?</h2>
          <p>
            <strong>Demand response</strong> – programs that pay large
            electricity consumers to power down when the grid is stressed –
            is the formal version of what miners already do for free. The
            economics come in layers. First, self-interest: when real-time
            prices climb past the value of the Bitcoin a machine would mine,
            shutting off is simply the better trade. Second, contracted
            flexibility: miners sell their responsiveness into ERCOT&apos;s
            ancillary-service and demand-response programs, where the grid
            pays for standby curtailment the way it pays generators for
            standby capacity.<C n={7} /> Third, power-contract credits: a
            miner with fixed-price power can sell energy back into a spiking
            market rather than consume it. August 2023 showed the full stack
            at once: during the record heat wave,{" "}
            <strong>Riot Platforms</strong> collected $24.2 million in power
            credits and $7.4 million in demand-response payments –{" "}
            <strong>$31.7 million total</strong>, against 333 mined Bitcoin
            worth roughly $8.9 million.<C n={5} /><C n={6} /> For that month,
            the flexibility was worth more than triple the hashrate. That revenue
            stack belongs to operators who own the machines and the power
            contracts — not to buyers of{" "}
            <Link href="/rented-hashrate-cloud-mining">
              rented hashrate or cloud-mining contracts
            </Link>
            , who capture none of it.
          </p>

          <h2>What is 4CP?</h2>
          <p>
            <strong>Four Coincident Peak</strong> – the mechanism ERCOT uses
            to allocate transmission costs. A large consumer&apos;s share of
            the grid&apos;s wires bill is set by its usage during the single
            highest 15-minute demand interval in each of June, July, August,
            and September.<C n={7} /> Guess the peak right and power down
            through it, and a facility avoids a year of transmission charges.
            Miners, who can shut off for an hour at negligible cost, are the
            best 4CP players on the grid – which means mining load reliably
            vanishes at the exact moments Texas demand crests. Critics call
            it cost-shifting; the market calls it the incentive working. Both
            descriptions are true, which is why 4CP reform is a perennial
            regulatory conversation.
          </p>
          <h3 id="12cp">What replaces it: 12CP and a minimum bill</h3>
          <p>
            On December 17, 2026 the Public Utility Commission voted 5–0 to
            end 4CP.<C n={32} /><C n={29} /> Its order in{" "}
            <a href="https://interchange.puc.texas.gov/search/filings/?ControlNumber=58000">Project No. 58000</a>{" "}
            spreads the measurement across the year: the highest 30-minute
            interval of each month, October through September.<C n={28} />
            <C n={30} /> A customer seeking a new interconnection of 75
            megawatts or more, and not yet energized when the interconnection
            rule took effect, also gets a minimum billing demand for at least
            15 years.<C n={28} /><C n={31} /> It is the greatest of three
            numbers: 85% of contracted peak, the site&apos;s own highest
            demand in the year, or its 12CP demand.<C n={28} /> The proposal
            had asked for 100% of contracted peak for 20 years.<C n={27} />
            <C n={28} />
          </p>
          <p>
            Expansions follow a separate formula: 12CP demand plus 85% of
            contracted peak, limited to the total interconnection capacity but
            never below 12CP demand. The switch takes time. Investor-owned
            utilities must apply for 12CP rates by June 1, 2027. ERCOT&apos;s
            first 12CP report is due December 1, 2027, and wholesale billing
            follows a later commission order.<C n={28} />{" "}
            <a href="#grid-fee-simulator">Compare the two bills</a> or read{" "}
            <Link href="/puct-58000-large-load-grid-fees">the full explainer</Link>.
          </p>

          <h2>How big is mining load on the Texas grid?</h2>
          <p>
            Big enough that ERCOT built institutions for it. The{" "}
            <strong>interim large-load interconnection process</strong>{" "}
            (March 2022) and the <strong>Large Flexible Load Task
            Force</strong> (first meeting April 14, 2022) exist substantially
            because crypto miners were arriving faster than the study process
            could handle.<C n={2} /><C n={1} /> ERCOT defines the class at{" "}
            <strong>75 MW or more of expected peak demand</strong><C n={3} /> –
            a single modern mine can draw what a small city does. By late
            2024, the EIA counted <strong>5,479 MW</strong> of approved
            large-flexible-load capacity, expected to reach ~9,500 MW by the
            end of 2025, with roughly <strong>26,500 MW</strong> more in the
            application pipeline, and forecast the class – primarily
            cryptocurrency miners – to consume about{" "}
            <strong>54 billion kWh in 2025, near 10% of everything ERCOT
            serves</strong>.<C n={4} /> Those are forecasts, not meters, and
            the pipeline always overstates what gets built – but the order of
            magnitude is the point.
          </p>

          <h2>What rules govern miners on ERCOT now?</h2>
          <p>
            The frontier era ended in June 2025. <strong>Senate Bill 6</strong>,
            signed June 20, 2025 and effective immediately – the same day
            Governor Abbott signed SB 21, the{" "}
            <Link href="/texas-strategic-bitcoin-reserve">
              Strategic Bitcoin Reserve
            </Link>{" "}
            law – rebuilt the rules for every large load on the grid, mines
            included.<C n={8} /> New interconnections after December 31, 2025
            face upfront financial commitments, proof of site control,
            disclosure of backup generation, new transmission-fee treatment,
            and the provision that made headlines: equipment letting ERCOT{" "}
            <strong>remotely disconnect the facility</strong> during grid
            emergencies, with 24-hour notice provisions.<C n={9} /><C n={10} />{" "}
            A year later, Governor Abbott&apos;s{" "}
            <strong>June 10, 2026 directive</strong> ordered the PUC and
            ERCOT to make data centers – the category that includes
            industrial-scale mines – fully fund their own infrastructure
            costs rather than pass them to residential ratepayers.<C n={12} />{" "}
            Texas did not stop welcoming the mines; it started charging them
            rent. The fuller legal arc lives on{" "}
            <Link href="/texas-bitcoin-law-timeline">the law timeline</Link>{" "}
            and{" "}
            <Link href="/what-texas-law-says-about-bitcoin">
              what Texas law says about Bitcoin
            </Link>
            .
          </p>

          <h2>The honest counterweight</h2>
          <p>
            Three, kept in full view. First, the political one:{" "}
            <strong>Senate Bill 1751</strong> (2023) would have capped
            miners&apos; share of demand-response programs at 10% and rolled
            back their tax abatements – and it passed the Texas Senate
            31–0 before dying in a House committee.<C n={11} /> The upper
            chamber&apos;s message was that paying miners to turn off sits
            uneasily with voters who remember blackouts, and that argument
            has not gone away; it resurfaced, generalized to all large loads,
            in SB 6 and the 2026 ratepayer directive. Second, the structural
            one: the flexibility case for mining only holds{" "}
            <strong>while the load stays flexible</strong>. As miners convert
            capacity to AI and high-performance computing – tenants who pay
            more and tolerate zero downtime – the megawatts stay but the
            willingness to curtail goes with the ASICs.<C n={13} /> The
            emergency brake Texas bought with its mining boom is only as
            large as the fleet still running Bitcoin workloads. That tension
            – miner economics pulling toward AI, grid economics prizing the
            off switch – is the next chapter of this story, and this page
            will keep tracking it.
          </p>
          <p>
            Third, the local and engineering costs, which the grid-services
            ledger leaves out. Residents near MARA&apos;s Granbury site sued
            over noise in October 2024; MARA&apos;s own survey later reported
            every measuring point below 63 decibels, down from 78, after it
            shut containers, built a wall, and moved more machines into
            immersion tanks.<C n={20} /><C n={21} /> ERCOT&apos;s market
            monitor warns that flexible loads &ldquo;can shift a
            disproportionate share of transmission costs onto other
            consumers,&rdquo; and that paying mines for emergency service
            &ldquo;essentially pays them to do what they would already
            do.&rdquo;<C n={16} /> Getting connected is its own constraint:
            when the PUC approved ERCOT&apos;s Batch Zero process on June 18,
            2026, 438 GW sat in the large-load queue, about 89% of it data
            centers, and the audit ERCOT and the PUC launched in August added a
            community-impact review of every crypto facility of 25 MW or
            more.<C n={18} /><C n={19} /> Water, the sharpest fight for AI
            data centers, has been quieter for air- and immersion-cooled mines;
            the Texas water dispute on record here is Colorado City, where
            data-center and AI companies are paying to upgrade the town&apos;s
            system.<C n={22} />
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
            Primary record first: ERCOT, the Texas Legislature, the Governor&apos;s
            office, company filings and releases, and the U.S. Energy
            Information Administration, then trade and legal analysis. This is
            a research and reference article, not financial, investment, or
            legal advice.
          </p>
          <ol className="mt-4 space-y-2 text-sm text-muted">
            {sources.map((s) => (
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
      <ReadingRail wing="The grid" />
      </div>
    </>
  );
}
