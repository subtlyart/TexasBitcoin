#!/usr/bin/env node
// Build-time content audit: reconciles the reserve, enforcement and grid data
// against the contracts in schemas/ and checks every brief and update card.
// Run: npm run audit-content   (also runs in `prebuild`; CI runs it through `npm run verify`)
//
// Deterministic: the same files give the same report. Nothing is fetched and no
// clock is read. Errors fail the build; warnings are known, documented
// conditions (for example, a date mismatch that carries a reconciliation note).
// The full report is written to build-reports/content-audit.json.

import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { forfeitureReviews } from "../src/lib/forfeiture-reviews.ts";
import { EXCLUDED_DOJ_URLS } from "../src/lib/case-exclusions.ts";
import { miningSites } from "../src/lib/mining-sites.ts";

export type Severity = "error" | "warning" | "info";
export interface Finding {
  check: string;
  severity: Severity;
  subject: string;
  message: string;
}

const finding = (check: string, severity: Severity, subject: string, message: string): Finding =>
  ({ check, severity, subject, message });

// ── Minimal JSON Schema subset (the keywords used in schemas/) ─────────────
export type JsonSchema = {
  type?: string | string[];
  enum?: unknown[];
  required?: string[];
  properties?: Record<string, JsonSchema>;
  additionalProperties?: boolean;
  items?: JsonSchema;
  minItems?: number;
  uniqueItems?: boolean;
  minLength?: number;
  minimum?: number;
  exclusiveMinimum?: number;
  pattern?: string;
  format?: string;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

export function isIsoDate(v: unknown): v is string {
  if (typeof v !== "string" || !ISO_DATE.test(v)) return false;
  const [y, m, d] = v.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const isHttps = (v: unknown): v is string => {
  if (typeof v !== "string") return false;
  try {
    return new URL(v).protocol === "https:";
  } catch {
    return false;
  }
};

function typeOf(v: unknown): string {
  if (v === null) return "null";
  if (Array.isArray(v)) return "array";
  if (typeof v === "number") return Number.isInteger(v) ? "integer" : "number";
  return typeof v;
}

const KEYWORDS = new Set([
  "$schema", "$id", "title", "description", "type", "enum", "required", "properties", "additionalProperties",
  "items", "minItems", "uniqueItems", "minLength", "minimum", "exclusiveMinimum", "pattern", "format",
]);
const FORMATS = new Set(["date", "date-time"]);

/** A keyword this validator does not enforce (nullable, a typo) must stop the build, not pass unseen. */
export function assertEnforceable(schema: JsonSchema, name: string, path = "$"): void {
  for (const key of Object.keys(schema)) {
    if (!KEYWORDS.has(key)) throw new Error(`schema_enforcement_failed: ${name} ${path} uses unsupported keyword "${key}"`);
  }
  if (schema.format && !FORMATS.has(schema.format)) throw new Error(`schema_enforcement_failed: ${name} ${path} uses unsupported format "${schema.format}"`);
  for (const [key, sub] of Object.entries(schema.properties ?? {})) assertEnforceable(sub, name, `${path}.${key}`);
  if (schema.items) assertEnforceable(schema.items, name, `${path}[]`);
}

export function validate(schema: JsonSchema, value: unknown, path = "$"): string[] {
  const errs: string[] = [];
  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actual = typeOf(value);
    if (!allowed.includes(actual) && !(actual === "integer" && allowed.includes("number"))) {
      return [`${path}: expected ${allowed.join(" or ")}, got ${actual}`];
    }
  }
  if (schema.enum && !schema.enum.includes(value)) errs.push(`${path}: "${String(value)}" is not one of ${schema.enum.join(", ")}`);
  if (typeof value === "string") {
    if (schema.minLength !== undefined && value.length < schema.minLength) errs.push(`${path}: shorter than ${schema.minLength}`);
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) errs.push(`${path}: does not match ${schema.pattern}`);
    if (schema.format === "date" && !isIsoDate(value)) errs.push(`${path}: not a real YYYY-MM-DD date`);
    if (schema.format === "date-time" && (!ISO_DATE_TIME.test(value) || Number.isNaN(Date.parse(value)))) errs.push(`${path}: not an ISO date-time`);
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) errs.push(`${path}: not finite`);
    if (schema.minimum !== undefined && value < schema.minimum) errs.push(`${path}: below ${schema.minimum}`);
    if (schema.exclusiveMinimum !== undefined && value <= schema.exclusiveMinimum) errs.push(`${path}: must exceed ${schema.exclusiveMinimum}`);
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) errs.push(`${path}: needs at least ${schema.minItems} item(s)`);
    if (schema.uniqueItems && new Set(value.map((x) => JSON.stringify(x))).size !== value.length) errs.push(`${path}: items must be unique`);
    if (schema.items) value.forEach((item, i) => errs.push(...validate(schema.items!, item, `${path}[${i}]`)));
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const obj = value as Record<string, unknown>;
    for (const key of schema.required ?? []) if (!(key in obj)) errs.push(`${path}: missing "${key}"`);
    for (const [key, child] of Object.entries(obj)) {
      const sub = schema.properties?.[key];
      if (sub) errs.push(...validate(sub, child, `${path}.${key}`));
      else if (schema.additionalProperties === false) errs.push(`${path}: unexpected field "${key}"`);
    }
  }
  return errs;
}

