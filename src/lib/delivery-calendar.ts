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
