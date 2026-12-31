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

test("timeline distinguishes proposals and purpose-built AI sites from transitions", () => {
  const events = milestones(miningSites);
  assert.ok(events.every((event, i) => !i || event.year >= events[i - 1].year));
  const labels = (id: string) => events.filter(e => e.record.id === id).map(e => e.label);
  assert.deepEqual(labels("mara-matagorda"), ["Proposed start · approvals pending"]);
  assert.deepEqual(labels("cipher-barber-lake"), ["AI campus enters the map"]);
  assert.deepEqual(labels("galaxy-helios"), ["Mining site enters the map", "AI transition documented"]);
});