// ── Reserve: ReserveSnapshot + date-window reconciliation ──────────────────
export interface Acquisition { date: string; amount_usd: number; source_url: string }
export interface ReserveSnapshot {
  asset_or_etf: string;
  as_of_date: string;
  filing_date: string | null;
  reported_cost_usd: number;
  mark_price_usd: number;
  holdings_cutoff_date: string;
  source_url: string;
  reconciliation_note: string | null;
  mark_source_url?: string;
  appropriation_date?: string | null;
  acquisitions?: Acquisition[];
}

interface LedgerLike {
  last_verified?: string;
  funds: { appropriated_usd: number; appropriation_date?: string; tranches: { date: string; amount_usd: number; source_url: string }[] };
  reporting: { status: string; source_url: string; snapshot_date: string; filing_url?: string; filing_date?: string; reconciliation_note?: string };
  valuation: { as_of: string; close_usd: number; source_url: string };
}

const cents = (n: number) => Math.round(n * 100) / 100;

export function snapshotFromLedger(ledger: LedgerLike): ReserveSnapshot {
  const published = ledger.reporting.status === "published";
  return {
    asset_or_etf: "IBIT (iShares Bitcoin Trust ETF placeholder)",
    as_of_date: ledger.valuation.as_of,
    filing_date: published ? ledger.reporting.filing_date ?? null : null,
    reported_cost_usd: cents(ledger.funds.tranches.reduce((sum, t) => sum + t.amount_usd, 0)),
    mark_price_usd: ledger.valuation.close_usd,
    holdings_cutoff_date: ledger.reporting.snapshot_date,
    source_url: published && ledger.reporting.filing_url ? ledger.reporting.filing_url : ledger.reporting.source_url,
    reconciliation_note: ledger.reporting.reconciliation_note?.trim() || null,
    mark_source_url: ledger.valuation.source_url,
    appropriation_date: ledger.funds.appropriation_date ?? null,
    acquisitions: ledger.funds.tranches.map((t) => ({ date: t.date, amount_usd: t.amount_usd, source_url: t.source_url })),
  };
}

