// Sourced record behind /puct-58000-large-load-grid-fees.
// Checked against the signed order (Item 89), the Texas Register receipt
// (Item 90) and the § 25.194 order (Project 58481) on the date below.

export const PUBLISHED_ISO = "2026-12-23";
export const AS_OF_ISO = "2026-12-23";

const DOCS = "https://interchange.puc.texas.gov/Documents";
/** Item 89 is filed as three PDFs. The rule text starts in part 2. */
export const ORDER_PART_1 = `${DOCS}/58000_89_1711275.PDF`;
export const ORDER_PART_2 = `${DOCS}/58000_89_1711276.PDF`;
export const ORDER_PART_3 = `${DOCS}/58000_89_1711277.PDF`;

export const sources = [
  { id: 1, label: "Public Utility Commission of Texas, Project No. 58000, Item 89: order adopting amendments to 16 TAC § 25.192 and § 25.193 and new § 25.252 (filed December 17, 2026, PDF, part 1 of 3): summary and responses to comments", url: ORDER_PART_1 },
  { id: 2, label: "Public Utility Commission of Texas, Project No. 58000, Item 89, same order (PDF, part 2 of 3): more responses, then the adopted text of § 25.192 and § 25.193, pages 174 to 198 of 207", url: ORDER_PART_2 },
  { id: 3, label: "Public Utility Commission of Texas, Project No. 58000, Item 89, same order (PDF, part 3 of 3): § 25.252 tariff terms, pages 200 to 206, and the five commissioners' signatures", url: ORDER_PART_3 },
  { id: 4, label: "Public Utility Commission of Texas, Project No. 58000, Item 90: Texas Register acknowledgment of receipt, listing an effective date of January 6, 2027 (filed December 17, 2026, PDF)", url: `${DOCS}/58000_90_1711369.PDF` },
  { id: 5, label: "Public Utility Commission of Texas, Project No. 58000 docket, all filings", url: "https://interchange.puc.texas.gov/search/filings/?ControlNumber=58000" },
  { id: 6, label: "Public Utility Commission of Texas, Project No. 58481, order adopting 16 TAC § 25.194 (September 18, 2026, PDF, part 3 of 3): who the large-load rule covers and the definition of contracted peak demand, pages 224 to 227 of 270", url: `${DOCS}/58481_218_1684656.PDF` },
  { id: 7, label: "Public Utility Commission of Texas, Project No. 58481 docket: Texas Register receipt listing § 25.194 as effective October 8, 2026", url: "https://interchange.puc.texas.gov/search/filings/?ControlNumber=58481" },
  { id: 8, label: "The Center Square via Newsline Local: Texas approves data center grid cost rules in 5-0 vote (December 17, 2026)", url: "https://www.newslinelocal.com/2026/12/17/texas-approves-data-center-grid-cost-rules-in-5-0-vote/" },
];

export const timeline: { date: string; title: string; text: string; sourceIds: number[] }[] = [
  { date: "2026-10-01", title: "First 12CP year begins", text: "ERCOT’s first 12CP report will use data from this date through September 30, 2027.", sourceIds: [2] },
  { date: "2026-10-08", title: "Interconnection rule takes effect", text: "§ 25.194 decides who counts as a covered large load. It looks at whether a site had energized by this date.", sourceIds: [6, 7] },
  { date: "2026-12-17", title: "Commission votes 5–0", text: "The order in Project No. 58000 is signed and filed as Item 89.", sourceIds: [8, 3] },
  { date: "2027-01-06", title: "Listed effective date", text: "The Texas Register receipt, Item 90, gives this date for all three sections. Transmission utilities then have 30 days to file updated tariffs.", sourceIds: [4, 2] },
  { date: "2027-06-01", title: "Deadline for 12CP retail rates", text: "Investor-owned utilities must apply by this date to move customers now billed on 4CP to 12CP.", sourceIds: [2] },
  { date: "2027-12-01", title: "First ERCOT 12CP report due", text: "Wholesale billing moves to 12CP after the commission approves the new demand figures in a later docket.", sourceIds: [2] },
];

export const coverage: { site: string; rule: string; sourceIds: number[] }[] = [
  { site: "New site, 75 MW or more, not energized by October 8, 2026", rule: "Covered. Billed on the greatest of the three tests for the first 15 years.", sourceIds: [6, 2] },
  { site: "Expansion that brings a site to 75 MW, or adds 75 MW or more to a larger one", rule: "Covered for the added load, under a separate formula. The simulator on this page does not model it.", sourceIds: [6, 2] },
  { site: "Site already energized and not expanding", rule: "Outside the coverage test in § 25.194, so no minimum billing demand. Its transmission charges still move from 4CP to 12CP when new rates take effect.", sourceIds: [6, 2] },
  { site: "New site below 75 MW", rule: "No minimum. A later expansion that takes it to 75 MW would be covered. 12CP still shapes its transmission charges once rates change.", sourceIds: [6, 2] },
  { site: "Site served by a city utility or cooperative", rule: "The retail tariff terms apply to investor-owned utilities. For city utilities and cooperatives, ERCOT uses a stand-in minimum to set the utility’s wholesale share, and the utility sets its own retail rates.", sourceIds: [2, 3] },
];
