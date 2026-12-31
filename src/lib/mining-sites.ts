import { corsicanaDates, evidence } from "./delivery-calendar.ts";
// Texas Bitcoin mining map — the dataset.
//
// PHILOSOPHY: Same as the events directory — verified entries only, every
// datable claim sourced. Capacity figures are the operator's own published
// numbers (or reputable trade press) and carry the caveat in `mwLabel`.
// Sites that pivoted to AI/HPC stay on the map: the arc from ASIC to GPU is
// part of the Texas story, not a departure from it.
//
// Keep the date of the last full review separate from targeted site checks.

export const MAP_UPDATED = "2026-12-31";
export const MAP_LAST_VERIFIED = "December 12, 2026";

export type SiteStatus = "mining" | "hybrid" | "ai" | "announced" | "historic";

export const STATUS_LABELS: Record<SiteStatus, string> = {
  mining: "Bitcoin mining",
  hybrid: "Mining + AI/HPC pivot underway",
  ai: "AI/HPC data center",
  announced: "Announced / in development",
  historic: "Historic site",
};

export interface MiningSource {
  id: number;
  label: string;
  url: string;
}

export interface MiningSite {
  id: string;
  name: string;
  operator: string;
  location: string; // "Town · County"
  lat: number;
  lng: number;
  /** Headline capacity used for pin sizing (MW). */
  mw: number;
  /** Human caveat — what the number actually is. */
  mwLabel: string;
  /**
   * Year the site first came online — for a mine, the year it first mined
   * Bitcoin; for an AI-native or announced campus, the year it enters (or is
   * expected to enter) service. Drives the timeline scrubber.
   */
  yearOnline: number;
  status: SiteStatus;
  /** True for campuses purpose-built for AI that never mined Bitcoin. */
  aiNative?: boolean;
  /** Year the AI/HPC pivot began, for hybrid/ai sites. */
  pivotYear?: number;
  story: string;
  sourceIds: number[];
  verified: string;
}