export function auditReserve(s: ReserveSnapshot, appropriatedUsd: number | null, schema: JsonSchema | null): Finding[] {
  const out: Finding[] = [];
  const subject = s.asset_or_etf;
  if (schema) for (const e of validate(schema, s)) out.push(finding("reserve.schema", "error", subject, e));

  // Date-window mismatches: the statutory cutoff falls before money arrived.
  const windows: { label: string; date: string }[] = [
    ...(s.acquisitions ?? []).map((a) => ({ label: `purchase ${a.date}`, date: a.date })),
    ...(s.appropriation_date ? [{ label: `appropriation ${s.appropriation_date}`, date: s.appropriation_date }] : []),
  ];
  const later = windows.filter((w) => w.date > s.holdings_cutoff_date);
  if (later.length) {
    const what = `holdings_cutoff_date ${s.holdings_cutoff_date} precedes ${later.map((w) => w.label).join(", ")}`;
    out.push(s.reconciliation_note
      ? finding("reserve.date-window", "warning", subject, `${what}; acknowledged by reconciliation_note`)
      : finding("reserve.date-window", "error", subject, `${what}; add a reconciliation_note before publishing holdings`));
  }
  if (!s.appropriation_date) {
    out.push(finding("reserve.date-window", "info", subject, "appropriation date not recorded; only purchase dates were compared with the cutoff"));
  }
  const lastBuy = (s.acquisitions ?? []).map((a) => a.date).sort().at(-1);
  if (lastBuy && s.as_of_date < lastBuy) {
    out.push(finding("reserve.mark-date", "error", subject, `mark as_of_date ${s.as_of_date} predates purchase ${lastBuy}`));
  }
  if (s.as_of_date !== s.holdings_cutoff_date) {
    out.push(finding("reserve.mark-date", "info", subject, `mark price is as of ${s.as_of_date}, not the ${s.holdings_cutoff_date} cutoff; it is not the statutory valuation`));
  }
  if (s.filing_date && s.filing_date < s.holdings_cutoff_date) {
    out.push(finding("reserve.filing-date", "error", subject, `filing_date ${s.filing_date} precedes the cutoff it reports`));
  }
  if (appropriatedUsd !== null && s.reported_cost_usd > appropriatedUsd) {
    out.push(finding("reserve.cost", "error", subject, `reported cost ${s.reported_cost_usd} exceeds the ${appropriatedUsd} appropriation`));
  }
  return out;
}

// ── Enforcement: release → proceeding dedup ────────────────────────────────
export interface CaseRelease {
  id: string;
  title: string;
  date: string | null;
  district: string;
  forfeiture_usd: number | null;
  themes: string[];
  doj_url: string;
}
export interface DeclaredProceeding { proceeding_key: string; doj_urls: string[]; basis?: string }
export interface EnforcementRecord {
  proceeding_key: string;
  doj_release_ids: string[];
  doj_urls: string[];
  federal_district: string;
  tags: string[];
  forfeiture_usd_reviewed: number;
  dataset_generated_at: string;
  grouping: "single" | "declared" | "cross-post";
}
export interface EnforcementInput {
  cases: CaseRelease[];
  generatedAt: string;
  reviewedAmounts: Record<string, number>;
  excludedUrls: Set<string>;
  declared: DeclaredProceeding[];
}
export interface EnforcementSummary {
  raw_release_count: number;
  excluded_release_count: number;
  tracked_release_count: number;
  proceeding_count: number;
  multi_release_proceeding_count: number;
  releases_with_reviewed_forfeiture: number;
  proceedings_with_reviewed_forfeiture: number;
  pipeline_forfeiture_usd_release_sum: number;
  pipeline_forfeiture_usd_proceeding_sum: number;
  reviewed_forfeiture_usd_release_sum: number;
  reviewed_forfeiture_usd_proceeding_sum: number;
}

