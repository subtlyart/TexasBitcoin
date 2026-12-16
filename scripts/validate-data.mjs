#!/usr/bin/env node
// Validates the hand-edited structured data files before every build.
// Run: npm run validate   (also runs automatically as `prebuild` and in CI)
//
// Each file has a schema below: required fields, enums, and format checks.
// Errors name the file, the entry, and the field, so an editor can fix a
// typo in seconds. Exit code 1 on any error.

import { destination, inventory } from "../src/lib/partner-policy.mjs";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const errors = [];

const isIsoDate = (v) => {
  if (typeof v !== "string" || !ISO.test(v)) return false;
  const [y, m, d] = v.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
};
const isHttpsUrl = (v) => {
  try {
    return new URL(v).protocol === "https:";
  } catch {
    return false;
  }
};
const nonEmpty = (v) => typeof v === "string" && v.trim().length > 0;


const SCHEMAS = [
  {
    file: "src/data/gambling-bills.json", list: "bills", key: "bill",
    required: ["bill", "author", "status", "filed", "caption", "source_url", "last_verified"],
    dates: ["filed", "last_verified"], urls: ["source_url"],
    check: rows => rows.flatMap(b => [
      ...(!/^[HS](B|JR)[1-9]\d*$/.test(b.bill) ||
        b.source_url !== "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=" + b.bill
        ? [b.bill + ": check bill history URL"] : []),
      ...(["sponsor", "committee"].filter(key => b[key] !== null && !nonEmpty(b[key])).map(key => b.bill + ": missing " + key)),
      ...(b.filed > b.last_verified ? [b.bill + ": verification predates filing"] : []),
    ]),
  },
  {
    file: "src/data/partners.json", list: "partners", key: "slug", allowEmpty: true,
    required: ["slug", "name", "category", "url", "status", "disclosure_note", "fee_model", "last_verified"],
    slugs: ["slug"], dates: ["last_verified"], urls: ["url"],
    enums: { category: ["exchange", "sweepstakes", "crypto-casino", "custody", "hardware", "mining", "other"],
      status: ["draft", "paused", "live"], fee_model: ["flat", "referral"] },
    check(rows) {
      const issues = [];
      for (const p of rows) {
        const fail = msg => issues.push(p.slug + ": " + msg);
        if (p.code !== null && !nonEmpty(p.code)) fail("code must be text or null");
        if (p.fee_model === "flat" && p.code !== null) fail("underwriters cannot have codes");
        if (p.texas_record !== null && !nonEmpty(p.texas_record)) fail("texas_record must be text or null");
        if (!p.utm || typeof p.utm !== "object" || Array.isArray(p.utm) ||
          Object.entries(p.utm).some(([k,v]) => !/^utm_(medium|campaign|term|content|id)$/.test(k) || !nonEmpty(v))) fail("invalid UTM map");
        if (/\b(best|top-rated|leading|guaranteed|trusted|safe)\b/i.test([p.name,p.disclosure_note,p.texas_record].join(" "))) fail("promotional language");
        if (!Array.isArray(p.allowed_paths) || !Array.isArray(p.excluded_paths)) {
          fail("allowed_paths and excluded_paths must be arrays");
          continue;
        }
        if (p.excluded_paths.some(x => typeof x !== "string" || !/^\/[a-z0-9/-]*$/.test(x))) fail("invalid exclusion");
        for (const path of p.allowed_paths) {
          if (!Object.hasOwn(inventory, path) || !inventory[path].includes(p.category) || p.excluded_paths.includes(path))
            fail("invalid placement " + path);
        }
        if (p.status === "live") {
          if (!nonEmpty(p.texas_record)) fail("missing Texas evidence");
          if (Date.parse(today) - Date.parse(p.last_verified) > 90 * 86400000) fail("verification older than 90 days");
          if (!p.allowed_paths.length) fail("no allowed paths");
          try { destination(p); } catch { fail("invalid destination"); }
        }
      }
      return issues;
    },
  },

  { file: "src/data/reserve-ledger.json", list: "funds", pick: (d) => [d.funds], key: "source_url", required: ["source_url", "last_verified"], urls: ["source_url"], dates: ["last_verified"] },
  {
    file: "src/data/money-law.json",
    list: "milestones",
    key: "id",
    required: ["id", "title", "date", "category", "status", "actor", "summary", "source_url", "source_label", "last_verified"],
    enums: {
      category: ["Statute", "Reserve Custody", "Regulatory Guidance", "Case Law"],
      status: ["enacted", "in-force", "pending", "died", "guidance", "precedent"],
    },
    dates: ["date", "last_verified"],
    urls: ["source_url"],
    sitePaths: ["related_href"],
  },
  {
    file: "src/data/events.json",
    list: "cities",
    key: "slug",
    required: ["slug", "name", "region", "summary", "district_slug", "source_url", "source_label", "last_verified"],
    enums: {
      district_slug: ["northern", "southern", "eastern", "western"],
    },
    dates: ["last_verified"],
    urls: ["source_url"],
    slugs: ["slug"],
    check: (rows, data) => {
      const problems = isHttpsUrl(data.coordinate_source) ? [] : ["missing coordinate source"];
      if (new Set(rows.map(city => city.name)).size !== rows.length) problems.push("city names must be unique for meetup and conference joins");
      for (const {slug, point} of rows) {
        if (!point || !nonEmpty(point.place) || !Number.isFinite(point.lat) || !Number.isFinite(point.lng) ||
            Math.abs(point.lat) > 90 || Math.abs(point.lng) > 180) problems.push(slug + ": invalid reference point");
      }
      return problems;
    },
  },
  {
    file: "src/data/reserve-ledger.json",
    list: "stages",
    key: "id",
    required: ["id", "title", "state", "summary", "source_url", "source_label", "last_verified"],
    enums: { state: ["done", "current", "upcoming"] },
    dates: ["date", "last_verified"],
    urls: ["source_url"],
    check: (rows) => {
      const current = rows.filter((r) => r.state === "current").length;
      const awarded = rows.some((r) => r.id === "rfp" && r.state === "done");
      const missing = ["enacted", "etf", "committee", "rfp", "direct"].filter((id) => !rows.some((r) => r.id === id));
      if (missing.length) return [`missing stage(s) ${missing.join(", ")} (the milestones module reads them)`];
      return current === 1 || (current === 0 && awarded) ? [] :
        ["expected one current stage, or none after a documented custody award"];
    },
  },
  {
    file: "src/data/reserve-ledger.json",
    list: "funds.tranches",
    key: "date",
    required: ["title", "date", "summary", "source_url", "source_label", "last_verified"],
    dates: ["date", "last_verified"],
    urls: ["source_url"],
    numbers: ["amount_usd"],
  },
  {
    file: "src/data/reserve-ledger.json",
    list: "eligibility.assets",
    key: "name",
    required: ["name", "as_of", "summary", "source_url", "source_label", "last_verified"],
    dates: ["as_of", "last_verified"],
    urls: ["source_url"],
    numbers: ["market_cap_usd"],
  },
  {
    file: "src/data/reserve-ledger.json",
    list: "singletons",
    key: "source_label",
    required: ["source_url", "source_label", "last_verified"],
    dates: ["last_verified"],
    urls: ["source_url"],
    pick: (d) => [d.comptroller, d.committee, d.structure, d.eligibility],
  },
  {
    file: "src/data/grid-scenarios.json",
    list: "constants",
    key: "id",
    required: ["id", "title", "unit", "summary", "source_url", "source_label", "last_verified"],
    dates: ["last_verified"],
    urls: ["source_url"],
    check: (rows) =>
      ["fleet_mw", "curtail_share", "eea", "offer_cap"]
        .filter((id) => !rows.some((r) => r.id === id))
        .map((id) => `missing constant "${id}" (the explorer needs it)`),
  },
  {
    file: "src/data/grid-scenarios.json",
    list: "scenarios",
    key: "id",
    required: ["id", "title", "summary", "source_url", "source_label", "last_verified"],
    dates: ["last_verified"],
    urls: ["source_url"],
    numbers: ["price", "hashprice", "efficiency", "reserves"],
  },
  {
    file: "src/data/reserve-ledger.json",
    list: "office+reporting",
    key: "title",
    required: ["title", "summary", "source_url", "source_label", "last_verified"],
    dates: ["date", "due", "snapshot_date", "last_verified"],
    urls: ["source_url"],
    allowFuture: ["due"],
    pick: (d) => [d.office, d.reporting],
    check: (rows) =>
      rows[1]?.status === "published" && !isHttpsUrl(rows[1]?.filing_url) ? ["published report requires official filing_url"] :
      (!isIsoDate(rows[1]?.due) || !isIsoDate(rows[1]?.snapshot_date)) ? ["report requires due and snapshot_date"] :
      !["pending", "published", "late"].includes(rows[1]?.status) ? ['reporting.status must be "pending", "published" or "late"'] :
      // Year-end guard: once the statutory due date passes in Texas, an editor
      // must record what happened (published with filing_url, or late).
      rows[1].status === "pending" && rows[1].due < texasToday ? [`reporting.due ${rows[1].due} has passed; set status to "published" (with filing_url) or "late" after checking the comptroller's site`] : [],
  },
  {
    file: "src/data/reserve-ledger.json",
    list: "legislative",
    key: "id",
    required: ["id", "title", "date", "summary", "source_url", "source_label", "last_verified"],
    dates: ["date", "last_verified"],
    allowFuture: ["date"],
    urls: ["source_url"],
    slugs: ["id"],
  },
  {
    file: "src/data/events.json",
    list: "meetups",
    key: "name",
    required: ["name", "metro", "category", "cadence", "platform", "focus", "url", "source_url", "last_verified"],
    enums: {
      category: ["Community", "Builders"],
      platform: ["Meetup", "X", "Web"],
      bitcoin_only: [true, false],
    },
    dates: ["last_verified"],
    urls: ["url", "source_url"],
    check: (rows, data) =>
      rows.filter((r) => !data.cities.some(city => city.name === r.metro)).map((r) => `"${r.name}": metro "${r.metro}" has no city hub`),
  },
  {
    file: "src/data/events.json",
    list: "conferences",
    key: "name",
    check: (rows, data) => rows.flatMap((c) => {
      const issues = [];
      if (c.metro !== null && !data.cities.some(city => city.name === c.metro)) issues.push("unknown conference region");
      if (!Number.isInteger(c.edition_year)) issues.push("invalid edition_year");
      if (!isIsoDate(c.edition_record_published) || c.edition_record_published > today) issues.push("invalid edition_record_published");
      if (c.start_date !== null || c.end_date !== null || c.next_edition_status === "confirmed") {
        if (!isIsoDate(c.start_date) || !isIsoDate(c.end_date) || c.start_date > c.end_date || Number(c.start_date?.slice(0, 4)) !== c.edition_year) issues.push("invalid edition dates");
      }
      if (c.end_date && c.end_date < texasToday && c.next_edition_status !== "completed_awaiting_next")
        issues.push(`end_date ${c.end_date} has passed; set next_edition_status to completed_awaiting_next or verify the next edition`);
      return issues.map((issue) => c.name + ": " + issue);
    }),
    required: ["name", "location", "category", "next_edition_status", "blurb", "url", "source_url", "last_verified"],
    enums: { category: ["Conference"], next_edition_status: ["confirmed", "completed_awaiting_next", "tba"] },
    dates: ["last_verified"],
    urls: ["url", "source_url"],
  },
  {
    file: "src/data/related-reference.json",
    list: "pages",
    key: "path",
    required: ["path", "last_verified"],
    dates: ["last_verified"],
    sitePaths: ["path"],
    check: (rows) =>
      rows.flatMap((r) => [
        ...(r.sources?.length ? [] : [`${r.path}: needs at least one primary source`]),
        ...(r.sources ?? []).filter((x) => !nonEmpty(x.label) || (!isHttpsUrl(x.source_url) || !isIsoDate(x.last_verified) || x.last_verified > today)).map(() => `${r.path}: each source needs label, https source_url and valid last_verified`),
        ...(r.related ?? []).flatMap((x) => checkHref(x.href).map((e) => `${r.path}: ${e}`)),
      ]),
  },
];

