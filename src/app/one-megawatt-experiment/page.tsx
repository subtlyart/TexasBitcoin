import { MegawattExperiment } from "@/components/megawatt-experiment";
import { MINER_PRESETS } from "@/lib/mining-calculator";
import { citations } from "@/lib/citation";
import { jsonLd } from "@/lib/json-ld";
import { site } from "@/lib/site";

const title = "The One Megawatt Experiment";
const url = site.url + "/one-megawatt-experiment";
const description = "Can a Bitcoin mine get faster while using fewer machines? Give two fleets one megawatt each. At published ratings with no extra cooling load, 329 Antminer S19 XPs produce 46.389 PH/s. Just 274 S21 XPs reach 73.98 PH/s. That’s 59.5% more rated computing power with 55 fewer machines.";
export const metadata = {
  title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" },
};
const org = { "@type": "Organization", name: site.name, url: site.url };
const sources = MINER_PRESETS.map(m => ({ label: m.name + " · " + m.basis, url: m.source }));
const schema = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  mainEntityOfPage: url, author: org, publisher: org, citation: citations(sources),
  datePublished: "2026-12-31", dateModified: "2026-12-31",
};
const link = "text-accent-soft underline underline-offset-4";

export default function ExperimentPage() {
  return <article className="mx-auto max-w-5xl px-5 py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <a className={link} href="/research#tools">← Mining and grid tools</a>
    <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-star">Texas mining · Published <time dateTime="2026-12-31">December 31, 2026</time></p>
    <h1 className="my-4 font-display text-5xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
    <p id="short-answer" className="max-w-3xl text-lg leading-relaxed">{description}</p>
    <MegawattExperiment />
    <section className="max-w-3xl space-y-4 leading-relaxed">
      <h2 className="font-display text-3xl">Why leave 55 spaces empty?</h2>
      <p>One S21 XP draws more power than one S19 XP, so fewer fit under the cap. Each one makes 270 trillion hash attempts per second instead of 141 trillion. Divide watts by that rate in TH/s and the difference becomes clear. The newer machine needs 13.5 joules per terahash, down from 21.5.</p>
      <p>At full speed, 274 × 3,645 W uses 998,730 W. One more machine would take the floor to 1,002,375 W. The spare 1,270 W explains why the two bills differ slightly even with the same limit.</p>
      <h2 className="pt-4 font-display text-2xl">How the model works</h2>
      <p>Reserve a share of 1,000,000 watts for cooling and support. Divide what remains by rated machine watts and round down. The model scales support power with the active load. It assumes no idle draw. A 10% share means 90% of the site’s power runs miners.</p>
      <p>Operating hours equal the hours left after curtailment multiplied by uptime. Average hashrate is rated output times operating hours divided by 24. One PH/s equals 1,000 TH/s. Daily electricity cost equals site kilowatts times operating hours times the dollar rate per kWh.</p>
      <p>These are illustrative energy costs. Actual machines vary, and the estimate excludes demand charges, curtailment credits, equipment purchases and mining revenue. The floor tiles show counts only. Cooling systems, rack space and electrical margins vary by installation.</p>
      <p><a className={link} href="/bitcoin-mining-calculator-texas">Estimate mining revenue and break-even power prices →</a></p>
      <h2 className="pt-4 font-display text-2xl">Manufacturer specifications</h2>
      <p>Reviewed December 31, 2026. Both tools use the same seven presets. The Canaan example uses the documented 221T variant. The MicroBT power estimate uses its advertised maximum hashrate and efficiency.</p>
      <ul className="divide-y divide-border text-sm">{sources.map(s => <li key={s.url} className="py-3"><a className={link} href={s.url}>{s.label}</a></li>)}</ul>
    </section>
  </article>;
}
