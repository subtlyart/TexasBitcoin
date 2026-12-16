export const site = {
  name: "TexasBitcoin",
  blurb: "An independent, sourced record of Bitcoin in Texas. No exchange, no custody, no referral fees.",
  domain: "texasbitcoin.com",
  url: "https://texasbitcoin.com",
  // Brand logo (dynamic image route) — referenced by Organization/publisher JSON-LD.
  logo: "https://texasbitcoin.com/logo",
  tagline: "Where Bitcoin meets the physical world — and the financial future.",
  description:
    "Sourced record of Bitcoin in Texas: the $10M state reserve, ERCOT mining loads, and the statutes behind both. No exchange, no referral fees.",
  // Editorial positioning — used across trust-layer pages.
  positioning:
    "A research and reference publication. Not financial, investment, legal, or tax advice. We do not custody, transmit, or facilitate transactions in any digital asset.",
};

// Header nav carries content only; trust pages (About, Disclosures) live in
// the footer so they stay one scroll away without competing for attention.
//
export const nav = [
  { label: "Law & Reserve", href: "/texas-bitcoin-law-timeline" },
  { label: "Mining & Grid", href: "/bitcoin-mining-ercot" },
  { label: "History", href: "/history-of-bitcoin-in-texas" },
  { label: "Events", href: "/events" },
  { label: "Start here", href: "/start-here" },
];
