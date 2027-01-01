import { helios } from "@/lib/mine-transitions";
import revisionTwo from "../../../public/history/milestones-2026-12-31-v2.json";
import firstEdition from "../../../public/history/milestones-2026-12-31.json";
import { changesBetween } from "@/lib/milestone-history";
import { DatasetCredit } from "@/components/dataset-credit";
import { timeline } from "@/lib/datasets";
import { jsonLd } from "@/lib/json-ld";
import { dataset, rows, description } from "@/lib/milestone-data";
import { formatIsoDate } from "@/lib/money-law";

const { title, url, updated } = dataset;
// Keep snapshots oldest first. Add the JSON import and both archived formats for each edition.
const editions = [{ ...firstEdition, version: firstEdition.updated }, revisionTwo];
const path = "/mining-ai-milestones";
const link = "text-accent-soft underline underline-offset-4 hover:text-foreground";
const map = "/bitcoin-mining-map-texas";
const schema = {
  "@context": "https://schema.org", "@type": "Dataset", ...timeline.schema,
  description, version: dataset.version, datePublished: "2026-12-31", isAccessibleForFree: true,
  keywords: ["Bitcoin mining", "Texas", "AI data centers", "critical IT load"],
  distribution: [
    { "@type": "DataDownload", contentUrl: url + "/milestones.json", encodingFormat: "application/json" },
    { "@type": "DataDownload", contentUrl: url + "/milestones.csv", encodingFormat: "text/csv" },
  ],
};

export const metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
};

export default function MilestoneDataset() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <a href="/research#data" className={"text-sm " + link}>← Research library</a>
      <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-star">Dataset · Updated <time dateTime={updated}>{formatIsoDate(updated)}</time></p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
      <div className="my-6 flex flex-wrap items-center gap-4 text-sm">
        <a download data-action="milestones_csv_click" className="rounded-lg bg-accent px-4 py-3 font-semibold text-[#1a1206]" href={path + "/milestones.csv"}>Download CSV ↓</a>
        <a download data-action="milestones_json_click" className={link} href={path + "/milestones.json"}>Download JSON</a>
        <a className={link} href={map + "?scope=all#conversion-timeline"}>Filter the timeline</a>
        <a className={link} href="/texas-ai-delivery-calendar">Delivery calendar</a>
        <a className={link} href="#editions">Edition history</a>
      </div>
      <DatasetCredit {...timeline.metadata} review={timeline.review} />
      <section className="mt-8 border-t border-border py-6">
        <h2 className="font-display text-3xl font-semibold">Reading the records</h2>
        <p className="mt-3 max-w-3xl leading-relaxed">At Helios, <a className={link} href="#txm-003">133 MW contracted</a> in March 2025 and <a className={link} href="#txm-006">the July 2026 announcement of delivery</a> describe the same phase. Galaxy had all {helios.load} in service <a className={link} href={helios.filing.url}>{helios.service}</a>. Adding those rows would double the capacity.</p>
        <p className="mt-3"><a className={link} href="/the-megawatt-gap">The Megawatt Gap · Compare commitments with delivery</a></p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">Cite an event by its ID and edition. Join the site_id field to id in the <a className={link} href={map + "/sites.json"}>facility dataset</a>. Use precision to distinguish years, months and days. Within a year, entries without a month appear first. Their exact order is unknown.</p>
      </section>
      <nav aria-label="Milestone years" className="flex flex-wrap gap-x-5 border-y border-border">
        {[...new Set(rows.map(r => r.date.slice(0, 4)))].map(year => <a key={year} className={"py-3 " + link} href={"#year-" + year}>{year}</a>)}
      </nav>
      {rows.map((row, i) => {
        const year = row.date.slice(0, 4);
        return <div key={row.id}>
          {rows[i - 1]?.date.slice(0, 4) !== year && <h2 id={"year-" + year} className="mt-8 scroll-mt-24 font-display text-3xl font-semibold text-star">{year}</h2>}
          <article id={row.id} className="grid scroll-mt-24 gap-2 border-b border-border py-5 target:bg-surface sm:grid-cols-[8rem_1fr_2fr] sm:gap-5">
            <div className="flex gap-3 text-sm tabular-nums sm:flex-col sm:gap-1">
              <time dateTime={row.date}>{row.date}</time>
              <a href={"#" + row.id} className={link} aria-label={"Permanent link for " + row.id}>{row.id}</a>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold"><a className="hover:underline" href={map + "?compare=" + row.site_id + "#conversion-timeline"}>{row.facility}</a></h3>
              <p className="text-sm text-muted">{row.stage}</p>
            </div>
            <div><p>{row.milestone}</p>{row.id === "txm-013" && <a className={"mt-2 block text-sm " + link} href="/texas-ai-delivery-calendar#corsicana-first">Compare both Corsicana forecasts →</a>}<a className={"mt-2 block text-sm [overflow-wrap:anywhere] " + link} href={row.source_url}>{row.source}</a></div>
          </article>
        </div>;
      })}
      <section id="editions" className="mt-10 scroll-mt-24">
        <h2 className="font-display text-3xl font-semibold">Edition history</h2>
        {editions.map((edition, index) => {
          const changes = index ? changesBetween(editions[index - 1].milestones, edition.milestones) : [];
          const prefix = "/history/milestones-" + edition.version;
          return <article className="mt-5" key={edition.version} id={"edition-" + edition.version}>
            <h3 className="font-semibold">{formatIsoDate(edition.updated)} · {index ? "Revision " + (index + 1) : "First edition"}</h3>
            <p className="mt-2 max-w-3xl text-muted">{edition.milestones.length} milestones from {new Set(edition.milestones.map(m => m.site_id)).size} facilities.
              {index === 1 && " This revision records both Corsicana schedules. The second disclosure covers the same lease."}
              {!index && " This baseline preserves the corrected Helios chronology from the map, separating the March 2025 lease from the April option."}</p>
            {index > 0 && <details className="mt-2">
              <summary className="cursor-pointer">{changes.length} changes since the previous edition</summary>
              {changes.map(change => <p className="mt-3 [overflow-wrap:anywhere]" key={change.id + change.field}>
                <strong>{change.id} · {change.field}</strong> {change.from && <del>{change.from}</del>} {change.to && <ins>{change.to}</ins>}
              </p>)}
            </details>}
            <div className="mt-3 flex flex-wrap gap-5 text-sm">
              <a className={link} download href={prefix + ".csv"}>Archived CSV</a>
              <a className={link} download href={prefix + ".json"}>Archived JSON</a>
            </div>
          </article>;
        })}
      </section>
    </div>
  );
}
