# TexasBitcoin · December 12, 2026

## First proposed PR

**Lead with the mining map, reserve ledger and history, and explain the IBIT decline.** The public homepage already had the right title, but its H1 was “Latest updates.” The reserve watch showed spending and procurement, with no dated market estimate. The first commit updates the shared watch, movement from home to the three references, metadata, search and static cards. Include the later custody corrections before publishing. Base revision is 786fc39 on subtlyart/TexasBitcoin.

## What changed and why

| Change | Discovery and maintenance |
| --- | --- |
| Reserve status | One ledger supplies eight surfaces. The [estimate](https://texasbitcoin.com/texas-strategic-bitcoin-reserve#market-value) separates the appropriation, purchase cost and hypothetical market value. The reserve article and FAQ include primary citations. The Dataset points to the JSON distribution. The calculator uses the same share range and accepts a hypothetical IBIT price locally. |
| Search and navigation | Keep the existing index, sitemap, robots, RSS and Atom. Link the major assets from the header, hero and footer, with search entries for the estimate and state comparison. Static cards cover the map, history and both new articles alongside existing cards. |
| Practical and local coverage | Start Here links the merchant guide to self-custody, licensing and tax examples. The Austin, DFW and Houston hubs lead to organizer records and a local reading path. The state comparison lives within the existing reserve page. |
| Grid and data | The ERCOT guide links to Kristi Hobbs’s filing, the mining map and the curtailment example. Both new articles carry Article and BreadcrumbList metadata, dated sources and related links. The map now filters by status and loads near the viewport. Its Dataset points to JSON with a verification date and source IDs per site. |
| Return visits | The events directory offers a calendar of confirmed upcoming or ongoing conferences. The homepage links RSS and opens a subscription request to the existing editorial mailbox. No referral links, tracking pixels or sponsor placement were added. |

## Source checks and dates to watch

- Before publication and after each market refresh, compare the [iShares closing price](https://www.ishares.com/us/products/333011/ishares-bitcoin-trust-etf) to [Nasdaq history](https://api.nasdaq.com/api/quote/IBIT/historical?assetclass=etf&fromdate=2025-11-20&todate=2026-12-11&limit=266). Use the share close, not NAV or spot BTC. Update the valuation fields in src/data/reserve-ledger.json and the dated Nasdaq link. Keep historical trading ranges tied to their own dates and URLs. Check the wording if a loss turns into a gain.
- [SB 1 §18.38, PDF p. 1008](https://capitol.texas.gov/tlodocs/89R/billtext/pdf/SB00001F.pdf#page=1008) funds the reserve. [RFP 908-26-1778WS](https://www.txsmartbuy.gov/esbd/908-26-1778WS) §1.2 confirms deployment. The two roughly equal purchases and dates come from the existing ledger’s reporting. The Dallas Morning News article could not be independently reopened in this environment. Seek transaction confirmations and a current share count from the Comptroller. Replace the range if a holdings statement becomes available. No cause of the price decline or lawmaker reaction is asserted.
- Check SmartBuy for an award, contract execution and actual transfer separately. Section 2.2 sets a service deadline. Addendum 2 describes alternative transition paths. Retire the assumed unchanged IBIT position on a sale, redemption or other material change.
- **December 31, 2026** is the [§403.708](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00021F.htm) filing deadline. Look for the Comptroller’s report and link it directly. The August 31, 2025 snapshot precedes both purchases. Update the report status and distinguish later transactions. Check the certified election record before refreshing officeholder copy and watch the January 12, 2027 legislative session.
- All 13 site records were reviewed December 12. The ten Q3 checks are supplemented by MARA’s annual report, the Denton expansion and merger records, and historical reporting for Layer1. Check for a later breakdown of AI use at Granbury. Revisit Barber Lake delivery, Bitdeer expansion, Corsicana phases and ERCOT orders as filings arrive. Keep proposed, developed and computing capacity separate.
- Recheck Mining Disrupt (March 22–24, 2027) and BitBlockBoom (April 1–4, 2027) against the organizer before each build. Refresh src/data/events.json when the organizers change dates. Calendar downloads are snapshots.
- Email requests require manual handling. For hosted signup, set NEWSLETTER_SIGNUP_URL to the publisher’s HTTPS opt-in page and rebuild. Confirm consent, privacy disclosure and unsubscribe handling before sending any campaign. The existing disclosures bar referral fees, including on hardware.
- At 30, 60 and 90 days compare organic entrances, home-to-asset visits, download requests, event referrals and citations against the preceding period using available aggregate analytics and logs. No traffic improvement is assumed.

## Release checks

Use Node 26 and npm ci. Run npm run verify, then test the production server with scripts/check-release.py and scripts/check-mobile-graphics.mjs. Inspect the map and ledger JSON, confirmed calendar dates and feed entries. Keep the existing production deployment workflow on main.

## Follow-up PR · Spreadsheet downloads

The mining map and reserve ledger now offer CSV beside JSON. This lets reporters filter records and check sources in a spreadsheet. Map marker capacities measure different things and cannot be summed as grid demand. The purchases file excludes modeled valuations. Both pages advertise the CSV in Dataset structured data and retain their existing titles and canonical URLs. Link to the map or the reserve ledger section so readers see the methodology.

After editing the records, run the release check against the built site. It compares CSV rows, dates, sources, capacity labels and reported costs with JSON. Recheck the map labels when operators announce capacity changes and the purchase rows when the Comptroller publishes transactions.

## Bitcoin for Texans

The homepage links to /start-here#bitcoin-for-texans. Five task links use the existing buying, tax, merchant and estate guides plus /buy-house-bitcoin-texas. Keeping one destination per task concentrates links and reduces duplicate updates. The new homebuying article uses the short reference template with Article markup, a social card, sitemap and search entries.

Before each refresh check Fannie Mae Selling Guide B3-4.1-04 for changes to earnest money and loan documentation and the TREC resale form for amendments. Revisit IRS Form 1099-DA instructions each filing season. Check §1014 and Texas Estates Code Chapter 2001 before revising inheritance copy. Test all five paths with scripts/check-mobile-graphics.mjs. Compare search clicks for the guides over the first two complete 28-day periods after release.

## Texas Bitcoin by the Numbers · 2026

The annual report links from the homepage and Bitcoin Country. It includes article metadata, a PDF and fixed copies of the source data under public/reports/2026. Preserve the December 12 cutoff for citations. Publish a new dated edition for later figures. The 13-site sample describes the map only.

For corrections, check the two trade ranges against the archived reserve JSON and the category counts against sites.csv. With a local site running, use CHROME_PATH=/usr/bin/chromium node scripts/print-numbers.mjs http://localhost:3000 and review all three pages before committing the corrected PDF. Rebuild and verify the download. The report_pdf_click event counts clicks only.
