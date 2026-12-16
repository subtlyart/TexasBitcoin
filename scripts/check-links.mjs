#!/usr/bin/env node
// Outbound link integrity for primary sources and meetup links.
// Run: npm run check-links            (data files + meetup directory)
//      npm run check-links -- --cases (also the 150+ DOJ case links)
//
// Collects every https URL from src/data/*.json (hand-edited files) and
// src/lib/events.ts, requests each one (HEAD, falling back to GET), and
// reports:
//   ✗ broken   404 / 410, or a domain that no longer resolves -> exit code 1
//   ! check    anything else that isn't a 2xx: bot walls (401/403/429/999,
//              common on justice.gov and meetup.com), timeouts, 5xx. These
//              are warnings; open them in a browser before changing data.
// Runs weekly in .github/workflows/link-check.yml, not on every PR, so a
// third-party outage never blocks a merge.

import { destination } from "../src/lib/partner-policy.mjs";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const withCases = process.argv.includes("--cases");
const GENERATED = new Set(["texas-cases.json", "texas-cases-detail.json"]);

/** url -> set of places it appears */
const urls = new Map();
const add = (u, where) => {
  if (!/^https:\/\//.test(u)) return;
  if (!urls.has(u)) urls.set(u, new Set());
  urls.get(u).add(where);
};

function walk(v, where) {
  if (typeof v === "string") add(v, where);
  else if (Array.isArray(v)) v.forEach((x) => walk(x, where));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => walk(x, where));
}

const live = new Set();
const dataDir = join(root, "src/data");
for (const f of readdirSync(dataDir).filter((f) => f.endsWith(".json"))) {
  if (GENERATED.has(f) && !withCases) continue;
  const data = JSON.parse(readFileSync(join(dataDir, f), "utf8"));
  if (f === "partners.json") {
    for (const p of data.partners.filter(p => p.status === "live")) {
      const target = p.fee_model === "flat" ? p.url : destination(p);
      live.add(target);
      add(target, "partner " + p.slug);
    }
  } else walk(data, `src/data/${f}`);
}
const events = readFileSync(join(root, "src/lib/events.ts"), "utf8");
for (const m of events.matchAll(/url:\s*"([^"]+)"/g)) add(m[1], "src/lib/events.ts");

const BROKEN_STATUS = new Set([404, 410]);
const isBroken = (r) => BROKEN_STATUS.has(r.status) || r.error === "ENOTFOUND";
const UA = "Mozilla/5.0 (compatible; texasbitcoin-link-check/1.0)";

async function probe(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, {
        method,
        redirect: "follow",
        headers: { "user-agent": UA, accept: "text/html,application/pdf,*/*" },
        signal: AbortSignal.timeout(20000),
      });
      res.body?.cancel().catch(() => {});
      if (res.ok) return { ok: true, status: res.status };
      if (method === "HEAD" && (BROKEN_STATUS.has(res.status) || res.status === 405 || res.status === 403 || res.status >= 500)) continue;
      return { ok: false, status: res.status };
    } catch (e) {
      if (method === "HEAD") continue;
      return { ok: false, status: 0, error: e.cause?.code ?? e.name };
    }
  }
  return { ok: false, status: 0 };
}

const list = [...urls.keys()];
const results = [];
let i = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (i < list.length) {
      const url = list[i++];
      results.push({ url, ...(await probe(url)) });
    }
  })
);

const broken = results.filter((r) => !r.ok && isBroken(r));
const blocked = results.filter((r) => !r.ok && !isBroken(r));
const where = (u) => [...urls.get(u)].join(", ");

console.log(`Checked ${results.length} unique URLs: ${results.length - broken.length - blocked.length} ok, ${blocked.length} to check by hand, ${broken.length} broken.`);
for (const r of blocked) console.log(`  ! ${r.status || r.error} ${r.url}  (${where(r.url)})`);
for (const r of broken) console.log(`  ✗ ${r.status || r.error} ${r.url}  (${where(r.url)})`);
if (broken.length || blocked.some(r => live.has(r.url))) process.exit(1);
