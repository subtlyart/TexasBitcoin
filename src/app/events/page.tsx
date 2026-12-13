import { EventAtlas, ConferenceCalendar } from "@/components/event-atlas";
import { EventSymbol, MetroBadge } from "@/components/event-symbols";
import { ConferenceRecord } from "@/components/conference-record";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { MeetupRows } from "@/components/meetup-rows";
import { site } from "@/lib/site";
import { cardImages } from "@/lib/reference-cards";
import {
  meetups,
  conferences,
  LAST_VERIFIED,
  formatVerified,
  LAST_VERIFIED_ISO,
} from "@/lib/events";
import { cities, cityPath, meetupRegions } from "@/lib/cities";

export const metadata: Metadata = {
  title: "Texas Bitcoin Events — Meetups & Conferences",
  description:
    "Active Bitcoin meetups and conferences across Texas, each one linked to the organizer. Free, and open for the ones we missed.",
  alternates: { canonical: `${site.url}/events` },
  openGraph: {
    images: cardImages("events"),
    type: "website",
    title: "Texas Bitcoin Events — Meetups & Conferences",
    description:
      "Active Bitcoin meetups and conferences across Texas, each one linked to the organizer. Free, and open for the ones we missed.",
    url: `${site.url}/events`,
  },
};

export default function EventsPage() {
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
            <span><strong>{cities.length}</strong> regional hubs</span>
            <span>Directory verified <time dateTime={LAST_VERIFIED_ISO}>{LAST_VERIFIED}</time></span>
            <Link className="directory-link font-semibold sm:ml-auto" href="/events/submit">Submit or update a listing →</Link>
          </div>
        </div>

        <nav id="all-metros" tabIndex={-1} aria-label="Meetup regions and directory sections" className="directory-jumps no-print scroll-mt-20 py-3">
          <a href="#recurring-heading">All meetups</a>
          {meetupRegions.map(({ id, name }) => <a key={id} href={`#${id}`}>{name}</a>)}
          <a href="#conferences-heading">Annual conferences</a>
          <a href="#meetup-atlas">Map &amp; cadence</a>
          <a href="#local-flyers">Printable flyers</a>
        </nav>

        <section aria-labelledby="recurring-heading" className="py-4">
          <h2 id="recurring-heading" tabIndex={-1} className="scroll-mt-24 mb-3 font-display text-3xl font-semibold">Recurring meetups</h2>
          {meetupRegions.map(({ id, name, hub, groups }) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={id + "-name"} className="directory-metro">
              <div>
                <h3 id={id + "-name"} className="flex items-center gap-2 font-display text-2xl font-semibold"><MetroBadge city={hub} />{name}</h3>
                <span className="directory-status">{groups.length} {groups.length === 1 ? "group" : "groups"}</span>
                <p className="mt-2 text-xs tabular-nums text-muted">Region verified <time dateTime={hub.last_verified}>{formatVerified(hub.last_verified)}</time></p>
                <div className="no-print flex flex-wrap gap-x-4 text-sm">
                  <Link href={cityPath(hub)} className="directory-link" aria-label={name + " regional hub"}>Regional hub</Link>
                  <Link href={cityPath(hub) + "/flyer"} className="directory-link" aria-label={name + " printable meetup flyer"}><EventSymbol kind="flyer" />Printable flyer</Link>
                </div>
              </div>
              <div>
                {groups.length ? <MeetupRows groups={groups} /> : <p className="text-sm text-muted">No recurring group verified here yet. <Link className="directory-link" href={`/events/submit#city=${id}`}>Submit a meetup</Link></p>}
                <a className="directory-reset directory-link text-sm" href="#all-metros">Show all regions ↑</a>
              </div>
            </section>
          ))}
        </section>

        <EventAtlas />

        <section aria-labelledby="conferences-heading" className="border-y border-border bg-surface px-4 py-5 sm:px-7">
          <h2 id="conferences-heading" tabIndex={-1} className="scroll-mt-24 font-display text-3xl font-semibold">Annual conferences</h2>
          <ConferenceCalendar />
          <p className="mt-3 text-sm text-muted">
            <a href="/events/conferences.ics" download className="directory-link">Download confirmed conferences (.ics)</a> · All-day dates. Check the organizer’s page for changes.
          </p>
          <ul className="mt-3 divide-y divide-border">{conferences.map(event => <ConferenceRecord key={event.url} event={event} />)}</ul>
        </section>

        <section className="py-7" aria-labelledby="organizer-tools">
          <h2 id="organizer-tools" className="font-display text-2xl font-semibold">Organizer &amp; newcomer links</h2>
          <div className="flex flex-wrap gap-x-6 text-sm">
            <Link href="/events/submit" className="directory-link">Submit a listing or correction</Link>
            <Link href="/start-here" className="directory-link">Attending for the first time?</Link>
          </div>
          <nav id="local-flyers" tabIndex={-1} aria-label="Print or share a local meetup flyer" className="scroll-mt-24 no-print flex flex-wrap items-center gap-x-4 border-y border-border text-sm">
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
