export const reviewDate = "2026-12-31";
export const corsicanaDates = "Riot’s 10-Q says delivery begins in June 2027. Its same-day results release lists September 2027 for the first 400 MW of powered pads. The start remains unresolved.";
export const evidence = {
  lease: { label: "Riot · November 4, 2026 · Form 10-Q", url: "https://www.sec.gov/Archives/edgar/data/1167419/000110465926122417/riot-20260930x10q.htm" },
  pads: { label: "Riot · November 4, 2026 · Three-phase schedule", url: "https://www.riotplatforms.com/riot-platforms-reports-third-quarter-2026-financial-results-and-strategic-highlights/" },
  original: { label: "Galaxy · Q3 2025 · Phase I forecast", url: "https://www.sec.gov/Archives/edgar/data/1859392/000185939225000073/glxy-20250930xpressrelease.htm" },
  delivery: { label: "Galaxy · October 27, 2026 · Delivery and construction", url: "https://investor.galaxy.com/news-releases/news-release-details/galaxy-announces-third-quarter-2026-financial-results" },
  expansion: { label: "Galaxy · July 2026 · Phase II buildout", url: "https://www.galaxy.com/newsroom/galaxy-completes-phase-i-of-its-helios-data-center-campus" },
  amendment: { label: "Cipher · September 25, 2026 · Lease amendment", url: "https://investors.cipherdigital.com/news-releases/news-release-details/cipher-digital-expands-barber-lake-lease-term-20-years/" },
  halls: { label: "Cipher · November 2, 2026 · Barber Lake schedule, slide 11 (PDF)", url: "https://investors.cipherdigital.com/static-files/2fbbb1c7-59b4-4f0c-8a01-1868499d05cd#page=11" },
};

export const facilities = {
  helios: "Galaxy Helios", "barber-lake": "Cipher Barber Lake", corsicana: "Riot Corsicana",
};
export const statuses = ["Scheduled", "Delivered", "Revised", "Awaiting confirmation"] as const;
export const quarters = [2026, 2027, 2028].flatMap(year => [1, 2, 3, 4].map(q => year + " Q" + q));
type Entry = {
  id: string;
  site: keyof typeof facilities;
  title: string;
  periods: string[];
  status: typeof statuses[number];
  original: string;
  latest: string;
  result: string;
  refs: (keyof typeof evidence)[];
};

export const calendar: Entry[] = [
  {
    id: "helios-first", site: "helios", title: "Phase I · 133 MW of critical IT",
    periods: ["2026 Q2"], status: "Delivered", original: "First half of 2026",
    latest: "By June 30, 2026",
    result: "Galaxy confirmed delivery to CoreWeave by quarter end. The public announcement followed in July.",
    refs: ["original", "delivery", "expansion"],
  },
  {
    id: "halls-1-2", site: "barber-lake", title: "Halls 1 and 2 · Rent start",
    periods: ["2026 Q4"], status: "Awaiting confirmation", original: "Q4 2026",
    latest: "Q4 2026",
    result: "The November schedule retained this target. The cited disclosures do not confirm rent commencement for these halls.",
    refs: ["amendment", "halls"],
  },
  {
    id: "halls-3-4", site: "barber-lake", title: "Halls 3 and 4 · Rent start",
    periods: ["2026 Q4", "2027 Q1"], status: "Revised", original: "Q4 2026",
    latest: "Q4 2026 through Q1 2027",
    result: "Cipher widened the window by one quarter. A rent start for these halls remains unconfirmed in the cited schedule.",
    refs: ["halls", "amendment"],
  },
  {
    id: "hall-5", site: "barber-lake", title: "Hall 5 · Rent start",
    periods: ["2027 Q1"], status: "Scheduled", original: "Q1 2027", latest: "Q1 2027",
    result: "Cipher retained the original quarter. Look for confirmation that rent began on this hall.",
    refs: ["halls", "amendment"],
  },
  {
    id: "helios-second", site: "helios", title: "Phase II · First data halls",
    periods: ["2027 Q2"], status: "Scheduled", original: "First half of 2027", latest: "Q2 2027",
    result: "Galaxy narrowed its forecast in October. The first handover would cover part of a 260 MW IT buildout. The full phase has no delivery date here.",
    refs: ["expansion", "delivery"],
  },
  {
    id: "corsicana-first", site: "corsicana", title: "First powered pads · Conflicting dates",
    periods: ["2027 Q2", "2027 Q3"], status: "Awaiting confirmation",
    original: "June 2027 · 10-Q", latest: "September 2027 · Results release",
    result: corsicanaDates, refs: ["lease", "pads"],
  },
  {
    id: "corsicana-second", site: "corsicana", title: "Second powered pads · 200 MW",
    periods: ["2028 Q1"], status: "Scheduled", original: "January 2028", latest: "January 2028",
    result: "Riot expects to hand over powered pads. The tenant is responsible for installing computing equipment.",
    refs: ["pads"],
  },
  {
    id: "corsicana-third", site: "corsicana", title: "Final powered pads · 310 MW",
    periods: ["2028 Q3"], status: "Scheduled", original: "July 2028", latest: "July 2028",
    result: "This is the last scheduled tranche of the 910 MW lease. Tenant commissioning requires separate evidence.",
    refs: ["pads"],
  },
];

