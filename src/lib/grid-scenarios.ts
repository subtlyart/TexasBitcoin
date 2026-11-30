// Typed access to src/data/grid-scenarios.json and the explorer's one formula.
import data from "@/data/grid-scenarios.json";

export interface GridConstant {
  id: string;
  title: string;
  value: number | number[];
  unit: string;
  summary: string;
  source_url: string;
  source_label: string;
}
export interface GridScenario {
  id: string;
  title: string;
  summary: string;
  price: number;
  hashprice: number;
  efficiency: number;
  reserves: number;
  source_url: string;
  source_label: string;
}

export const gridConstants = data.constants as GridConstant[];
export const gridScenarios = data.scenarios as GridScenario[];
export const GRID_LAST_VERIFIED: string = data.last_verified;

export function constant(id: string): GridConstant {
  const c = gridConstants.find((k) => k.id === id);
  if (!c) throw new Error(`grid-scenarios.json: missing constant "${id}"`);
  return c;
}

/**
 * Power price at which mining stops paying, in $/MWh.
 * 1 PH/s at E J/TH draws E kW, i.e. 0.024·E MWh a day, and earns the
 * hashprice ($/PH/day). Breakeven = hashprice / (0.024 · E).
 */
export function breakevenPerMwh(hashprice: number, efficiencyJPerTh: number): number {
  return hashprice / (0.024 * efficiencyJPerTh);
}
