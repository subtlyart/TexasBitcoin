// "Do I need a license?" — the dataset behind /bitcoin-money-transmission-texas.
//
// PHILOSOPHY: Two systems answer the question differently, so every row gives
// the Texas answer and the federal answer separately, each from its own primary
// source: the Department of Banking's Supervisory Memorandum 1037 (January 28,
// 2025 revision) for Texas, FinCEN's FIN-2019-G001 for federal registration.
// Where neither source speaks to an activity, the row says so instead of
// filling the gap. Where this page reads two sources together (the § 1960
// prongs against Memo 1037), it labels that as analysis.
//
// Verified December 5, 2026. Re-verify when the Department revises Memo 1037,
// after the 2027 session (HB 1276 and any kiosk or licensing bill), and when
// FinCEN or the Justice Department changes its guidance or charging policy.

export const MT_LAST_VERIFIED = "December 5, 2026";
export const MT_PUBLISHED_ISO = "2026-12-05";

export interface MtSource {
  id: number;
  label: string;
  url: string;
}

export const mtSources: MtSource[] = [
  { id: 1, label: "Texas Department of Banking — Supervisory Memorandum 1037, January 28, 2025 revision (PDF): \"Because non-stablecoin virtual currency is not money or monetary value under the MSMA, receiving it for transmission, alone, is not money transmission\"; determinations made \"on a case-by-case basis\"; supersedes the April 1, 2019 policy", url: "https://dob.texas.gov/sites/default/files/files/consumer-information/sm1037.pdf" },
  { id: 2, label: "Texas Legislature Online — SB 895 (88R) bill analysis: the Money Services Modernization Act, Finance Code Chapter 152, effective September 1, 2023, replacing Chapter 151", url: "https://capitol.texas.gov/tlodocs/88R/analysis/html/SB00895S.htm" },
  { id: 3, label: "Texas Legislature Online — HB 1666 (88R) enrolled text: Finance Code Chapter 160; a digital asset service provider \"facilitates the trading of digital assets on behalf of a digital asset customer and maintains custody of the customer's digital assets\"", url: "https://capitol.texas.gov/tlodocs/88R/billtext/html/HB01666F.htm" },
  { id: 4, label: "Texas Department of Banking — Order 2025-009, River Financial (May 5, 2025, PDF): money transmission \"due to its receipt of USD funds deposited by customers who then determine whether to use the deposited funds at a later time to purchase bitcoin or make a withdrawal\"; no direct fee, compensation expected through trading fees", url: "https://www.dob.texas.gov/sites/default/files/files/Laws-Regulations/orders/2025-009.pdf" },
  { id: 5, label: "Texas Legislature Online — SB 1705 (89R) bill history: kiosk registration with the Department of Banking; passed the Senate May 15, 2025; died in the House at sine die", url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB1705" },
  { id: 6, label: "Texas Legislature Online — HB 1276 (90R), introduced (filed November 23, 2026; Plesa): virtual currency kiosk disclosures, receipts, a refund process, and a $2,000 daily limit for customers in their first 72 hours; administered by the Department of Banking; effective September 1, 2027", url: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB01276I.htm" },
  { id: 7, label: "FinCEN — Guidance FIN-2019-G001, Application of FinCEN's Regulations to Certain Business Models Involving Convertible Virtual Currencies (May 9, 2019, PDF): users, P2P exchangers, unhosted and multiple-signature wallets, kiosks, software developers", url: "https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf" },
  { id: 8, label: "FinCEN — Notice FIN-2025-NTC1 on CVC kiosks (August 4, 2025, PDF): kiosk operators \"are considered money services businesses (MSBs) under the BSA\"; FinCEN registration is not a license or endorsement", url: "https://www.fincen.gov/system/files/2025-08/FinCEN-Notice-CVCKIOSK.pdf" },
  { id: 9, label: "18 U.S.C. § 1960 (Legal Information Institute): unlicensed money transmitting business; (b)(1)(A) no state license where required, (B) no FinCEN registration under 31 U.S.C. § 5330, (C) funds known to derive from a crime; up to 5 years", url: "https://www.law.cornell.edu/uscode/text/18/1960" },
  { id: 10, label: "U.S. Department of Justice — Acting Assistant Attorney General Matthew R. Galeotti, remarks at the American Innovation Project Summit, Jackson, Wyoming (August 21, 2025): no (b)(1)(A) or (B) charges absent knowing, willful violation; no new (b)(1)(C) charges against third parties for truly decentralized, non-custodial software; \"merely writing code, without ill-intent, is not a crime\"", url: "https://www.justice.gov/opa/speech/acting-assistant-attorney-general-matthew-r-galeotti-delivers-remarks-american" },
  { id: 11, label: "U.S. Attorney's Office, S.D.N.Y. — Founder of Tornado Cash convicted (August 6, 2025): Roman Storm convicted of conspiracy to operate an unlicensed money transmitting business", url: "https://www.justice.gov/usao-sdny/pr/founder-tornado-cash-crypto-mixing-service-convicted-knowingly-transmitting-criminal" },
  { id: 12, label: "U.S. Attorney's Office, S.D.N.Y. — Founders of Samourai Wallet sentenced to five and four years (November 2025): pleas to conspiracy to operate a money transmitting business that transmitted criminal proceeds", url: "https://www.justice.gov/usao-sdny/pr/founders-samourai-wallet-cryptocurrency-mixing-service-sentenced-five-and-four-years" },
  { id: 13, label: "U.S. Attorney's Office, N.D. Tex. — 'Doctor Bitcoin' pleads guilty to illegal cash-to-crypto scheme (June 29, 2021): a Richardson man operating a cash-to-cryptocurrency conversion business", url: "https://www.justice.gov/usao-ndtx/pr/doctor-bitcoin-pleads-guilty-illegal-cash-crypto-scheme" },
];

/** One row per activity: the Texas answer and the federal answer, each sourced. */
export interface MtRow {
  activity: string;
  texas: string;
  federal: string;
  sourceIds: number[];
}

export const mtRows: MtRow[] = [
  {
    activity: "Buying, holding or selling your own Bitcoin",
    texas: "No license. Bitcoin isn't money under the Act, and exchanging it for dollars isn't licensed currency exchange.",
    federal: "Not a money transmitter: FinCEN treats a person using Bitcoin on their own behalf as a user.",
    sourceIds: [1, 7],
  },
  {
    activity: "Accepting Bitcoin for your own goods or services",
    texas: "No license for being paid in Bitcoin: under Memo 1037, receiving Bitcoin, alone, is not money transmission.",
    federal: "FinCEN's guidance speaks to the processor, not the merchant: a payment processor that takes customers' Bitcoin and pays the merchant dollars is a money transmitter.",
    sourceIds: [1, 7],
  },
  {
    activity: "Trading peer to peer",
    texas: "Case by case. Bitcoin-for-Bitcoin is not transmission; handling a counterparty's dollars or stablecoins may be.",
    federal: "A money transmitter if done as a business, \"regardless of the regularity or formality\"; exempt only if infrequent and not for profit.",
    sourceIds: [1, 7],
  },
  {
    activity: "Holding customers' dollars until they buy Bitcoin",
    texas: "Money transmission. The Department said so in its 2025 River Financial order, even with no direct fee.",
    federal: "A money transmitter: an exchanger accepting and transmitting value as a business.",
    sourceIds: [4, 7],
  },
  {
    activity: "Custodying customers' Bitcoin on a trading platform",
    texas: "Possibly a \"digital asset service provider\" under Chapter 160, with segregation and reserve reporting duties.",
    federal: "A hosted-wallet provider that controls customers' value is a money transmitter.",
    sourceIds: [3, 7],
  },
  {
    activity: "Operating a Bitcoin kiosk",
    texas: "No kiosk statute: SB 1705 died in 2025; HB 1276 is filed for 2027. Stablecoin or dollar handling can still require a license.",
    federal: "A money services business: kiosk owner-operators must register with FinCEN.",
    sourceIds: [5, 6, 7, 8],
  },
  {
    activity: "Co-signing a multisig wallet (one key only)",
    texas: "Not addressed by Memo 1037's current text.",
    federal: "Not a money transmitter if the provider only adds a second key; combining it with a hosted wallet changes that.",
    sourceIds: [7],
  },
  {
    activity: "Writing or selling non-custodial wallet software",
    texas: "Not addressed by Memo 1037's current text.",
    federal: "May be exempt as a developer or seller; using the software as a business to transmit value is not.",
    sourceIds: [7, 10],
  },
];
