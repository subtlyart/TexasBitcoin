import test from "node:test";
import assert from "node:assert/strict";
import { MINER_PRESETS, CALC_SOURCES } from "../src/lib/mining-calculator.ts";
import { baseline, budget, defaults, fleet, timeline, upgrade } from "../src/lib/megawatt-experiment.ts";

test("the calculator and experiment share seven sourced power ratings", () => {
  assert.deepEqual(MINER_PRESETS.map(m => [m.hashrateTh, m.watts]), [
    [473, 5676], [270, 3645], [335, 5360], [234, 3510], [141, 3031.5], [221, 3662], [318, 5406],
  ]);
  for (const m of MINER_PRESETS) {
    assert.ok(CALC_SOURCES.some(s => s.url === m.source && s.label.includes(m.name)));
    assert.equal(m.efficiency, Math.round(10 * m.watts / m.hashrateTh) / 10);
  }
  assert.equal(timeline.length, 5);
  assert.ok(timeline.every(t => MINER_PRESETS.includes(t.machine)));
});

test("one MW fits 55 fewer S21 XPs with 59.5% more rated hashrate", () => {
  const a = fleet(baseline), b = fleet(upgrade);
  assert.deepEqual([a.count, b.count, a.rated, b.rated], [329, 274, 46.389, 73.98]);
  assert.equal(((b.rated / a.rated - 1) * 100).toFixed(1), "59.5");
  assert.equal(b.siteKW, 998.73);
});

test("every floor fills the available power with whole machines", () => {
  for (const machine of MINER_PRESETS) {
    for (let overhead = 0; overhead <= 40; overhead++) {
      const plan = fleet(machine, { ...defaults, overhead });
      assert.ok(plan.count <= 330 && plan.siteKW <= 1000 + 1e-9);
      assert.ok((plan.count + 1) * machine.watts > budget * (100 - overhead) / 100);
    }
  }
});

test("curtailment precedes uptime and rate changes only the bill", () => {
  const settings = { overhead: 10, uptime: 90, curtailment: 4, rate: 5 };
  const plan = fleet(upgrade, settings);
  assert.equal(plan.hours, 18);
  assert.equal(plan.count, 246);
  assert.equal(plan.average, plan.rated * 18 / 24);
  assert.equal(plan.cost, plan.kWh * 5 / 100);
  assert.deepEqual(fleet(upgrade, { ...settings, rate: 0 }), { ...plan, cost: 0 });
  for (const off of [{curtailment: 24}, {uptime: 0}]) {
    const idle = fleet(upgrade, { ...settings, ...off });
    assert.deepEqual([idle.count, idle.average, idle.cost, idle.kWh], [plan.count, 0, 0, 0]);
  }
});