// ── On-site link integrity ──────────────────────────────────────────────────
// Every on-site href must resolve to a real route, and every glossary anchor
// to a real term, so renaming a page or a term breaks the build, not readers.
const glossarySrc = readFileSync(join(root, "src/lib/glossary.ts"), "utf8");
const termSlug = (t) =>
  "term-" + t.toLowerCase().replace(/§/g, "section").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const glossaryAnchors = new Set([...glossarySrc.matchAll(/^\s*term: "([^"]+)"/gm)].map((m) => termSlug(m[1])));
const citySlugs = new Set(JSON.parse(readFileSync(join(root, "src/data/events.json"), "utf8")).cities.map((c) => c.slug));

function checkHref(href) {
  if (typeof href !== "string" || !href.startsWith("/")) return [`"${href}" must be an on-site path`];
  const [path, hash] = href.split("#");
  const clean = path.replace(/\/$/, "");
  const city = clean.match(/^\/events\/([^/]+)(\/flyer)?$/);
  const ok =
    clean === "" ||
    existsSync(join(root, "src/app", clean, "page.tsx")) ||
    (city && citySlugs.has(city[1]));
  const errs = ok ? [] : [`"${href}" does not match any route in src/app`];
  if (hash?.startsWith("term-") && clean === "/texas-bitcoin-glossary" && !glossaryAnchors.has(hash))
    errs.push(`"${href}": no glossary term has the anchor #${hash}`);
  return errs;
}

const texasToday = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const today = new Date().toISOString().slice(0, 10);

// Each independently editable record carries its own evidence, including new
// nested records that have not yet acquired a field-specific schema.
function checkProvenance(value, path) {
  if (!value || typeof value !== "object") return;
  if (!Array.isArray(value)) {
    if (!isHttpsUrl(value.source_url) || !isIsoDate(value.last_verified) || value.last_verified > today)
      errors.push(path + ": requires https source_url and valid last_verified");
  }
  for (const [key, child] of Object.entries(value)) checkProvenance(child, path + "." + key);
}

const topChecked = new Set();
const get = (obj, path) => path.split(".").reduce((o, k) => o?.[k], obj);

for (const schema of SCHEMAS) {
  const file = schema.file;
  let data;
  try {
    data = JSON.parse(readFileSync(join(root, file), "utf8"));
  } catch (e) {
    errors.push(`${file}: cannot parse JSON (${e.message})`);
    continue;
  }
  if (!topChecked.has(file)) {
    topChecked.add(file);
    if (file.endsWith("/reserve-ledger.json")) {
      const v = data.valuation;
      const trades = data.funds.tranches;
      if (!isIsoDate(v.as_of) || v.as_of > v.last_verified || !isHttpsUrl(v.deployment_url) ||
          !isHttpsUrl(v.history_url) || !Number.isFinite(v.close_usd) || v.close_usd <= 0 ||
          v.trading_ranges.length !== trades.length ||
          trades.some(t => v.trading_ranges.filter(r =>
            r.date === t.date && r.date <= v.as_of && Number.isFinite(r.low) &&
            Number.isFinite(r.high) && r.low > 0 && r.low <= r.high).length !== 1)) {
        errors.push(file + ": check the valuation date, price, sources and each trade’s high and low");
      }
    }
    if (file.endsWith("/reserve-ledger.json") || file.endsWith("/events.json")) {
      for (const [key, value] of Object.entries(data)) {
        // City records have their own schema; point and related are display metadata.
        if (file.endsWith("/events.json") && key === "cities") continue;
        checkProvenance(value, file + "." + key);
      }
    }
    if (!isIsoDate(data.last_verified) || data.last_verified > today) errors.push(`${file}: top-level last_verified must be YYYY-MM-DD and cannot be in the future`);
  }
  const rows = schema.pick ? schema.pick(data) : get(data, schema.list);
  if (!Array.isArray(rows) || (!schema.allowEmpty && rows.length === 0)) {
    errors.push(`${file}: "${schema.list}" must be a non-empty array`);
    continue;
  }
  const seen = new Set();
  rows.forEach((row, i) => {
    const where = `${file} › ${schema.list}[${i}]${row?.[schema.key] ? ` (${row[schema.key]})` : ""}`;
    for (const f of schema.required) if (!nonEmpty(row[f])) errors.push(`${where}: missing required field "${f}"`);
    for (const [f, allowed] of Object.entries(schema.enums ?? {})) {
      if (f in row || !allowed.includes(null)) {
        if (!allowed.includes(row[f] ?? null)) errors.push(`${where}: "${f}" is "${row[f]}", expected one of ${allowed.map(String).join(", ")}`);
      }
    }
    for (const f of schema.dates ?? []) {
      if (row[f] !== undefined && !isIsoDate(row[f])) errors.push(`${where}: "${f}" must be a real date as YYYY-MM-DD`);
      else if (row[f] > today && !(schema.allowFuture ?? []).includes(f)) errors.push(`${where}: "${f}" (${row[f]}) is in the future`);
    }
    for (const f of schema.urls ?? []) if (row[f] !== undefined && !isHttpsUrl(row[f])) errors.push(`${where}: "${f}" must be an https:// URL`);
    for (const f of schema.sitePaths ?? []) if (row[f] !== undefined) for (const e of checkHref(row[f])) errors.push(`${where}: ${e}`);
    for (const f of schema.slugs ?? []) if (row[f] !== undefined && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(row[f])) errors.push(`${where}: "${f}" must be lowercase-kebab-case`);
    for (const s of row.additional_sources ?? []) {
      if (!nonEmpty(s.label) || !isHttpsUrl(s.source_url) || !isIsoDate(s.last_verified) || s.last_verified > today) errors.push(`${where}: each additional_sources item needs label, https source_url and valid last_verified`);
    }
    for (const f of schema.numbers ?? []) if (typeof row[f] !== "number" || !Number.isFinite(row[f]) || row[f] < 0) errors.push(`${where}: "${f}" must be a non-negative number`);
    if (row[schema.key] !== undefined) {
      if (seen.has(row[schema.key])) errors.push(`${where}: duplicate ${schema.key} "${row[schema.key]}"`);
      seen.add(row[schema.key]);
    }
  });
  for (const msg of schema.check?.(rows, data) ?? []) errors.push(`${file} › ${schema.list}: ${msg}`);
  if (!errors.some((e) => e.startsWith(`${file} › ${schema.list}`) || e.startsWith(`${file}:`)))
    console.log(`✓ ${file} › ${schema.list}: ${rows.length} entries`);
}

if (errors.length) {
  console.error(`\n✗ ${errors.length} data error(s):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
