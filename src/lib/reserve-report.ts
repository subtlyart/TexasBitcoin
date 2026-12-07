import { ledger } from "@/lib/reserve-ledger";
import { rfpCheckedIso } from "@/lib/reserve-milestones";
import { formatIsoDate } from "@/lib/money-law";

export interface ReportSource {
  id: number;
  label: string;
  url: string;
}

// Numbered, primary-first: the SB 21 enrolled text and comptroller.texas.gov,
// then the fiscal calendar, then reporting on the holdings and the transition.
export const reportSources: ReportSource[] = [
  { id: 1, label: "Texas Legislature Online — SB 21 (89R), enrolled text, Government Code § 403.708 (biennial report): not later than December 31 of each even-numbered year, the comptroller publishes on the comptroller's website and submits to the legislature a report stating the amount of bitcoin and other cryptocurrency held in the reserve on the last day of the preceding state fiscal biennium; an estimate of its monetary value on that day; the changes, if any, over the period the cryptocurrency has been held, disaggregated by cryptocurrency type; and a description of the actions taken to administer and manage the reserve", url: "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00021F.htm" },
  { id: 2, label: "Texas Legislature Online — SB 21 (89R) bill history: signed June 20, 2025, effective immediately", url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB21" },
  { id: 3, label: "Texas Comptroller — Fiscal Management, state fiscal year and biennium: each Texas fiscal year runs September 1 through August 31; the 2024–25 biennium ended August 31, 2025", url: "https://fmx.cpa.texas.gov/fmx/" },
  { id: 4, label: "The Bond Buyer — Texas makes first purchase for state's Bitcoin reserve: ~$5M in the iShares Bitcoin Trust, November 20, 2025, held as a placeholder", url: "https://www.bondbuyer.com/news/texas-makes-first-purchase-for-states-bitcoin-reserve" },
  { id: 5, label: "Dallas Morning News — Texas' $10M bitcoin investment slips into the red amid crypto price dive (March 2, 2026): ~$5M on Nov 20, 2025; ~$5M on Dec 15, 2025; valued ~$7.8M", url: "https://www.dallasnews.com/business/2026/03/02/texas-10m-bitcoin-investment-slips-into-the-red-amid-crypto-price-dive/" },
  { id: 6, label: "Texas Comptroller — Manual of Accounts: Strategic Bitcoin Reserve fund (Fund 1018, Fiscal 2026)", url: "https://fmcpa.cpa.state.tx.us/fiscalmoa/fund.jsp?num=1018" },
  { id: 7, label: "Texas Comptroller — Acting Comptroller Kelly Hancock Names Strategic Bitcoin Reserve Advisory Committee Members and opens the custody RFP (May 28, 2026)", url: "https://comptroller.texas.gov/about/media-center/news/20260528-acting-texas-comptroller-kelly-hancock-names-strategic-bitcoin-reserve-advisory-committee-members-1778774749224" },
  { id: 8, label: "Texas SmartBuy ESBD — RFP 908-26-1778WS: custody and liquidity services for the Texas Strategic Bitcoin Reserve (posted May 7, 2026; responses due July 10, 2026)", url: "https://www.txsmartbuy.gov/esbd/908-26-1778WS" },
  { id: 9, label: "Texas Comptroller — Don Huffines Sworn in as Texas Comptroller (August 1, 2026)", url: "https://comptroller.texas.gov/about/media-center/news/20260801-don-huffines-sworn-in-as-texas-comptroller-refuses-salary-calls-for-property-tax-relief-1785512488796" },
  { id: 10, label: "Texas Secretary of State — November 3, 2026 general election, unofficial returns at 100% of polling locations reporting (November 4, 2026, 4:59 p.m.): Sarah Eckhardt (D) led Don Huffines (R), 5,014,496 (51.30%) to 4,511,185 (46.15%). Not certified", url: "https://electionresults.sos.state.tx.us/results.html" },
  { id: 11, label: "Texas Comptroller — News releases, reviewed November 19, 2026: no release posting the Strategic Bitcoin Reserve report and none naming a custodian; the last Bitcoin release remains the May 28, 2026 advisory-committee announcement", url: "https://comptroller.texas.gov/about/media-center/news/" },
  { id: 12, label: "Texas Legislature Online — the 90th Legislature convenes in regular session January 12, 2027 (second Tuesday in January, per Tex. Const. art. III, § 5)", url: "https://capitol.texas.gov/" },
  ...(ledger.reporting.status === "published" && ledger.reporting.filing_url
    ? [{ id: 13, label: "Texas Comptroller — first Strategic Bitcoin Reserve biennial report", url: ledger.reporting.filing_url }]
    : []),
];

// The four things § 403.708 requires the report to contain, each paired with what
// the primary record says that clause will actually show for the first report.
export interface ReportClause {
  n: string;
  requirement: string;
  willShow: string;
  sourceIds: number[];
}

export const reportClauses: ReportClause[] = [
  {
    n: "§ 403.708(1)",
    requirement:
      "The amount of bitcoin and other cryptocurrency held in the reserve on the last day of the preceding state fiscal biennium.",
    willShow:
      "Read the amount and unit as of August 31, 2025. Both reported IBIT purchases took place later.",
    sourceIds: [1, 3, 4],
  },
  {
    n: "§ 403.708(2)",
    requirement:
      "An estimate of the monetary value of that holding on the last day of the preceding state fiscal biennium.",
    willShow:
      "Look for the Comptroller’s estimate as of August 31, 2025 and the valuation method, if supplied.",
    sourceIds: [1, 3],
  },
  {
    n: "§ 403.708(3)",
    requirement:
      "The changes, if any, in amount and estimated value over the period the cryptocurrency has been held, disaggregated by cryptocurrency type.",
    willShow:
      "Compare changes by asset with the two reported IBIT purchases. Their combined acquisition cost was about $10 million.",
    sourceIds: [1, 4, 5],
  },
  {
    n: "§ 403.708(4)",
    requirement:
      "A description of the actions the comptroller took to administer and manage the reserve.",
    willShow:
      `The operational record: the ETF placeholder, the five-member advisory committee named May 28, 2026, and custody RFP 908-26-1778WS — whose award was still unposted on ${formatIsoDate(rfpCheckedIso)}.`,
    sourceIds: [1, 7, 8],
  },
];

export interface ReportWatchItem {
  question: string;
  why: string;
}

export const reportWatch: ReportWatchItem[] = [
  {
    question: "What balance and estimated value does the filing give for August 31, 2025?",
    why: "The statute's measuring date predates the fund's first purchase. Record any later balance with its own date.",
  },
  {
    question: "Is the Bitcoin still in the ETF, or has the custody contract executed?",
    why: "If RFP 908-26-1778WS has been awarded by report time, the actions clause should name the custodian — the first official word on who holds the state's coin.",
  },
  {
    question: "What valuation dates does the filing use?",
    why: "The reported acquisition cost and a later market value measure different things.",
  },
  {
    question: "Does it signal anything about a 2027 appropriation?",
    why: "The report lands two weeks before the 90th Legislature convenes with the top-up question open — whether $10 million stays the seed or becomes the size.",
  },
];
