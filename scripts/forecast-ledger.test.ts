import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { changes, comparison, comparisonPath, comparisonRows, highlights, type Edition } from "../src/lib/forecast-changes.ts";

const pins = {
  "2026-06-30": "f040f4a606061fe332f2961bf90230f244f7a29d81f443ef880f871f8b92acf4",
  "2026-09-30": "2cfc30ede61f45b8045b565e176cdc41eb6846eeba87c8d2e593b2a4f035df13",
  "2026-12-31": "58ad42efa4bf1424a5145da2c6d63e883f864f65add06862f969a058471ecfe6",
};
const [june, september, december] = Object.entries(pins).map(([date, hash]) => {
  const raw = readFileSync("public/history/forecast-" + date + ".json");
  const data: Edition = JSON.parse(raw.toString());
  test("Preserve dated edition " + date, () => {
    assert.equal(createHash("sha256").update(raw).digest("hex"), hash);
    assert.equal(data.date, date);
    assert.equal(new Set(data.records.map(r => r.id)).size, data.records.length);
    assert.ok(data.records.every(r => r.sources.length && r.sources.every(s => s.url.startsWith("https://"))));
  });
  return data;
});

test("Confirmation follows disclosure and is counted once", () => {
  assert.deepEqual(changes(june, september).map(c => c.label), ["Delivery confirmed", "New forecast"]);
  assert.equal(changes(september, december).filter(c => c.label === "Delivery confirmed").length, 0);
});

test("Separate revisions, hall detail and one lease with a disputed start", () => {
  const rows = changes(september, december);
  assert.equal(rows.length, 8);
  assert.equal(rows.filter(c => c.label.startsWith("New lease")).length, 1);
  assert.match(rows.find(c => c.row.id === "corsicana-first")!.label, /Conflicting/);
  assert.match(rows.find(c => c.row.id === "halls-3-4")!.label, /Wider/);
  assert.equal(rows.find(c => c.row.id === "helios-second")!.prior?.latest, "First half of 2027");
});

const editions = [june, september, december];
test("Dated comparisons survive new editions and reject unknown filters", () => {
  const path = comparisonPath(september.date, "helios");
  const query = new URL(path, "https://texasbitcoin.com").search;
  const view = comparison(editions, query);
  assert.equal(view.before.date, june.date);
  assert.equal(view.rows.length, 2);
  assert.equal(view.timeline.length, 1);
  assert.equal(view.timeline[0].points.at(-1)?.date, september.date);
  assert.equal(comparison(editions, "?operator=unknown&end=2026-06-30").rows.length, 8);
  assert.equal(comparison(editions, "?operator=corsicana&end=2026-09-30").timeline.length, 0);
});

test("Count one lease, two window changes and a single disputed start", () => {
  const counts = (query: string) => highlights(comparison(editions, query)).map(c => c.value);
  assert.deepEqual(counts(""), [1, 2, 0, 1]);
  assert.deepEqual(counts("?operator=corsicana"), [1, 0, 0, 1]);
  assert.deepEqual(counts("?end=2026-09-30"), [0, 0, 1, 0]);
  assert.deepEqual(counts("?operator=barber-lake"), [0, 1, 0, 0]);
});

test("Export only matching evidence, including note-only quarters", () => {
  const rows = comparisonRows(comparison(editions, "?operator=helios&end=2026-09-30"), "link");
  assert.equal(rows.length, 2);
  assert.ok(rows.every(r => r.operator === "Galaxy Helios" && r.sources && r.comparison === "link"));
  assert.ok(rows[0].prior_sources);
  assert.ok(!JSON.stringify(rows).includes("October"));
  const notes = comparisonRows(comparison(editions, "?operator=barber-lake&end=2026-09-30"), "link");
  assert.equal(notes.length, 1);
  assert.equal(notes[0].title, "Project note");
  assert.equal(notes[0].milestone, "");
});
