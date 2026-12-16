import { BitcoinBrief } from "./brief";
import Image from "next/image";
import Link from "next/link";
import updates from "@/data/editorial-updates.json";
import { Map, Landmark, BookOpen } from "lucide-react";
import { Newsletter } from "../newsletter";
import { ReserveStatus } from "../reserve-status";
import skyline from "./art/dallas-760x478.webp";
import grid from "./art/grid-960x600.webp";
import law from "./art/law-960x600.webp";
import payments from "./art/payments-960x600.webp";

const coverage = [
  { title: "Grid", href: "/bitcoin-mining-map-texas", image: grid, alt: "Transmission tower above a fenced substation for the Texas mining map" },
  { title: "Law", href: "/texas-bitcoin-law-timeline", image: law, alt: "Star and balconies inside the Texas Capitol rotunda for the law timeline" },
  { title: "Payments", href: "/start-here#merchant-settlement", image: payments, alt: "Countertop terminal with a Lightning bolt for the Bitcoin payments guide" },
];
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

function UpdateDate({ date }: { date: string }) {
  return <time className="text-sm tabular-nums text-muted" dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}

const shortcuts = [
  { label: "Mining map", href: "/bitcoin-mining-map-texas", Icon: Map },
  { label: "Reserve ledger", href: "/texas-strategic-bitcoin-reserve#reserve-ledger", Icon: Landmark },
  { label: "History", href: "/history-of-bitcoin-in-texas", Icon: BookOpen },
];

export function NewsDesk() {
  const latest = [...updates].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <div className="mx-auto max-w-6xl px-5">
      <section aria-labelledby="desk-heading" className="relative isolate mt-5 overflow-hidden border-b border-border pb-5 sm:mt-8 md:py-10 lg:py-14">
        <h1 id="desk-heading" className="mt-5 font-display font-semibold tracking-tight">
          <span className="block text-[clamp(2.5rem,6.6vw,4.9rem)] leading-none">Bitcoin in Texas</span>{" "}
          <span className="block text-[clamp(1.25rem,2.8vw,2.25rem)] font-normal italic tracking-normal text-star">Mining, law &amp; the state reserve</span>
        </h1>
        <p className="mt-4 max-w-lg text-lg leading-relaxed md:max-w-[48%]">
          An independent record of Bitcoin in Texas. We source every claim. Nobody here sells you anything. No exchange, no custody, no referral fees.
        </p>
        <Image src={skyline} width={skyline.width} height={skyline.height} placeholder="blur" blurDataURL={skyline.blurDataURL} alt="Reunion Tower and the Dallas skyline introduce the Texas Bitcoin record" className="mt-3 aspect-[3/1] w-full object-cover object-[center_22%] md:absolute md:inset-y-0 md:right-0 md:-z-10 md:mt-0 md:h-full md:w-[49%] md:object-left md:[mask-image:linear-gradient(to_right,transparent,black_38%)]" sizes="(min-width: 1152px) 545px, (min-width: 768px) 49vw, calc(100vw - 40px)" preload fetchPriority="high" />
        <nav aria-label="Texas Bitcoin references" className="mt-5 flex gap-2 sm:gap-3 md:mt-7">
          {shortcuts.map(({label, href, Icon}, i) => (
            <Link key={href} href={href} className={"flex min-h-11 items-center justify-center gap-2 rounded-lg border px-2 text-xs font-medium max-sm:grow max-sm:flex-col max-sm:gap-1 max-sm:py-2 sm:px-4 sm:text-sm md:max-lg:px-2 " +
              (i === 0 ? "border-accent bg-accent text-[#1a1206] hover:bg-accent-soft" : "border-border bg-surface hover:border-accent hover:text-accent-soft")}>
              <Icon size={17} />{label}
            </Link>
          ))}
        </nav>
      </section>
      <ReserveStatus hero />
      <BitcoinBrief />
      <section id="latest-updates" aria-labelledby="latest-heading" className="border-b border-border pt-4">
        <h2 id="latest-heading" className="border-b border-star/60 pb-3 font-display text-3xl font-semibold">Latest updates</h2>
        {latest.map(update => (
          <article key={update.date + update.href} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-4">
            <h3 className="font-display text-2xl font-semibold"><Link href={update.href} className="hover:underline">{update.title}</Link></h3>
            <UpdateDate date={update.date} />
            <p className="w-full text-sm text-muted">{update.summary}</p>
          </article>
        ))}
      </section>
      <Newsletter />
      <Link href="/research" className="mt-7 inline-block text-accent-soft underline underline-offset-4">Explore the Texas Bitcoin Research Library →</Link>
      <section aria-label="Special editions" className="my-8 grid gap-5 sm:grid-cols-2">
        {[
          ["/texas-bitcoin-by-the-numbers-2026", "Texas Bitcoin by the Numbers", "2026 annual report · PDF and data"],
          ["/bitcoin-country", "Bitcoin Country", "Three stories from Fort Worth, Rockdale and Dickens County"],
        ].map(([href, title, summary]) => (
          <Link key={href} href={href} className="group rounded-2xl border border-foreground/[0.06] border-l-2 border-l-accent bg-card p-7 hover:bg-card-hover focus-visible:ring-2 focus-visible:ring-accent">
            <h2 className="font-display text-3xl font-semibold group-hover:underline">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{summary}</p>
          </Link>
        ))}
      </section>
      <section id="coverage" aria-labelledby="coverage-heading" className="scroll-mt-20 py-8">
        <h2 id="coverage-heading" className="mb-4 font-display text-3xl font-semibold">Explore the coverage</h2>
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {coverage.map(item => (
            <Link key={item.title} href={item.href} className="group">
              <Image src={item.image} width={item.image.width} height={item.image.height} placeholder="blur" blurDataURL={item.image.blurDataURL} loading="lazy" alt={item.alt} sizes="(min-width: 1152px) 360px, 32vw" className="aspect-[8/5] w-full object-cover"/>
              <h3 className="mt-2 font-display text-xl italic group-hover:underline sm:text-2xl">{item.title}</h3>
            </Link>
          ))}
        </div>
        <Link className="mt-6 inline-block text-accent-soft underline underline-offset-4" href="/start-here">Start here</Link>
        <Link className="ml-6 inline-block text-accent-soft underline underline-offset-4" href="/start-here#bitcoin-for-texans">Bitcoin for Texans</Link>
      </section>
    </div>
  );
}
