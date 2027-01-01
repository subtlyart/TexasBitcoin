import { MineComparison } from "@/components/mine-comparison";
import { citations } from "@/lib/citation";
import { jsonLd } from "@/lib/json-ld";
import { mineSources } from "@/lib/mine-transitions";
import { site } from "@/lib/site";

const title = "The Disappearing Bitcoin Mine";
const url = site.url + "/the-disappearing-bitcoin-mine";
const description = "When a Texas Bitcoin mine becomes an AI data center, where does its hashrate go? Argo moved machines out of Helios. Cipher sold some of the rigs at Black Pearl. Riot kept mining at Rockdale. A lease tells us who gets the power. The machines have a separate history.";
export const metadata = {
  title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" },
};
const org = { "@type": "Organization", name: site.name, url: site.url };
const schema = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  mainEntityOfPage: url, author: org, publisher: org, citation: citations(mineSources),
  datePublished: "2026-12-31", dateModified: "2026-12-31",
};
const link = "text-accent-soft underline underline-offset-4";
function Ref({ n }: { n: number }) {
  return <sup><a className={link} href={"#source-" + n} aria-label={"Source " + n}>[{n}]</a></sup>;
}

export default function MineStory() {
  return <article className="mx-auto max-w-6xl px-5 py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <div className="mx-auto max-w-3xl">
      <a className={link} href="/research#tools">← Mining and grid tools</a>
      <p className="mt-9 text-xs font-semibold uppercase tracking-widest text-star">Texas field notes · Published <time dateTime="2026-12-31">December 31, 2026</time></p>
      <h1 className="my-5 font-display text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">{title}</h1>
      <p id="short-answer" className="text-xl leading-relaxed">{description}</p>
      <div className="mt-8 space-y-4 text-lg leading-relaxed">
        <p>In January 2025, the first clue to the fate of a West Texas Bitcoin mine was a change in cooling. Workers were preparing machines that had run submerged in liquid to run in air. Argo had arranged for a host in Memphis to take 5,293 of them.<Ref n={2} /></p>
        <p>The mine had changed hands two years earlier. When Argo sold Helios to Galaxy, it kept the machines and became a customer in the building it used to own. For the next two years, a reader following property sales alone would have lost sight of 23,619 miners that stayed right where they were.<Ref n={1} /></p>
        <p>By April 2025, Argo reported that deployment at new sites was underway. It also reported machine sales. An agreement gives us a destination. A shipment tells us a machine moved. To say how much Bitcoin mining resumed, we would need operating figures at the other end.<Ref n={3} /></p>
      </div>
    </div>
    <MineComparison />
    <div className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed">
      <h2 className="font-display text-3xl">Where did the hashrate go?</h2>
      <p>Try following a single rig through Black Pearl. Cipher’s 2025 presentation says some of the equipment it deployed there had already worked at Odessa. By February 2026, Black Pearl had stopped mining. Cipher’s next clue sits in a balance sheet note about shares it received from Canaan. Part of the payment covered mining rigs at Black Pearl.<Ref n={6} /><Ref n={7} /></p>
      <p>Could one of the Odessa machines have made both trips? The filings don’t identify individual rigs. We can trace a sale and still lose track of the machine.</p>
      <aside className="border-l-2 border-star py-2 pl-5">
        <h3 className="font-display text-2xl">What would prove retirement?</h3>
        <p className="mt-2 text-base">Look for a record that the operator scrapped or permanently withdrew the machines. A new owner can switch a purchased rig back on. A warehouse can hold it idle. The sources here establish no permanent retirement count for these three fleets.</p>
      </aside>
      <p>Rockdale offers a way to check the story against work actually performed. Riot reported an average of 13.2 EH/s there in the third quarter of 2026, down from 14.1 EH/s a year earlier. For the same quarter, Riot reported 15.4 EH/s of deployed capacity at quarter end. The distinction matters. A machine can be installed and still spend part of the summer switched off.<Ref n={8} /></p>
      <p>Take the mining pin off a Texas map and one question remains. Did the machine stop hashing, or did somebody plug it in somewhere else? A map can show us where to start looking. Only the next operator can tell us what happened when the power came back on.</p>
      <p><a className={link} href="/one-megawatt-experiment">Can fewer machines produce more hashrate? Try the One Megawatt Experiment →</a></p>
      <p className="pt-3"><a className={link} href="/the-megawatt-gap">Follow the power in The Megawatt Gap →</a></p>
      <h2 className="border-t border-border pt-6 font-display text-2xl">Sources and limits</h2>
      <p className="text-sm">These three cases follow selected company disclosures through December 31, 2026. They cannot establish a net change in Texas or global hashrate. No calculation here converts a data center lease into lost Bitcoin production.</p>
      <ol className="divide-y divide-border text-sm">{mineSources.map((source, i) =>
        <li key={source.url} id={"source-" + (i+1)} className="scroll-mt-24 py-3 target:bg-surface">
          [{i+1}] <a className={link} href={source.url}>{source.label}</a>
        </li>)}</ol>
    </div>
  </article>;
}
