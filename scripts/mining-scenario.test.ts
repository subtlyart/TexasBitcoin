import assert from "node:assert/strict";
import test from "node:test";
import { fromFloor, initial, readScenario, reportRows, scenarioPath, statement } from "../src/lib/mining-scenario.ts";
import { fleet } from "../src/lib/megawatt-experiment.ts";
import { computeMining, MINER_PRESETS } from "../src/lib/mining-calculator.ts";

const settings = { rate: 5, overhead: 10, uptime: 90, curtailment: 4 };
const example = fromFloor(MINER_PRESETS.find(m => m.id === "a15pro")!, settings);
const url = "https://texasbitcoin.com" + scenarioPath(example);
const r = computeMining(example.inputs);

test("the 245-machine Canaan bill survives the handoff and export", () => {
  assert.equal(example.inputs.quantity, 245);
  assert.equal(r.hours, 18);
  assert.equal(r.kwhDay, 17943.8);
  assert.equal(r.powerCostDay, 897.19);
  assert.equal(r.netProfitDay.toFixed(2), "133.09");
  const rows = reportRows(example, r, url);
  assert.equal(rows[0].electricity_USD, 897.19);
  assert.equal(rows[0].scenario, url);
  assert.equal(rows[0].shutdown_USD_per_kWh, r.breakEvenRate);
  assert.equal(rows[2].days, 365 / 12);
  assert.equal(rows[3].operating_result_USD, r.periods.year);
});

test("all floors preserve energy, hours and every input", () => {
  for (const m of MINER_PRESETS) {
    const s = fromFloor(m, settings);
    const parsed = readScenario(new URL(scenarioPath(s), url).search);
    assert.deepEqual(parsed, { ...s, invalid: false });
    const result = computeMining(parsed.inputs);
    const floor = fleet(m, settings);
    assert.equal(result.hours, floor.hours);
    assert.equal(result.kwhDay, floor.kWh);
    assert.ok(Math.abs(result.powerCostDay - floor.cost) < 1e-9);
  }
});

test("the shutdown price nets to zero and idle rates and margins are undefined", () => {
  const x = { ...example.inputs, electricityRate: r.breakEvenRate };
  assert.ok(Math.abs(computeMining(x).netProfitDay) < 1e-9);
  assert.ok(computeMining({ ...x, electricityRate: r.breakEvenRate + 0.001 }).netProfitDay < 0);
  const idle = computeMining({ ...x, curtailedHours: 24 });
  assert.equal(idle.powerCostDay, 0);
  assert.equal(idle.grossRevenueDay, 0);
  assert.equal(statement(idle)[0].marginPct, undefined);
  assert.equal(reportRows(example, idle, url)[0].shutdown_USD_per_kWh, undefined);
});

test("custom ratings and network assumptions round-trip without preset substitution", () => {
  const edited = { ...example.inputs, watts: 1234.5, poolFeePct: 2, network: { ...example.inputs.network, btcPrice: 65000 } };
  const q = new URL(scenarioPath({ ...example, inputs: edited }), url).search;
  assert.deepEqual(readScenario(q), { machine: "custom", inputs: edited, invalid: false });
  assert.deepEqual(readScenario(""), { ...initial, invalid: false });
  for (const [key,v] of [["quantity","1.5"],["overheadPct","100"],["watts","Infinity"],["networkHashrateEh","0"],["curtailedHours","25"]]) {
    const bad = new URL(url);
    bad.searchParams.set(key,v);
    assert.deepEqual(readScenario(bad.search), { ...initial, invalid: true });
  }
});
