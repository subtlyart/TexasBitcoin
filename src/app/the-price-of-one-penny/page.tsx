import { PennyExperiment } from "@/components/penny-experiment";
import { citations } from "@/lib/citation";
import { jsonLd } from "@/lib/json-ld";
import { CALC_SOURCES, NETWORK_AS_OF } from "@/lib/mining-calculator";
import { pennyRoute } from "@/lib/penny";
import { site } from "@/lib/site";

const title = "The Price of One Penny";
const url = site.url + pennyRoute;
const description = "How much can a penny change the economics of Bitcoin mining? For a 245-machine fleet using 17,943.8 kWh per day, a one-cent increase per kilowatt-hour adds $179.44 to the daily bill. At the example Bitcoin price, that turns a $133.09 operating surplus into a $46.35 loss.";
export const metadata = {
  title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" },
};
const org = { "@type": "Organization", name: site.name, url: site.url };
const sources = CALC_SOURCES.filter(s => [2, 4, 7, 8].includes(s.id));
const schema = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  mainEntityOfPage: url, author: org, publisher: org, citation: citations(sources),
  datePublished: "2026-12-31", dateModified: "2026-12-31",
};
const link = "text-accent-soft underline underline-offset-4";

export default function PennyPage() {
  return <article className="mx-auto max-w-3xl px-5 py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <a className={link} href="/research#tools">← Mining and grid tools</a>
    <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-star">Texas mining · Published <time dateTime="2026-12-31">December 31, 2026</time></p>
    <h1 className="my-4 font-display text-5xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
    <p id="short-answer" className="text-lg leading-relaxed">{description}</p>
    <p className="mt-4 leading-relaxed">In the starting example, power goes from 5¢ to 6¢ per kWh. The machines run for the same 18 hours and earn the same amount of bitcoin. Only the bill changes. Try the increase below or bring your own fleet from the <a className={link} href="/bitcoin-mining-calculator-texas#scenario">mining calculator</a>.</p>
    <PennyExperiment />
    <section className="space-y-4 leading-relaxed">
      <h2 className="font-display text-2xl">Why the line slopes down</h2>
      <p>Daily operating result equals expected block subsidy revenue after pool fees minus site electricity costs. Divide that revenue by daily kWh to find the break-even price. At twice the energy use, a penny moves the daily result twice as far.</p>
      <p>At 5¢, pausing the example fleet for one additional hour saves electricity but gives up more in expected revenue. At 6¢, those same machines cost more to run than they earn. A credit can change the comparison again.</p>
      <h2 className="font-display text-2xl">Starting assumptions and sources</h2>
      <p>The <a className={link} href="/one-megawatt-experiment?machine=a15pro&rate=5&overhead=10&uptime=90&curtailment=4">one-megawatt example</a> uses Canaan A15Pro 221T machines, 10% site overhead, 90% uptime outside four curtailed hours and a 1% pool fee.</p>
      <p>Network inputs from {NETWORK_AS_OF} use $44,990 per BTC, 790 EH/s, 144 blocks per day and a 3.125 BTC subsidy. Shared scenarios can replace these inputs. The illustration holds difficulty and output per running hour constant. It excludes transaction fees, idle power, demand charges, hardware purchases, repairs, hosting, financing and taxes.</p>
      <ul className="divide-y divide-border text-sm">{sources.map(s => <li key={s.url} className="py-3"><a className={link} href={s.url}>{s.label}</a></li>)}</ul>
    </section>
  </article>;
}
