import { test } from "node:test";
import assert from "node:assert/strict";
import { destination, eligible } from "../src/lib/partner-policy.mjs";

const page = "/where-to-buy-bitcoin-texas";
const record = {
  url: "https://example.invalid/buy?asset=btc", code: "test+a", utm: { utm_medium: "guide" },
  category: "exchange", status: "live", last_verified: "2026-01-01",
  allowed_paths: [page], excluded_paths: [],
};
const allowed = (changes, path = page) => eligible({ ...record, ...changes }, path, "2026-04-01");

test("verification is valid through day 90 and exclusions prevail", () => {
  assert.equal(allowed({}), true);
  for (const change of [
    { status: "paused" }, { status: "draft" }, { last_verified: "2025-12-31" },
    { last_verified: "2026-04-02" }, { excluded_paths: [page] }, { allowed_paths: [] },
    { category: "sweepstakes" },
  ]) assert.equal(allowed(change), false);
});

test("a data edit cannot add protected pages to the inventory", () => {
  for (const path of [
    "/texas-bitcoin-law-timeline", "/texas-strategic-bitcoin-reserve",
    "/who-holds-the-texas-bitcoin-reserve", "/texas-bitcoin-case-tracker",
    "/texas-bitcoin-case-tracker/example", "/texas-bitcoin-case-tracker/district/example",
    "/sources", "/the-seam", "/texas-gambling-bills-2027",
  ]) assert.equal(allowed({ allowed_paths: [path] }, path), false);
});

test("referral parameters are encoded and the publisher is fixed", () => {
  const url = new URL(destination(record));
  assert.equal(url.origin, "https://example.invalid");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    asset: "btc", code: "test+a", utm_medium: "guide", utm_source: "texasbitcoin",
  });
  assert.throws(() => destination({ ...record, url: "http://example.invalid" }));
});
