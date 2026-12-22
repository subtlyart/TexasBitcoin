// The site's editorial spine: four layers. Every article is assigned one
// primary layer (from its site-index wing, overridden per page where the wing
// is too coarse), and each layer points to its primary-source trackers.
// Rendered by components/stack-layer-bar on every indexed article.

import { siteIndex } from "@/lib/site-index";

export type StackLayer = "base" | "grid" | "law" | "programmability";

export const STACK_LAYERS: Record<
  StackLayer,
  { label: string; blurb: string; hub: string; trackers: { href: string; label: string }[] }
> = {
  base: {
    label: "Base Layer",
    blurb: "Trustless settlement, self-custody, proof-of-work",
    hub: "/history-of-bitcoin-in-texas",
    trackers: [
      { href: "/run-a-bitcoin-node-texas", label: "Node guide" },
      { href: "/texas-bitcoin-glossary", label: "Glossary" },
    ],
  },
  grid: {
    label: "The Grid",
    blurb: "ERCOT, mining economics, demand response",
    hub: "/bitcoin-mining-ercot",
    trackers: [
      { href: "/bitcoin-mining-map-texas", label: "Mining map" },
      { href: "/bitcoin-mining-ercot#curtailment-explorer", label: "Curtailment explorer" },
      { href: "/bitcoin-mining-ercot#grid-fee-simulator", label: "Grid-fee simulator" },
      { href: "/bitcoin-mining-calculator-texas", label: "Mining calculator" },
    ],
  },
  law: {
    label: "The Money Law",
    blurb: "Memo 1037, SB 21 reserve, HB 1056, § 1960",
    hub: "/what-texas-law-says-about-bitcoin",
    trackers: [
      { href: "/texas-strategic-bitcoin-reserve#reserve-ledger", label: "Reserve ledger" },
      { href: "/texas-bitcoin-law-timeline#money-law-tracker", label: "Money Law tracker" },
      { href: "/who-holds-the-texas-bitcoin-reserve", label: "Reserve custody watch" },
      { href: "/texas-bitcoin-case-tracker", label: "Case tracker" },
    ],
  },
  programmability: {
    label: "Programmability",
    blurb: "Lightning, Taproot Assets, Bitcoin-settling layers",
    hub: "/bitcoin-frontier-stack-texas",
    trackers: [
      { href: "/texas-bitcoin-resources", label: "Resources shelf" },
      { href: "/texas-bitcoin-glossary#term-taproot-assets", label: "Glossary: Taproot Assets" },
    ],
  },
};

const WING_LAYER: Record<string, StackLayer> = {
  "History & places": "base",
  "Law & policy": "law",
  Enforcement: "law",
  "The grid": "grid",
  "People — office": "law",
  "People — Legislature": "law",
  "Builders & culture": "base",
};

// Pages whose wing doesn't say enough. Institutions are split by what they
// regulate or do; the miners are on the grid.
const HREF_LAYER: Record<string, StackLayer> = {
  "/bitcoin-frontier-stack-texas": "programmability",
  "/run-a-bitcoin-node-texas": "base",
  "/bitcoin-privacy-guide-texas": "base",
  "/zcash-privacy-coins-texas": "law",
  "/ai-quantum-bitcoin-security-texas": "base",
  "/rockdale-texas-bitcoin": "grid",
  "/fort-worth-bitcoin": "grid",
  "/ross-ulbricht-silk-road-bitcoin": "law",
  "/central-texas-gun-works-bitcoin": "base",
  "/ercot-bitcoin": "grid",
  "/texas-public-utility-commission-bitcoin": "grid",
  "/texas-comptroller-bitcoin": "law",
  "/texas-attorney-general-bitcoin": "law",
  "/texas-department-of-banking-bitcoin": "law",
  "/texas-state-securities-board-bitcoin": "law",
  "/texas-blockchain-council": "law",
  "/riot-platforms-bitcoin": "grid",
  "/mara-holdings-bitcoin": "grid",
  "/core-scientific-bitcoin": "grid",
  "/cipher-mining-bitcoin": "grid",
  "/bitdeer-bitcoin": "grid",
  "/lancium-bitcoin": "grid",
  "/galaxy-digital-bitcoin": "grid",
  "/hut-8-bitcoin": "grid",
  "/doctor-bitcoin": "law",
  "/doctor-bitcoin-interviews": "base",
  "/where-to-buy-bitcoin-texas": "base",
  "/buy-and-hold-bitcoin-texas": "base",
};

// Index, trust and entry pages carry no layer bar.
const NO_BAR = new Set(["/", "/about", "/disclaimer", "/disclosure", "/partners", "/start-here", "/es/empieza-aqui", "/texas-bitcoin-glossary", "/events", "/events/submit"]);

export function layerForPath(pathname: string): StackLayer | null {
  if (NO_BAR.has(pathname)) return null;
  if (pathname.startsWith("/texas-bitcoin-case-tracker")) return "law";
  if (HREF_LAYER[pathname]) return HREF_LAYER[pathname];
  const entry = siteIndex.find((e) => e.href === pathname);
  return entry ? (WING_LAYER[entry.wing] ?? null) : null;
}