const normTitle = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const urlSegment = (u: string) => {
  const clean = u.replace(/[?#].*$/, "").replace(/\/+$/, "");
  return clean.slice(clean.lastIndexOf("/") + 1);
};
const dayGap = (a: string | null, b: string | null) =>
  a && b ? Math.abs(Date.parse(a) - Date.parse(b)) / 86_400_000 : Number.POSITIVE_INFINITY;

export function buildEnforcementRecords(input: EnforcementInput, schema: JsonSchema | null = null) {
  const findings: Finding[] = [];
  const tracked = input.cases.filter((c) => !input.excludedUrls.has(c.doj_url));
  const byUrl = new Map(tracked.map((c) => [c.doj_url, c]));
  const reviewed = (c: CaseRelease) => input.reviewedAmounts[c.doj_url] ?? 0;

  // Union-find over release ids.
  const parent = new Map(tracked.map((c) => [c.id, c.id]));
  const find = (id: string): string => {
    let root = id;
    while (parent.get(root) !== root) root = parent.get(root)!;
    parent.set(id, root);
    return root;
  };
  const union = (a: string, b: string) => {
    const [ra, rb] = [find(a), find(b)].sort();
    if (ra !== rb) parent.set(rb, ra);
  };

  const declaredKey = new Map<string, string>(); // release id -> declared key
  for (const p of input.declared) {
    const members = p.doj_urls.map((u) => byUrl.get(u));
    p.doj_urls.forEach((u, i) => {
      if (!members[i]) findings.push(finding("enforcement.declared", "warning", p.proceeding_key, `release not in the tracked dataset: ${u}`));
    });
    const present = members.filter((m): m is CaseRelease => Boolean(m));
    for (const m of present) {
      const prior = declaredKey.get(m.id);
      if (prior && prior !== p.proceeding_key) findings.push(finding("enforcement.declared", "error", p.proceeding_key, `${m.doj_url} is also declared under ${prior}`));
      declaredKey.set(m.id, p.proceeding_key);
      union(present[0].id, m.id);
    }
  }

  // Cross-posted announcements: same normalized title and district, a day apart at most.
  const byTitle = new Map<string, CaseRelease[]>();
  for (const c of tracked) {
    const k = normTitle(c.title);
    byTitle.set(k, [...(byTitle.get(k) ?? []), c]);
  }
  const crossPosted = new Set<string>();
  for (const group of byTitle.values()) {
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        const [a, b] = [group[i], group[j]];
        if (a.district === b.district && dayGap(a.date, b.date) <= 1) {
          union(a.id, b.id);
          crossPosted.add(a.id).add(b.id);
        } else {
          findings.push(finding("enforcement.possible-duplicate", "warning", urlSegment(a.doj_url),
            `same title as ${b.doj_url} but a different district or date; not grouped`));
        }
      }
    }
  }
  // Releases sharing a URL slug without a title match are flagged, not merged.
  const bySegment = new Map<string, CaseRelease[]>();
  for (const c of tracked) bySegment.set(urlSegment(c.doj_url), [...(bySegment.get(urlSegment(c.doj_url)) ?? []), c]);
  for (const [seg, group] of bySegment) {
    if (group.length > 1 && new Set(group.map((c) => find(c.id))).size > 1) {
      findings.push(finding("enforcement.possible-duplicate", "warning", seg, `${group.length} releases share this URL slug but were not grouped`));
    }
  }

  const groups = new Map<string, CaseRelease[]>();
  for (const c of tracked) groups.set(find(c.id), [...(groups.get(find(c.id)) ?? []), c]);

  const usedKeys = new Set<string>();
  const records: EnforcementRecord[] = [];
  for (const members of groups.values()) {
    members.sort((a, b) => a.doj_url.localeCompare(b.doj_url));
    const declared = members.map((m) => declaredKey.get(m.id)).find(Boolean);
    let key = declared ?? (members.length > 1 ? "xpost-" : "") + urlSegment(members[0].doj_url).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (usedKeys.has(key)) key = `${key}-${[...members].sort((a, b) => a.id.localeCompare(b.id))[0].id.slice(0, 8).toLowerCase()}`;
    usedKeys.add(key);

    const districts = [...new Set(members.map((m) => m.district))].sort();
    if (districts.length > 1) findings.push(finding("enforcement.district", "error", key, `releases disagree on district: ${districts.join(" / ")}`));

    const amounts = members.map(reviewed);
    const counted = members.filter((m) => reviewed(m) > 0);
    if (counted.length > 1) {
      findings.push(finding("enforcement.double-count", "error", key,
        `${counted.length} releases each carry a reviewed forfeiture (${counted.map((m) => reviewed(m)).join(", ")}); set the repeats to 0 in forfeiture-reviews.ts`));
    }
    const record: EnforcementRecord = {
      proceeding_key: key,
      doj_release_ids: members.map((m) => m.id),
      doj_urls: members.map((m) => m.doj_url),
      federal_district: districts[0],
      tags: [...new Set(members.flatMap((m) => m.themes))].sort(),
      forfeiture_usd_reviewed: Math.max(0, ...amounts),
      dataset_generated_at: input.generatedAt,
      grouping: members.length === 1 ? "single" : declared ? "declared" : crossPosted.has(members[0].id) ? "cross-post" : "declared",
    };
    if (schema) for (const e of validate(schema, record)) findings.push(finding("enforcement.schema", "error", key, e));
    records.push(record);
  }
  records.sort((a, b) => a.proceeding_key.localeCompare(b.proceeding_key));

  // Pipeline amounts nobody has reviewed are counted as zero on the site; surface them.
  for (const c of tracked) {
    if ((c.forfeiture_usd ?? 0) > 0 && !(c.doj_url in input.reviewedAmounts)) {
      findings.push(finding("enforcement.unreviewed", "warning", urlSegment(c.doj_url), `pipeline reports ${c.forfeiture_usd} with no editorial review; counted as 0`));
    }
  }
  for (const url of Object.keys(input.reviewedAmounts)) {
    if (!byUrl.has(url)) findings.push(finding("enforcement.unreviewed", "info", urlSegment(url), "review has no matching tracked release"));
  }

  const releaseSum = cents(tracked.reduce((s, c) => s + reviewed(c), 0));
  const proceedingSum = cents(records.reduce((s, r) => s + r.forfeiture_usd_reviewed, 0));
  if (releaseSum !== proceedingSum) {
    findings.push(finding("enforcement.total", "error", "reviewed total",
      `release-level total ${releaseSum} differs from the deduplicated proceeding total ${proceedingSum}; the site total double counts`));
  }
  const summary: EnforcementSummary = {
    raw_release_count: input.cases.length,
    excluded_release_count: input.cases.length - tracked.length,
    tracked_release_count: tracked.length,
    proceeding_count: records.length,
    multi_release_proceeding_count: records.filter((r) => r.doj_release_ids.length > 1).length,
    releases_with_reviewed_forfeiture: tracked.filter((c) => reviewed(c) > 0).length,
    proceedings_with_reviewed_forfeiture: records.filter((r) => r.forfeiture_usd_reviewed > 0).length,
    pipeline_forfeiture_usd_release_sum: cents(tracked.reduce((s, c) => s + (c.forfeiture_usd ?? 0), 0)),
    pipeline_forfeiture_usd_proceeding_sum: cents([...groups.values()].reduce((s, g) => s + Math.max(0, ...g.map((c) => c.forfeiture_usd ?? 0)), 0)),
    reviewed_forfeiture_usd_release_sum: releaseSum,
    reviewed_forfeiture_usd_proceeding_sum: proceedingSum,
  };
  return { records, summary, findings };
}

