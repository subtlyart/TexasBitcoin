import { DEFAULT_NETWORK, MINER_PRESETS, NETWORK_AS_OF, type CalcInputs, type CalcResult, type MinerPreset } from "./mining-calculator.ts";
import { defaults, fleet, upgrade } from "./megawatt-experiment.ts";

export const calculatorPath = "/bitcoin-mining-calculator-texas";
export type Scenario = { machine: string; inputs: Required<CalcInputs> };

export function fromFloor(m: MinerPreset, settings: typeof defaults): Scenario {
  return { machine: m.id, inputs: {
    hashrateTh: m.hashrateTh, watts: m.watts, electricityRate: settings.rate / 100,
    poolFeePct: 1, uptimePct: settings.uptime, overheadPct: settings.overhead,
    curtailedHours: settings.curtailment, hardwareCostUsd: m.priceUsd,
    quantity: fleet(m, settings).count, network: { ...DEFAULT_NETWORK },
  } };
}

const single = fromFloor(upgrade, { ...defaults, uptime: 98 });
export const initial = { ...single, inputs: { ...single.inputs, quantity: 1 } };

// Include numerical ratings even for named machines so a future preset edit
// cannot silently change the arithmetic of a saved comparison.
export function scenarioPath({ machine, inputs }: Scenario) {
  const { network, ...rest } = inputs;
  const params = new URLSearchParams({ machine });
  for (const [key, value] of Object.entries({ ...rest, ...network })) params.set(key, String(value));
  return calculatorPath + "?" + params + "#scenario";
}

export function readScenario(search: string) {
  const params = new URLSearchParams(search);
  if (!params.has("machine")) return { ...initial, invalid: false };
  const machine = params.get("machine")!;
  const preset = MINER_PRESETS.find(m => m.id === machine);
  let invalid = machine !== "custom" && !preset;
  function number(key: string, min = 0, max = 1e12, whole = false) {
    const raw = params.get(key);
    const value = Number(raw);
    if (!raw?.trim() || !Number.isFinite(value) || value < min || value > max ||
        (whole && !Number.isInteger(value)) || params.getAll(key).length !== 1) invalid = true;
    return value;
  }
  const inputs = {
    hashrateTh: number("hashrateTh", 0.000001), watts: number("watts", 0.000001),
    electricityRate: number("electricityRate"), poolFeePct: number("poolFeePct", 0, 100),
    uptimePct: number("uptimePct", 0, 100), overheadPct: number("overheadPct", 0, 99),
    curtailedHours: number("curtailedHours", 0, 24), hardwareCostUsd: number("hardwareCostUsd"),
    quantity: number("quantity", 1, 1e9, true),
    network: {
      btcPrice: number("btcPrice"), networkHashrateEh: number("networkHashrateEh", 0.000001),
      blockSubsidyBtc: number("blockSubsidyBtc"), blocksPerDay: number("blocksPerDay"),
    },
  };
  if (invalid || params.getAll("machine").length !== 1) return { ...initial, invalid: true };
  const matches = preset && preset.watts === inputs.watts && preset.hashrateTh === inputs.hashrateTh;
  return { machine: matches ? machine : "custom", inputs, invalid: false };
}

export function statement(r: CalcResult) {
  return [1, 7, 365 / 12, 365].map((days, i) => ({
    period: ["Day", "Week", "Average month", "Year"][i], days,
    btc: r.btcPerDay * days, revenue: r.grossRevenueDay * days, pool: r.poolFeeDay * days,
    kWh: r.kwhDay * days, power: r.powerCostDay * days, operating: r.netProfitDay * days,
    marginPct: r.grossRevenueDay > 0 ? r.marginPct : undefined,
  }));
}

export const limits = "Fixed inputs, 365 days per year, average month = year ÷ 12. No idle draw, transaction fees, curtailment credits, demand charges, hosting, repairs, depreciation, financing or taxes. Hardware cost affects payback only.";

export function reportRows(s: Scenario, r: CalcResult, url: string) {
  const m = MINER_PRESETS.find(p => p.id === s.machine);
  const x = s.inputs;
  return statement(r).map(row => ({
    period: row.period, days: row.days, BTC: row.btc, revenue_USD: row.revenue,
    pool_fee_USD: row.pool, energy_kWh: row.kWh, electricity_USD: row.power,
    operating_result_USD: row.operating, margin_pct: row.marginPct,
    shutdown_USD_per_kWh: r.kwhDay ? r.breakEvenRate : undefined,
    machine: m?.name ?? "Custom", units: x.quantity, TH_s_each: x.hashrateTh, watts_each: x.watts,
    hardware_USD_each: x.hardwareCostUsd, electricity_USD_per_kWh: x.electricityRate,
    cooling_share_pct: x.overheadPct, uptime_outside_curtailment_pct: x.uptimePct,
    curtailed_hours_day: x.curtailedHours, running_hours_day: r.hours, site_kW: r.totalKw,
    pool_pct: x.poolFeePct, BTC_price_USD: x.network.btcPrice, network_EH_s: x.network.networkHashrateEh,
    subsidy_BTC: x.network.blockSubsidyBtc, blocks_day: x.network.blocksPerDay,
    baseline_date: NETWORK_AS_OF, model: limits, specification: m?.source, scenario: url,
  }));
}
