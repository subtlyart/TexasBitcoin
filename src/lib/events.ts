// Texas Bitcoin events directory: typed access to src/data/events.json.
//
// PHILOSOPHY: We are an open aggregator, not a walled garden. We curate and
// link straight to each organizer's page (the source of truth for the next
// date) rather than duplicating volatile dates we can't keep fresh. Every
// entry has a real, working link and its own last_verified date. Cadence is
// qualitative; "next date" lives at the link.
//
// Edit the JSON, not this file. `npm run validate` checks it; `npm run
// check-links` checks the organizer links. (Oct 2026: Bitcoin Builders Club
// and Frisco Bitcoin moved to Luma; San Antonio Bitcoin Club was pruned with no
// verifiable successor. Nov 30, 2026: NABS 2026 marked as held.)

import data from "@/data/events.json";

export type Metro = "Austin" | "Houston" | "Dallas–Fort Worth" | "San Antonio";
export type EventCategory = "Community" | "Builders" | "Conference";

export interface Meetup {
  name: string;
  metro: Metro;
  category: Exclude<EventCategory, "Conference">;
  cadence: string; // qualitative, e.g. "Monthly"
  url: string;
  platform: "Meetup" | "X" | "Web";
  focus: string;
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
  cadence: string;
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
export const conferences = data.conferences as Conference[];
