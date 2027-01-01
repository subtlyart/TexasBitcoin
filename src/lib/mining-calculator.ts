// Bitcoin mining profitability calculator — the model and its inputs.
//
// PHILOSOPHY: Same rules as every other page. The network assumptions below
// are dated, sourced, and editable constants — not a live API call. The site
// is static HTML that must read without JavaScript (see CONTENT-TEMPLATE.md),
// so the page ships a worked example baked from these numbers; the interactive
// calculator is progressive enhancement layered on top. Re-verify the network
// block quarterly with the cornerstone and bump NETWORK_AS_OF.
//
// The model is deliberately an *operating* estimate. It covers the revenue a
// machine earns from the block subsidy and the cost of the power it draws. It
// does NOT model transaction fees, idle power, hosting or
// colocation margin, repairs, firmware/pool downtime beyond the uptime slider,
// hardware depreciation, financing, taxes, or the ERCOT demand-response and
// curtailment credits that dominate a real Texas miner's economics in a spike
// month (see /bitcoin-mining-ercot). Those are named on the page, not hidden.

// Mempool price and hashrate series at Unix timestamp 1797897600 (UTC).
export const NETWORK_AS_OF = "December 22, 2026";

/**
 * Network-wide assumptions. These are the numbers that turn one machine's
 * hashrate into a share of the daily issuance. They move constantly; the
 * calculator exposes every one of them as an editable field so a reader can
 * drop in the current value from mempool.space or any block explorer.
 */
export interface NetworkAssumptions {
  /** Spot BTC price in USD. */
  btcPrice: number;
  /** Total network hashrate in EH/s (exahash per second). */
  networkHashrateEh: number;
  /** Block subsidy in BTC. 3.125 since the April 20, 2024 halving. */
  blockSubsidyBtc: number;
  /** Average blocks per day (Bitcoin targets 144). */
  blocksPerDay: number;
}

export const DEFAULT_NETWORK: NetworkAssumptions = {
  btcPrice: 44_990,
  networkHashrateEh: 790,
  blockSubsidyBtc: 3.125,
  blocksPerDay: 144,
};

/**
 * Texas electricity reference points ($/kWh). Mining economics live or die on
 * this number, and Texas is the reason the industry moved here. Residential
 * rates are the retail meter; the "miner" rates are the single- and low-digit
 * cents an industrial flexible load contracts for in the ERCOT energy-only
 * market. Reference only — your PPA is your PPA.
 */
export interface RatePoint {
  label: string;
  rate: number;
  note: string;
}

export const TEXAS_RATES: RatePoint[] = [
  { label: "Industrial PPA (low)", rate: 0.03, note: "A competitive West Texas flexible-load power contract." },
  { label: "Industrial PPA (typical)", rate: 0.045, note: "A representative ERCOT large-load all-in energy rate." },
  { label: "Commercial", rate: 0.085, note: "ERCOT commercial average, grid-tied without a mining PPA." },
  { label: "Texas residential", rate: 0.15, note: "Residential retail — a home hobby miner's real cost." },
];

/**
 * ASIC presets use published ratings or explicitly identified derived power. A reader
 * can always choose "Custom" and type their own. Prices are rough street
 * figures for new units and age fast; they drive payback only, not profit.
 */
export interface MinerPreset {
  id: string;
  name: string;
  source: string;
  basis: string;
  /** Rated hashrate in TH/s. */
  hashrateTh: number;
  /** Wall power draw in watts. */
  watts: number;
  /** Approximate new-unit street price in USD (for payback only). */
  priceUsd: number;
  /** Rated efficiency in J/TH (watts / hashrate), precomputed for display. */
  efficiency: number;
}

function withEfficiency(m: Omit<MinerPreset, "efficiency">): MinerPreset {
  return { ...m, efficiency: Math.round((m.watts / m.hashrateTh) * 10) / 10 };
}