// ── Grid: GridCapacityClaim status separation ──────────────────────────────
export type GridStatus = "proposed" | "contracted" | "energized";
export type CapacityBasis = "gross_power" | "it_load" | "unspecified";
export interface GridCapacityClaim {
  id: string;
  site_or_region: string;
  site_id?: string;
  claimed_gw: number;
  capacity_basis?: CapacityBasis;
  status: GridStatus;
  counterparty: string | null;
  as_of_date: string;
  source_url: string;
  note?: string;
}
type Bucket = { claim_count: number; gw_by_basis: Record<CapacityBasis, number>; claim_ids: string[] };
export interface GridSummary {
  note: string;
  proposed: Bucket;
  active_or_contracted: { contracted: Bucket; energized: Bucket };
}

const gw = (n: number) => Math.round(n * 1000) / 1000;

export function summarizeGrid(claims: GridCapacityClaim[]): GridSummary {
  const bucket = (status: GridStatus): Bucket => {
    const rows = claims.filter((c) => c.status === status);
    const by: Record<CapacityBasis, number> = { gross_power: 0, it_load: 0, unspecified: 0 };
    for (const c of rows) by[c.capacity_basis ?? "unspecified"] = gw(by[c.capacity_basis ?? "unspecified"] + c.claimed_gw);
    return { claim_count: rows.length, gw_by_basis: by, claim_ids: rows.map((c) => c.id).sort() };
  };
  return {
    note: "Statuses overlap at the same site and are never added together; gross power and IT load are separate measures.",
    proposed: bucket("proposed"),
    active_or_contracted: { contracted: bucket("contracted"), energized: bucket("energized") },
  };
}

