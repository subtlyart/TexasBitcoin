import { rows } from "@/lib/milestone-data";
import { MegawattTracker } from "@/components/megawatt-tracker";
import { citations } from "@/lib/citation";
import { jsonLd } from "@/lib/json-ld";
import { projects, delivery } from "@/lib/megawatt-gap";
import { site } from "@/lib/site";

const title = "The Megawatt Gap";
const url = site.url + "/the-megawatt-gap";
const description = "How much Texas AI capacity has reached a tenant? Galaxy reported delivery of 133 MW against 526 MW contracted at Helios. Riot published a schedule for powered land at Corsicana. Cipher reported a readiness notice at Barber Lake. Only the Helios disclosures support a delivery percentage in this three-site comparison.";
export const metadata = {
  title: title + " | Texas AI capacity contracted and delivered", description,
  alternates: { canonical: url }, openGraph: { title, url, description, type: "article" },
};
const sources = [
  { label: "Galaxy · Phase I delivery and three-phase commitment · July 2026", url: "https://www.galaxy.com/newsroom/galaxy-completes-phase-i-of-its-helios-data-center-campus" },
  { label: "Galaxy · Q3 results and Phase II schedule · October 27, 2026", url: "https://investor.galaxy.com/news-releases/news-release-details/galaxy-announces-third-quarter-2026-financial-results" },
  { label: "Riot · Q3 Form 10-Q, Corsicana lease · November 4, 2026", url: "https://www.sec.gov/Archives/edgar/data/1167419/000110465926122417/riot-20260930x10q.htm" },
  { label: "Riot · Q3 results, powered pad schedule · November 4, 2026", url: "https://www.riotplatforms.com/riot-platforms-reports-third-quarter-2026-financial-results-and-strategic-highlights/" },
  { label: "Cipher · Initial Fluidstack agreement · September 25, 2025", url: "https://investors.cipherdigital.com/news-releases/news-release-details/cipher-mining-signs-168-mw-10-year-ai-hosting-agreement" },
  { label: "Cipher · Barber Lake expansion · November 20, 2025 (PDF)", url: "https://investors.cipherdigital.com/node/10866/pdf" },
  { label: "Cipher · Amended delivery schedule · September 25, 2026", url: "https://investors.cipherdigital.com/news-releases/news-release-details/cipher-digital-expands-barber-lake-lease-term-20-years/" },
  { label: "Cipher · Q3 earnings call, readiness notice · November 2, 2026 (transcript)", url: "https://stockanalysis.com/stocks/cifr/transcripts/723634-q3-2026/" },
];
const org = { "@type": "Organization", name: site.name, url: site.url };
const schema = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  mainEntityOfPage: url, author: org, publisher: org, citation: citations(sources),
  datePublished: "2026-12-31", dateModified: "2026-12-31",
};
const link = "text-accent-soft underline underline-offset-4 hover:text-foreground";
const gap = delivery(projects[0])!;
const studies = [
  {
    headline: "One phase, two power figures",
    copy: "Galaxy reported that CoreWeave received the first 133 MW of computing capacity by the end of June. The July announcement put gross power for that same phase at about 200 MW. Both figures describe one handover. Across three phases the leases cover 526 MW of IT capacity within 800 MW of gross power.",
    detail: "133 ÷ 526 ≈ " + gap.percent + "% delivered. The remaining " + gap.remaining + " MW covers Phases II and III. The denominator excludes the separate Helios II campus.",
    watch: "Galaxy reported Phase II under construction in October and expected the first halls in Q2 2027. Look for a handover that names the phase and the additional IT load.",
  },
  {
    headline: "What exactly does Riot hand over?",
    copy: "Under the 910 MW lease, Riot supplies powered pads and electrical infrastructure. The tenant installs and operates the computing equipment. The 400 MW developed for Bitcoin mining describes an earlier use of the site. It cannot be added to the lease.",
    detail: "Two schedules appear in Riot’s November 4 disclosures. The 10-Q says phased delivery starts in June 2027. The results release lists 400 MW in September 2027, 200 MW in January 2028 and 310 MW in July 2028. The first date remains unresolved.",
    watch: "Look for a revised schedule and a dated pad handover. Track tenant commissioning separately. Rent can be owed regardless of utilization.",
  },
  {
    headline: "A notice arrives before the evidence of delivery",
    copy: "Cipher announced 168 MW of critical IT capacity for Fluidstack and later added 39 MW. Together those agreements describe 207 MW of IT capacity on a 300 MW gross site. On November 2, Cipher’s CEO reported sending a ready-for-service notice for the first 51 MW.",
    detail: "The 51 MW figure describes readiness. The cited notice alone cannot establish how many megawatts the tenant accepted. Dividing it by the site’s 300 MW would also mix two different kinds of capacity.",
    watch: "The amended schedule spans Q4 2026 through Q1 2027. Look for a hall-specific delivery or rent commencement and the corresponding IT capacity.",
  },
];

