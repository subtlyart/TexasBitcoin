import { ledger } from "@/lib/reserve-ledger";
import { PaymentPlate } from "@/components/reference-plates";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Compass,
  Cpu,
  Zap,
  Scale,
  Layers,
} from "lucide-react";
import { site } from "@/lib/site";
import { cardImages } from "@/lib/reference-cards";
import { LoneStar } from "@/components/lone-star";
import { cityPath, meetupRegions } from "@/lib/cities";

const pageUrl = `${site.url}/start-here`;

export const metadata: Metadata = {
  title: "Start Here — New to Bitcoin in Texas?",
  description:
    "New to Bitcoin in Texas? Read the history, see the grid and the statutes, or find a meetup. Nothing here asks you to buy.",
  alternates: { canonical: pageUrl, languages: { "en-US": pageUrl, "es-US": `${site.url}/es/empieza-aqui` } },
  openGraph: {
    images: cardImages("start-here"),
    type: "website",
    title: "Start Here — New to Bitcoin in Texas?",
    description:
      "New to Bitcoin in Texas? Read the history, see the grid and the statutes, or find a meetup. Nothing here asks you to buy.",
    url: pageUrl,
  },
};

const readingPaths = [
  {
    icon: Compass,
    title: "Learn about Bitcoin in Texas",
    body: "How Texas power, a town called Rockdale, and a stack of statutes made this the place.",
    href: "/history-of-bitcoin-in-texas",
    id: "path-history",
  },
  {
    icon: Zap,
    title: "Explore the grid and the law",
    body: "Where the machines sit, and the laws that tell them what they may do.",
    href: "#grid-and-law",
    id: "path-grid-law",
  },
  {
    icon: Users,
    title: "Find a local meetup",
    body: "Recurring groups, with the organizer’s own page for the next night. Pull up a chair.",
    href: "/events",
    id: "path-meetups",
  },
];

// The 60-second version — the site's layered thesis, in plain language, one
// sentence each, every line a door deeper in.
const layers = [
  {
    icon: Cpu,
    kicker: "The money",
    plain:
      "Bitcoin is money you can hold yourself, secured by electricity and math instead of a bank — and in Texas, that electricity is the whole story.",
    href: "/history-of-bitcoin-in-texas",
    anchor: "how it started in Texas",
  },
  {
    icon: Zap,
    kicker: "The grid",
    plain:
      "Cheap, deregulated Texas power pulled the world's biggest Bitcoin mines here after China banned them — and those mines now help keep the grid steady.",
    href: "/bitcoin-mining-map-texas",
    anchor: "see the Texas mining map",
  },
  {
    icon: Scale,
    kicker: "The statutes",
    plain:
      "In 2025 the Legislature funded a Strategic Bitcoin Reserve. A separate law recognized a gold-backed digital currency. Those are different instruments, and both are statute now.",
    href: "/texas-bitcoin-law-timeline",
    anchor: "open the Texas law timeline",
  },
  {
    icon: Layers,
    kicker: "The payments",
    plain:
      "Newer tools like the Lightning Network let Bitcoin settle payments instantly and cheaply — the part of the story still being built.",
    href: "/texas-bitcoin-resources",
    anchor: "the tools worth knowing",
  },
];

