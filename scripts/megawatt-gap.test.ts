import test from "node:test";
import assert from "node:assert/strict";
import { delivery, projects } from "../src/lib/megawatt-gap.ts";
import { milestones } from "../src/lib/facility-comparison.ts";
import { miningSites } from "../src/lib/mining-sites.ts";

test("only confirmed IT handovers close a commitment", () => {
  const [helios, corsicana, barber] = projects;
  assert.deepEqual(delivery(helios), { percent: 25, remaining: 393 });
  assert.deepEqual(delivery({ ...helios, gross: null }), delivery(helios));
  assert.equal(delivery(corsicana), null);
  assert.equal(barber.ready, 51);
  assert.equal(barber.contracted, 207);
  assert.equal(delivery(barber), null);
  assert.deepEqual(delivery({ ...helios, delivered: 0 }), { percent: 0, remaining: 526 });
  assert.throws(() => delivery({ ...helios, delivered: 800 }), /scope/);
});

test("each case links to the correct milestone stage and fits the shared scale", () => {
  const events = milestones(miningSites);
  for (const p of projects) {
    const event = events.find(m => m.id === p.event);
    assert.ok(event);
    assert.equal(event.record.name, p.name);
    assert.equal(event.stage, p.delivered !== null ? "Delivered" : p.ready !== null ? "Ready" : "Contracted");
    for (const value of [p.gross, p.contracted, p.delivered]) {
      assert.ok(value === null || (value >= 0 && value <= 1000));
    }
  }
});
