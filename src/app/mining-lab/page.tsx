import { MiningLab } from "@/components/mining-lab";
import { citations } from "@/lib/citation";
import { jsonLd } from "@/lib/json-ld";
import { CALC_SOURCES } from "@/lib/mining-calculator";
import { labRoute } from "@/lib/mining-lab";
import { site } from "@/lib/site";

const title = "Texas Bitcoin Mining Lab";
const url = site.url + labRoute;
const description = "How does a megawatt become bitcoin? Follow the machines, build a fleet and see how much electricity it takes to earn a share of the block subsidy. Then try three challenges. Double the hashrate, find the break-even electricity price and decide when to switch off.";
export const metadata = {
  title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" },
};
const sources = CALC_SOURCES.filter(s => s.id !== 6 && s.id !== 7);
const org = { "@type": "Organization", name: site.name, url: site.url };
const schema = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  mainEntityOfPage: url, author: org, publisher: org, citation: citations(sources),
  datePublished: "2026-12-31", dateModified: "2026-12-31",
};

export default function LabPage() {
  return <article className="mx-auto max-w-5xl px-5 py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <a className="text-accent-soft underline" href="/research#tools">← Mining and grid tools</a>
    <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-star">Four experiences · Published <time dateTime="2026-12-31">December 31, 2026</time></p>
    <h1 className="my-4 font-display text-5xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
    <p id="short-answer" className="max-w-3xl text-lg leading-relaxed">{description}</p>
    <MiningLab />
    <section className="max-w-3xl space-y-4 leading-relaxed">
      <h2 className="font-display text-2xl">From the meter to a block</h2>
      <p>Multiply the machine count by hashes per second, then adjust for running hours. Divide by the network’s hashrate to estimate the fleet’s share of daily block subsidies. PH/s means a quadrillion hash attempts per second. Actual rewards vary.</p>
      <p>Site power includes cooling. An extra pause reduces available hours before uptime applies. Electricity costs scale with running time. The model excludes idle power, transaction fees, repairs, hardware purchases and demand charges.</p>
      <h2 className="font-display text-2xl">Hardware and network sources</h2>
      <ul className="divide-y divide-border text-sm">{sources.map(s => <li key={s.id} className="py-3"><a className="text-accent-soft underline" href={s.url}>{s.label}</a></li>)}</ul>
    </section>
  </article>;
}