export function auditGrid(
  claims: GridCapacityClaim[],
  schema: JsonSchema | null,
  sites: { id: string; status: string; mw: number }[] = [],
  citedText: string | null = null,
): Finding[] {
  const out: Finding[] = [];
  const seen = new Set<string>();
  const siteById = new Map(sites.map((s) => [s.id, s]));
  for (const c of claims) {
    if (schema) for (const e of validate(schema, c)) out.push(finding("grid.schema", "error", c.id, e));
    if (seen.has(c.id)) out.push(finding("grid.schema", "error", c.id, "duplicate id"));
    seen.add(c.id);
    if (citedText !== null && !citedText.includes(c.source_url)) {
      out.push(finding("grid.provenance", "error", c.id, `source_url is not cited anywhere in src/lib or src/data: ${c.source_url}`));
    }
    if (!c.site_id) continue;
    const site = siteById.get(c.site_id);
    if (sites.length && !site) {
      out.push(finding("grid.site", "error", c.id, `site_id "${c.site_id}" is not on the mining map`));
      continue;
    }
    if (site?.status === "announced" && c.status !== "proposed") {
      out.push(finding("grid.status", "error", c.id, `map lists ${c.site_id} as announced, but the claim is ${c.status}`));
    }
    if (site && c.status === "energized" && c.claimed_gw * 1000 > site.mw) {
      out.push(finding("grid.status", "warning", c.id, `energized ${c.claimed_gw} GW exceeds the map's ${site.mw} MW marker`));
    }
  }
  return out;
}

// ── Briefs and update cards: strict schema, explicit dates + source link ──────────────────
export interface BriefFile { as_of?: string; items: { title: string; as_of_date?: string; source_url?: string }[] }
export interface UpdateCard { title: string; date?: string; source_url?: string }

export function auditCards(brief: BriefFile, updates: UpdateCard[], schema: JsonSchema | null = null): Finding[] {
  const out: Finding[] = [];
  if (schema) {
    const errs = validate(schema, brief);
    // Report the contract failure alone: the checks below assume the shape holds.
    if (errs.length) return errs.map((e) => finding("schema_enforcement_failed", "error", "src/data/briefs.json", e));
  }
  if (!isIsoDate(brief.as_of)) out.push(finding("cards.as_of", "error", "brief", "brief edition needs an ISO as_of"));
  for (const item of brief.items) {
    if (!isIsoDate(item.as_of_date)) out.push(finding("cards.as_of", "error", `brief: ${item.title}`, "missing ISO as_of_date"));
    else if (isIsoDate(brief.as_of) && item.as_of_date > brief.as_of) out.push(finding("cards.as_of", "error", `brief: ${item.title}`, `as_of_date ${item.as_of_date} is after the ${brief.as_of} edition`));
    if (!isHttps(item.source_url)) out.push(finding("cards.source", "error", `brief: ${item.title}`, "missing https source_url"));
  }
  for (const card of updates) {
    if (!isIsoDate(card.date)) out.push(finding("cards.as_of", "error", `update: ${card.title}`, "missing ISO date"));
    if (!isHttps(card.source_url)) out.push(finding("cards.source", "error", `update: ${card.title}`, "missing https source_url"));
  }
  return out;
}

// ── Runner ─────────────────────────────────────────────────────────────────
export function parseJson<T>(text: string, file: string): T {
  try {
    return JSON.parse(text) as T;
  } catch (e) {
    throw new Error(`schema_enforcement_failed: ${file} is not valid JSON: ${(e as Error).message}`, { cause: e });
  }
}
const readJson = <T>(root: string, file: string): T => parseJson<T>(readFileSync(join(root, file), "utf8"), file);

function citedCorpus(root: string): string {
  const parts: string[] = [];
  for (const dir of ["src/lib", "src/data"]) {
    for (const name of readdirSync(join(root, dir))) {
      if (name === "grid-capacity-claims.json") continue; // a claim cannot cite itself
      if (/\.(ts|json)$/.test(name)) parts.push(readFileSync(join(root, dir, name), "utf8"));
    }
  }
  return parts.join("\n");
}

