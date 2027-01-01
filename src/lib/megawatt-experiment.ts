import { siteLoad, MINER_PRESETS, TEXAS_RATES, type MinerPreset } from "./mining-calculator.ts";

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
  const { siteKW, hours, kWh } = siteLoad(machine.watts, count, overhead, uptime, curtailment);
  const rated = count * machine.hashrateTh / 1000;
  return { count, rated, siteKW, hours, average: rated * hours / 24, kWh, cost: kWh * rate / 100 };
}

export function floorPath(machine: MinerPreset, settings: typeof defaults) {
  const params = new URLSearchParams({ machine: machine.id });
  for (const [key, value] of Object.entries(settings)) params.set(key, String(value));
  return "/one-megawatt-experiment?" + params;
}

export function readFloor(search: string) {
  const params = new URLSearchParams(search);
  const machine = MINER_PRESETS.find(m => m.id === params.get("machine"));
  const settings = { ...defaults };
  const limits = { rate: 30, overhead: 40, uptime: 100, curtailment: 24 };
  const fallback = { machine: upgrade, settings: defaults, invalid: params.has("machine") };
  if (!machine) return fallback;
  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    const raw = params.get(key);
    const value = Number(raw);
    if (!raw?.trim() || value < 0 || value > limits[key] ||
        !Number.isInteger(value * (key === "rate" ? 2 : 1))) return fallback;
    settings[key] = value;
  }
  return { machine, settings, invalid: false };
}