export function selectEntries(quarter: string, site: string, status: string) {
  return calendar.filter(row => (!quarter || row.periods.includes(quarter)) &&
    (!site || row.site === site) && (!status || row.status === status));
}

export const calendarPath = "/texas-ai-delivery-calendar";
export type Filters = { quarter: string; site: string; status: string };
export const unfiltered: Filters = { quarter: "", site: "", status: "" };
export const statusKey = (status: string) => status.toLowerCase().replaceAll(" ", "-");

export function readFilters(search: string): Filters {
  const query = new URLSearchParams(search);
  return {
    quarter: quarters.find(q => q.replace(" ", "-") === query.get("quarter")) ?? "",
    site: Object.keys(facilities).find(id => id === query.get("project")) ?? "",
    status: statuses.find(s => statusKey(s) === query.get("status")) ?? "",
  };
}

export function briefingPath(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.quarter) params.set("quarter", filters.quarter.replace(" ", "-"));
  if (filters.site) params.set("project", filters.site);
  if (filters.status) params.set("status", statusKey(filters.status));
  return calendarPath + (params.size ? "?" + params.toString() : "") + "#briefing";
}

// Anchor the homepage to the editorial review, even when the clock rolls over.
const reviewed = new Date(reviewDate);
const next = new Date(Date.UTC(reviewed.getUTCFullYear(), Math.floor(reviewed.getUTCMonth() / 3) * 3 + 3, 1));
export const nextQuarter = next.getUTCFullYear() + " Q" + (Math.floor(next.getUTCMonth() / 3) + 1);

export function briefingRows(filters: Filters, url: string) {
  return selectEntries(filters.quarter, filters.site, filters.status).map(row => ({
    reviewed: reviewDate, selected_quarter: filters.quarter || "All quarters",
    record_id: row.id, project: facilities[row.site], milestone: row.title, status: row.status,
    applicable_quarters: row.periods.join(" | "),
    forecast_or_filing: row.original, window_outcome_or_announcement: row.latest,
    evidence_note: row.result,
    sources: row.refs.map(key => evidence[key].label).join(" | "),
    source_urls: row.refs.map(key => evidence[key].url).join(" | "),
    briefing_url: url,
  }));
}

// A lead belongs to its exact records, so hiding a project also hides its claims.
const leads: Record<string, string> = {
  "helios-first": "Galaxy confirmed the first handover by the end of June. July dates the announcement.",
  "halls-1-2": "Cipher kept its fourth-quarter target for the first two halls. The open question is when rent actually began.",
  "halls-3-4": "The window for halls 3 and 4 widened into 2027. The revised schedule alone cannot establish a missed handover.",
  "hall-5": "Watch for confirmation that the fifth hall began earning rent in the first quarter.",
  "helios-second": "Watch for the first Phase II handover. The 260 MW figure covers the entire buildout.",
  "corsicana-first": "Riot gave two dates for one start. Both remain on the calendar until the company clarifies the schedule.",
  "corsicana-second": "The January target concerns powered pads. Tenant equipment can follow on a different schedule.",
  "corsicana-third": "The final tranche would complete Riot’s planned pad deliveries. It would leave tenant commissioning to verify.",
  "halls-1-2,halls-3-4": "Cipher retained the target for the first two halls and widened the window for the next two. Check each rent start separately.",
  "halls-3-4,hall-5": "Two rent windows now overlap at Barber Lake. Cipher widened the window for halls 3 and 4 while retaining the original quarter for hall 5.",
  "helios-second,corsicana-first": "Galaxy expects its first Phase II halls. Riot’s first pad delivery may fall in a different quarter depending on which disclosure applies.",
};

export function briefingLead(entries: Entry[]) {
  if (!entries.length) return "";
  return leads[entries.map(row => row.id).join(",")] ??
    "Follow the dates by obligation. A rent start, a powered pad and a data hall each require different evidence of completion.";
}
