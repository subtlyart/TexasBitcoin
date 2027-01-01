import { MINER_PRESETS, TEXAS_RATES, type MinerPreset } from "./mining-calculator.ts";

export const budget = 1_000_000;
export const defaults = { rate: TEXAS_RATES[1].rate * 100, overhead: 0, uptime: 100, curtailment: 0 };
export const baseline = MINER_PRESETS.find(m => m.id === "s19xp")!;
export const upgrade = MINER_PRESETS.find(m => m.id === "s21xp")!;

// Dates refer to Bitmain's specification pages, not deployment or shipment dates.
export const timeline = [
  ["s19xp", "Jul 2022"], ["s21-hyd", "Dec 2023"], ["s21pro", "Apr 2024"],
  ["s21xp-hyd", "Jul 2024"], ["s21xp", "Jul 2024"],
].map(([id, date]) => ({ machine: MINER_PRESETS.find(m => m.id === id)!, date }));

export function fleet(machine: MinerPreset, settings = defaults) {
  const { rate, overhead, uptime, curtailment } = settings;
  const count = Math.floor(budget * (100 - overhead) / (100 * machine.watts));
  const watts = count * machine.watts;
  const siteKW = watts / (1 - overhead / 100) / 1000;
  const hours = (24 - curtailment) * uptime / 100;
  const rated = count * machine.hashrateTh / 1000;
  const kWh = siteKW * hours;
  return { count, rated, siteKW, hours, average: rated * hours / 24, kWh, cost: kWh * rate / 100 };
}
