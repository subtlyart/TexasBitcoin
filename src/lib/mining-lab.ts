import { MINER_PRESETS, type MinerPreset } from "./mining-calculator.ts";
import { baseline, floorPath, upgrade, type defaults } from "./megawatt-experiment.ts";
import { fromFloor, scenarioPath, type Scenario } from "./mining-scenario.ts";
import { atPrice, pennyPath, pennyRoute, readTrial, type Trial } from "./penny.ts";

export const labRoute = "/mining-lab";
export const storyRoute = "/the-disappearing-bitcoin-mine";

export function labPath(base: Scenario, trial?: Trial) {
  return pennyPath(base, trial).replace(pennyRoute, labRoute);
}

export function labLinks(base: Scenario, trial: Trial) {
  const active = atPrice(base, trial.rate, trial.price);
  const path = labPath(base, trial);
  return {
    active, path,
    story: path.replace(labRoute, storyRoute),
    floor: projectFloor(active, path),
    calculator: scenarioPath(active),
    penny: pennyPath(base, trial),
  };
}

// A fixed 1 MW floor resizes a fleet. Keep the original alongside it so
// exploring a preset never overwrites custom quantities or financial inputs.
function projectFloor(s: Scenario, path: string) {
  const m = MINER_PRESETS.find(item => item.id === s.machine) ?? upgrade;
  const x = s.inputs;
  const settings = {
    rate: Math.min(30, Math.round(x.electricityRate * 200) / 2),
    overhead: Math.min(40, Math.round(x.overheadPct)),
    uptime: Math.round(x.uptimePct), curtailment: Math.round(x.curtailedHours),
  };
  return floorPath(m, settings) + "&carry=" + encodeURIComponent(path.split("?")[1]);
}

export function floorContext(search: string, machine: MinerPreset, settings: typeof defaults) {
  const carry = new URLSearchParams(search).get("carry");
  const plan = fromFloor(machine, settings);
  const empty = { plan, back: "", suffix: "", adjusted: false };
  if (!carry || !new URLSearchParams(carry).has("machine")) return empty;
  const { base, trial, invalid } = readTrial(carry);
  if (invalid) return empty;
  const original = atPrice(base, trial.rate, trial.price);
  const x = original.inputs;
  const projected = plan.inputs;
  projected.network = x.network;
  projected.poolFeePct = x.poolFeePct;
  if (original.machine === machine.id) projected.hardwareCostUsd = x.hardwareCostUsd;
  const adjusted = original.machine !== machine.id || projected.quantity !== x.quantity ||
    projected.electricityRate !== x.electricityRate || projected.overheadPct !== x.overheadPct ||
    projected.uptimePct !== x.uptimePct || projected.curtailedHours !== x.curtailedHours;
  const back = labPath(base, trial);
  return { plan, back, adjusted, suffix: "&carry=" + encodeURIComponent(back.split("?")[1]) };
}

export function doubleOutput(machine: MinerPreset, quantity: number) {
  const hash = quantity * machine.hashrateTh / 1000;
  const power = quantity * machine.watts / 1000;
  const target = 2 * 150 * baseline.hashrateTh / 1000;
  const limit = 2 * 150 * baseline.watts / 1000;
  return { hash, power, target, limit, solved: hash >= target && power < limit };
}
