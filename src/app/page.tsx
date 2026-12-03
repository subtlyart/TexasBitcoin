import { jsonLd } from "@/lib/json-ld";
import Link from "next/link";
import { ArrowRight, Zap, Scale, Layers, Cpu } from "lucide-react";
import { LoneStar } from "@/components/lone-star";
import { Monogram } from "@/components/monogram";
import { TexasStackIllustration } from "@/components/texas-stack-illustration";
import { SeamMark } from "@/components/seam-mark";
import { site } from "@/lib/site";

/* Shared card and label treatments. Surfaces come from theme tokens so
   light mode stays cream instead of the dark #131210 fill. */
const cardClass =
  "group rounded-2xl border border-foreground/[0.06] border-l-2 border-l-accent bg-card p-7 transition-colors duration-300 hover:border-accent/40 hover:border-l-accent hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const kickerClass = "text-xs font-semibold uppercase tracking-widest text-muted";
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const layers = [
  {
    icon: Cpu,
    kicker: "Base layer — principles",
    title: "Trustless settlement, made physical",
    body: "Bitcoin is money you can hold yourself, locked down by proof-of-work, the computing that proves electricity was spent. In Texas, that electricity is not a metaphor. It is the grid.",
  },
  {
    icon: Zap,
    kicker: "The grid",
    title: "Mining as a grid asset",
    body: "After China banned mining in 2021, cheap deregulated power made Texas the place the big mines moved. They buy when power is long and shut off when the grid is short.",
  },
  {
    icon: Scale,
    kicker: "The money law",
    title: "Where Texas drew the line",
    body: "In 2014 a state banking memo said Bitcoin is not \"money.\" In 2025 the Legislature put real dollars behind a Strategic Bitcoin Reserve. A separate bill built a gold-backed digital currency. Kin, not the same animal.",
  },
  {
    icon: Layers,
    kicker: "Programmability — the frontier",
    title: "Stablecoins & smart contracts, settling to Bitcoin",
    body: "The Lightning Network lets a Bitcoin payment settle while the coffee is still hot. We follow the tools that settle back to Bitcoin, and we leave the rest of the token fair alone.",
  },
];

