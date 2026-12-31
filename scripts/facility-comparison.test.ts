import assert from "node:assert/strict";
import test from "node:test";
import { miningSites, miningSources } from "../src/lib/mining-sites.ts";
import { measures, milestones, selection } from "../src/lib/facility-comparison.ts";

test("capacity categories preserve published figures and qualifiers", () => {
  for (const record of miningSites) {
    assert.equal(measures(record).map(m => m.label).join(" · "), record.mwLabel);
    assert.ok(record.sourceIds.length && record.sourceIds.every(id => miningSources.some(s => s.id === id)));
  }
  const kinds = (id: string) => measures(miningSites.find(s => s.id === id)!).map(m => m.kind);
  assert.deepEqual(kinds("bitdeer-rockdale"), ["Online", "Construction"]);
  assert.deepEqual(kinds("riot-rockdale"), ["Developed", "Contracted"]);
  assert.deepEqual(kinds("mara-matagorda"), ["Proposed"]);
  assert.throws(() => measures({ ...miningSites[0], mwLabel: "unknown" }), /Unclassified/);
});

test("comparison URLs preserve order and allow at most three distinct known facilities", () => {
  const ids = miningSites.map(s => s.id);
  assert.deepEqual(selection(["unknown", ids[1], ...ids].join(","), miningSites), [ids[1], ids[0], ids[2]]);
  assert.deepEqual(selection("unknown,", miningSites), []);
});

test("every facility has chronological milestones with direct record sources", () => {
  const events = milestones(miningSites);
  assert.equal(new Set(events.map(m => m.record.id)).size, miningSites.length);
  for (const [i, m] of events.entries()) {
    assert.ok(!i || m.date >= events[i - 1].date);
    assert.ok(m.record.sourceIds.includes(m.sourceId), m.record.id);
    assert.match(m.date, /^\d{4}(-\d{2}){0,2}$/);
  }
});

test("Helios separates preliminary terms, lease, construction and delivery", () => {
  const stages = (id: string) => milestones(miningSites).filter(e => e.record.id === id)
    .map(e => [e.date, e.stage]);
  assert.deepEqual(stages("galaxy-helios"), [
    ["2022-12", "Acquisition"], ["2024-11", "Announced"], ["2025-03", "Contracted"],
    ["2025-04", "Announced"], ["2025-06", "Construction"], ["2026-07", "Delivered"],
  ]);
  assert.deepEqual(stages("mara-matagorda"), [["2026", "Proposed"]]);
  assert.deepEqual(stages("cipher-barber-lake").at(-1), ["2026-11-02", "Ready"]);
});