export default function MegawattGap() {
  return <article className="mx-auto max-w-4xl px-5 py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <a className={"text-sm " + link} href="/research#tools">← Mining and grid tools</a>
    <header className="mt-7 border-t border-star/60 pt-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-star">Texas infrastructure · <time dateTime="2026-12-31">December 31, 2026</time></p>
      <h1 className="my-4 font-display text-5xl font-semibold tracking-tight sm:text-7xl">{title}</h1>
      <p id="short-answer" className="max-w-3xl text-lg leading-relaxed">{description}</p>
    </header>
    <p className="mt-4"><a className={link} href="/texas-ai-delivery-calendar">Track the quarterly delivery calendar through 2028 →</a></p>
    <MegawattTracker />
    <p className="mb-8 text-sm leading-relaxed text-muted">A megawatt measures power. Gross capacity includes cooling and other equipment. Critical IT capacity covers the computers. The tracker compares public disclosures for three projects and makes no statewide estimate.</p>
    {projects.map((project, i) => {
      const study = studies[i];
      const siteId = rows.find(row => row.id === project.event)!.site_id;
      const events = rows.filter(row => row.site_id === siteId);
      return <section id={project.id} key={project.id} className="scroll-mt-24 border-t border-border py-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-star">0{i + 1} · {project.name}</p>
        <h2 className="my-3 font-display text-3xl font-semibold">{study.headline}</h2>
        <p className="leading-relaxed">{study.copy}</p>
        <p className="mt-4 leading-relaxed">{study.detail}</p>
        <aside className="my-5 border-l-2 border-accent pl-4 text-sm leading-relaxed"><strong>What to watch. </strong>{study.watch}</aside>
        <details className="my-4 rounded-lg border border-border px-4 text-sm">
          <summary className="cursor-pointer py-3 font-semibold">Project history · {events.length} milestones</summary>
          <ol className="divide-y divide-border">{events.map(row =>
            <li className="grid gap-2 py-3 sm:grid-cols-[8rem_1fr]" key={row.id}>
              <a className={link} href={"/mining-ai-milestones#" + row.id}><time dateTime={row.date}>{row.date}</time></a>
              <span><strong>{row.stage} · </strong>{row.milestone} <a className={link} href={row.source_url}>Source</a></span>
            </li>
          )}</ol>
        </details>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <a className={link} href={"/mining-ai-milestones#" + project.event}>View milestone {project.event}</a>
          {project.refs.map(n => <a key={n} className={link} href={"#evidence-" + n}>[{n}]</a>)}
        </div>
      </section>;
    })}
    <section className="border-t border-border py-7">
      <p className="mb-6"><a className={link} href="/the-disappearing-bitcoin-mine">Where did the mining machines go? Read The Disappearing Bitcoin Mine →</a></p>
      <h2 className="font-display text-2xl font-semibold">Evidence and limits</h2>
      <p className="my-3 text-sm leading-relaxed text-muted">This dated comparison uses the disclosures below. It counts delivered IT megawatts only when the operator reports handover against a matching commitment. Forecasts stay separate. The figures cannot establish current electricity demand or the number of machines running.</p>
      <ol className="divide-y divide-border text-sm">{sources.map((source, i) =>
        <li key={source.url} id={"evidence-" + (i + 1)} className="scroll-mt-24 py-3 target:bg-surface">
          [{i + 1}] <a className={link} href={source.url}>{source.label}</a>
        </li>)}</ol>
      <a className={"mt-6 inline-block " + link} href="/bitcoin-mining-map-texas?compare=galaxy-helios,riot-corsicana,cipher-barber-lake#conversion-timeline">Compare all three project histories →</a>
    </section>
  </article>;
}
