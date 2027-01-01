import assert from "node:assert/strict";
import test from "node:test";
import { mineSources, transitions, helios } from "../src/lib/mine-transitions.ts";
import { projects } from "../src/lib/megawatt-gap.ts";
import { calendar } from "../src/lib/delivery-calendar.ts";
import { milestones } from "../src/lib/facility-comparison.ts";
import { miningSites } from "../src/lib/mining-sites.ts";

test("Helios handover agrees with the tracker and calendar while July records the announcement", () => {
  const phase = calendar.find(r => r.id === "helios-first")!;
  assert.equal(phase.latest.toLowerCase(), helios.service.toLowerCase());
  assert.equal(helios.load, projects.find(p => p.id === "helios")!.delivered + " MW");
  assert.equal(helios.announcement, "July 6, 2026");
  const entry = milestones(miningSites).find(m => m.id === "txm-006")!;
  assert.equal(entry.date, "2026-07");
  assert.match(entry.label, /announced delivery/);
  assert.ok(entry.label.includes(helios.load));
});

test("Each site's mining history, lease and equipment outcome have named evidence", () => {
  assert.deepEqual(transitions.map(t => t.outcome), ["Relocation", "Partial sale", "Mining continued"]);
  for (const t of transitions) {
    assert.equal(t.refs.length, 3);
    for (const refs of t.refs) {
      assert.ok(refs.length && refs.every(n => mineSources[n - 1]?.url.startsWith("https://")));
    }
  }
  assert.equal(new Set(transitions.flatMap(t => t.refs.flat())).size, mineSources.length);
});
