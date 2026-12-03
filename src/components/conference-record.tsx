import { type Conference, conferenceLabel } from "@/lib/events";
import { jsonLd } from "@/lib/json-ld";

export function ConferenceRecord({ event }: { event: Conference }) {
  const { start_date: start, end_date: end } = event;
  if (!start || !end) return <>{conferenceLabel(event)} · {event.location}</>;
  const published = event.edition_record_published;
  const record = {
    "@context": "https://schema.org", "@type": "Event",
    name: event.name, url: event.url, startDate: start, endDate: end,
    subjectOf: {
      "@type": "CreativeWork", name: event.name,
      datePublished: published, dateModified: [published, event.last_verified].sort().at(-1),
      citation: [event.source_url],
    },
    location: { "@type": "Place", name: event.location },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(record) }} />
    {conferenceLabel(event)} · {event.location}
    <span className="block text-sm">Edition dates: <time dateTime={start}>{start}</time> – <time dateTime={end}>{end}</time>. Listing published {published}; organizer record checked {event.last_verified}.</span>
  </>;
}
