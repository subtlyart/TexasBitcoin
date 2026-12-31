import { ForecastComparison } from "@/components/forecast-comparison";
import june from "../../../public/history/forecast-2026-06-30.json";
import september from "../../../public/history/forecast-2026-09-30.json";
import december from "../../../public/history/forecast-2026-12-31.json";
import { jsonLd } from "@/lib/json-ld";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { formatIsoDate } from "@/lib/money-law";

const editions = [june, september, december];
const reviewDate = december.compiled;
const sources = editions.flatMap(e => [...e.notes.map(n => n.source), ...e.records.flatMap(r => r.sources)]);
const title = "The Forecast Ledger";
const url = site.url + "/forecast-ledger";
const description = "What did Texas AI infrastructure operators promise, and what did they deliver? Compare dated forecasts from Galaxy, Cipher and Riot with later disclosures. Each quarterly view preserves the evidence available at the cutoff so you can distinguish a revised deadline from a confirmed handover or a newly reported lease.";
export const metadata = {
  title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" },
};
const org = { "@type": "Organization", name: site.name, url: site.url };
const schema = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  mainEntityOfPage: url, author: org, publisher: org, citation: citations(Array.from(new Map(sources.map(s => [s.url, s])).values())),
  datePublished: "2026-12-31", dateModified: reviewDate,
};

export default function LedgerPage() {
  return <article className="delivery-page mx-auto max-w-4xl px-5 py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <a className="no-print text-sm text-accent-soft underline" href="/research#tools">← Mining and grid tools</a>
    <header className="mt-7 border-t border-star/60 pt-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-star">Texas AI infrastructure · Compiled · As of <time dateTime={reviewDate}>{formatIsoDate(reviewDate)}</time></p>
      <h1 className="my-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      <p id="short-answer" className="text-lg leading-relaxed">{description}</p>
    </header>
    <p className="no-print mt-4 text-sm leading-relaxed">December is the first published edition. We reconstructed June and September from selected disclosures public by each quarter end. A completed handover can appear a quarter later if the company announced it after the cutoff.</p>
    <nav aria-label="Dated editions" className="no-print mt-5 flex flex-wrap gap-4 text-accent-soft underline">
      {editions.map(e => <a key={e.date} href={"#edition-" + e.date}>{formatIsoDate(e.date)}</a>)}
    </nav>
    <ForecastComparison editions={editions} />
    <div className="no-print">
    <h2 className="font-display text-3xl">Dated editions</h2>
    <p className="mt-2">Each edition has a permanent link and a downloadable record of its sources. For current schedules, open the <a className="text-accent-soft underline" href="/texas-ai-delivery-calendar">delivery calendar</a>.</p>
    {editions.slice().reverse().map(e => <section key={e.date} id={"edition-" + e.date} className="mt-10 scroll-mt-24 border-t border-star pt-5">
      <p className="text-sm text-star">{e.edition} · {e.records.length} {e.records.length === 1 ? "milestone" : "milestones"}</p>
      <h3 className="my-3 font-display text-3xl"><a href={"#edition-" + e.date}>{formatIsoDate(e.date)}</a></h3>
      <p className="mb-3 text-lg">{e.summary}</p>
      <a className="text-sm text-accent-soft underline" href={"/history/forecast-" + e.date + ".json"} download>Download edition (JSON)</a>
      {e.notes.map(n => <p key={n.site} className="my-4 text-sm">{n.text} <a className="text-accent-soft underline" href={n.source.url}>{n.source.label}</a></p>)}
      {e.records.map(r => <div key={r.id} id={e.date + "-" + r.id} className="scroll-mt-24 border-t border-border py-5 text-sm leading-relaxed">
        <h4 className="font-semibold"><a href={"#" + e.date + "-" + r.id}>{r.operator} · {r.title}</a></h4>
        <p className="my-1 text-star">{r.status} · {r.original}{r.original !== r.latest && (r.id === "corsicana-first" ? " / " : " → ") + r.latest}</p>
        <p>{r.result}</p>
        {r.sources.map(s => <a key={s.url} className="mt-2 block text-accent-soft underline" href={s.url}>{s.label}</a>)}
      </div>)}
    </section>)}
    </div>
  </article>;
}
