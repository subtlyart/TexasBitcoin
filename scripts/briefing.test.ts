import assert from "node:assert/strict";
import test from "node:test";
import { briefingLead, briefingPath, briefingRows, facilities, quarters, readFilters, selectEntries, statuses, unfiltered } from "../src/lib/delivery-calendar.ts";

test("calendar links round-trip every project, quarter and status including empty views", () => {
  for (const quarter of ["", ...quarters]) for (const site of ["", ...Object.keys(facilities)]) {
    for (const status of ["", ...statuses]) {
      const filter = { quarter, site, status };
      const url = new URL(briefingPath(filter), "https://texasbitcoin.com");
      assert.deepEqual(readFilters(url.search), filter);
      const entries = selectEntries(quarter, site, status);
      const rows = briefingRows(filter, url.href);
      assert.deepEqual(rows.map(r => r.record_id), entries.map(e => e.id));
      assert.equal(!!briefingLead(entries), !!entries.length);
      assert.ok(rows.every(r => r.source_urls.includes("https://") && r.briefing_url === url.href));
    }
  }
});

test("unknown values cannot invent records or leak into a briefing link", () => {
  assert.deepEqual(readFilters("?quarter=2015-Q5&project=constructor&status=fake"), unfiltered);
  assert.equal(briefingPath(readFilters("?project=corsicana&extra=test")), "/texas-ai-delivery-calendar?project=corsicana#briefing");
});

test("two windows for a single start keep both sources in one CSV row", () => {
  const filter = readFilters("?project=corsicana&status=awaiting-confirmation");
  const rows = briefingRows(filter, briefingPath(filter));
  assert.equal(rows.length, 1);
  assert.match(rows[0].forecast_or_filing, /June 2027/);
  assert.match(rows[0].window_outcome_or_announcement, /September 2027/);
  assert.equal(rows[0].source_urls.split(" | ").length, 2);
});
