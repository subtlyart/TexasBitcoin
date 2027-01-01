import assert from "node:assert/strict";
import test from "node:test";
import { doubleOutput, floorContext, labLinks } from "../src/lib/mining-lab.ts";
import { example, readTrial, startingTrial, compare } from "../src/lib/penny.ts";
import { readFloor, baseline, upgrade } from "../src/lib/megawatt-experiment.ts";
import { readScenario } from "../src/lib/mining-scenario.ts";

const query = (path: string) => new URL(path, "https://texasbitcoin.com").search;

test("double the reference output while using strictly less than twice its power", () => {
  assert.equal(doubleOutput(baseline, 300).solved, false);
  assert.equal(doubleOutput(upgrade, 156).solved, false);
  assert.equal(doubleOutput(upgrade, 157).solved, true);
});

test("starting example has a reachable break-even and both pause outcomes", () => {
  const t = startingTrial(example);
  const low = compare(example, t);
  assert.equal((low.current.breakEvenRate * 100).toFixed(2), "5.74");
  assert.ok(low.difference < 0);
  assert.ok(compare(example, { ...t, rate: 0.06 }).difference > 0);
});

test("lab links retain comparison settings and carry financial assumptions through the floor", () => {
  const base = { ...example, inputs: { ...example.inputs, poolFeePct: 2, hardwareCostUsd: 1876, quantity: 17 } };
  const trial = { ...startingTrial(base), price: 75200, rate: 0.062, credit: 18, pause: 4 };
  const urls = labLinks(base, trial);
  for (const p of [urls.story, urls.penny, urls.path]) {
    assert.deepEqual(readTrial(query(p)).trial, trial);
  }
  assert.deepEqual(readScenario(query(urls.calculator)).inputs, urls.active.inputs);
  const q = query(urls.floor);
  const { machine, settings } = readFloor(q);
  const { plan, back, adjusted, suffix } = floorContext(q, machine, settings);
  assert.ok(adjusted);
  assert.equal(plan.inputs.quantity, 245);
  assert.equal(plan.inputs.electricityRate, 0.06);
  assert.equal(plan.inputs.hardwareCostUsd, 1876);
  assert.equal(plan.inputs.poolFeePct, 2);
  assert.equal(plan.inputs.network.btcPrice, 75200);
  assert.equal(back, urls.path);
  const changed = floorContext(suffix, upgrade, settings);
  assert.equal(changed.back, back);
  assert.equal(changed.plan.inputs.hardwareCostUsd, upgrade.priceUsd);
});

test("custom equipment can return from the preset floor without losing ratings", () => {
  const base = { machine: "custom", inputs: { ...example.inputs, watts: 1234, overheadPct: 47 } };
  const urls = labLinks(base, startingTrial(base));
  const q = query(urls.floor);
  const { machine, settings } = readFloor(q);
  assert.equal(machine.id, upgrade.id);
  assert.equal(settings.overhead, 40);
  const ctx = floorContext(q, machine, settings);
  assert.ok(ctx.adjusted);
  assert.deepEqual(readTrial(query(ctx.back)).base.inputs, base.inputs);
  assert.equal(floorContext("?carry=machine%3Dunknown", machine, settings).back, "");
});
