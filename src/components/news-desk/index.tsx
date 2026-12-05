import Image from "next/image";
import Link from "next/link";
import { projectTexasPoint, TEXAS_BORDER_PATH } from "@/lib/texas-map-geometry";
import skyline from "./art/dallas.webp";
import grid from "./art/grid.webp";
import law from "./art/law.webp";
import payments from "./art/payments.webp";

type Update = {
  title: string;
  date: string;
  href: string;
  summary: string;
  artwork?: "dallas";
};

const updates: Update[] = [
  {
    title: "Proposed Dallas Zcash listing",
    date: "2026-11-30",
    href: "/zcash-privacy-coins-texas",
    summary: "A proposed listing brings privacy coins into the Texas exchange debate.",
    artwork: "dallas",
  },
  {
    title: "Enforcement ledger updated",
    date: "2026-11-29",
    href: "/texas-crypto-enforcement-report",
    summary: "The ledger now covers DOJ announcements through November 24, 2026.",
  },
];

const coverage = [
  { title: "Grid", href: "/bitcoin-mining-map-texas", image: grid },
  { title: "Law", href: "/texas-bitcoin-law-timeline", image: law },
  { title: "Payments", href: "/start-here#merchant-settlement", image: payments },
];
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

function UpdateDate({ date }: { date: string }) {
  return <time className="text-sm tabular-nums text-muted" dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}

function StateMap() {
  return (
    <svg role="img" aria-label="Map of Texas showing Austin and Dallas" viewBox="-150 -28 1010 728" width="1010" height="728" className="h-full w-full bg-[#151410]">
      <title>Texas field map</title>
      <defs><pattern id="state-hatch" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 10 10 0" stroke="#d8b06a" strokeOpacity=".32" />
      </pattern></defs>
      <path d={TEXAS_BORDER_PATH} fill="url(#state-hatch)" stroke="#f3eee3" strokeWidth="4" />
      {([["Dallas", 32.777, -96.797], ["Austin", 30.267, -97.743]] as const).map(([name, lat, lng]) => {
        const [x, y] = projectTexasPoint(lat, lng);
        return <g key={name}><circle cx={x} cy={y} r="8" fill="#d8b06a" /><text x={x + 17} y={y + 9} fill="#f3eee3" fontFamily="Georgia, serif" fontSize="40">{name}</text></g>;
      })}
    </svg>
  );
}

export function NewsDesk() {
  const [lead, ...secondary] = [...updates].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="mx-auto max-w-6xl px-5">
      <section id="latest-updates" aria-labelledby="desk-heading" className="border-b border-border pt-6">
        <p className="border-b border-star/60 pb-3 font-display text-xl italic">Bitcoin in Texas</p>
        <div className="grid items-center gap-6 py-7 sm:py-9 md:grid-cols-[4fr_5fr] md:gap-10">
          <div>
            <h1 id="desk-heading" className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-star">Latest updates</h1>
            <h2 className="mb-3 max-w-lg font-display text-5xl font-semibold leading-[1.02] tracking-tight lg:text-7xl">
              <Link className="hover:underline" href={lead.href}>{lead.title}</Link>
            </h2>
            <UpdateDate date={lead.date} />
            <p className="mt-3 max-w-md leading-relaxed text-muted">{lead.summary}</p>
          </div>
          <div className="aspect-[8/5] overflow-hidden">
            {lead.artwork === "dallas"
              ? <Image src={skyline} alt="Engraved illustration of the Dallas skyline" className="h-full w-full object-cover" sizes="(min-width: 768px) 600px, 100vw" preload unoptimized />
              : <StateMap />}
          </div>
        </div>
        {secondary.map(update => (
          <article key={update.href} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-4">
            <h2 className="font-display text-2xl font-semibold"><Link href={update.href} className="hover:underline">{update.title}</Link></h2>
            <UpdateDate date={update.date} />
            <p className="w-full text-sm text-muted">{update.summary}</p>
          </article>
        ))}
      </section>
      <section id="coverage" aria-labelledby="coverage-heading" className="scroll-mt-20 py-8">
        <h2 id="coverage-heading" className="mb-4 font-display text-3xl font-semibold">Explore the coverage</h2>
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {coverage.map(item => (
            <Link key={item.title} href={item.href} className="group">
              <Image src={item.image} alt="" unoptimized className="aspect-[8/5] w-full object-cover"/>
              <span className="mt-2 block font-display text-xl italic group-hover:underline sm:text-2xl">{item.title}</span>
            </Link>
          ))}
        </div>
        <Link className="mt-6 inline-block text-accent-soft underline underline-offset-4" href="/start-here">Start here</Link>
      </section>
    </div>
  );
}