export function runAudit(root: string) {
  const schema = (name: string) => {
    const s = readJson<JsonSchema>(root, `schemas/${name}.schema.json`);
    assertEnforceable(s, name);
    return s;
  };

  const ledger = readJson<LedgerLike>(root, "src/data/reserve-ledger.json");
  const snapshot = snapshotFromLedger(ledger);
  const reserveFindings = auditReserve(snapshot, ledger.funds.appropriated_usd, schema("reserve-snapshot"));

  const cases = readJson<{ stats: { generated_at: string }; cases: CaseRelease[] }>(root, "src/data/texas-cases.json");
  const declared = readJson<{ proceedings: DeclaredProceeding[] }>(root, "src/data/enforcement-proceedings.json");
  const enforcement = buildEnforcementRecords({
    cases: cases.cases,
    generatedAt: cases.stats.generated_at,
    reviewedAmounts: Object.fromEntries(Object.entries(forfeitureReviews).map(([url, r]) => [url, r.amount])),
    excludedUrls: EXCLUDED_DOJ_URLS,
    declared: declared.proceedings,
  }, schema("enforcement-record"));

  const { claims } = readJson<{ claims: GridCapacityClaim[] }>(root, "src/data/grid-capacity-claims.json");
  const gridFindings = auditGrid(claims, schema("grid-capacity-claim"), miningSites, citedCorpus(root));

  const cardFindings = auditCards(
    readJson<BriefFile>(root, "src/data/briefs.json"),
    readJson<UpdateCard[]>(root, "src/data/editorial-updates.json"),
    schema("brief"),
  );

  const findings = [...reserveFindings, ...enforcement.findings, ...gridFindings, ...cardFindings];
  return {
    dataset_dates: { reserve_last_verified: ledger.last_verified ?? null, cases_generated_at: cases.stats.generated_at },
    counts: {
      error: findings.filter((f) => f.severity === "error").length,
      warning: findings.filter((f) => f.severity === "warning").length,
      info: findings.filter((f) => f.severity === "info").length,
    },
    reserve: { snapshots: [snapshot] },
    enforcement: { summary: enforcement.summary, records: enforcement.records },
    grid: summarizeGrid(claims),
    findings,
  };
}

function main() {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const report = runAudit(root);
  mkdirSync(join(root, "build-reports"), { recursive: true });
  writeFileSync(join(root, "build-reports/content-audit.json"), JSON.stringify(report, null, 2) + "\n");

  const e = report.enforcement.summary;
  const g = report.grid;
  const fmt = (b: Record<CapacityBasis, number>) => `gross ${b.gross_power} · IT ${b.it_load} · unspecified ${b.unspecified} GW`;
  console.log("Content audit");
  console.log(`  reserve   cutoff ${report.reserve.snapshots[0].holdings_cutoff_date}, mark ${report.reserve.snapshots[0].as_of_date}, cost $${report.reserve.snapshots[0].reported_cost_usd.toLocaleString("en-US")}`);
  console.log(`  doj       ${e.tracked_release_count} releases → ${e.proceeding_count} proceedings (${e.multi_release_proceeding_count} multi-release); reviewed forfeiture $${e.reviewed_forfeiture_usd_proceeding_sum.toLocaleString("en-US")} (pipeline raw $${e.pipeline_forfeiture_usd_release_sum.toLocaleString("en-US")})`);
  console.log(`  grid      proposed ${fmt(g.proposed.gw_by_basis)}`);
  console.log(`            contracted ${fmt(g.active_or_contracted.contracted.gw_by_basis)}`);
  console.log(`            energized ${fmt(g.active_or_contracted.energized.gw_by_basis)}`);
  for (const f of report.findings.filter((x) => x.severity !== "info")) console.log(`  ${f.severity === "error" ? "✗" : "!"} [${f.check}] ${f.subject}: ${f.message}`);
  console.log(`  ${report.counts.error} error(s), ${report.counts.warning} warning(s), ${report.counts.info} note(s) → build-reports/content-audit.json`);
  if (report.counts.error) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
