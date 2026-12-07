// Texas Bitcoin events directory: typed access to src/data/events.json.
//
// Meetup schedules live with organizers. Conference listings may include
// organizer-confirmed dates or windows. See README.md for the review workflow.

import data from "@/data/events.json";

export type Metro = "Austin" | "Houston" | "Dallas–Fort Worth" | "San Antonio" | "East Texas";
export type EventCategory = "Community" | "Builders" | "Conference";

export interface Meetup {
  name: string;
  metro: Metro;
  category: Exclude<EventCategory, "Conference">;
  cadence: string; // qualitative, e.g. "Monthly"
  url: string;
  platform: "Meetup" | "X" | "Web";
  focus: string;
  format?: "In person";
  bitcoin_only: boolean;
  source_url: string;
  last_verified: string; // YYYY-MM-DD
  /** @deprecated alias kept for older call sites */
  bitcoinOnly?: boolean;
}

export interface Conference {
  name: string;
  location: string;
  category: "Conference";
  start_date: string | null;
  end_date: string | null;
  edition_year: number;
  edition_record_published: string;
  next_edition_status: "confirmed" | "completed_awaiting_next" | "tba";
  announced_window?: string;
  metro: Metro | null;
  url: string;
  blurb: string;
  source_url: string;
  last_verified: string;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const label = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};

export const METROS = data.metros as Metro[];
export const LAST_VERIFIED_ISO: string = data.last_verified;
export const LAST_VERIFIED = label(data.last_verified);
export const formatVerified = label;

export const meetups: Meetup[] = (data.meetups as Meetup[]).map((m) => ({ ...m, bitcoinOnly: m.bitcoin_only }));
const texasToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/** True once an edition has ended (by date in Texas) or is marked held. */
export const isHeld = (event: Conference, today = texasToday()) =>
  event.next_edition_status === "completed_awaiting_next" || Boolean(event.end_date && event.end_date < today);

export function conferenceStatus(event: Conference, today = texasToday()) {
  if (isHeld(event, today)) return "Edition held";
  if (!event.start_date || !event.end_date) return "Dates TBA";
  return today < event.start_date ? "Upcoming" : "In progress";
}

/** Upcoming editions first (soonest first), then undated, then held editions. */
export function sortConferences(list: Conference[], today = texasToday()): Conference[] {
  const rank = (e: Conference) => (isHeld(e, today) ? 2 : e.start_date ? 0 : 1);
  return [...list].sort((a, b) => rank(a) - rank(b) || (a.start_date ?? "").localeCompare(b.start_date ?? "") || a.name.localeCompare(b.name));
}

export const conferences = sortConferences(data.conferences as Conference[]);

export function conferenceLabel(event: Conference, today = texasToday()) {
  if (isHeld(event, today)) {
    return `${event.edition_year} Edition Held — Check Organizer for ${event.edition_year + 1} Dates`;
  }
  if (event.next_edition_status === "confirmed" && event.start_date && event.end_date) {
    const dates = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
    return dates.formatRange(new Date(event.start_date), new Date(event.end_date));
  }
  return `${event.announced_window ?? event.edition_year} · Check organizer for dates`;
}