// FAQ — rendered on-page and mirrored 1:1 in FAQPage JSON-LD (never
// schema-only). Plain-language newcomer questions; facts defer to the deep
// pages, which carry the citations.
const faqs = [
  {
    q: "Is Bitcoin legal in Texas?",
    a: "Yes. Owning, buying, selling, and mining Bitcoin are legal in Texas. In 2025 the state funded a Strategic Bitcoin Reserve. A separate law recognized a gold-backed digital currency. What the statutes actually say is on the law pages.",
  },
  {
    q: "Does Texas really own Bitcoin?",
    a: "The reported 2025 purchases were shares in the iShares Bitcoin Trust. Senate Bill 21, passed in 2025, created a state-held Strategic Bitcoin Reserve managed by the comptroller and kept outside the general treasury. It's funded by the legislature, not private donations — there's no citizen share or token tied to it. Who holds it and how is covered in detail on our reserve pages.",
  },
  {
    q: "Where can I actually spend or find Bitcoin in Texas?",
    a: "There are merchants who accept it and local groups who use it. The free merchant maps and tools on our resources shelf show where, and the events directory lists the meetups where people gather. We link straight to each source and keep both free and open.",
  },
  {
    q: "Do I need to buy anything to get started?",
    a: "No. Reading the records and finding a local meetup are free. We may earn a fee if you use a labeled referral link or code. We do not sell or hold bitcoin for you.",
  },
  {
    q: "Is any of this financial advice?",
    a: "No. TexasBitcoin is a research and reference publication, not a licensed advisor. We explain what's true, cite the sources, and stop there. We make no recommendations about whether to own Bitcoin. Allocation, suitability, and tax questions belong with a licensed professional.",
  },
];

