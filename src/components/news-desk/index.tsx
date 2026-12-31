import { site } from "@/lib/site";
import { BitcoinBrief } from "./brief";
import Image from "next/image";
import Link from "next/link";
import updates from "@/data/editorial-updates.json";
import { ResearchDesk } from "./research";
import { Newsletter } from "../newsletter";
import { ReserveStatus } from "../reserve-status";
import { LoneStar } from "../lone-star";
import skyline from "./art/dallas.webp";
import grid from "./art/grid.webp";
import law from "./art/law.webp";
import payments from "./art/payments.webp";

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

export function NewsDesk() {
  const latest = [...updates].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <div className="mx-auto max-w-6xl px-5">
      <section aria-labelledby="desk-heading" className="relative isolate mt-5 overflow-hidden border-b border-border pb-5 sm:mt-8 md:py-9 lg:py-12">
        <Image src={skyline} alt="Dallas skyline in a gold engraving" className="absolute inset-y-0 right-0 -z-10 h-full w-[49%] object-cover object-left [mask-image:linear-gradient(to_right,transparent,black_38%)] max-md:hidden" sizes="600px" preload unoptimized />
        <p className="flex items-center gap-2 text-[.68rem] max-sm:tracking-widest font-semibold uppercase tracking-[.17em] text-star">
          <LoneStar className="size-4" /> Independent research &amp; reference
        </p>
        <h1 id="desk-heading" className="mt-4 font-display font-semibold tracking-tight">
          <span className="block text-[clamp(2.5rem,6.6vw,4.9rem)] leading-none">Bitcoin in Texas</span>
        </h1>
        <p className="mt-2 max-w-lg font-display text-xl italic md:max-lg:max-w-sm leading-snug text-star sm:text-2xl">{site.description}</p>
        <Image src={skyline} alt="Dallas skyline in a gold engraving" className="mt-3 aspect-[3/1] w-full object-cover object-[center_22%] md:hidden" sizes="100vw" unoptimized />
      </section>
      <ResearchDesk />
      <ReserveStatus />
      <BitcoinBrief />
      <section id="latest-updates" aria-labelledby="latest-heading" className="border-b border-border pt-4">
        <h2 id="latest-heading" className="border-b border-star/60 pb-3 font-display text-3xl font-semibold">Latest updates</h2>
        {latest.map(update => (
          <article key={update.date + update.href} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-4">
            <h2 className="font-display text-xl font-semibold leading-tight sm:text-2xl"><Link href={update.href} className="hover:underline">{update.title}</Link></h2>
            <UpdateDate date={update.date} />
            <p className="w-full text-sm leading-relaxed text-muted">{update.summary}</p>
          </article>
        ))}
      </section>
      <Newsletter />
      <nav aria-label="Research tools and reports" className="mt-5 grid grid-cols-2 gap-x-4 sm:flex sm:flex-wrap sm:gap-x-6 [&>a]:flex [&>a]:min-h-11 [&>a]:items-center text-sm text-accent-soft underline-offset-4">
        <Link className="underline" href="/research">Research library</Link>
        <Link className="underline" href="/bitcoin-mining-calculator-texas">Texas mining calculator</Link>
        <Link className="underline" href="/bitcoin-mining-ercot">Mining and ERCOT</Link>
        <Link className="underline" href="/texas-bitcoin-public-records">Public records</Link>
        <Link className="underline" href="/texas-crypto-enforcement-report">Crypto enforcement report</Link>
      </nav>
      <Link href="/bitcoin-country" className="group flex flex-wrap items-baseline justify-between gap-3 border-b border-border py-6">
        <span className="font-display text-3xl font-semibold group-hover:underline">Bitcoin Country →</span>
        <span className="text-sm text-muted">Three stories from Fort Worth, Rockdale and Dickens County</span>
      </Link>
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
        <Link className="ml-6 inline-block text-accent-soft underline underline-offset-4" href="/start-here#bitcoin-for-texans">Bitcoin for Texans</Link>
      </section>
    </div>
  );
}
