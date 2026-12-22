import Link from "next/link";
import brief from "@/data/briefs.json";

const editionDate = new Intl.DateTimeFormat("en-US", {
  month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
}).format(new Date(brief.as_of));

export function BitcoinBrief() {
  return (
    <section id="texas-bitcoin-brief" aria-labelledby="brief-heading" className="scroll-mt-20 border-b border-border py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-star/60 pb-3">
        <h2 id="brief-heading" className="font-display text-3xl font-semibold">Texas Bitcoin Brief</h2>
        <time dateTime={brief.as_of} className="text-sm text-muted">{editionDate}</time>
      </div>
      <div className="grid gap-6 pt-5 sm:grid-cols-2 xl:grid-cols-4">
        {brief.items.map(item => (
          <article key={item.source_url} className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">{item.label}</p>
            <h3 className="font-display text-xl font-semibold leading-tight">{item.title}</h3>
            <p className="grow text-sm leading-relaxed text-muted">{item.text}</p>
            <p className="text-sm text-muted">Source · <a className="underline underline-offset-4" href={item.source_url}>{item.source}</a></p>
            <Link className="text-sm text-accent-soft hover:underline" href={item.href}>{item.guide} →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
