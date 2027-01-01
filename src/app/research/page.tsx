import { EditionHistory } from "@/components/edition-history";
import { catalog, mining, reserve, timeline } from "@/lib/datasets";
import Link from "next/link";
import { site } from "@/lib/site";
import { cardImages } from "@/lib/reference-cards";
import { miningSites } from "@/lib/mining-sites";
import { formatIsoDate } from "@/lib/money-law";
import { jsonLd } from "@/lib/json-ld";

const title = "Texas Bitcoin Research Library";
const description = "Read annual reports, download Texas mining, AI and reserve data, and trace the state’s bitcoin purchases through filings and original reporting.";
const url = site.url + "/research";
export const metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: cardImages("research") },
};

const annual = "/texas-bitcoin-by-the-numbers-2026";
const datasets = [
  {
    title: "Texas mining map", href: "/bitcoin-mining-map-texas", edition: mining,
    summary: `${miningSites.length} sites with operators, capacity definitions and source links. Check each site’s capacity label before comparing megawatts.`,
    files: [["Sites (CSV)", "sites.csv", "map_csv_click"], ["Sites and sources (JSON)", "sites.json", "map_json_click"]],
  },
  {
    title: timeline.metadata.title, href: "/mining-ai-milestones", edition: timeline,
    summary: "Trace a facility from acquisition or proposal through leases, construction and delivery. Each milestone links to its evidence.",
    files: [["Milestones (CSV)", "milestones.csv", "milestones_csv_click"], ["Milestones (JSON)", "milestones.json", "milestones_json_click"]],
  },
  {
    title: "Texas reserve ledger", href: "/texas-strategic-bitcoin-reserve", edition: reserve,
    summary: "The spreadsheet covers reported purchases. The full ledger also includes custody milestones, reporting dates and an unofficial valuation estimate.",
    files: [["Purchases (CSV)", "purchases.csv", "reserve_csv_click"], ["Full ledger (JSON)", "ledger.json", "reserve_json_click"]],
  },
];