export default function StartHerePage() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Start Here",
    isPartOf: { "@id": `${site.url}/#website` },
    inLanguage: "en-US",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    datePublished: "2026-10-13",
    dateModified: "2026-12-12",
    citation: [ledger.reporting.source_url, "https://docs.btcpayserver.org/"],
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Start Here", item: pageUrl },
    ],
  };

  const activeRegions = meetupRegions.filter(({ groups }) => groups.length > 0);

  return (
    <>
      {[webPageJsonLd, faqJsonLd, breadcrumbJsonLd].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      ))}

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <LoneStar className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 text-accent/[0.05]" />
        <div className="mx-auto max-w-6xl px-5 pb-9 pt-10 sm:pb-12 sm:pt-14">
          <nav className="text-xs text-muted-2">
            <Link href="/" className="hover:text-accent-soft">
              Home
            </Link>{" "}
            / Start Here
          </nav>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Start Here
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            New to this? Good. You can read how Bitcoin took root in Texas, see
            what it does to the grid and the statutes, or go sit with people who
            already use it. Nothing here asks you to buy a thing.
          </p>

          <nav aria-label="Choose a starting point" className="relative mt-6">
            <ul className="grid gap-3 md:grid-cols-3">
              {readingPaths.map(({ icon: Icon, title, body, href, id }) => (
                <li key={href} className="min-w-0">
                  <Link
                    href={href}
                    aria-labelledby={id}
                    className="group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:grid-cols-[minmax(0,1fr)_auto] md:gap-y-3 md:p-5"
                  >
                    <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent md:col-span-2 md:mt-0" strokeWidth={1.5} />
                    <div className="min-w-0">
                      <p id={id} className="font-display text-lg font-semibold leading-tight text-foreground">{title}</p>
                      <p className="mt-1 text-sm leading-snug text-muted">{body}</p>
                    </div>
                    <ArrowRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-soft transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-5 text-sm text-muted-2">
            A research and reference publication. Not financial, investment,
            legal, or tax advice.
          </p>
        </div>
      </section>

      {/* The 60-second version */}
      <div className="mx-auto max-w-6xl px-5">
        <section id="bitcoin-for-texans" aria-labelledby="practical-heading" className="scroll-mt-24 py-10">
          <h2 id="practical-heading" className="font-display text-3xl font-semibold">Bitcoin for Texans</h2>
          <p className="mt-2 text-muted">Choose a task to see which records to keep and what to ask before money changes hands.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Buy and hold bitcoin", "Check who controls withdrawals and save your purchase record.", "/buy-and-hold-bitcoin-texas#first-purchase"],
              ["Work out a gain or loss", "Follow a $40 payment from purchase to tax records.", "/bitcoin-taxes-texas#receipt"],
              ["Accept a customer payment", "Match an invoice to the amount your shop receives.", "/accepting-bitcoin-texas"],
              ["Buy a home", "Document a down payment and check earnest money rules.", "/buy-house-bitcoin-texas"],
              ["Plan an inheritance", "Prepare an inventory and test the plan with your executor.", "/bitcoin-estate-planning-texas#executor-checklist"],
            ].map(([title, detail, href]) => (
              <li key={href}>
                <Link href={href} className="block h-full rounded-lg border border-border bg-surface p-5 hover:border-accent">
                  <span className="font-display text-xl font-semibold text-accent-soft">{title} →</span>
                  <span className="mt-2 block text-sm text-muted">{detail}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <PaymentPlate />
        <nav aria-label="Practical guides" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-accent-soft underline underline-offset-4">
          <Link href="/bitcoin-money-transmission-texas#own-wallet">Self-custody and FinCEN</Link>
          <Link href="/texas-bitcoin-glossary">Bitcoin glossary</Link>
        </nav></div>
      <section id="grid-and-law" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-14">
        <div className="flex items-center gap-2 text-accent">
          <Layers className="h-5 w-5" strokeWidth={1.5} />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Bitcoin in Texas at a glance
          </h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Four parts, and you can start at any post. Hold any line to go
          deeper, or keep the{" "}
          <Link
            href="/texas-bitcoin-glossary"
            className="underline decoration-accent/40 underline-offset-2 transition-colors hover:text-accent-soft"
          >
            plain-English glossary
          </Link>{" "}
          open as you read.
        </p>
        <div className="mt-7 space-y-px overflow-hidden rounded-2xl border border-border bg-border">
          {layers.map((l) => {
            const Icon = l.icon;
            return (
              <div key={l.kicker} className="bg-surface p-6 sm:flex sm:gap-5">
                <div className="flex items-center gap-2 text-accent sm:w-44 sm:shrink-0">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    {l.kicker}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-0">
                  {l.plain}{" "}
                  <Link
                    href={l.href}
                    className="font-medium text-accent-soft underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                  >
                    {l.anchor} &rarr;
                  </Link>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Find your people */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-6 py-10 sm:px-10">
          <LoneStar className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-accent/[0.06]" />
          <div className="relative">
            <div className="flex items-center gap-2 text-accent">
              <Users className="h-5 w-5" strokeWidth={1.5} />
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                Find your people
              </h2>
            </div>
            <p className="mt-3 max-w-2xl text-muted">
              Find a Bitcoin meetup in a major metro or a smaller Texas
              community. Check the organizer’s schedule for the next gathering.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {activeRegions.map(({ hub, groups }) => (
                <Link
                  key={hub.slug}
                  href={cityPath(hub)}
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-sm transition-colors hover:border-accent/40 hover:text-accent-soft"
                >
                  <LoneStar className="h-3.5 w-3.5 text-accent" />
                  {hub.name}
                  <span className="text-muted-2">
                    {groups.length} group{groups.length === 1 ? "" : "s"}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/events"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-semibold text-[#1a1206] transition-colors hover:bg-accent-soft"
            >
              Browse every Texas meetup &amp; conference
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <p className="mt-8 text-muted">
        Compare <Link className="underline" href="/where-to-buy-bitcoin-texas">fees on a $100 bitcoin purchase</Link> or
        check <Link className="underline" href="/texas-online-casino">Texas law on online gambling</Link>.
      </p>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          Plain-English answers
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          The questions people actually ask on their first day.
        </p>
        <dl className="mt-7 max-w-3xl divide-y divide-border border-t border-border">
          {faqs.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-display text-lg font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Closing — warm, and back out to the two assets people keep. */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-2">
          Find practical tools in our{" "}
          <Link href="/texas-bitcoin-resources" className="underline decoration-accent/30 underline-offset-2 hover:text-accent-soft">
            Texas Bitcoin resources
          </Link>{" "}
          or read about{" "}
          <Link href="/buy-and-hold-bitcoin-texas" className="underline decoration-accent/30 underline-offset-2 hover:text-accent-soft">
            buying and holding Bitcoin
          </Link>.
        </p>
        <p className="mt-8 text-xs text-muted-2">
          <a href={ledger.reporting.source_url} className="underline">Enrolled Senate Bill 21</a> · By TexasBitcoin · Published October 13, 2026 · Updated December 12, 2026
        </p>
      </section>
    </>
  );
}
