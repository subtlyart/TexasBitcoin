import { EventSymbol } from "./event-symbols";
import { ArrowUpRight } from "lucide-react";
import { formatVerified, type Meetup } from "@/lib/events";

export function MeetupRows({ groups, heading: Heading = "h4" }: { groups: Meetup[]; heading?: "h3" | "h4" }) {
  return (
    <ul data-meetup-rows="" className="divide-y divide-border">
      {groups.map(group => (
        <li key={group.url} className="grid gap-x-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <Heading className="font-semibold">{group.name}</Heading>
            <p className="my-1 text-sm font-medium text-star"><EventSymbol kind={group.category === "Builders" ? "builder" : "meetup"} /> {group.format && group.format + " · "}{group.cadence} · {group.category} · {group.bitcoin_only ? "Bitcoin-only" : "Bitcoin-focused"}</p>
            <p className="max-w-prose text-sm leading-relaxed text-muted">{group.focus}</p>
          </div>
          <div className="text-sm sm:text-right">
            <a href={group.url} className="directory-link">
              Organizer{group.platform !== "Web" && ` on ${group.platform}`}<span className="sr-only"> for {group.name}</span> <ArrowUpRight aria-hidden size={14} />
            </a>
            <p className="text-xs tabular-nums text-muted">Verified <time dateTime={group.last_verified}>{formatVerified(group.last_verified)}</time></p>
          </div>
        </li>
      ))}
    </ul>
  );
}
