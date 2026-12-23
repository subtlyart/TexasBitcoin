// The one formula behind both 4CP vs. 12CP simulators: /bitcoin-mining-ercot
// (inputs: share of peaks curtailed) and /puct-58000-large-load-grid-fees
// (inputs: demand during the peak intervals).
//
// Source for the new rule: PUCT Project No. 58000, Item 89, order signed
// December 17, 2026, 16 TAC § 25.193(f)(2)(A). For a NEW interconnection the
// large load minimum billing demand is the greatest of:
//   (i)   85% of contracted peak demand;
//   (ii)  the customer's highest non-coincident peak in the 12 months ending Sept 30;
//   (iii) the customer's 12CP demand.
// Expanded interconnections use a different formula (§ 25.193(f)(2)(B)) and are
// not modeled. § 25.194(b) sets the 75 MW threshold.
//
// Model assumptions, all stated on the page:
//   - uncurtailed demand is flat at average utilization x contracted peak;
//   - a successful curtailment takes the site to 0 MW for the billed interval;
//   - the same $/kW-month rate applies before and after the change;
//   - curtailing for a 30-minute peak does not reduce annual energy;
//   - highest demand is never below average load or peak-interval demand, so
//     test (iii) can tie test (ii) but not exceed it.

export const FLOOR_SHARE = 0.85;
export const THRESHOLD_MW = 75;
export const TERM_PAYMENTS = 180;
/** Months of minimum billing demand held as security for a new interconnection, § 25.252(d)(4). */
export const SECURITY_MONTHS = 60;
/** Round-number placeholder, not a tariff, quote or estimate. Readers replace it. */
export const PLACEHOLDER_RATE = 5;
const HOURS_PER_YEAR = 8760;

export interface GridFeeInputs {
  contractedMw: number;
  /** Average load as a % of contracted peak. */
  utilizationPct: number;
  /** % of monthly system peaks the site curtails through. */
  curtailmentPct: number;
  /** Highest demand at any time in the year, % of contracted peak. */
  highestDemandPct: number;
  ratePerKwMonth: number;
}

export type BindingTest = "floor" | "highest-demand" | "12cp" | "no-minimum";

export interface Bill {
  billedMw: number;
  monthlyUsd: number;
  annualUsd: number;
  /** null when the site consumes nothing. */
  perMwh: number | null;
}

export interface GridFeeResult {
  legacy: Bill;
  updated: Bill;
  binding: BindingTest;
  /** Curtailment success at which 12CP demand falls to the 85% line; 0 if it starts there or below. */
  floorBreakEvenPct: number;
  annualMwh: number;
  /** 180 payments on the 85% test alone at today's rate, or null below the threshold. */
  floorTermUsd: number | null;
}

const clamp = (n: number, min: number, max: number) =>
  Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;

/** Demand shares are fractions of contracted peak, already clamped. */
function billBoth(mw: number, util: number, highest: number, coincident: number, rate: number) {
  const annualMwh = mw * util * HOURS_PER_YEAR;
  const bill = (billedMw: number): Bill => {
    const monthlyUsd = billedMw * 1000 * rate;
    const annualUsd = monthlyUsd * 12;
    return { billedMw, monthlyUsd, annualUsd, perMwh: annualMwh > 0 ? annualUsd / annualMwh : null };
  };

  const coincidentMw = mw * coincident;
  const floorMw = mw * FLOOR_SHARE;
  const highestMw = mw * highest;

  let billedMw = coincidentMw;
  let binding: BindingTest = "no-minimum";
  if (mw >= THRESHOLD_MW) {
    billedMw = Math.max(floorMw, highestMw, coincidentMw);
    binding = billedMw === floorMw ? "floor" : billedMw === highestMw ? "highest-demand" : "12cp";
  }
  return { legacy: bill(coincidentMw), updated: bill(billedMw), binding, annualMwh, floorMw, highestMw, coincidentMw };
}

export function computeGridFees(raw: GridFeeInputs): GridFeeResult {
  const mw = clamp(raw.contractedMw, 0, 1e5);
  const util = clamp(raw.utilizationPct, 0, 100) / 100;
  const curtailed = clamp(raw.curtailmentPct, 0, 100) / 100;
  // The year's highest demand cannot be below its average.
  const highest = Math.max(util, clamp(raw.highestDemandPct, 0, 100) / 100);
  const rate = clamp(raw.ratePerKwMonth, 0, 1e4);

  // Expected demand averaged over the billed peaks: four summer ones, or twelve.
  const { legacy, updated, binding, annualMwh, floorMw } = billBoth(mw, util, highest, util * (1 - curtailed), rate);

  return {
    legacy,
    updated,
    binding,
    floorBreakEvenPct: util > FLOOR_SHARE ? (1 - FLOOR_SHARE / util) * 100 : 0,
    annualMwh,
    floorTermUsd: mw >= THRESHOLD_MW ? floorMw * 1000 * rate * TERM_PAYMENTS : null,
  };
}

export interface MinimumBillInputs {
  contractedMw: number;
  /** Average load, % of contracted peak. Sets energy use, not billed demand. */
  utilizationPct: number;
  /** Highest non-coincident peak in the 12 months, % of contracted peak. */
  ncpPct: number;
  /** Average demand during the billed ERCOT peak intervals, % of contracted peak. */
  coincidentPct: number;
  ratePerKwMonth: number;
}

export interface MinimumBillResult {
  legacy: Bill;
  updated: Bill;
  binding: BindingTest;
  annualMwh: number;
  floorMw: number;
  highestMw: number;
  coincidentMw: number;
  /** The highest demand used, % of contracted peak, and whether the input had to be raised to it. */
  effectiveNcpPct: number;
  ncpRaised: boolean;
  /** 180 payments at this bill, and 60 months of it as security. null below the threshold. */
  termUsd: number | null;
  securityUsd: number | null;
}

export function computeMinimumBill(raw: MinimumBillInputs): MinimumBillResult {
  const mw = clamp(raw.contractedMw, 0, 1e5);
  const utilPct = clamp(raw.utilizationPct, 0, 100);
  const coincidentPct = clamp(raw.coincidentPct, 0, 100);
  const ncpPct = clamp(raw.ncpPct, 0, 100);
  const effectiveNcpPct = Math.max(ncpPct, utilPct, coincidentPct);
  const result = billBoth(mw, utilPct / 100, effectiveNcpPct / 100, coincidentPct / 100, clamp(raw.ratePerKwMonth, 0, 1e4));
  const covered = result.binding !== "no-minimum";
  return {
    ...result,
    effectiveNcpPct,
    ncpRaised: effectiveNcpPct > ncpPct,
    termUsd: covered ? result.updated.monthlyUsd * TERM_PAYMENTS : null,
    securityUsd: covered ? result.updated.monthlyUsd * SECURITY_MONTHS : null,
  };
}