const shelves = [
  { id: "tools", title: "Mining and grid tools", items: [
    ["The Forecast Ledger", "/forecast-ledger", "Compare quarterly forecasts, revisions and confirmed handovers across three Texas AI projects."],
    ["Texas AI Infrastructure Delivery Calendar", "/texas-ai-delivery-calendar", "Filter quarterly infrastructure briefings through 2028, copy a link or export the records and their sources."],
    ["Texas Bitcoin Mining Lab", "/mining-lab", "Follow a mining fleet from equipment to operating costs and try three guided experiments."],
    ["The Price of One Penny", "/the-price-of-one-penny", "Change electricity and Bitcoin prices to see when a Texas mining fleet crosses break-even."],
    ["The One Megawatt Experiment", "/one-megawatt-experiment", "Compare seven mining machines under a fixed power limit and vary cooling, power prices and uptime."],
    ["The Disappearing Bitcoin Mine", "/the-disappearing-bitcoin-mine", "Follow Bitcoin mining equipment through three Texas data center projects."],
    ["The Megawatt Gap", "/the-megawatt-gap", "Compare contracted IT capacity, gross power and documented handovers at three Texas projects."],
    ["Texas Bitcoin mining calculator", "/bitcoin-mining-calculator-texas", "Compare four power rates or enter your own costs to find a machine’s break-even rate."],
    ["Bitcoin mining and ERCOT", "/bitcoin-mining-ercot", "Test when a mine would shut down and how peak demand affects transmission costs."],
    ["Site capacity records", "/bitcoin-mining-map-texas#site-records", "Check each operator’s reported capacity, project status and source dates."],
  ] },
  { id: "reserve", title: "Reserve updates", items: [
    ["Reserve valuation", "/texas-strategic-bitcoin-reserve#market-value", "Follow the calculation from purchase prices to estimated market value."],
    ["Who holds the reserve?", "/who-holds-the-texas-bitcoin-reserve", "Check the evidence for fund ownership and direct custody."],
    ["The first state report", "/texas-bitcoin-reserve-report#filing-checklist", "Compare the filing deadline with the date used to measure holdings."],
  ] },
  { id: "investigations", title: "Original investigations", items: [
    ["Texas Bitcoin in the public record", "/texas-bitcoin-public-records", "Trace state assets, county job targets, lobbying and Permian gas claims."],
    ["Taxpayer Accountability Tracker", "/texas-bitcoin-public-records#tracker", "Compare Navarro and Milam County tax incentives, hiring targets and verified outcomes."],
    ["Texas crypto enforcement report", "/texas-crypto-enforcement-report", "Compare DOJ announcements by year and federal district and check the forfeiture calculations."],
    ["Bitcoin Country", "/bitcoin-country", "Three Texas communities and the economics of switching machines on and off."],
    ["Fort Worth’s mining experiment", "/fort-worth-bitcoin", "Compare City Hall’s pilot figures with the longer public records trail."],
    ["The 2021 blackout", "/did-bitcoin-mining-cause-the-2021-blackout", "Examine the timing of the freeze and the arrival of industrial miners."],
  ] },
];
const entries = [["Texas Bitcoin by the Numbers (2026)", annual], ...datasets.map(d => [d.title, d.href]), ...shelves.flatMap(s => s.items)];
const schema = {
  "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url,
  hasPart: { ...catalog, dataset: datasets.map(({ edition }) => ({
    "@id": edition.schema["@id"],
  })) },
  mainEntity: { "@type": "ItemList", itemListElement: entries.map(([name, href], i) => ({
    "@type": "ListItem", name, position: i + 1, url: site.url + href,
  })) },
};
const link = "text-accent-soft underline underline-offset-4 hover:text-foreground";
const heading = "font-display text-3xl font-semibold tracking-tight";
const section = "scroll-mt-24 border-t border-border py-8";
export default function ResearchLibrary() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Link href="/" className="text-sm text-muted hover:underline">← Home</Link>
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
      <nav aria-label="Library sections" className="my-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <a href="#reports" className={link}>Annual reports</a>
        <a href="#data" className={link}>Current datasets</a>
        <a href="#history" className={link}>Edition history</a>
        {shelves.map(s => <a key={s.id} href={"#" + s.id} className={link}>{s.title}</a>)}
      </nav>
      <section id="reports" className="scroll-mt-24 border-y border-star/60 bg-surface p-6 sm:p-9">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-accent-soft">Annual reports · 2026 edition</h2>
        <h3 className="mt-3 font-display text-3xl font-semibold sm:text-4xl"><Link href={annual} className="hover:underline">Texas Bitcoin by the Numbers →</Link></h3>
        <p className="mt-3 max-w-2xl text-muted">Trace the reserve estimate, compare 13 sites and read two AI leases. These files preserve the figures used in the December 12, 2026 edition.</p>
        <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
          <a className="rounded-lg bg-accent px-4 py-3 font-semibold text-[#1a1206]" href="/reports/2026/texas-bitcoin-2026.pdf" data-action="report_pdf_click" download>Download report (PDF) ↓</a>
          <a className={link} href="/reports/2026/sites.csv" download>Archived sites (CSV)</a>
          <a className={link} href="/reports/2026/reserve.json" download>Archived reserve (JSON)</a>
        </div>
      </section>
      <section id="data" className="scroll-mt-24 py-9">
        <h2 className={heading}>Current datasets</h2>
        <div className="mt-5 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {datasets.map(d => <article key={d.href} className="flex flex-col border-l-2 border-star/60 pl-5">
            <small className="text-muted">Updated <time dateTime={d.edition.metadata.updated}>{formatIsoDate(d.edition.metadata.updated)}</time></small>
            <h3 className="my-2 font-display text-2xl font-semibold"><Link href={d.href} className="hover:underline">{d.title} →</Link></h3>
            <p className="grow text-sm leading-relaxed text-muted">{d.summary}</p>
            <p className="mt-2 text-sm text-muted">{d.edition.review}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <a href={d.href + "#dataset-credit"} className={link}>Cite &amp; reuse</a>
              {d.edition === timeline ? <a href="/mining-ai-milestones#editions" className={link}>Edition history</a> : <a href={d.edition === mining ? "#history-mining" : "#history-reserve"} className={link}>Compare editions</a>}
              {d.files.map(([label, file, action]) => <a key={file} href={d.href + "/" + file} className={link} data-action={action} download>{label}</a>)}
            </div>
          </article>)}
        </div>
      </section>
      <EditionHistory />
      {shelves.map(s => <section id={s.id} key={s.id} className={section}>
        <h2 className={heading}>{s.title}</h2>
        <ul className="mt-4 grid gap-5 md:grid-cols-3">
          {s.items.map(([name, href, detail]) => <li key={href}>
            <Link href={href} className={link}>{name}</Link>
            <p className="mt-2 text-sm leading-relaxed text-muted">{detail}</p>
          </li>)}
        </ul>
      </section>)}
      <section className={section}>
        <h2 className={heading}>Citing this research</h2>
        <p className="my-4 max-w-2xl text-muted">Credit TexasBitcoin, link the specific report or dataset page and include its edition or update date. For changing records, include the date you downloaded the file and keep a copy.</p>
        <a className={link} href="/sources">Browse primary sources</a> · <a className={link} href="/rss.xml">Follow updates via RSS</a>
      </section>
    </div>
  );
}
