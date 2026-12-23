import Link from "next/link";
import { site } from "@/lib/site";
import { cardImages } from "@/lib/reference-cards";
import { citations } from "@/lib/citation";
import { jsonLd } from "@/lib/json-ld";
import snapshot from "../../../public/reports/2026/reserve.json";
import styles from "./report.module.css";

const slug = "texas-bitcoin-by-the-numbers-2026";
const url = site.url + "/" + slug;
const title = "Texas Bitcoin by the Numbers";
const description = "Reproduce the 2026 Texas Bitcoin reserve estimate and compare 13 mining and data center sites. Download the annual report and its source data.";
export const metadata = {
  title: title + " (2026)", description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", images: cardImages(slug) },
};
const answer = "Texas put $10 million into a bitcoin fund in 2025. At the December 11, 2026 close, the original investment would have been worth about $5.1 million to $5.4 million if the state kept all its shares. Across our 13 Texas sites, eight records describe AI projects or a shift toward AI.";
const sources = [
  { label: "Texas procurement record, p. 4", url: snapshot.estimate.deployment_url },
  { label: "Nasdaq daily price history", url: snapshot.estimate.history_url },
  { label: "Texas SB 21, §403.708", url: snapshot.reporting.source_url },
  { label: "Riot Platforms · Q3 2026", url: "https://www.sec.gov/Archives/edgar/data/1167419/000110465926122417/riot-20260930x10q.htm" },
  { label: "Galaxy Digital · Q3 2026", url: "https://www.sec.gov/Archives/edgar/data/1859392/000185939226000112/glxy-20260930.htm" },
];
const groups = [
  ["AI / data center", "Denton, Black Pearl, Helios, Beacon Point, Barber Lake"],
  ["Hybrid or converting", "Riot Rockdale, Riot Corsicana, MARA Granbury"],
  ["Bitcoin mining", "Bitdeer Rockdale, Cipher Odessa, Hut 8 King Mountain"],
  ["Announced", "MARA Matagorda"],
  ["Historical", "Layer1"],
];
const org = { "@type": "Organization", name: site.name, url: site.url };
const schema = {
  "@context": "https://schema.org", "@type": "Article",
  image: site.url + cardImages(slug)[0].url, headline: title,
  description: answer, mainEntityOfPage: url, author: org, publisher: org,
  datePublished: "2026-12-12", dateModified: "2026-12-12", citation: citations(sources),
  encoding: { "@type": "MediaObject", contentUrl: site.url + "/reports/2026/texas-bitcoin-2026.pdf", encodingFormat: "application/pdf" },
};

function Folio({ page }: { page: number }) {
  return <div className={styles.folio}><span>★ TexasBitcoin</span>2026 annual report · 0{page} / 03</div>;
}

function Sources({ start, end }: { start: number; end: number }) {
  return <div className={styles.links}>{sources.slice(start, end).map(s => <a href={s.url} key={s.url}>{s.label}</a>)}</div>;
}