// Numbered, primary-first. Rendered on-page; every site points here.
export const miningSources: MiningSource[] = [
  { id: 1, label: "Riot Platforms — Rockdale facility (700 MW developed)", url: "https://www.riotplatforms.com/bitcoin-mining/rockdale/" },
  { id: 2, label: "Riot Platforms — January 2025 Production and Operations Update (SEC exhibit): Corsicana 400 MW mining, 1 GW approved, AI/HPC evaluation", url: "https://www.sec.gov/Archives/edgar/data/1167419/000155837025000282/riot-20250121xex99d1.htm" },
  { id: 3, label: "Fortune — Inside Whinstone/Riot's Rockdale mine (March 2022)", url: "https://fortune.com/2022/03/08/crypto-bitcoin-mining-texas-whinstone-riot-chad-harris/" },
  { id: 4, label: "CNBC — Bitcoin mining giants Bitdeer, Riot in Rockdale, Texas (October 2021)", url: "https://www.cnbc.com/2021/10/31/bitcoin-mining-giants-bitdeer-riot-blockchain-in-rockdale-texas.html" },
  { id: 5, label: "Global Energy Monitor — Bitdeer Rockdale facility profile", url: "https://www.gem.wiki/BitDeer_Douglas_County_facility" },
  { id: 6, label: "MARA (GlobeNewswire) — Definitive agreement to acquire two mining sites for $178.6M, 390 MW total (December 2023)", url: "https://www.globenewswire.com/news-release/2023/12/19/2798469/0/en/Marathon-Digital-Holdings-Enters-Definitive-Agreement-To-Acquire-Multiple-Bitcoin-Mining-Sites-for-179-Million.html" },
  { id: 7, label: "Blockspace — Nine Texas residents sue MARA, expanding Granbury noise fight (2026)", url: "https://blockspace.media/insight/nine-texas-residents-sue-mara-expanding-granbury-bitcoin-mine-noise-fight/" },
  { id: 8, label: "Earthjustice — Granbury residents sue local Bitcoin mine over noise (October 2024)", url: "https://earthjustice.org/press/2024/granbury-residents-sue-local-bitcoin-mine-over-health-threatening-noise-pollution" },
  { id: 9, label: "Cipher Mining — business update (SEC exhibit): Odessa 207 MW", url: "https://www.sec.gov/Archives/edgar/data/1819989/000181998925000034/exh992ciphermining_busin.htm" },
  { id: 10, label: "Data Center Dynamics — Cipher launches Black Pearl Bitcoin mining site in Winkler County (2025)", url: "https://www.datacenterdynamics.com/en/news/cipher-mining-launches-150mw-black-pearl-bitcoin-mining-site-in-texas/" },
  { id: 11, label: "The Block — Galaxy delivers 133 MW of critical IT load to CoreWeave as Helios turns AI hub (July 2026)", url: "https://www.theblock.co/post/407396/galaxy-delivers-133-mw-of-critical-it-load-to-coreweave-as-helios-bitcoin-mine-turns-ai-hub" },
  { id: 12, label: "Cleanview — Hut 8 King Mountain data center, Upton County (280 MW, operational 2022)", url: "https://cleanview.co/data-centers/texas/2806/hut-8-king-mountain-crypto-mining" },
  { id: 13, label: "Core Scientific — $1.2B CoreWeave expansion at Denton brings critical IT load to ~260 MW (February 2025)", url: "https://investors.corescientific.com/news-events/press-releases/detail/110/core-scientific-and-coreweave-announce-1-2-billion-expansion-at-denton-tx-site" },
  { id: 14, label: "CoStar — Core Scientific converts Denton Bitcoin campus to $6.1B data center hub", url: "https://www.costar.com/article/394849102/core-scientific-converts-texas-bitcoin-campus-to-61-billion-data-center-hub-as-ai-industry-surges" },
  { id: 15, label: "The Block — Peter Thiel-backed Layer1 begins mining at its West Texas facility (February 2020)", url: "https://www.theblock.co/post/56337/peter-thiel-texas-bitcoin-mine-goes-live" },
  { id: 16, label: "Forbes — Why is this Peter Thiel-backed startup mining Bitcoin in West Texas? (February 2020)", url: "https://www.forbes.com/sites/christopherhelman/2020/02/28/why-is-this-peter-thiel-backed-startup-mining-bitcoin-in-west-texas/" },
  { id: 17, label: "CNBC — Texas paid Riot $31.7 million to shut down during August 2023 heat wave", url: "https://www.cnbc.com/2023/09/06/texas-paid-bitcoin-miner-riot-31point7-million-to-shut-down-in-august.html" },
  { id: 18, label: "Baxtel — MARA Granbury, TX data center profile (~300 MW)", url: "https://baxtel.com/data-center/marathon-digital-granbury-tx" },
  { id: 19, label: "CoinGeek — ERCOT's large-load interconnection queue reaches ~226 GW, dominated by AI data centers (2026)", url: "https://coingeek.com/ercots-queue-creates-challenges-for-texas-btc-miners/" },
  { id: 20, label: "The Block — Texas orders an audit of all data centers in ERCOT's interconnection queue; 'Batch Zero' paused, queue ~474 GW, ~90% data centers (August 4, 2026)", url: "https://www.theblock.co/news/ecosystems/2026-08-04-bernstein-texas-data-center-audit-410545" },
  { id: 21, label: "Hut 8 — Fully Commercializes 1 GW Beacon Point AI Data Center Campus (Nueces County) with two 15-year, 352 MW leases; $19.6B base-term value (2026)", url: "https://www.prnewswire.com/news-releases/hut-8-fully-commercializes-1-gw-beacon-point-ai-data-center-campus-with-second-352-mw-it-lease-bringing-campus-level-base-term-contract-value-to-19-6-billion-302829514.html" },
  { id: 22, label: "MARA (via StockTitan) — 8-K: agreement with HIF to acquire a Matagorda County powered-land site, up to 2 GW, milestone payments up to $600M (July 2026)", url: "https://www.stocktitan.net/news/MARA/mara-signs-agreement-with-hif-to-acquire-strategic-powered-land-site-nqvuby8e4d46.html" },
  { id: 23, label: "Cipher Mining — Form 8-K: Barber Lake (Mitchell County) 300 MW site leased to Fluidstack, ~$3B, Google backstop (2025)", url: "https://www.sec.gov/Archives/edgar/data/1819989/000095010325012168/dp234624_8k.htm" },
  { id: 24, label: "Bitdeer Technologies Group — September 2025 Production and Operations Update (AI/HPC conversion pipeline, including the Rockdale campus)", url: "https://ir.bitdeer.com/news-releases/news-release-details/bitdeer-announces-september-2025-production-and-operations" },
  { id: 25, label: "Riot Platforms — Q2 2026 results (August 10, 2026): 20-year, 191 MW Rockdale data center lease with a leading frontier AI lab, $9.1B initial term (~$16.1B with extensions); AMD signed January 16, 2026 as first tenant, 50 MW contracted; 1,587 BTC mined in Q2", url: "https://www.riotplatforms.com/riot-platforms-reports-second-quarter-2026-financial-results-and-strategic-highlights/" },
  { id: 26, label: "Blockspace — Riot's full 1 GW Corsicana campus under a non-binding LOI to a single tenant; analysts (KBW) identify the Rockdale frontier-lab tenant as Anthropic (August 2026)", url: "https://blockspace.media/insight/riot-corsicana-loi-756mw-ai-data-center/" },
  { id: 27, label: "Bitdeer — June 2026 production and operations update (July 21, 2026): Rockdale 563 MW online electrical capacity, planned usage crypto to colocation/AI cloud, \"in active evaluation of AI transition\"; 179 MW more at Rockdale in planning", url: "https://ir.bitdeer.com/news-releases/news-release-details/bitdeer-announces-june-2026-production-and-operations-update" },
  { id: 28, label: "Cipher Digital — Barber Lake lease extended to 20 years, contracted revenue over $9 billion (September 25, 2026): phased data-hall delivery from Q4 2026 through Q1 2027; first rent commencement expected in Q4 2026; no announcement that power has started", url: "https://www.globenewswire.com/news-release/2026/09/25/3369064/0/en/cipher-digital-expands-barber-lake-lease-term-to-20-years-increasing-revenue-over-9-billion.html" },
  { id: 29, label: "Riot Platforms — Q3 2026, Form 10-Q", url: "https://www.sec.gov/Archives/edgar/data/1167419/000110465926122417/riot-20260930x10q.htm" },
  { id: 30, label: "Galaxy Digital — Q3 2026, Form 10-Q", url: "https://www.sec.gov/Archives/edgar/data/1859392/000185939226000112/glxy-20260930.htm" },
  { id: 31, label: "Cipher Digital — Q3 2026, Form 10-Q", url: "https://www.sec.gov/Archives/edgar/data/1819989/000181998926000050/cifr-20260930.htm" },
  { id: 32, label: "Bitdeer — Q3 2026, Form 6-K exhibit", url: "https://www.sec.gov/Archives/edgar/data/1899123/000121390026117797/ea031140301ex99-1.htm" },
  { id: 33, label: "Hut 8 — Q3 2026, Form 10-Q", url: "https://www.sec.gov/Archives/edgar/data/1964789/000119312526446146/hut-20260930.htm" },
  { id: 34, label: "MARA — Q3 2026, Form 10-Q", url: "https://www.sec.gov/Archives/edgar/data/1507605/000150760526000028/mara-20260930.htm" },
  { id: 35, label: "MARA Holdings, 2025 Form 10-K, Central Texas operations and Granbury inference capabilities", url: "https://www.sec.gov/Archives/edgar/data/1507605/000150760526000007/mara-20251231.htm" },
  { id: 36, label: "CoreWeave, October 30, 2025 stockholder vote and termination of the proposed acquisition", url: "https://investors.coreweave.com/news/news-details/2025/CoreWeave-Comments-on-Core-Scientific-Stockholder-Vote/default.aspx" },
  { id: 37, label: "ERCOT - Batch Zero Eligibility Verification and Audit Report (December 10, 2026, PDF): 344 loads and 180,072 MW qualified, 18 loads and 11,237 MW disqualified", url: "https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf" },
  { id: 38, label: "ERCOT - Market notice M-E121826-01 (December 18, 2026): approvals to energize resume for base loads that passed verification; withdrawals and reductions through January 29, 2027", url: "https://www.ercot.com/services/comm/mkt_notices/M-E121826-01" },
  { id: 39, label: "AOL - Cipher Digital third quarter 2026 earnings call transcript (November 2, 2026): the ready-for-service notice for the first 51 MW of critical IT load at Barber Lake; the final hall due in the first quarter of 2027", url: "https://www.aol.com/articles/cipher-digital-cifr-q3-2026-165822000.html" },
  { id: 40, label: "Galaxy annual report · Helios acquisition (December 2022)", url: "https://investor.galaxy.com/static-files/143b862e-c003-4162-9654-3991c8ccafc2#page=27" },
  { id: 41, label: "Galaxy Q3 2024 results · nonbinding Helios term sheet", url: "https://investor.galaxy.com/static-files/6c06c354-b9cc-46c6-a6c2-924e23921b38#page=1" },
  { id: 42, label: "Galaxy Q2 2025 filing · initial lease and construction", url: "https://www.sec.gov/Archives/edgar/data/1859392/000185939225000031/a424b3-q2202510xq.htm" },
  { id: 43, label: "Galaxy · CoreWeave exercises its first option (April 2025)", url: "https://www.galaxy.com/newsroom/galaxy-announces-commitment-with-coreweave" },
  { id: 44, label: "Galaxy · Phase I delivery (July 2026)", url: "https://www.galaxy.com/newsroom/galaxy-completes-phase-i-of-its-helios-data-center-campus" },
  { id: 45, ...evidence.pads },
];

