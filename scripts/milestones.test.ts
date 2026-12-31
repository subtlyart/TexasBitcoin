import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { milestones } from "../src/lib/facility-comparison.ts";
import { miningSites } from "../src/lib/mining-sites.ts";
import { changesBetween } from "../src/lib/milestone-history.ts";

const baseline = JSON.parse(readFileSync("public/history/milestones-2026-12-31.json", "utf8")).milestones;

test("published milestone IDs remain attached to the same sites", () => {
  const events = milestones(miningSites);
  assert.equal(baseline.length, 27);
  assert.equal(new Set(events.map(e => e.id)).size, events.length);
  for (const row of baseline) {
    assert.match(row.id, /^txm-\d+$/);
    assert.equal(events.find(e => e.id === row.id)?.record.id, row.site_id);
  }
});

test("edition history reports additions, corrections, capacity revisions and removals", () => {
  const [a, b, c] = baseline;
  const next = { ...a, date: "2024", milestone: "Updated to 220 MW" };
  const changes = changesBetween([a, b], [next, c]);
  assert.deepEqual(changes.map(d => d.field), ["date", "Reported capacity", "Added", "Removed"]);
  assert.equal(changes[1].from, a.milestone);
  assert.equal(changes[1].to, next.milestone);
  assert.deepEqual(changesBetween([a], [a]), []);
  assert.throws(() => changesBetween([a], [a, a]), /Duplicate/);
  assert.throws(() => changesBetween([a], [{ ...a, site_id: "other" }]), /Reassigned/);
});
