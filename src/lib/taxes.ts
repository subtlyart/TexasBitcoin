// Bitcoin taxes in Texas — the dataset behind /bitcoin-taxes-texas.
//
// PHILOSOPHY: Texas has said little about Bitcoin and tax, so this page holds
// to exactly what the primary record says and labels every inference. Texas
// sources first (the enrolled constitutional amendment, the Tax Code as
// amended, the Comptroller's own letter rulings read from STAR), then the IRS.
// Letter rulings bind only the taxpayer who asked; say so wherever one is used.
//
// Verified December 5, 2026. Re-verify after each regular session (odd years),
// when the Comptroller posts a new cryptocurrency ruling in STAR, and each
// January for the IRS's Form 1099-DA instructions and the franchise-tax
// no-tax-due threshold.

export const TAXES_LAST_VERIFIED = "December 5, 2026";
export const TAXES_PUBLISHED_ISO = "2026-12-05";

export interface TaxSource {
  id: number;
  label: string;
  url: string;
}

export const taxSources: TaxSource[] = [
  { id: 1, label: "Texas Legislature Online — HJR 38 (86R), enrolled: adds Texas Constitution art. VIII § 24-a, \"The legislature may not impose a tax on the net incomes of individuals, including an individual's share of partnership and unincorporated association income\"; submitted to voters November 5, 2019", url: "https://capitol.texas.gov/tlodocs/86R/billtext/html/HJ00038F.htm" },
  { id: 2, label: "Ballotpedia — Texas Proposition 4 (2019), Prohibit State Personal Income Tax Amendment: approved November 5, 2019, 74.35% to 25.65%", url: "https://ballotpedia.org/Texas_Prohibit_State_Personal_Income_Tax_Amendment_(2019)" },
  { id: 3, label: "Texas Legislature Online — HB 22 (89R), enrolled: amends Tax Code § 11.02(a) to read \"Intangible personal property is not taxable\" and repeals §§ 11.02(b)–(c); takes effect January 1, 2026", url: "https://capitol.texas.gov/tlodocs/89R/billtext/html/HB00022F.htm" },
  { id: 4, label: "Texas Legislature Online — HB 22 (89R) bill history: signed May 24, 2025; effective January 1, 2026", url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HB22" },
  { id: 5, label: "Texas Tax Code, chapter 11 (current text): § 11.01(a), \"All real and tangible personal property that this state has jurisdiction to tax is taxable unless exempt by law\"; § 11.02(a), \"Intangible personal property is not taxable\"", url: "https://tcss.legis.texas.gov/resources/TX/htm/TX.11.htm" },
  { id: 6, label: "Texas Comptroller — Letter Ruling 202506007L (June 3, 2025; franchise tax; status current): \"For franchise tax purposes, the sale of BTC is the sale of intangible property\"; acquisition costs ineligible for the cost-of-goods-sold deduction; sourced to the payor's location", url: "https://star.comptroller.texas.gov/view/202506007L" },
  { id: 7, label: "Texas Comptroller — Letter Ruling 202411011L (November 15, 2024; sales and use tax; status current): \"Taxpayer's machine hosting service is not a taxable service. Taxpayer's repair of its customer's machines is taxable repair and restoration of tangible personal property\"", url: "https://star.comptroller.texas.gov/view/202411011L" },
  { id: 8, label: "Texas Comptroller, Fiscal Notes — Bitcoin and Beyond (April 2018): \"All sales of taxable items in Texas are still subject to sales tax, even if the transaction is valued in bitcoins or another cryptocurrency\"; the state accepts only U.S. dollars for its taxes", url: "https://comptroller.texas.gov/economy/fiscal-notes/archive/2018/april/bitcoin.php" },
  { id: 9, label: "Texas Comptroller — Franchise tax: no-tax-due threshold of $2,650,000 for 2026 reports (Tax Code § 171.006); entities below it still file a Public Information or Ownership Information Report", url: "https://comptroller.texas.gov/taxes/franchise/" },
  { id: 10, label: "Texas Legislature Online — HB 591 (88R) bill history: signed June 2, 2023, effective September 1, 2023; exempts gas that would otherwise be vented or flared from severance tax when used near the wellhead", url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=88R&Bill=HB591" },
  { id: 11, label: "IRS — Notice 2014-21: virtual currency is treated as property for federal tax purposes; a miner includes the fair market value of mined virtual currency in gross income on the date of receipt", url: "https://www.irs.gov/pub/irs-drop/n-14-21.pdf" },
  { id: 12, label: "IRS — Revenue Ruling 2023-14: staking rewards are gross income in the year the taxpayer gains dominion and control over them, valued at that date and time", url: "https://www.irs.gov/pub/irs-drop/rr-23-14.pdf" },
  { id: 13, label: "U.S. Tax Court — T.C. Memo. 2026-46: decides a staking-rewards case under general tax principles and says it does not rely on Revenue Ruling 2023-14", url: "https://www.irs.gov/pub/irs-sbse/united-states-tc-memo-2026-46.pdf" },
  { id: 14, label: "IRS — Final regulations for broker reporting of digital-asset sales: gross proceeds for transactions on or after January 1, 2025; basis for certain transactions on or after January 1, 2026", url: "https://www.irs.gov/newsroom/final-regulations-and-related-irs-guidance-for-reporting-by-brokers-on-sales-and-exchanges-of-digital-assets" },
  { id: 15, label: "IRS — Instructions for Form 1099-DA (2026): basis reporting mandatory for covered securities; box 1g may be blank for digital assets acquired before 2026", url: "https://www.irs.gov/instructions/i1099da" },
  { id: 16, label: "Earthjustice — Cryptocurrency Mining in Texas: asserts a sales and use tax exemption for miners' electricity (cited here as the claim, which this page could not confirm in statute or Comptroller rulings)", url: "https://earthjustice.org/feature/cryptocurrency-mining-texas" },
];

/** One row per tax: who it touches and what the record says. Rendered as the page's table. */
export interface TaxRow {
  tax: string;
  level: "Texas" | "Federal";
  holders: string;
  businesses: string;
  sourceIds: number[];
}

export const taxRows: TaxRow[] = [
  {
    tax: "Income tax on gains",
    level: "Texas",
    holders: "None. The Texas Constitution bars a tax on individuals' net income.",
    businesses: "No personal income tax; businesses pay the franchise tax instead.",
    sourceIds: [1],
  },
  {
    tax: "Property tax",
    level: "Texas",
    holders: "Not taxable. Intangible property is exempt with no exceptions from 2026, and the Comptroller treats Bitcoin as intangible.",
    businesses: "Bitcoin itself: same. Mining rigs and other tangible equipment stay taxable unless an exemption applies.",
    sourceIds: [3, 5],
  },
  {
    tax: "Sales tax",
    level: "Texas",
    holders: "Paying in Bitcoin doesn't change the tax on a taxable purchase.",
    businesses: "Merchants owe tax on taxable sales priced in Bitcoin. Hosting miners' machines for a power-based fee isn't taxable; repairing them is.",
    sourceIds: [8, 7],
  },
  {
    tax: "Franchise tax",
    level: "Texas",
    holders: "Doesn't apply to individuals.",
    businesses: "Bitcoin is intangible property: its purchase cost isn't cost of goods sold. No tax due below $2.65 million in revenue (2026 reports).",
    sourceIds: [6, 9],
  },
  {
    tax: "Income and capital gains",
    level: "Federal",
    holders: "Bitcoin is property. Selling, spending or swapping it can produce a capital gain or loss.",
    businesses: "Mined coins are income at fair market value when received; staking rewards when you can sell or move them.",
    sourceIds: [11, 12],
  },
  {
    tax: "Broker reporting (Form 1099-DA)",
    level: "Federal",
    holders: "Brokers report your gross proceeds for 2025 sales, and cost basis for covered coins from 2026.",
    businesses: "Same form; coins bought before 2026 may show no basis.",
    sourceIds: [14, 15],
  },
];