export const miningSites: MiningSite[] = [
  {
    id: "riot-rockdale",
    name: "Riot Rockdale (Whinstone)",
    operator: "Riot Platforms",
    location: "Rockdale · Milam County",
    lat: 30.655,
    lng: -97.001,
    mw: 700,
    mwLabel: "700 MW developed · 241 MW IT contracted",
    yearOnline: 2020,
    status: "hybrid",
    pivotYear: 2026,
    story:
      "Riot reports roughly 700 MW developed for mining and data center leasing. Its November filing names AMD for 50 MW and Anthropic for 191 MW of critical IT capacity. The latter includes future deliveries.",
    verified: "2026-12-12",
    sourceIds: [1, 3, 25, 29],
  },
  {
    id: "bitdeer-rockdale",
    name: "Bitdeer Rockdale",
    operator: "Bitdeer",
    location: "Rockdale · Milam County",
    lat: 30.61,
    lng: -97.065,
    mw: 563,
    mwLabel: "563 MW online · 179 MW expansion under construction",
    yearOnline: 2019,
    status: "mining",
    story:
      "In November 2026 Bitdeer described an AI transition under evaluation. Its 179 MW expansion was under construction and excluded from the reported 563 MW online.",
    verified: "2026-12-12",
    sourceIds: [4, 5, 27, 32],
  },
  {
    id: "riot-corsicana",
    name: "Riot Corsicana",
    operator: "Riot Platforms",
    location: "Corsicana · Navarro County",
    lat: 32.095,
    lng: -96.468,
    mw: 400,
    mwLabel: "400 MW developed for mining · 910 MW IT lease",
    yearOnline: 2024,
    status: "hybrid",
    pivotYear: 2025,
    story:
      "Riot’s powered land lease with Anthropic became binding November 4, 2026. The lease covers 910 MW of IT capacity. " + corsicanaDates + " The 400 MW mining figure describes developed capacity at the September quarter end. These figures overlap.",
    verified: "2026-12-31",
    sourceIds: [2, 26, 29, 45],
  },
  {
    id: "mara-granbury",
    name: "MARA Granbury",
    operator: "MARA Holdings",
    location: "Granbury · Hood County",
    lat: 32.442,
    lng: -97.794,
    mw: 300,
    mwLabel: "≈300 MW total site capacity",
    yearOnline: 2022,
    status: "hybrid",
    pivotYear: 2025,
    story:
      "MARA’s 2025 annual report describes a mining site where the company had begun integrating AI inference, the work of running trained models. It gives no separate megawatt figure for that use. Residents have filed lawsuits alleging noise from the mine.",
    verified: "2026-12-12",
    sourceIds: [6, 7, 8, 18, 35],
  },
  {
    id: "corz-denton",
    name: "Core Scientific Denton",
    operator: "Core Scientific",
    location: "Denton · Denton County",
    lat: 33.215,
    lng: -97.13,
    mw: 260,
    mwLabel: "≈260 MW contracted critical IT load",
    yearOnline: 2022,
    status: "ai",
    pivotYear: 2024,
    story:
      "Core Scientific’s February 2025 announcement put the expanded Denton agreement at about 260 MW of computing load. CoreWeave said on October 30, 2025 that the proposed acquisition was terminated after a stockholder vote and the commercial partnership would continue.",
    verified: "2026-12-12",
    sourceIds: [13, 14, 36],
  },
  {
    id: "cipher-odessa",
    name: "Cipher Odessa",
    operator: "Cipher Mining",
    location: "Odessa · Ector County",
    lat: 31.845,
    lng: -102.367,
    mw: 207,
    mwLabel: "207 MW mining site",
    yearOnline: 2022,
    status: "mining",
    story:
      "Cipher's Permian Basin workhorse — 207 MW in the middle of oil-and-gas country, where drilling rigs and hashboards share the same skyline.",
    verified: "2026-12-12",
    sourceIds: [9, 31],
  },
  {
    id: "cipher-black-pearl",
    name: "Cipher Black Pearl",
    operator: "Cipher Mining",
    location: "Wink · Winkler County",
    lat: 31.751,
    lng: -103.16,
    mw: 300,
    mwLabel: "300 MW gross lease · phased delivery",
    yearOnline: 2025,
    status: "ai",
    pivotYear: 2026,
    story:
      "Cipher stopped mining at Black Pearl in February 2026. The initial phase of its computing lease began in August. Contracted gross capacity includes later phases.",
    verified: "2026-12-12",
    sourceIds: [10, 31],
  },
  {
    id: "galaxy-helios",
    name: "Galaxy Helios",
    operator: "Galaxy Digital",
    location: "Dickens County",
    lat: 33.616,
    lng: -100.837,
    mw: 800,
    mwLabel: "800 MW gross for phases I–III · first 133 MW of IT load delivered",
    yearOnline: 2022,
    status: "ai",
    pivotYear: 2025,
    story:
      "Galaxy reported over 1.6 GW approved across the campus, including 800 MW for the first three phases. The first 133 MW of computing capacity for CoreWeave used about 200 MW of gross power. A further 393 MW of computing capacity was leased for the next two phases.",
    verified: "2026-12-12",
    sourceIds: [11, 30, 40, 41, 42, 43, 44],
  },
  {
    id: "hut8-king-mountain",
    name: "Hut 8 King Mountain",
    operator: "Hut 8",
    location: "McCamey · Upton County",
    lat: 31.13,
    lng: -102.24,
    mw: 280,
    mwLabel: "280 MW",
    yearOnline: 2022,
    status: "mining",
    story:
      "280 MW co-located with the King Mountain wind farm on a West Texas mesa — proof of the Texas thesis that miners are buyers of last resort for renewable power in the middle of nowhere.",
    verified: "2026-12-12",
    sourceIds: [12, 33],
  },
  {
    id: "layer1-ward",
    name: "Layer1 (historic)",
    operator: "Layer1 Technologies",
    location: "West Texas · approximate",
    lat: 31.53,
    lng: -103.1,
    mw: 100,
    mwLabel: "100 MW substation · historical",
    yearOnline: 2020,
    status: "historic",
    story:
      "In February 2020, Forbes reported that Layer1 had a 100 MW substation. The Block described reaching that scale as a plan. The marker shows approximate geography and the substation rating. Actual mining demand is unknown.",
    verified: "2026-12-12",
    sourceIds: [15, 16],
  },
  // --- The AI frontier: miner-built campuses that never mined Bitcoin -------
  // Kept distinct (aiNative / announced) so they read as the next step of the
  // Texas arc.
  // Capacity here is contracted or approved, with delivery still to come.
  {
    id: "hut8-beacon-point",
    name: "Hut 8 Beacon Point",
    operator: "Hut 8",
    location: "Nueces County",
    lat: 27.78,
    lng: -97.66,
    mw: 1000,
    mwLabel: "1 GW campus · 704 MW leased",
    yearOnline: 2026,
    status: "ai",
    aiNative: true,
    story:
      "Not a converted mine but Hut 8's purpose-built answer to the AI turn — after an original underwriting for American Bitcoin. The 1 GW campus is fully contracted across two 15-year, 352 MW leases — base-term contract value $19.6 billion, not cash collected — to a single unnamed high-grade tenant. NVIDIA is the design partner for the DSX architecture, not established as the lessee. Interconnection is with AEP Texas. Halls are not delivered.",
    verified: "2026-12-12",
    sourceIds: [21, 33],
  },
  {
    id: "cipher-barber-lake",
    name: "Cipher Barber Lake",
    operator: "Cipher Mining",
    location: "Colorado City · Mitchell County",
    lat: 32.41,
    lng: -100.87,
    mw: 300,
    mwLabel: "300 MW site · first 51 MW of computing load ready, per Cipher",
    yearOnline: 2026,
    status: "ai",
    aiNative: true,
    story:
      "Cipher leased the site to Fluidstack and is delivering it in phases. On November 2, 2026 its chief executive said the first 51 MW of computing load had just been declared ready for service. The last hall is due in the first quarter of 2027.",
    verified: "2026-12-23",
    sourceIds: [23, 28, 31, 39],
  },
  {
    id: "mara-matagorda",
    name: "MARA Matagorda",
    operator: "MARA Holdings",
    location: "Matagorda County",
    lat: 28.72,
    lng: -96.0,
    mw: 2000,
    mwLabel: "Up to 2 GW · approvals pending",
    yearOnline: 2027,
    status: "announced",
    story:
      "MARA reports rights under a utility letter agreement for up to 2 GW. Development depends on the ERCOT review and regulatory approvals. The map shows the proposed site in the final timeline year.",
    verified: "2026-12-12",
    sourceIds: [22, 34],
  },
];