export default function Report() {
  return (
    <article className={styles.report}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav className={styles.links} aria-label="Report downloads">
        <a download data-action="report_pdf_click" href="/reports/2026/texas-bitcoin-2026.pdf">Download 2026 report (PDF) ↓</a>
        <a href="#reserve">Reserve calculation</a>
        <a href="#sites">Site breakdown</a>
        <a href="#capacity">Capacity definitions</a>
        <a download href="/reports/2026/sites.csv">Site data (CSV)</a>
        <a download href="/reports/2026/reserve.json">Reserve data (JSON)</a>
      </nav>
      <section id="reserve">
        <Folio page={1} />
        <h1>{title}</h1>
        <small>Independent research · December 12, 2026</small>
        <p id="short-answer">{answer}</p>
        <h2>The reserve at the December 11 close</h2>
        <figure>
          <div className={styles.pair}>Reported purchase cost <b>$10 million</b></div>
          <div className={styles.track}><div style={{width:"100%"}} /></div>
          <div className={styles.pair}>Estimated market value <b>$5.10M–$5.42M</b></div>
          <div className={styles.track}><div style={{width:"51.05%"}} /><i style={{width:"3.13%"}} /></div>
          <figcaption>The gold segment spans the estimated range. The implied decline of 46% to 49% compares the original cost with a modeled position. It does not establish a realized loss.</figcaption>
        </figure>
        <h3>How to reproduce the estimate</h3>
        <p>Divide each $5 million purchase by that day’s high and low prices for the iShares Bitcoin Trust ETF (IBIT). Add the two share counts at each bound and multiply by the December 11 closing price of $26.28. The estimate excludes fees and assumes no sales or transfers.</p>
        <div className={styles.pair}>November 20, 2025 <b>$48.74–$51.97 per share</b></div>
        <div className={styles.pair}>December 15, 2025 <b>$48.28–$51.00 per share</b></div>
        <h3>What the first state report can tell us</h3>
        <p>The December 31, 2026 filing deadline comes after both trades. The required holdings snapshot dates to August 31, 2025, before either purchase. Check the sections on changes and administration for subsequent activity.</p>
        <Sources start={0} end={3} />
        <div className={styles.links}><a href={site.url + "/reports/2026/reserve.json"}>Download the calculation inputs</a><Link href={site.url + "/texas-strategic-bitcoin-reserve#reserve-calculator"}>Try the reserve calculator</Link></div>
      </section>
      <section id="sites">
        <Folio page={2} />
        <h2>How the 13 sites break down</h2>
        <p>In the December 12 map, five entries fall in the AI data center category. Three more combine mining with a shift toward other computing work. Together they account for eight of the 13 entries, or about 62% of this selection.</p>
        <figure>
          <h3>Number of sites by primary map category</h3>
          {groups.map(([label, names]) => {
            const count = names.split(", ").length;
            return <div className={styles.group} key={label}>
              <div className={styles.pair}>{label}<b>{count}</b></div>
              <div className={styles.track}><div style={{width: count * 20 + "%"}} /></div>
              <small>{names}</small>
            </div>;
          })}
          <figcaption>Each bar starts at zero. The longest bar represents five sites. Each entry appears once, including sites under development.</figcaption>
        </figure>
        <h3>Why the denominator matters</h3>
        <p>TexasBitcoin selected these sites for their public records and historical significance. The list includes purpose-built AI campuses and a former mine. The 62% share cannot tell us what fraction of Texas miners converted to AI, or what fraction of statewide electricity they use.</p>
        <p>Two operators in Rockdale illustrate the distinction. The map tracks Riot and Bitdeer separately. A lease at one facility does not change the classification of its neighbor.</p>
        <div className={styles.links}><a href={site.url + "/reports/2026/sites.csv"}>December site records and sources</a><Link href={site.url + "/bitcoin-mining-map-texas"}>Explore the live map</Link></div>
      </section>
      <section id="capacity">
        <Folio page={3} />
        <h2>Which megawatts count?</h2>
        <p>A contract describes what a customer has agreed to take. A grid approval describes what a site may draw. The distinction changes how to read two of the largest numbers in Texas company filings.</p>
        <h3>Rockdale · Riot Platforms</h3>
        <p>Riot’s August 2026 lease with Anthropic calls for 191 MW of critical IT load. In its third-quarter filing, Riot projected delivery in two stages. The second figure below is the balance of the contract.</p>
        <figure>
          <div className={styles.pair}>December 2027 target <b>96 MW</b></div>
          <div className={styles.pair}>June 2028 target <b>95 MW</b></div>
          <figcaption>These dates reflect the company’s expectations as of the filing. Neither tranche measures electricity consumed in 2026.</figcaption>
        </figure>
        <h3>Dickens County · Galaxy Digital</h3>
        <p>Galaxy reported 133 MW of critical IT load for CoreWeave in the first phase at Helios, using roughly 200 MW of gross capacity. The next two phases call for an additional 393 MW of IT load within 600 MW of gross capacity.</p>
        <figure>
          <div className={styles.pair}>Computer equipment · all three phases <b>526 MW</b></div>
          <div className={styles.track}><div style={{width:"65.75%"}} /></div>
          <div className={styles.pair}>Gross capacity · same phases <b>800 MW</b></div>
          <div className={styles.track}><div style={{width:"100%"}} /></div>
          <figcaption>The 526 MW fits inside the 800 MW. Adding them would double count the computers. To measure energy use, look for metered megawatt-hours over a stated period.</figcaption>
        </figure>
        <Sources start={3} end={5} />
        <h3>Suggested citation</h3>
        <p>TexasBitcoin. <em>Texas Bitcoin by the Numbers</em>, 2026 edition. December 12, 2026. Figures reflect records available through that date.</p>
        <a href={url}>texasbitcoin.com/{slug}</a>
      </section>
    </article>
  );
}