export const MINER_PRESETS: MinerPreset[] = [
  withEfficiency({ id: "s21xp-hyd", name: "Bitmain Antminer S21 XP Hydro", hashrateTh: 473, watts: 5676, priceUsd: 10_500,
    source: "https://support.bitmain.com/hc/en-us/articles/34523540504857-S21-XP-Hyd-Specification", basis: "Hydro · 35°C" }),
  withEfficiency({ id: "s21xp", name: "Bitmain Antminer S21 XP", hashrateTh: 270, watts: 3645, priceUsd: 6_200,
    source: "https://support.bitmain.com/hc/en-us/articles/35383015643673-S21-XP-Specifications", basis: "Air · 25°C" }),
  withEfficiency({ id: "s21-hyd", name: "Bitmain Antminer S21 Hydro", hashrateTh: 335, watts: 5360, priceUsd: 5_500,
    source: "https://support.bitmain.com/hc/en-us/articles/26824251926681-S21-Hyd-Specification", basis: "Hydro · 35°C" }),
  withEfficiency({ id: "s21pro", name: "Bitmain Antminer S21 Pro", hashrateTh: 234, watts: 3510, priceUsd: 4_400,
    source: "https://support.bitmain.com/hc/en-us/articles/31321354157593-S21-Pro-Specification", basis: "Air · 25°C" }),
  withEfficiency({ id: "s19xp", name: "Bitmain Antminer S19 XP", hashrateTh: 141, watts: 3031.5, priceUsd: 1_500,
    source: "https://support.bitmain.com/hc/en-us/articles/8906244096409-S19-XP-Specifications", basis: "Air · 25°C" }),
  withEfficiency({ id: "a15pro", name: "Canaan Avalon A15Pro 221T", hashrateTh: 221, watts: 3662, priceUsd: 4_200,
    source: "https://shop.canaan.io/products/avalon-miner-a15pro-221t?VariantsId=10568", basis: "Air · 3,662 W ÷ 221 TH/s gives 16.6 J/TH. Canaan separately lists 16.8 J/TH." }),
  withEfficiency({ id: "m66s", name: "MicroBT Whatsminer M66S+", hashrateTh: 318, watts: 318 * 17, priceUsd: 5_000,
    source: "https://www.whatsminer.com/src/views/news_detail.html?id=284&title=MicroBT-Unveiled-WhatsMiner-M6XS+-Series-and-Leads-in-Green-Mining&type=1", basis: "Immersion · Estimated watts at the advertised maximum of 318 TH/s × 17 J/TH." }),
];

export interface CalcInputs {
  /** Per-unit hashrate in TH/s. */
  hashrateTh: number;
  /** Per-unit wall power in watts. */
  watts: number;
  /** Electricity price in $/kWh. */
  electricityRate: number;
  /** Pool fee as a percentage (e.g. 1 for 1%). */
  poolFeePct: number;
  /** Uptime as a percentage (e.g. 98 for 98%). */
  uptimePct: number;
  /** Share of total site power used by cooling and support. */
  overheadPct?: number;
  /** Full daily shutdown hours, applied before uptime. */
  curtailedHours?: number;
  /** Per-unit hardware cost in USD (0 to skip payback). */
  hardwareCostUsd: number;
  /** Number of identical units. */
  quantity: number;
  network: NetworkAssumptions;
}

// Both tools assume proportional cooling and no idle draw.
export function siteLoad(watts: number, quantity: number, overhead: number, uptime: number, curtailed: number) {
  const siteKW = watts * Math.max(0, quantity) / (1 - overhead / 100) / 1000;
  const hours = (24 - curtailed) * Math.max(0, Math.min(100, uptime)) / 100;
  return { siteKW, hours, kWh: siteKW * hours };
}

export interface CalcResult {
  btcPerDay: number;
  grossRevenueDay: number;
  poolFeeDay: number;
  powerCostDay: number;
  netProfitDay: number;
  /** Net profit as a percentage of gross revenue. */
  marginPct: number;
  /** Net profit per watt of draw, per day, in USD. */
  profitPerWattDay: number;
  /** Electricity price ($/kWh) at which daily net profit hits zero. */
  breakEvenRate: number;
  /** Days to recover hardware cost at the current net profit (null if never). */
  paybackDays: number | null;
  /** Total fleet draw in kW. */
  totalKw: number;
  hours: number;
  kwhDay: number;
  periods: {
    day: number;
    week: number;
    month: number;
    year: number;
  };
}

/**
 * The core model. Pure function, no I/O — the same math runs server-side to
 * bake the page's static worked example and client-side in the live widget.
 *
 * BTC mined per day = (your hashrate / network hashrate) × daily issuance.
 * Daily issuance = blockSubsidy × blocksPerDay. Fees are excluded by design.
 */
