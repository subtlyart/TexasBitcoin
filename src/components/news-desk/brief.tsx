import Link from "next/link";

const items = [
  {
    label: "Reserve · Dec 9",
    title: "Texas’ $10 million investment falls by about half",
    text: "The Texas Tribune reports a drop in market value. The size of any realized loss depends on whether the state sold shares and at what price.",
    source: "Texas Tribune",
    url: "https://www.texastribune.org/2026/12/09/texas-bitcoin-fund-loss-hacking-artificial-intelligence/",
    guide: "Check the reserve ledger",
    href: "/texas-strategic-bitcoin-reserve#reserve-ledger",
  },
  {
    label: "Grid · Dec 9",
    title: "Grid uncertainty affects over 6 GW of mining plans",
    text: "CryptoSlate puts more than six gigawatts of proposed expansion in question. That figure measures plans for future capacity, separate from power in use today.",
    source: "CryptoSlate",
    url: "https://cryptoslate.com/bitcoin-miners-have-more-than-6-gw-of-expansion-plans-caught-in-texas-grid-uncertainty/",
    guide: "Compare site capacity",
    href: "/bitcoin-mining-map-texas#site-capacity",
  },
  {
    label: "Calendar · Apr 1–4, 2027",
    title: "BitBlockBoom heads to Fort Worth",
    text: "Organizers list four days for the Bitcoin conference. Check the ticket page for admission details and the local guide for recurring meetups.",
    source: "BitBlockBoom",
    url: "https://www.bitblockboom.com/ticket",
    guide: "Find DFW meetups",
    href: "/events/dallas-fort-worth",
  },
];

export function BitcoinBrief() {
  return (
    <section id="texas-bitcoin-brief" aria-labelledby="brief-heading" className="scroll-mt-20 border-b border-border py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-star/60 pb-3">
        <h2 id="brief-heading" className="font-display text-3xl font-semibold">Texas Bitcoin Brief</h2>
        <time dateTime="2026-12-12" className="text-sm text-muted">December 12, 2026</time>
      </div>
      <div className="grid gap-6 pt-5 md:grid-cols-3">
        {items.map(item => (
          <article key={item.url} className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">{item.label}</p>
            <h3 className="font-display text-xl font-semibold leading-tight">{item.title}</h3>
            <p className="grow text-sm leading-relaxed text-muted">{item.text}</p>
            <p className="text-sm text-muted">Source · <a className="underline underline-offset-4" href={item.url}>{item.source}</a></p>
            <Link className="text-sm text-accent-soft hover:underline" href={item.href}>{item.guide} →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
