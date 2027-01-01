import { computeMining, MINER_PRESETS } from "./mining-calculator.ts";
import { calculatorPath, fromFloor, readScenario, scenarioPath, type Scenario } from "./mining-scenario.ts";

export const pennyRoute = "/the-price-of-one-penny";
export const example = fromFloor(MINER_PRESETS.find(m => m.id === "a15pro")!, {
  rate: 5, overhead: 10, uptime: 90, curtailment: 4,
});

export type Trial = { rate: number; price: number; pause: number; credit: number };

export function startingTrial(s: Scenario): Trial {
  return { rate: s.inputs.electricityRate, price: s.inputs.network.btcPrice,
    pause: Math.min(1, 24 - s.inputs.curtailedHours), credit: 0 };
}

export function pennyPath(s: Scenario, trial?: Trial) {
  const path = scenarioPath(s).replace(calculatorPath, pennyRoute).split("#")[0];
  if (!trial) return path;
  return path + "&" + new URLSearchParams(Object.entries(trial).map(([k,v]) => [k, String(v)]));
}

export function readTrial(query: string) {
  const params = new URLSearchParams(query);
  const parsed = readScenario(query);
  const base = !params.has("machine") || parsed.invalid ? example : parsed;
  const trial = startingTrial(base);
  const max = { rate: 1e12, price: 1e12, pause: 24 - base.inputs.curtailedHours, credit: 200 };
  for (const key of Object.keys(max) as (keyof Trial)[]) {
    const raw = params.get(key);
    if (raw === null) continue;
    const value = Number(raw);
    if (!raw.trim() || params.getAll(key).length !== 1 || !Number.isFinite(value) || value < 0 || value > max[key]) {
      return { base, trial: startingTrial(base), invalid: true };
    }
    trial[key] = value;
  }
  return { base, trial: parsed.invalid ? startingTrial(base) : trial, invalid: parsed.invalid };
}

export function atPrice(base: Scenario, rate: number, price: number): Scenario {
  return { machine: base.machine, inputs: { ...base.inputs, electricityRate: rate,
    network: { ...base.inputs.network, btcPrice: price } } };
}

export function compare(base: Scenario, trial: Trial) {
  const running = atPrice(base, trial.rate, trial.price);
  const current = computeMining(running.inputs);
  const paused = computeMining({ ...running.inputs, curtailedHours: running.inputs.curtailedHours + trial.pause });
  const avoided = Math.max(0, current.kwhDay - paused.kwhDay);
  // Energy savings are already reflected in the lower power cost.
  const payment = avoided / 1000 * trial.credit;
  const alternative = paused.netProfitDay + payment;
  const lost = current.grossRevenueDay - current.poolFeeDay - (paused.grossRevenueDay - paused.poolFeeDay);
  return { running, current, paused, avoided, payment, alternative, lost,
    difference: alternative - current.netProfitDay, penny: current.kwhDay / 100 };
}

export function grid(base: Scenario) {
  const { electricityRate, network } = base.inputs;
  const center = Math.max(0.02, Math.min(1e12 - 0.02, electricityRate));
  const rates = Array.from(new Set([-2,-1,0,1,2].map(i =>
    Math.min(1e12, Math.max(0, Number((center + i / 100).toPrecision(14)))))));
  if (electricityRate < 0.02) rates[Math.round(electricityRate * 100)] = electricityRate;
  const prices = Array.from(new Set([1.2, 1.1, 1, 0.9, 0.8].map(n =>
    Math.min(1e12, Number((n * network.btcPrice).toPrecision(14))))));
  return { rates: rates.sort((a,b) => a-b), prices };
}
