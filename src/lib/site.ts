export const site = {
  name: "TexasBitcoin",
  domain: "texasbitcoin.com",
  url: "https://texasbitcoin.com",
  // Brand logo (dynamic image route) — referenced by Organization/publisher JSON-LD.
  logo: "https://texasbitcoin.com/logo",
  tagline: "Where Bitcoin meets the physical world — and the financial future.",
  description:
    "Follow Bitcoin in Texas from the ERCOT grid to the Capitol. Explore the mining map, state law timeline and Texas Strategic Bitcoin Reserve ledger.",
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
