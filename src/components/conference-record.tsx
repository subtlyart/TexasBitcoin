import { EventSymbol } from "./event-symbols";
import { type Conference, conferenceLabel, conferenceStatus, formatVerified } from "@/lib/events";
import { jsonLd } from "@/lib/json-ld";

export function ConferenceDates({ start, end }: { start: string; end: string }) {
  if (start === end) return <time dateTime={start}>{formatVerified(start)}</time>;
  const [startYear, startMonth] = start.split("-");
  const [endYear, endMonth, endDay] = end.split("-");
  const first = formatVerified(start);
  const last = startYear === endYear && startMonth === endMonth
    ? `${Number(endDay)}, ${endYear}` : formatVerified(end);
  return <><time dateTime={start}>{startYear === endYear ? first.split(",")[0] : first}</time>–<time dateTime={end}>{last}</time></>;
}

function ConferenceSchema({ event }: { event: Conference }) {
  const { start_date: start, end_date: end } = event;
  if (!start || !end) return null;
  const published = event.edition_record_published;
  const [, locality, region] = event.location.match(/^([^,]+),\s*([A-Z]{2})$/) ?? [];
  const address = locality && { "@type": "PostalAddress", addressLocality: locality, addressRegion: region, addressCountry: "US" };
  const record = {
    "@context": "https://schema.org", "@type": "Event",
    name: event.name, url: event.url, startDate: start, endDate: end,
    subjectOf: {
      "@type": "CreativeWork", name: event.name,
      datePublished: published, dateModified: [published, event.last_verified].sort().at(-1),
      citation: [event.source_url],
    },
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: event.location, ...(address && { address }) },
    organizer: { "@type": "Organization", name: event.name, url: event.url },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(record) }} />;
}

export function ConferenceRecord({ event }: { event: Conference }) {
  const dated = Boolean(event.start_date && event.end_date);
  const status = conferenceStatus(event);
  return (
    <li className="grid gap-x-6 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,0.65fr)]">
      <ConferenceSchema event={event} />
      <div>
        <span className="directory-status"><EventSymbol kind="conference" /> {status}</span>
        <h3 className="font-display text-xl font-semibold">
          <a href={event.url} className="directory-link">{event.name} <span aria-hidden>↗</span></a>
        </h3>
        <p className="text-sm text-muted">{event.blurb}</p>
      </div>
      <div className="mt-2 text-sm tabular-nums">
        <p className="font-medium">{dated && status !== "Edition held" ? <ConferenceDates start={event.start_date!} end={event.end_date!} /> : conferenceLabel(event)}</p>
        <p>{event.location}</p>
        {dated && status === "Edition held" && <p className="text-xs text-muted">Edition dates: <ConferenceDates start={event.start_date!} end={event.end_date!} /></p>}
        {dated && <p className="mt-1 text-xs text-muted">Listing published <time dateTime={event.edition_record_published}>{formatVerified(event.edition_record_published)}</time>.</p>}
        <p className="text-xs text-muted">Verified <time dateTime={event.last_verified}>{formatVerified(event.last_verified)}</time>.</p>
      </div>
    </li>
  );
}
