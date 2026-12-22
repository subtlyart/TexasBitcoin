import { test } from "node:test";
import assert from "node:assert/strict";
import { computeGridFees, FLOOR_SHARE, type GridFeeInputs } from "../src/lib/grid-fees.ts";

const base: GridFeeInputs = { contractedMw: 100, utilizationPct: 60, curtailmentPct: 0, highestDemandPct: 60, ratePerKwMonth: 5 };
const run = (o: Partial<GridFeeInputs> = {}) => computeGridFees({ ...base, ...o });

test("utilization below 85% clamps new-rule billing demand at 85% of contracted peak", () => {
  for (const utilizationPct of [0, 1, 40, 84.9]) {
    for (const curtailmentPct of [0, 50, 100]) {
      const r = run({ utilizationPct, curtailmentPct });
      assert.equal(r.updated.billedMw, 85);
      assert.equal(r.binding, "floor");
      assert.equal(r.updated.annualUsd, 5_100_000); // 85,000 kW x $5 x 12
    }
  }
  assert.equal(FLOOR_SHARE, 0.85);
});

test("a higher non-coincident peak overrides the floor, and cannot sit below average load", () => {
  const r = run({ highestDemandPct: 97, curtailmentPct: 100 });
  assert.equal(r.updated.billedMw, 97);
  assert.equal(r.binding, "highest-demand");
  assert.equal(run({ utilizationPct: 95, highestDemandPct: 10 }).updated.billedMw, 95);
});

test("4CP demand falls with curtailment and has no floor", () => {
  assert.equal(run().legacy.billedMw, 60);
  assert.equal(run({ curtailmentPct: 50 }).legacy.annualUsd, 1_800_000);
  assert.equal(run({ curtailmentPct: 100 }).legacy.annualUsd, 0);
});

test("the 75 MW threshold is inclusive; smaller sites get no minimum", () => {
  assert.equal(run({ contractedMw: 75, curtailmentPct: 100 }).updated.billedMw, 63.75);
  const small = run({ contractedMw: 74.9, curtailmentPct: 100 });
  assert.equal(small.updated.billedMw, 0);
  assert.equal(small.binding, "no-minimum");
  assert.equal(small.floorTermUsd, null);
});

test("break-even is where 12CP demand meets the 85% line", () => {
  assert.equal(run({ utilizationPct: 85 }).floorBreakEvenPct, 0);
  const pct = run({ utilizationPct: 100 }).floorBreakEvenPct;
  assert.ok(Math.abs(pct - 15) < 1e-9);
  assert.ok(Math.abs(run({ utilizationPct: 100, curtailmentPct: pct }).legacy.billedMw - 85) < 1e-9);
});

test("cost per MWh, the 180-payment total, and empty inputs", () => {
  const r = run();
  assert.equal(r.annualMwh, 525_600);
  assert.ok(Math.abs(r.updated.perMwh! - 5_100_000 / 525_600) < 1e-9);
  assert.equal(r.floorTermUsd, 76_500_000);
  assert.equal(run({ utilizationPct: 0 }).updated.perMwh, null);
  assert.equal(run({ contractedMw: NaN, ratePerKwMonth: NaN }).updated.annualUsd, 0);
});
