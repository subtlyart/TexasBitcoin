import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

test("December comparisons reproduce from the four archived files", () => {
  const published = JSON.parse(readFileSync("public/history/changes-2026-12.json", "utf8"));
  const rebuilt = JSON.parse(execFileSync("python3", ["scripts/edition-history.py"], { encoding: "utf8" }));
  assert.deepEqual(rebuilt, published);
  assert.equal(new Set(published.flatMap(d => d.files.map(f => f.path))).size, 4);
  assert.ok(published.every(d => d.files[0].date < d.files[1].date));
  const [mining, reserve] = published;
  assert.equal(mining.changes.length, 4);
  assert.ok(reserve.changes.every(change => change.category !== "Operations"));
});