export default function Home() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}/#webpage`,
    url: site.url,
    name: "Where Bitcoin meets the physical world — and the financial future.",
    description: site.description,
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
      {/* Hero — warm mesh stays under the type. Headline copy is unchanged. */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div aria-hidden className="hero-mesh pointer-events-none absolute inset-0" />
        <LoneStar className="pointer-events-none absolute -right-20 -top-24 h-[26rem] w-[26rem] text-accent/[0.05]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:py-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10 lg:py-16">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-foreground/10 bg-background/40 text-accent">
                <Monogram className="h-4 w-4" />
              </span>
              Howdy, folks — the authority on Bitcoin in Texas
            </p>
            <span className="mt-4 block h-px w-16 bg-accent" aria-hidden />
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
              Where Bitcoin meets the{" "}
              <span className="text-accent">physical world</span> — and the{" "}
              <span className="text-accent">financial future</span>.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Follow Bitcoin across Texas, from mines on the power grid to
              the laws passed in Austin, the state reserve, and the payment
              tools built on Bitcoin.
              <SeamMark to="/texas-bitcoin-law-timeline" step={0} />
            </p>
            <div className="mt-6">
              <Link
                href="/start-here"
                className={`inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-[#1a1206] transition-colors hover:bg-accent-soft ${focusRing}`}
              >
                Start here
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <TexasStackIllustration />
        </div>
      </section>

      {/* The layered thesis */}
      <section aria-labelledby="latest-updates" className="mx-auto max-w-6xl space-y-3 px-5 py-10">
        <h2 id="latest-updates" className="font-display text-2xl">Latest updates</h2>
        <p><time dateTime="2026-11-30">November 30, 2026</time> · <Link className="underline" href="/zcash-privacy-coins-texas">A proposed Dallas Zcash listing</Link> brings privacy coins into the Texas exchange debate.</p>
        <p><time dateTime="2026-11-29">November 29, 2026</time> · <Link className="underline" href="/texas-crypto-enforcement-report">The enforcement ledger</Link> now covers DOJ announcements through November 24, 2026.</p>
      </section>

      <section id="coverage" className="scroll-mt-20 border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            One stack, anchored in Texas
          </h2>
          <p className="mt-4 text-muted">
            We don&apos;t flatten this into &ldquo;crypto.&rdquo; We walk it like a
            fence line, post by post: from money you hold yourself, to the mines
            China lost and Texas took, to the statutes in Austin, to payments
            that still settle on Bitcoin.
          </p>
        </div>
        {/* One fence line runs through every number so 01–04 read as a sequence. */}
        <ol className="relative mt-12 space-y-4">
          <span
            aria-hidden
            className="absolute bottom-10 left-[1.3rem] top-8 w-px bg-accent/40"
          />
          {layers.map((l, i) => {
            const Icon = l.icon;
            return (
              <li
                key={l.title}
                className={`${cardClass} relative flex gap-5`}
              >
                <div className="relative z-10 flex w-11 shrink-0 flex-col items-center pt-0.5">
                  <span className="bg-card px-0.5 font-display text-3xl font-semibold tabular-nums leading-none tracking-[0.12em] text-foreground/85">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-3 h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden />
                </div>
                <div>
                  <Icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <p className={`mt-3 ${kickerClass}`}>{l.kicker}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{l.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{l.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      </section>

      {/* Cornerstone feature */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-10">
        <Link
          href="/history-of-bitcoin-in-texas"
          className={`${cardClass} relative block overflow-hidden sm:p-12`}
        >
          <LoneStar className="pointer-events-none absolute -bottom-12 -right-10 h-64 w-64 text-accent/[0.06] transition-transform duration-500 group-hover:rotate-12" />
          <p className={kickerClass}>
            Cornerstone · The definitive account
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent-soft sm:text-4xl">
            The History of Bitcoin in Texas
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            How a 2014 banking memo, a Chinese mining ban, an old aluminum
            smelter, and a 2025 state reserve made Texas the center of gravity
            for hard money — told end to end, with every claim sourced.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-medium text-accent-soft">
            Read the cornerstone
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
        </div>
      </section>

      {/* Features */}
      <section aria-label="Featured articles" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Musk / energy feature */}
          <Link
            href="/elon-musk-bitcoin-energy"
            className={`${cardClass} flex flex-col justify-between`}
          >
            <div>
              <p className={kickerClass}>
                Feature · Energy &amp; the grid
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent-soft">
                Elon Musk, Tesla &amp; the Bitcoin Energy Question
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The man who called Bitcoin mining a fossil-fuel problem in 2021
                built the biggest new load in tech. From Tesla&apos;s $1.5B
                treasury bet to xAI&apos;s gigawatts — and how it lands on the
                Texas grid. Sourced to the SEC filings.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-soft">
              Read the feature
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          {/* Ulbricht / origins feature */}
          <Link
            href="/ross-ulbricht-silk-road-bitcoin"
            className={`${cardClass} flex flex-col justify-between`}
          >
            <div>
              <p className={kickerClass}>
                Feature · Origins &amp; the base layer
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent-soft">
                Ross Ulbricht, Silk Road &amp; the seized Bitcoin
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                An Austin physics kid built the marketplace that gave Bitcoin
                something to do — and it cost him two life sentences. The sourced
                ledger of the seized coins, the January 2025 pardon, and the
                September 2026 speech in Dallas.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-soft">
              Read the feature
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
        </div>
      </section>

      {/* Stories & the law */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/rockdale-texas-bitcoin"
            className={cardClass}
          >
            <p className={kickerClass}>
              Story · Milam County
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent-soft">
              The Rockdale Story
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              A dying aluminum town, an idle smelter&apos;s wires, and the 700
              MW flagship that gave Rockdale its second industrial life.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-soft">
              Read the story
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link
            href="/doctor-bitcoin"
            className={cardClass}
          >
            <p className={kickerClass}>
              Voices of Texas Bitcoin · No. 1
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent-soft">
              Doctor Bitcoin
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Mark Hopkins and the federal line Texas never drew — the case
              that taught every P2P trader where that line runs.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-soft">
              Read the profile
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link
            href="/texas-bitcoin-law-timeline"
            className={`${cardClass} flex flex-col`}
          >
            <p className={kickerClass}>
              Interactive · The money law
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent-soft">
              The Texas Bitcoin Law Timeline
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Every law, memo, and failed bill from the 2014 &ldquo;not
              money&rdquo; memo to the 2025 Strategic Bitcoin Reserve.
            </p>
            <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent-soft transition-colors group-hover:border-accent/50">
              Scroll the timeline
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
        </div>
      </section>

      {/* Events teaser */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-10">
        <Link
          href="/events"
          className={`${cardClass} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}
        >
          <div>
            <p className={kickerClass}>
              Community
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent-soft sm:text-3xl">
              Bitcoin meetups and conferences across Texas
            </h2>
            <p className="mt-2 max-w-xl text-muted">
              Verified meetups by region, the organizer&apos;s own link, and a way
              to send in the one we missed. Pull up a chair.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 font-medium text-accent-soft">
            Browse events
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
        </div>
      </section>

      {/* Reference desk — quiet links to the deeper record */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-2xl border border-foreground/[0.06] border-l-2 border-l-accent bg-card p-7 text-sm leading-7 text-muted">
          <p className={kickerClass}>
            The reference desk
          </p>
          <p className="mt-3 leading-7">
            Straight to the record:{" "}
            <Link
              href="/what-texas-law-says-about-bitcoin"
              className={`text-foreground underline decoration-accent/30 underline-offset-4 hover:text-accent-soft ${focusRing} rounded-sm`}
            >
              what Texas law actually says about Bitcoin
            </Link>
            , the{" "}
            <Link
              href="/texas-strategic-bitcoin-reserve"
              className={`text-foreground underline decoration-accent/30 underline-offset-4 hover:text-accent-soft ${focusRing} rounded-sm`}
            >
              Texas Strategic Bitcoin Reserve
            </Link>
            , and the{" "}
            <Link
              href="/texas-bitcoin-case-tracker"
              className={`text-foreground underline decoration-accent/30 underline-offset-4 hover:text-accent-soft ${focusRing} rounded-sm`}
            >
              federal cases against Texans who cashed in and out of bitcoin without a license
            </Link>
            .
          </p>
        </div>
        </div>
      </section>

      <section aria-labelledby="home-signoff-title" className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:py-12 lg:py-14">
          <div className="rounded-xl border border-border bg-background px-4 py-8 text-center sm:px-8 sm:py-11">
            <div aria-hidden="true" className="mx-auto flex w-full max-w-48 items-center gap-3 sm:max-w-56">
              <span className="h-px flex-1 bg-border" />
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-surface text-accent sm:size-12">
                <LoneStar className="size-5 sm:size-6" />
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <h2 id="home-signoff-title" className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              This is <span className="text-accent">Bitcoin country</span>.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Y&apos;all come back now. We keep the record fresh, sourced, and
              plain as day.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