export function computeMining(inputs: CalcInputs): CalcResult {
  const { network } = inputs;
  const { hours, siteKW: totalKw, kWh: kwhDay } = siteLoad(
    inputs.watts, inputs.quantity, inputs.overheadPct ?? 0, inputs.uptimePct, inputs.curtailedHours ?? 0,
  );
  const uptime = hours / 24;
  const poolFee = Math.max(0, inputs.poolFeePct) / 100;
  const qty = Math.max(0, inputs.quantity);

  // Hashrate share of the network. TH/s → EH/s is a factor of 1e6.
  const fleetHashrateTh = inputs.hashrateTh * qty * uptime;
  const fleetHashrateEh = fleetHashrateTh / 1_000_000;
  const networkEh = network.networkHashrateEh > 0 ? network.networkHashrateEh : DEFAULT_NETWORK.networkHashrateEh;
  const share = fleetHashrateEh / networkEh;

  const dailyIssuanceBtc = network.blockSubsidyBtc * network.blocksPerDay;
  const btcPerDay = share * dailyIssuanceBtc;

  const grossRevenueDay = btcPerDay * network.btcPrice;
  const poolFeeDay = grossRevenueDay * poolFee;

  // Power. Watts → kW → kWh/day (×24). Uptime scales energy drawn too.
  const powerCostDay = kwhDay * Math.max(0, inputs.electricityRate);

  const netProfitDay = grossRevenueDay - poolFeeDay - powerCostDay;
  const marginPct = grossRevenueDay > 0 ? (netProfitDay / grossRevenueDay) * 100 : 0;
  const totalWatts = totalKw * 1000 * uptime;
  const profitPerWattDay = totalWatts > 0 ? netProfitDay / totalWatts : 0;

  // Break-even electricity price: the $/kWh where net profit = 0.
  // 0 = gross − poolFee − kWh×rate  ⇒  rate = (gross − poolFee) / kWh
  const revenueAfterFee = grossRevenueDay - poolFeeDay;
  const breakEvenRate = kwhDay > 0 ? revenueAfterFee / kwhDay : 0;

  const hardwareCost = Math.max(0, inputs.hardwareCostUsd) * qty;
  const paybackDays = netProfitDay > 0 && hardwareCost > 0 ? hardwareCost / netProfitDay : null;

  return {
    btcPerDay,
    grossRevenueDay,
    poolFeeDay,
    powerCostDay,
    netProfitDay,
    marginPct,
    profitPerWattDay,
    breakEvenRate: Math.max(0, breakEvenRate),
    paybackDays,
    totalKw, hours, kwhDay,
    periods: {
      day: netProfitDay,
      week: netProfitDay * 7,
      month: netProfitDay * (365 / 12),
      year: netProfitDay * 365,
    },
  };
}

export interface CalcSource {
  id: number;
  label: string;
  url: string;
}

function hardwareSource(index: number, id: number) {
  const miner = MINER_PRESETS[index];
  return { id, label: miner.name + " · " + miner.basis, url: miner.source };
}

export const CALC_SOURCES: CalcSource[] = [
  { id: 1, label: "Bitcoin.org — the protocol's fixed block subsidy and the roughly 10-minute (144 blocks/day) target", url: "https://bitcoin.org/bitcoin.pdf" },
  { id: 2, label: "mempool.space — network hashrate series, December 22, 2026 UTC, rounded to the nearest EH/s", url: "https://mempool.space/api/v1/mining/hashrate/1y" },
  ...[1, 5, 6].map((index, i) => hardwareSource(index, i + 3)),
  { id: 6, label: "U.S. Energy Information Administration — Texas electricity prices by sector (industrial, commercial, residential)", url: "https://www.eia.gov/electricity/state/texas/" },
  { id: 7, label: "TexasBitcoin — Bitcoin Mining and ERCOT: demand response, curtailment credits, and 4CP (why Texas operating economics differ from this baseline)", url: "https://texasbitcoin.com/bitcoin-mining-ercot" },
  { id: 8, label: "mempool.space — Bitcoin price in USD at 00:00 UTC on December 22, 2026", url: "https://mempool.space/api/v1/historical-price?currency=USD&timestamp=1797897600" },
  ...[0, 2, 3, 4].map((index, i) => hardwareSource(index, i + 9)),
];
