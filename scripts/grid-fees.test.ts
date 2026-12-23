import { test } from "node:test";
import assert from "node:assert/strict";
import { computeGridFees, computeMinimumBill, FLOOR_SHARE, type GridFeeInputs, type MinimumBillInputs } from "../src/lib/grid-fees.ts";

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

// ── /puct-58000-large-load-grid-fees: peak-interval demand is an input ─────
const site: MinimumBillInputs = { contractedMw: 100, utilizationPct: 70, ncpPct: 90, coincidentPct: 10, ratePerKwMonth: 5 };
const bill = (o: Partial<MinimumBillInputs> = {}) => computeMinimumBill({ ...site, ...o });

test("the page's starting example bills its 90 MW peak, not the 85 MW floor or 10 MW at the peaks", () => {
  const r = bill();
  assert.equal(r.legacy.billedMw, 10);
  assert.equal(r.legacy.annualUsd, 600_000);
  assert.equal(r.updated.billedMw, 90);
  assert.equal(r.binding, "highest-demand");
  assert.equal(r.updated.monthlyUsd, 450_000);
  assert.equal(r.termUsd, 81_000_000); // 180 payments
  assert.equal(r.securityUsd, 27_000_000); // rate x billing demand x 60
});

test("the floor binds at or below an 85% peak, whatever the site uses", () => {
  for (const ncpPct of [70, 84, 85]) {
    const r = bill({ ncpPct, coincidentPct: 0 });
    assert.equal(r.updated.billedMw, 85);
    assert.equal(r.binding, "floor");
  }
  assert.equal(bill({ utilizationPct: 0, ncpPct: 0, coincidentPct: 0 }).updated.billedMw, 85);
});

test("highest demand is raised to average use or peak-interval demand, and says so", () => {
  assert.equal(bill().ncpRaised, false);
  const byUse = bill({ utilizationPct: 95, ncpPct: 20 });
  assert.deepEqual([byUse.ncpRaised, byUse.effectiveNcpPct, byUse.updated.billedMw], [true, 95, 95]);
  const byPeak = bill({ ncpPct: 80, coincidentPct: 98 });
  assert.deepEqual([byPeak.ncpRaised, byPeak.updated.billedMw], [true, 98]);
});

test("below 75 MW there is no minimum, term or security", () => {
  const r = bill({ contractedMw: 74.9 });
  assert.equal(r.binding, "no-minimum");
  assert.equal(r.updated.annualUsd, r.legacy.annualUsd);
  assert.deepEqual([r.termUsd, r.securityUsd], [null, null]);
  assert.equal(bill({ contractedMw: 75, ncpPct: 80 }).updated.billedMw, 63.75);
});

test("both simulators agree on the same site", () => {
  const a = computeGridFees({ contractedMw: 200, utilizationPct: 80, curtailmentPct: 50, highestDemandPct: 92, ratePerKwMonth: 4 });
  const b = computeMinimumBill({ contractedMw: 200, utilizationPct: 80, coincidentPct: 40, ncpPct: 92, ratePerKwMonth: 4 });
  assert.deepEqual([b.legacy, b.updated, b.binding, b.annualMwh], [a.legacy, a.updated, a.binding, a.annualMwh]);
});
