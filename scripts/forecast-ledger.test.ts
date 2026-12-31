import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { changes, type Edition } from "../src/lib/forecast-changes.ts";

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
