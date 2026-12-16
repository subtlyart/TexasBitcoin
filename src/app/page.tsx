import { jsonLd } from "@/lib/json-ld";
import Link from "next/link";
import { ArrowRight, Zap, Scale, Layers, Cpu } from "lucide-react";
import Image from "next/image";
import prairie from "@/components/news-desk/art/prairie-1760x880.webp";
import { LoneStar } from "@/components/lone-star";
import grid from "@/components/news-desk/art/grid-960x600.webp";
import { NewsDesk } from "@/components/news-desk";
import { SeamMark } from "@/components/seam-mark";
import { site } from "@/lib/site";

const kickerClass = "text-xs font-semibold uppercase tracking-widest text-muted";
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const layers = [
  {
    icon: Cpu,
    kicker: "The money",
    title: "Money you hold yourself",
    body: "Bitcoin is money you can hold yourself, locked down by proof-of-work, the computing that proves electricity was spent. In Texas, that electricity is not a metaphor. It is the grid.",
  },
  {
    icon: Zap,
    kicker: "The grid",
    title: "Mines on the grid",
    body: "After China banned mining in 2021, cheap deregulated power made Texas the place the big mines moved. They buy when power is long and shut off when the grid is short.",
  },
  {
    icon: Scale,
    kicker: "The statutes",
    title: "Where Texas drew the line",
    body: (
      <>
        In 2014 a state banking memo said Bitcoin is not &ldquo;money.&rdquo; In 2025 the Legislature put real dollars behind a Strategic Bitcoin Reserve.{" "}
        A separate law recognizes gold and silver specie as legal tender and provides for a{" "}
        <Link href="/texas-gold-vs-bitcoin" className="underline underline-offset-2">depository-backed payment system</Link>.
      </>
    ),
  },
  {
    icon: Layers,
    kicker: "The payments",
    title: "Payments that settle on Bitcoin",
    body: "The Lightning Network lets a Bitcoin payment settle while the coffee is still hot. We follow the tools that settle back to Bitcoin, and we leave the rest of the token fair alone.",
  },
];

export default function Home() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}/#webpage`,
    url: site.url,
    name: "Bitcoin in Texas Mining, law & the state reserve",
    description: site.blurb,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(webPageJsonLd) }}
      />
      <NewsDesk />
      <figure className="bg-background">
        <Image
          src={prairie} width={prairie.width} height={prairie.height}
          placeholder="blur" blurDataURL={prairie.blurDataURL}
          alt="A West Texas fence line runs toward grain silos and a water tower in Bitcoin Country"
          loading="lazy" sizes="100vw"
          className="aspect-[2/1] w-full object-cover object-right sm:aspect-[3/1] lg:aspect-[4/1]"
        />
        <div className="mx-auto mt-8 flex max-w-xs items-center gap-4 px-5 text-star" aria-hidden="true">
          <span className="h-px flex-1 bg-star/60" />
          <LoneStar className="size-5" />
          <span className="h-px flex-1 bg-star/60" />
        </div>
        <blockquote cite="/bitcoin-country#short-answer" className="mx-auto mt-5 max-w-3xl px-5 text-center font-display text-3xl italic leading-tight text-balance sm:text-5xl">
          “Three Texas stories turn on who pays for the power.”
        </blockquote>
        <figcaption className="mt-4 pb-10 text-center text-sm">
          <Link href="/bitcoin-country#short-answer" className={`text-accent-soft underline underline-offset-4 ${focusRing}`}>
            Bitcoin Country
          </Link>
        </figcaption>
      </figure>
      <section id="one-stack" className="scroll-mt-20 border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            One stack, anchored in Texas
          </h2>
          <p className="mt-4 text-muted">
            Start with the money, then follow the grid, the statutes and the payments. <SeamMark to="/texas-bitcoin-law-timeline" step={0} />
          </p>
        </div>
        <ol className="mt-6 divide-y divide-border">
          {layers.map((l, i) => {
            const Icon = l.icon;
            return (
              <li
                key={l.title}
                className="relative flex gap-5 py-4"
              >
                <div className="relative z-10 flex w-11 shrink-0 flex-col items-center pt-0.5">
                  <span className="px-0.5 font-display text-3xl font-semibold tabular-nums leading-none tracking-[0.12em] text-foreground/85">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-3 h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden />
                </div>
                <div>
                  <Icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <p className={`mt-3 ${kickerClass}`}>{l.kicker}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{l.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{l.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-surface">
        <Image src={grid} width={grid.width} height={grid.height} placeholder="blur" blurDataURL={grid.blurDataURL} loading="lazy" alt="Transmission lines above a Texas substation introduce the history of mining in Texas" sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[2/1] w-full object-cover md:absolute md:inset-y-0 md:right-0 md:-z-10 md:h-full md:w-1/2" />
        <div className="mx-auto max-w-6xl px-5 py-10 md:py-20">
          <p className={kickerClass}>Cornerstone</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight md:w-1/2 md:pr-8 md:text-6xl">
            <Link href="/history-of-bitcoin-in-texas" className={`hover:text-accent-soft ${focusRing}`}>The History of Bitcoin in Texas</Link>
          </h2>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-10">
        <section className="grid gap-6 sm:grid-cols-2">
          {[
            ["/elon-musk-bitcoin-energy", "Energy & the grid", "Elon Musk, Tesla & the Bitcoin Energy Question"],
            ["/ross-ulbricht-silk-road-bitcoin", "Origins", "Ross Ulbricht, Silk Road & the seized Bitcoin"],
          ].map(([href, label, title]) => (
            <Link key={href} href={href} className={`group border-t border-star/60 py-4 ${focusRing}`}>
              <p className={kickerClass}>{label}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold group-hover:text-accent-soft">{title}</h2>
            </Link>
          ))}
        </section>
        <section className="mt-8">
          <h2 className="border-b border-star/60 pb-3 font-display text-3xl font-semibold">The reference desk</h2>
          <ul className="divide-y divide-border">
            {[
              ["/rockdale-texas-bitcoin", "The Rockdale Story"],
              ["/doctor-bitcoin", "Doctor Bitcoin"],
              ["/texas-bitcoin-law-timeline", "The Texas Bitcoin Law Timeline"],
              ["/what-texas-law-says-about-bitcoin", "What Texas law says about Bitcoin"],
              ["/texas-strategic-bitcoin-reserve", "Texas Strategic Bitcoin Reserve"],
              ["/texas-bitcoin-case-tracker", "Texas Bitcoin Case Tracker"],
              ["/events", "Bitcoin meetups and conferences across Texas"],
            ].map(([href, title]) => (
              <li key={href}>
                <h3>
                  <Link href={href} className={`flex items-center justify-between gap-3 py-3 hover:text-accent-soft ${focusRing}`}>
                    {title}<ArrowRight aria-hidden="true" size={16} className="shrink-0 text-star" />
                  </Link>
                </h3>
              </li>
            ))}
          </ul>
        </section>
        <p className="mt-8 border-t border-star/60 pt-5 font-display text-2xl">Y&apos;all come back now.</p>
      </div>
    </>
  );
}
