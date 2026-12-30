// Typed access to src/data/reserve-ledger.json (the living ledger at the top
// of /texas-strategic-bitcoin-reserve). The JSON is the editable record.
import { estimatePosition } from "./reserve-estimate";
import data from "@/data/reserve-ledger.json";

export const reserveLedgerLicense = "https://creativecommons.org/licenses/by/4.0/";

export interface LedgerLink {
  last_verified: string;
  source_url: string;
  source_label: string;
}
export interface LedgerStage extends LedgerLink {
  id: string;
  title: string;
  date?: string;
  state: "done" | "current" | "upcoming";
  summary: string;
  last_verified: string;
}
export interface LedgerTranche extends LedgerLink {
  title: string;
  date: string;
  amount_usd: number;
  summary: string;
}
export interface LedgerAsset extends LedgerLink {
  name: string;
  market_cap_usd: number;
  as_of: string;
  summary: string;
}

export interface LedgerDated extends LedgerLink {
  title: string;
  summary: string;
  last_verified: string;
}

export const ledger = data as unknown as {
  valuation: typeof data.valuation;
  structure: LedgerDated;
  office: LedgerDated & { date: string };
  reporting: LedgerDated & { statute: string; due: string; snapshot_date: string; filing_url?: string; status: "pending" | "published" | "late" };
  last_verified: string;
  comptroller: LedgerLink & { name: string; since: string; note: string };
  committee: LedgerLink & { note: string; members: { name: string; role: string }[] };
  funds: {
    appropriated_usd: number;
    last_verified: string;
    appropriation_note?: string;
    tranches: LedgerTranche[];
    source_url: string;
    appropriation_source_label: string;
  };
  stages: LedgerStage[];
  legislative: (LedgerDated & { id: string; date: string })[];
  eligibility: {
    last_verified: string;
    floor_usd: number;
    window_months: number;
    rule: string;
    source_url: string;
    source_label: string;
    assets: LedgerAsset[];
  };
};

// A filing or award changes the reference and feed together on the next build.
export const watchUpdated = [
  ledger.valuation.last_verified, ledger.last_verified, ledger.funds.last_verified, ledger.office.last_verified,
  ledger.eligibility.last_verified, ledger.committee.last_verified, ledger.comptroller.last_verified,
  ...ledger.funds.tranches.map(t => t.last_verified), ...ledger.eligibility.assets.map(a => a.last_verified),
  ledger.structure.last_verified, ledger.reporting.last_verified, ...ledger.stages.map((stage) => stage.last_verified), ...ledger.legislative.map((l) => l.last_verified),
].sort().at(-1)!;

export const deployedUsd = ledger.funds.tranches.reduce((s, t) => s + t.amount_usd, 0);
export const undeployedUsd = Math.max(0, ledger.funds.appropriated_usd - deployedUsd);

export function usd(n: number): string {
  if (n >= 1e12) return `$${+(n / 1e12).toFixed(2)} trillion`;
  if (n >= 1e9) return `$${+(n / 1e9).toFixed(0)} billion`;
  if (n >= 1e6) return `$${+(n / 1e6).toFixed(1)} million`;
  return `$${n.toLocaleString("en-US")}`;
}

// This models the two reported purchases, never a confirmed position.
export const quote = ledger.valuation;
function sharesAt(end: "high" | "low") {
  return ledger.funds.tranches.reduce((shares, trade) => {
    const range = quote.trading_ranges.find(r => r.date === trade.date);
    if (!range || !(range.low > 0 && range.low <= range.high)) {
      throw new Error("Missing or invalid IBIT range for " + trade.date);
    }
    return shares + trade.amount_usd / range[end];
  }, 0);
}

export const modeledShares = { minimum: sharesAt("high"), maximum: sharesAt("low") };
export const valuation = {
  ...estimatePosition(modeledShares, quote.close_usd),
  method: "Assume each reported purchase filled between that day’s Nasdaq low and high. Divide dollars by price, sum shares and multiply by the IBIT close. Assumes unchanged holdings and excludes transaction costs.",
};
const millions = (n: number) => "$" + (n / 1e6).toFixed(1) + "M";
const change = (n: number) => ((n / deployedUsd - 1) * 100).toFixed(0).replace("-", "−") + "%";
export const valueRange = [valuation.low_usd, valuation.high_usd].map(millions).join("–");
export const changeRange = [valuation.low_usd, valuation.high_usd].map(change).join(" to ");
