export const site = {
  name: "TexasBitcoin",
  domain: "texasbitcoin.com",
  url: "https://texasbitcoin.com",
  // Brand logo (dynamic image route) — referenced by Organization/publisher JSON-LD.
  logo: "https://texasbitcoin.com/logo",
  tagline: "Where Bitcoin meets the physical world — and the financial future.",
  description:
    "Howdy from the record on Bitcoin in Texas: the mines on the ERCOT grid, the laws out of Austin, the state reserve, and the payments folks are building on Bitcoin.",
  // Editorial positioning — used across trust-layer pages.
  positioning:
    "A research and reference publication. Not financial, investment, legal, or tax advice. We do not custody, transmit, or facilitate transactions in any digital asset.",
};

// Header nav carries content only; trust pages (About, Disclosures) live in
// the footer so they stay one scroll away without competing for attention.
//
// The mining and law verticals are deliberately absent from this nav (see
// SEAM.md): they stay fully indexed and reachable from body copy, but they
// do not claim a structural "section of the site" slot in the chrome.
export const nav = [
  { label: "History", href: "/history-of-bitcoin-in-texas" },
  { label: "Events", href: "/events" },
];
