import test from "node:test";
import assert from "node:assert/strict";
import { calendar, corsicanaDates, quarters, selectEntries } from "../src/lib/delivery-calendar.ts";
import { miningSites } from "../src/lib/mining-sites.ts";
import { milestones } from "../src/lib/facility-comparison.ts";

test("each calendar commitment appears once across all quarters", () => {
  assert.equal(quarters.length, 12);
  assert.equal(new Set(calendar.map(row => row.id)).size, calendar.length);
  for (const row of calendar) {
    assert.ok(row.refs.length && row.periods.length && row.periods.every(q => quarters.includes(q)));
    assert.ok(row.status !== "Delivered" || row.periods.every(q => q.startsWith("2026")));
  }
  assert.deepEqual(selectEntries("", "", "Delivered").map(r => r.id), ["helios-first"]);
});

test("a widened rent window is one revision across both quarters", () => {
  const revised = selectEntries("", "barber-lake", "Revised");
  assert.equal(revised.length, 1);
  for (const q of ["2026 Q4", "2027 Q1"]) assert.deepEqual(selectEntries(q, "barber-lake", "Revised"), revised);
  assert.deepEqual(selectEntries("2028 Q4", "", ""), []);
});

test("competing dates are one commitment backed by separate disclosures", () => {
  const [row] = selectEntries("", "corsicana", "Awaiting confirmation");
  assert.deepEqual(row.periods, ["2027 Q2", "2027 Q3"]);
  assert.deepEqual(row.refs, ["lease", "pads"]);
  const site = miningSites.find(s => s.id === "riot-corsicana")!;
  assert.ok(site.story.includes(corsicanaDates));
  const entries = milestones([site]).filter(m => m.date === "2026-11-04");
  assert.deepEqual(entries.map(m => m.stage), ["Contracted", "Review"]);
  assert.equal(new Set(entries.map(m => m.sourceId)).size, 2);
});
