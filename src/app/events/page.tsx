import { EventAtlas, ConferenceCalendar } from "@/components/event-atlas";
import { EventSymbol, MetroBadge } from "@/components/event-symbols";
import { ConferenceRecord } from "@/components/conference-record";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { MeetupRows } from "@/components/meetup-rows";
import { site } from "@/lib/site";
import { ogImages } from "@/lib/og";
import {
  meetups,
  conferences,
  METROS,
  LAST_VERIFIED,
  formatVerified,
  LAST_VERIFIED_ISO,
} from "@/lib/events";
import { cities, cityPath, meetupsForCity } from "@/lib/cities";

export const metadata: Metadata = {
  title: "Texas Bitcoin Events — Meetups & Conferences",
  description:
    "Active Bitcoin meetups and conferences across Texas, each one linked to the organizer. Free, and open for the ones we missed.",
  alternates: { canonical: `${site.url}/events` },
  openGraph: {
    images: ogImages("Texas Bitcoin Events — Meetups & Conferences"),
    type: "website",
    title: "Texas Bitcoin Events — Meetups & Conferences",
    description:
      "Active Bitcoin meetups and conferences across Texas, each one linked to the organizer. Free, and open for the ones we missed.",
    url: `${site.url}/events`,
  },
};

const regionAnchor = (region: string) => region.toLowerCase().replaceAll(" ", "-");

export default function EventsPage() {
  const regions = [
    ...cities.map((hub) => ({ hub, name: hub.name, id: hub.slug, groups: meetupsForCity(hub) })),
    ...METROS.filter((metro) => !cities.some((hub) => hub.metro === metro))
      .map((metro) => ({ hub: null, name: metro, id: regionAnchor(metro), groups: meetups.filter((m) => m.metro === metro) }))
      .filter((region) => region.groups.length > 0),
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
      ...("cadence" in e
        ? { item: { "@type": "EventSeries", name: e.name, url: e.url } }
        : { name: e.name, url: e.url }),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(itemListJsonLd) }}
      />

      <div className="event-directory mx-auto max-w-6xl px-5">
        <div className="border-b border-border pt-7">
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Texas Bitcoin Events</h1>
          <p className="mt-2 max-w-prose text-muted">Find a recurring meetup or annual conference. Confirm the next date, venue and RSVP details with the organizer.</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 border-t border-border py-1 text-sm tabular-nums">
            <span><strong>{meetups.length}</strong> groups</span>
            <span><strong>{cities.length}</strong> metro hubs</span>
            <span>Verified <time dateTime={LAST_VERIFIED_ISO}>{LAST_VERIFIED}</time></span>
            <Link className="directory-link font-semibold sm:ml-auto" href="/events/submit">Submit or update a listing →</Link>
          </div>
        </div>

        <nav id="all-metros" tabIndex={-1} aria-label="Choose a meetup region or annual conferences" className="directory-jumps no-print scroll-mt-20 py-3">
          <a href="#all-metros">All metros</a>
          {regions.map(({ id, name }) => <a key={id} href={`#${id}`}>{name}</a>)}
          <a href="#conferences-heading">Annual conferences ↓</a>
        </nav>

        <EventAtlas />

        <section aria-labelledby="recurring-heading" className="py-4">
          <h2 id="recurring-heading" className="mb-3 font-display text-3xl font-semibold">Recurring meetups</h2>
          {regions.map(({ id, name, hub, groups }) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={id + "-name"} className="directory-metro">
              <div>
                <h3 id={id + "-name"} className="flex items-center gap-2 font-display text-2xl font-semibold">{hub && <MetroBadge city={hub} />}{name}</h3>
                <span className="directory-status">{groups.length} {groups.length === 1 ? "group" : "groups"}</span>
                {hub && <>
                  <p className="mt-2 text-xs tabular-nums text-muted">City verified <time dateTime={hub.last_verified}>{formatVerified(hub.last_verified)}</time></p>
                  <div className="no-print flex flex-wrap gap-x-4 text-sm">
                    <Link href={cityPath(hub)} className="directory-link" aria-label={name + " city hub"}>City hub</Link>
                    <Link href={cityPath(hub) + "/flyer"} className="directory-link" aria-label={name + " printable meetup flyer"}><EventSymbol kind="flyer" />Printable flyer</Link>
                    <Link href="/es/empieza-aqui" lang="es" className="directory-link"><EventSymbol kind="spanish" />Empieza aquí</Link>
                  </div>
                </>}
              </div>
              <div>
                {groups.length ? <MeetupRows groups={groups} /> : <p className="text-sm text-muted">No recurring group verified here yet. <Link className="directory-link" href={`/events/submit#city=${id}`}>Submit a meetup</Link></p>}
                <a className="directory-reset directory-link text-sm" href="#all-metros">Show all metros ↑</a>
              </div>
            </section>
          ))}
        </section>

        <section aria-labelledby="conferences-heading" className="border-y border-border bg-surface px-4 py-5 sm:px-7">
          <h2 id="conferences-heading" tabIndex={-1} className="scroll-mt-24 font-display text-3xl font-semibold">Annual conferences</h2>
          <ConferenceCalendar />
          <ul className="mt-3 divide-y divide-border">{conferences.map(event => <ConferenceRecord key={event.url} event={event} />)}</ul>
        </section>

        <section className="py-7" aria-labelledby="organizer-tools">
          <h2 id="organizer-tools" className="font-display text-2xl font-semibold">Organizer &amp; newcomer links</h2>
          <div className="flex flex-wrap gap-x-6 text-sm">
            <Link href="/events/submit" className="directory-link">Submit a listing or correction</Link>
            <Link href="/start-here" className="directory-link">Attending for the first time?</Link>
          </div>
          <nav aria-label="Print or share a local meetup flyer" className="no-print flex flex-wrap items-center gap-x-4 border-y border-border text-sm">
            <strong>Local flyers</strong>
            {cities.map(city => <Link key={city.slug} className="directory-link" href={cityPath(city) + "/flyer"} aria-label={city.name + " meetup flyer"}>{city.name}</Link>)}
          </nav>
          <p className="text-sm text-muted">Listings are free. <Link className="directory-link" href="/disclaimer">Disclosures</Link></p>
          <div className="flex flex-wrap gap-x-5 text-sm">
            <Link href="/texas-bitcoin-law-timeline" className="directory-link">Texas Bitcoin Law Timeline</Link>
            <Link href="/texas-bitcoin-resources" className="directory-link">Texas Bitcoin Resources</Link>
          </div>
        </section>
      </div>
    </>
  );
}
