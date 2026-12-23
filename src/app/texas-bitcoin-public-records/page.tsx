import Tracker from "./Tracker";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { cardImages } from "@/lib/reference-cards";
import { jsonLd } from "@/lib/json-ld";
import { sources, stories } from "./records.json";

const title = "Texas Bitcoin in the public record";
const slug = "texas-bitcoin-public-records";
const url = site.url + "/" + slug;
const description = "Check Texas Bitcoin reserve records, compare county tax incentives for Riot’s mining sites and download the evidence behind five investigations.";
export const metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", images: cardImages(slug) },
};
const answer = "A gold bar, a fund share and a promised job each leave a different paper trail. These five investigations follow the records behind Texas’s bitcoin policy, from the state vault to a Navarro County tax agreement and the gas meters that could test a mining company’s environmental claims.";
const org = { "@type": "Organization", name: site.name, url: site.url };
const schema = {
  "@context": "https://schema.org", "@type": "Article",
  image: site.url + cardImages(slug)[0].url, headline: title, description: answer,
  author: org, publisher: org, datePublished: "2026-12-13", dateModified: "2026-12-23",
  mainEntityOfPage: url, citation: citations(sources),
};
const link = "text-accent-soft underline underline-offset-4 hover:text-foreground";

export default function Records() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Link className={link} href="/research">← Research Library</Link>
      <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight">{title}</h1>
      <p id="short-answer" className="my-5 text-lg leading-relaxed">{answer}</p>
      <p className="text-sm text-muted">By TexasBitcoin · Published December 13, 2026 · Updated December 23, 2026</p>
      <nav aria-label="Investigations" className="my-6 flex flex-wrap gap-4 text-sm">
        <a href="#tracker" className={link}>County tax comparison</a>
        {stories.map(s => <a key={s.id} href={"#" + s.id} className={link}>{s.topic}</a>)}
      </nav>
      <aside className="mb-8 border-l-2 border-accent bg-surface p-5">
        <h2 className="mb-2 font-display text-xl font-semibold">How to check a county jobs claim</h2>
        <p className="mb-3 text-sm leading-relaxed">
          Start with the hiring deadline in the county agreement. Compare the required
          full-time positions with the operator’s certified count for that site and year.
          The <a href="#tracker" className={link}>Navarro and Milam County records</a> show
          which figures still need verification.
        </p>
        <a download href="/reports/2026/public-records.csv" className={link}>Download the evidence ledger (CSV)</a>
        <p className="mt-2 text-sm text-muted">Ten entries with source links. Blank amounts indicate missing evidence. Targets and prospective ranges are labeled separately.</p>
      </aside>
      {stories.map((s, index) => (
        <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-border py-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-soft">0{index + 1} · {s.topic}</p>
          {s.id === "taxpayer" && <Tracker />}
          <h2 className="my-4 font-display text-3xl font-semibold">{s.title}</h2>
          {s.paragraphs.map(p => <p className="mb-4 leading-relaxed" key={p}>{p}</p>)}
          <ul className="my-5 space-y-2 text-sm text-muted">
            {s.refs.map(n => <li key={n}><a className="underline underline-offset-4" href={sources[n].url}>{sources[n].label}</a></li>)}
          </ul>
          <Link className={link} href={s.href}>{s.link} →</Link>
        </section>
      ))}
    </article>
  );
}
