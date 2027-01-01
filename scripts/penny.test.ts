import assert from "node:assert/strict";
import test from "node:test";
import { computeMining, MINER_PRESETS } from "../src/lib/mining-calculator.ts";
import { fromFloor } from "../src/lib/mining-scenario.ts";
import { atPrice, compare, example, grid, pennyPath, readTrial, startingTrial } from "../src/lib/penny.ts";

const start = startingTrial(example);
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-8, a + " vs " + b);

test("the penny example agrees with the operating statement", () => {
  const r = compare(example, start);
  close(r.penny, 179.438);
  close(r.penny * 365, 65494.87);
  assert.equal(r.current.netProfitDay.toFixed(2), "133.09");
  assert.equal(compare(example, { ...start, rate: 0.06 }).current.netProfitDay.toFixed(2), "-46.35");
  close(compare(example, { ...start, rate: r.current.breakEvenRate }).current.netProfitDay, 0);
});

test("a pause saves energy once and credits only the incremental avoided MWh", () => {
  const low = compare(example, start);
  const high = compare(example, { ...start, rate: 0.06 });
  const paid = compare(example, { ...start, credit: 10 });
  close(low.avoided, 897.19);
  close(low.payment, 0);
  close(low.difference, low.avoided * start.rate - low.lost);
  close(paid.difference - low.difference, 8.9719);
  assert.ok(low.difference < 0 && high.difference > 0 && paid.difference > 0);
  const full = compare(example, { ...start, pause: 20 });
  close(full.paused.kwhDay, 0);
  close(full.alternative, 0);
  const idle = fromFloor(MINER_PRESETS[0], { uptime: 0, rate: 5, overhead: 0, curtailment: 0 });
  close(compare(idle, { ...startingTrial(idle), credit: 200 }).payment, 0);
});

test("the heatmap varies only rate and Bitcoin price", () => {
  const { prices, rates } = grid(example);
  assert.deepEqual(rates, [0.03, 0.04, 0.05, 0.06, 0.07]);
  assert.equal(prices[2], 44990);
  for (const price of prices) {
    const rows = rates.map(rate => computeMining(atPrice(example, rate, price).inputs));
    for (let i = 1; i < rows.length; i++) close(rows[i-1].netProfitDay - rows[i].netProfitDay, 179.438);
  }
});

test("custom fleets and trial assumptions round-trip and invalid credits are rejected", () => {
  const base = { machine: "custom", inputs: { ...example.inputs, watts: 3000.5, quantity: 150 } };
  const trial = { rate: 0.061, price: 42000, pause: 2.25, credit: 15 };
  const url = new URL(pennyPath(base, trial), "https://texasbitcoin.com");
  const parsed = readTrial(url.search);
  assert.deepEqual(parsed.trial, trial);
  assert.deepEqual(parsed.base.inputs, base.inputs);
  assert.equal(parsed.invalid, false);
  url.searchParams.set("credit", "-1");
  assert.equal(readTrial(url.search).invalid, true);
  assert.equal(readTrial(url.search).trial.credit, 0);
  assert.equal(readTrial("").base.inputs.quantity, 245);
});