export const YEAR_MIN = 2019;
// 2027 reaches the announced coastal megasite (MARA Matagorda's first power);
// the map defaults to the present and treats the final year as the horizon.
export const YEAR_MAX = 2027;

export interface SiteLaw {
  /** The rule this site actually sits under — not a company profile. */
  rule: string;
  note: string;
  href: string;
}

const flexibleLoad: SiteLaw = {
  rule: "ERCOT Large Flexible Load",
  note: "ERCOT treats crypto-mining load as a Large Flexible Load, not firm load, and mines can register as Controllable Load Resources. Senate Bill 1751 tried to cap that demand-response share in 2023 and died in the House.",
  href: "/ercot-bitcoin",
};

const largeLoad: SiteLaw = {
  rule: "SB 6 large-load interconnection",
  note: "Senate Bill 6 (89R) set interconnection and curtailment rules for loads over 75 MW. Campuses still in the queue, or energized as AI load after 2025, sit in that regime rather than the 2022 flexible-mining cohort.",
  href: "/ercot-bitcoin",
};

/**
 * One legal hook per pin. Shared where the record is the same rule;
 * specific only where this site's own sources draw a distinction.
 */
export const siteLaw: Record<string, SiteLaw> = {
  "riot-rockdale": {
    rule: "ERCOT demand response",
    note: "The public case of a mine as a grid asset: in August 2023 ERCOT paid Riot $31.7 million in power credits to curtail Rockdale, more than the bitcoin mined there that month.",
    href: "/ercot-bitcoin",
  },
  "bitdeer-rockdale": flexibleLoad,
  "cipher-odessa": flexibleLoad,
  "hut8-king-mountain": flexibleLoad,
  "layer1-ward": {
    rule: "ERCOT price-responsive load",
    note: "Before the Large Flexible Load category had a name, Layer1 was already selling power back to the grid when prices spiked — the pattern later mines registered into.",
    href: "/ercot-bitcoin",
  },
  "mara-granbury": {
    rule: "ERCOT Large Flexible Load",
    note: "Behind-the-meter at Wolf Hollow, and still an ERCOT flexible load. The fight that is actually in court is local: Hood County residents suing over cooling-fan noise, not a state mining license.",
    href: "/ercot-bitcoin",
  },
  "corz-denton": {
    rule: "Pre-2022 base load",
    note: "Denton's existing megawatts were energized before March 2022. Core Scientific's own account puts that load on the oldest pathway, outside the 2026 Batch Zero queue.",
    href: "/core-scientific-bitcoin",
  },
  "riot-corsicana": {
    rule: "ERCOT-approved large load",
    note: "A full gigawatt is approved at Corsicana. Further mining expansion stopped in 2025 while the remaining capacity was evaluated for AI, which pulls the unused share toward the SB 6 interconnection rules.",
    href: "/ercot-bitcoin",
  },
  "cipher-black-pearl": largeLoad,
  "galaxy-helios": largeLoad,
  "hut8-beacon-point": largeLoad,
  "cipher-barber-lake": largeLoad,
  "mara-matagorda": {
    rule: "Large-load queue audit",
    note: "Up to 2 GW, not yet energized. ERCOT filed its audit of the interconnection queue on December 10, 2026; the public report does not name the loads that passed.",
    href: "/ercot-bitcoin",
  },
};
