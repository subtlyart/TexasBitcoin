import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { ogImages } from "@/lib/og";
import { LoneStar } from "@/components/lone-star";
import {
  meetups,
  conferences,
  METROS,
  LAST_VERIFIED,
  formatVerified,
  type Meetup,
  type Conference,
} from "@/lib/events";
import { cities, cityPath } from "@/lib/cities";

export const metadata: Metadata = {
  title: "Texas Bitcoin Events — Meetups & Conferences",
  description:
    "A free, open directory of Bitcoin meetups and conferences across Texas with direct organizer links.",
  alternates: { canonical: `${site.url}/events` },
  openGraph: {
    images: ogImages("Texas Bitcoin Events — Meetups & Conferences"),
    type: "website",
    title: "Texas Bitcoin Events — Meetups & Conferences",
    description:
      "Every Bitcoin meetup and conference in Texas, curated and linked straight to the source. Free and open.",
    url: `${site.url}/events`,
  },
};

// Neutral, low-contrast badges: category and cadence, never ratings.
const badge = "inline-flex items-center rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider";
const categoryTone: Record<Meetup["category"], string> = {
  Community: "text-accent-soft",
  Builders: "text-star",
};

const organizerLinkLabel: Record<Meetup["platform"], string> = {
  Meetup: "Organizer on Meetup",
  X: "Organizer on X",
  Web: "Organizer website",
};

const conferenceStatus: Record<Conference["status"], string> = {
  confirmed: "Confirmed dates",
  window: "Announced window",
  past: "Past edition",
};

const regionAnchor = (region: string) => region.toLowerCase().replaceAll(" ", "-");

export default function EventsPage() {
  const regionLinks = [
    ...cities.map((city) => ({
      label: city.name,
      count: meetups.filter((group) => group.metro === city.metro).length,
      href: meetups.some((meetup) => meetup.metro === city.metro)
        ? `#${city.slug}`
        : cityPath(city),
    })),
    ...METROS.filter((metro) =>
      !cities.some((city) => city.metro === metro) &&
      meetups.some((meetup) => meetup.metro === metro),
    ).map((metro) => ({ label: metro, count: meetups.filter((group) => group.metro === metro).length, href: `#${regionAnchor(metro)}` })),
  ];

  // ItemList JSON-LD (names + links only — no unverified dates, which would
  // violate Google's Event rich-result guidelines).
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Texas Bitcoin Events",
    itemListElement: [...meetups, ...conferences].map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: e.name,
      url: e.url,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(itemListJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <LoneStar className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 text-accent/[0.05]" />
        <div className="mx-auto max-w-6xl px-5 pb-9 pt-12 sm:pt-16">
          <nav className="text-xs text-muted-2">
            <Link href="/" className="hover:text-accent-soft">
              Home
            </Link>{" "}
            / Events
          </nav>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Texas Bitcoin Events
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Find active, Bitcoin-focused meetups across Texas. Browse free
            without an account, then confirm the exact date, venue, and RSVP
            requirements on the organizer’s page.
          </p>
          <p className="mt-3 text-sm text-muted-2">Last verified {LAST_VERIFIED}</p>
          <nav aria-label="Browse by region" className="mt-6">
            <ul className="flex flex-wrap gap-2 text-sm">
              {regionLinks.map(({ href, label, count }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex rounded-full border border-border bg-surface px-3.5 py-2 font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent-soft"
                  >
                    {label} · {count} verified {count === 1 ? "group" : "groups"}
                  </Link>
                  {count === 0 && <Link className="ml-2 underline" href="/events/submit" aria-label={`Submit a meetup in ${label}`}>Submit a meetup</Link>}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Meetups by region */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:py-12">
        <div className="flex items-center gap-2 text-accent">
          <MapPin className="h-5 w-5" strokeWidth={1.5} />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Meetups by region
          </h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Explore coffee meetups, casual socials, and technical discussions.
        </p>

        <div className="mt-8 space-y-10">
          {METROS.map((metro) => {
            const groups = meetups.filter((m) => m.metro === metro);
            if (groups.length === 0) return null;
            const hub = cities.find((city) => city.metro === metro);
            return (
              <div
                key={metro}
                id={hub?.slug ?? regionAnchor(metro)}
                className="scroll-mt-24"
              >
                <h3 className="flex flex-wrap items-center gap-2 font-display text-xl font-semibold">
                  <LoneStar className="h-4 w-4 text-accent" />
                  {hub ? (
                    <Link href={cityPath(hub)} className="hover:text-accent-soft">
                      {metro}
                    </Link>
                  ) : (
                    metro
                  )}
                  {hub && (
                    <Link
                      href={`${cityPath(hub)}/flyer`}
                      className="no-print ml-auto rounded-lg border border-border px-2.5 py-1 font-sans text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                      Print local meetup flyer
                    </Link>
                  )}
                </h3>
                <div className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
                  {groups.map((m) => (
                    <a
                      key={m.name}
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col bg-surface p-5 transition-colors hover:bg-surface-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-medium text-foreground">
                          {m.name}
                        </span>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-2 transition-colors group-hover:text-accent" />
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {m.focus}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-2">
                        <span className={`${badge} ${categoryTone[m.category]}`}>{m.category}</span>
                        <span className={`${badge} text-muted`}>{m.cadence}</span>
                        <span className={`${badge} text-muted`}>{m.bitcoin_only ? "Bitcoin-only" : "Bitcoin-focused"}</span>
                      </div>
                      <p className="mt-2 text-[11px] text-muted-2">
                        <span className="font-medium text-accent-soft">{organizerLinkLabel[m.platform]}</span>
                        {" · "}Verified {formatVerified(m.last_verified)}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="conferences-heading" className="mx-auto max-w-6xl px-5 pb-10">
        <div className="border-t border-border pt-7">
          <h2 id="conferences-heading" className="font-display text-xl font-semibold tracking-tight">
            Conferences &amp; Summits
          </h2>
          <ul className="mt-3 divide-y divide-border">
            {conferences.map((conference) => (
              <li key={conference.name}>
                <a
                  href={conference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 py-3"
                >
                  <div>
                    <h3 className="font-medium text-foreground group-hover:text-accent-soft">
                      {conference.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {conferenceStatus[conference.status]} · {conference.cadence} · {conference.location}
                    </p>
                    <p className="mt-1 text-sm text-muted-2">{conference.blurb}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted-2 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8">
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          Explore the{" "}
          <Link href="/texas-bitcoin-law-timeline" className="underline hover:text-accent-soft">
            Texas Bitcoin Law Timeline
          </Link>{" "}
          or find merchant maps, node data, and energy tools in{" "}
          <Link href="/texas-bitcoin-resources" className="underline hover:text-accent-soft">
            Texas Bitcoin Resources
          </Link>.
        </p>
      </section>

      {/* Submit CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-6 py-10 sm:px-10">
          <LoneStar className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-accent/[0.06]" />
          <div className="relative max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Submit a meetup or report a change
            </h2>
            <p className="mt-3 text-muted">
              Send the name, region, usual format and cadence, Bitcoin focus,
              and a public organizer link. For corrections, include the
              existing listing and what changed.
            </p>
            <Link
              href="/events/submit"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-semibold text-[#1a1206] transition-colors hover:bg-accent-soft"
            >
              Send a listing or correction
            </Link>
            <p className="mt-3 text-xs text-muted-2">
              Inclusion is editorial and free; see our{" "}
              <Link href="/disclaimer" className="underline hover:text-accent-soft">
                disclosures
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
