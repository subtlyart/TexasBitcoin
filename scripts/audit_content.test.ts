import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  assertEnforceable, auditCards, auditGrid, auditReserve, buildEnforcementRecords, parseJson, runAudit,
  snapshotFromLedger, summarizeGrid, validate,
  type CaseRelease, type DeclaredProceeding, type GridCapacityClaim, type JsonSchema,
} from "./audit_content.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = <T>(file: string): T => JSON.parse(readFileSync(join(root, file), "utf8")) as T;
const schema = (name: string) => json<JsonSchema>(`schemas/${name}.schema.json`);
const fixture = <T>(name: string) => json<T>(`scripts/fixtures/audit/${name}.json`);
const checks = (findings: { check: string; severity: string }[], severity: string) =>
  findings.filter((f) => f.severity === severity).map((f) => f.check);

// ── Texas reserve: holdings cutoff earlier than both purchases ─────────────
type Ledger = Parameters<typeof snapshotFromLedger>[0];

test("Texas reserve cutoff before both purchases fails without a reconciliation note", () => {
  const snapshot = snapshotFromLedger(fixture<Ledger>("reserve-texas-cutoff"));
  assert.equal(snapshot.holdings_cutoff_date, "2025-08-31");
  assert.equal(snapshot.reported_cost_usd, 10_000_000);
  assert.equal(snapshot.filing_date, null);
  assert.deepEqual(validate(schema("reserve-snapshot"), snapshot), []);

  const findings = auditReserve(snapshot, 10_000_000, schema("reserve-snapshot"));
  const mismatch = findings.find((f) => f.check === "reserve.date-window" && f.severity === "error");
  assert.ok(mismatch, "the cutoff mismatch must be an error");
  assert.match(mismatch.message, /2025-08-31 precedes purchase 2025-11-20, purchase 2025-12-15/);
});

test("a reconciliation note downgrades the cutoff mismatch to an acknowledged warning", () => {
  const ledger = fixture<Ledger>("reserve-texas-cutoff");
  ledger.reporting.reconciliation_note = "Holdings on the cutoff can read zero; both purchases came later.";
  const findings = auditReserve(snapshotFromLedger(ledger), 10_000_000, schema("reserve-snapshot"));
  assert.deepEqual(checks(findings, "error"), []);
  assert.deepEqual(checks(findings, "warning"), ["reserve.date-window"]);
  // A blank note does not count.
  ledger.reporting.reconciliation_note = "   ";
  assert.ok(checks(auditReserve(snapshotFromLedger(ledger), null, null), "error").includes("reserve.date-window"));
});

test("reserve marks, filings and costs must sit inside their windows", () => {
  const ledger = fixture<Ledger>("reserve-texas-cutoff");
  ledger.reporting.reconciliation_note = "Acknowledged.";
  ledger.valuation.as_of = "2025-12-01"; // before the December 15 purchase
  ledger.reporting.status = "published";
  ledger.reporting.filing_url = "https://example.invalid/report";
  ledger.reporting.filing_date = "2025-08-01"; // before the cutoff it reports
  const errors = checks(auditReserve(snapshotFromLedger(ledger), 9_000_000, null), "error");
  assert.deepEqual(errors.sort(), ["reserve.cost", "reserve.filing-date", "reserve.mark-date"]);
});

test("a cutoff on or after every purchase raises no date-window finding", () => {
  const ledger = fixture<Ledger>("reserve-texas-cutoff");
  ledger.reporting.snapshot_date = "2027-08-31";
  const findings = auditReserve(snapshotFromLedger(ledger), 10_000_000, null);
  assert.ok(!findings.some((f) => f.check === "reserve.date-window" && f.severity !== "info"));
});

// ── DOJ: multi-release proceedings are counted once ────────────────────────
type DojFixture = {
  generated_at: string;
  cases: CaseRelease[];
  declared: DeclaredProceeding[];
  excluded: string[];
  reviewed_correct: Record<string, number>;
  reviewed_double_counted: Record<string, number>;
};
const doj = fixture<DojFixture>("doj-multi-release");
const enforcement = (reviewedAmounts: Record<string, number>) => buildEnforcementRecords({
  cases: doj.cases,
  generatedAt: doj.generated_at,
  reviewedAmounts,
  excludedUrls: new Set(doj.excluded),
  declared: doj.declared,
}, schema("enforcement-record"));

test("multi-release proceedings deduplicate before forfeiture totals", () => {
  const { records, summary, findings } = enforcement(doj.reviewed_correct);
  assert.deepEqual(checks(findings, "error"), []);
  assert.equal(summary.raw_release_count, 7);
  assert.equal(summary.excluded_release_count, 1);
  assert.equal(summary.tracked_release_count, 6);
  assert.equal(summary.proceeding_count, 4);
  assert.equal(summary.multi_release_proceeding_count, 2);
  // The pipeline's raw figures repeat each order once per release.
  assert.equal(summary.pipeline_forfeiture_usd_release_sum, 12_297_950);
  assert.equal(summary.pipeline_forfeiture_usd_proceeding_sum, 6_173_975);
  assert.equal(summary.reviewed_forfeiture_usd_release_sum, 6_150_000);
  assert.equal(summary.reviewed_forfeiture_usd_proceeding_sum, 6_150_000);

  const xpost = records.find((r) => r.proceeding_key === "xpost-fixture-affiliate-sentenced");
  assert.ok(xpost);
  assert.equal(xpost.grouping, "cross-post");
  assert.deepEqual([...xpost.doj_release_ids].sort(), ["a-district", "a-national"]);
  assert.deepEqual(xpost.tags, ["cryptocurrency", "money_laundering", "ransomware"]);
  assert.equal(xpost.forfeiture_usd_reviewed, 6_100_000);
  assert.equal(xpost.dataset_generated_at, doj.generated_at);

  const declared = records.find((r) => r.proceeding_key === "infostealer-fixture");
  assert.equal(declared?.grouping, "declared");
  assert.equal(declared?.doj_release_ids.length, 2);
  for (const r of records) assert.deepEqual(validate(schema("enforcement-record"), r), []);
});

test("a same-title release from another district is flagged, not merged", () => {
  const { records, findings } = enforcement(doj.reviewed_correct);
  assert.ok(records.some((r) => r.doj_release_ids.length === 1 && r.doj_release_ids[0] === "c-south"));
  assert.ok(findings.some((f) => f.check === "enforcement.possible-duplicate" && f.severity === "warning"));
});

test("two releases of one proceeding both carrying a reviewed amount is a double count", () => {
  const { summary, findings } = enforcement(doj.reviewed_double_counted);
  const errors = checks(findings, "error");
  assert.ok(errors.includes("enforcement.double-count"));
  assert.ok(errors.includes("enforcement.total"));
  assert.equal(summary.reviewed_forfeiture_usd_release_sum, 12_250_000);
  assert.equal(summary.reviewed_forfeiture_usd_proceeding_sum, 6_150_000);
  // Unreviewed pipeline amounts are surfaced, since the site counts them as zero.
  assert.ok(findings.some((f) => f.check === "enforcement.unreviewed" && f.severity === "warning"));
});

// ── Grid: proposed capacity stays apart from contracted and energized ──────
type GridFixture = { sites: { id: string; status: string; mw: number }[]; claims: GridCapacityClaim[] };
const grid = fixture<GridFixture>("grid-mixed-status");

test("grid capacity is reported by status and basis, never summed across them", () => {
  const s = summarizeGrid(grid.claims);
  assert.deepEqual(s.proposed.claim_ids, ["campus-proposed", "region-pipeline"]);
  assert.deepEqual(s.proposed.gw_by_basis, { gross_power: 2, it_load: 0, unspecified: 0.179 });
  assert.deepEqual(s.active_or_contracted.contracted.gw_by_basis, { gross_power: 0, it_load: 0.91, unspecified: 0 });
  assert.deepEqual(s.active_or_contracted.energized.gw_by_basis, { gross_power: 0.4, it_load: 0, unspecified: 0 });
  assert.ok(!("total" in s), "no cross-status total");
  assert.deepEqual(auditGrid(grid.claims, schema("grid-capacity-claim"), grid.sites), []);
});

test("an announced site cannot carry contracted or energized capacity", () => {
  const claims = grid.claims.map((c) => c.id === "campus-proposed" ? { ...c, status: "energized" as const } : c);
  const findings = auditGrid(claims, schema("grid-capacity-claim"), grid.sites);
  assert.deepEqual(checks(findings, "error"), ["grid.status"]);
  assert.deepEqual(checks(findings, "warning"), []); // 2 GW equals the 2,000 MW marker
});

test("energized capacity above the map marker is flagged", () => {
  const claims = grid.claims.map((c) => c.id === "mine-developed" ? { ...c, claimed_gw: 0.45 } : c);
  assert.deepEqual(checks(auditGrid(claims, null, grid.sites), "warning"), ["grid.status"]);
});

test("grid claims reject unknown statuses and uncited sources", () => {
  const bad = [{ ...grid.claims[0], status: "approved" as unknown as "proposed" }];
  assert.ok(checks(auditGrid(bad, schema("grid-capacity-claim")), "error").includes("grid.schema"));
  const uncited = auditGrid([grid.claims[0]], null, [], "no urls here");
  assert.deepEqual(checks(uncited, "error"), ["grid.provenance"]);
});

// ── Cards ──────────────────────────────────────────────────────────────────
test("every brief and update card needs an as_of date and a source link", () => {
  const findings = auditCards(
    { as_of: "2026-12-12", items: [
      { title: "ok", as_of_date: "2026-12-09", source_url: "https://example.invalid/a" },
      { title: "undated", source_url: "https://example.invalid/b" },
      { title: "future", as_of_date: "2026-12-13", source_url: "https://example.invalid/c" },
      { title: "unsourced", as_of_date: "2026-12-09", source_url: "http://example.invalid/d" },
    ] },
    [{ title: "card", date: "2026-12-12" }],
  );
  assert.deepEqual(findings.map((f) => `${f.subject}|${f.check}`), [
    "brief: undated|cards.as_of",
    "brief: future|cards.as_of",
    "brief: unsourced|cards.source",
    "update: card|cards.source",
  ]);
});

test("the Project 58000 brief item passes the strict schema with an explicit as_of_date", () => {
  type Brief = Parameters<typeof auditCards>[0];
  const brief = json<Brief>("src/data/briefs.json");
  const strict = schema("brief");
  assert.deepEqual(validate(strict, brief), []);
  const i = brief.items.findIndex((x) => x.source_url === "https://interchange.puc.texas.gov/search/filings/?ControlNumber=58000");
  assert.equal(brief.items[i]?.as_of_date, "2026-12-17");
  assert.equal((brief.items[i] as { href?: string }).href, "/puct-58000-large-load-grid-fees");

  const broken = (change: (item: Record<string, unknown>) => void) => {
    const copy = structuredClone(brief);
    change(copy.items[i] as unknown as Record<string, unknown>);
    return auditCards(copy, [], strict).map((f) => `${f.check}|${f.severity}|${f.message}`);
  };
  const at = `schema_enforcement_failed|error|$.items[${i}]`;
  assert.deepEqual(broken((x) => { delete x.as_of_date; }), [`${at}: missing "as_of_date"`]);
  assert.deepEqual(broken((x) => { x.as_of_date = null; }), [`${at}.as_of_date: expected string, got null`]);
  assert.deepEqual(broken((x) => { x.as_of_date = "2026-02-30"; }), [`${at}.as_of_date: not a real YYYY-MM-DD date`]);
  assert.deepEqual(broken((x) => { x.as_of = "2026-12-17"; }), [`${at}: unexpected field "as_of"`]);
});

test("unenforceable schemas and bad JSON fail loudly", () => {
  assert.throws(() => assertEnforceable({ properties: { a: { type: "string", nullable: true } } } as JsonSchema, "x"), /schema_enforcement_failed: x \$\.a uses unsupported keyword "nullable"/);
  assert.throws(() => assertEnforceable({ type: "string", format: "uri" }, "x"), /unsupported format "uri"/);
  assert.throws(() => parseJson("{", "briefs.json"), /schema_enforcement_failed: briefs\.json is not valid JSON/);
});

// ── The repository's own data ──────────────────────────────────────────────
test("repository data passes the audit with the reserve mismatch acknowledged", () => {
  const report = runAudit(root);
  assert.deepEqual(report.findings.filter((f) => f.severity === "error"), []);
  assert.ok(report.findings.some((f) => f.check === "reserve.date-window" && f.severity === "warning"));

  const e = report.enforcement.summary;
  assert.equal(e.reviewed_forfeiture_usd_release_sum, e.reviewed_forfeiture_usd_proceeding_sum);
  assert.ok(e.proceeding_count < e.tracked_release_count, "known cross-posts collapse");
  assert.ok(e.pipeline_forfeiture_usd_proceeding_sum < e.pipeline_forfeiture_usd_release_sum);
  for (const [key, releases] of [["revil-kaseya-vasinskyi", 5], ["operation-dark-gold-indictment", 2], ["raccoon-infostealer-sokolovsky", 2], ["brownsville-aguilar-laundering", 3]] as const) {
    assert.equal(report.enforcement.records.find((r) => r.proceeding_key === key)?.doj_release_ids.length, releases, key);
  }

  const proposed = new Set(report.grid.proposed.claim_ids);
  for (const id of [...report.grid.active_or_contracted.contracted.claim_ids, ...report.grid.active_or_contracted.energized.claim_ids]) {
    assert.ok(!proposed.has(id));
  }
  assert.ok(proposed.has("mara-matagorda-site"));
});
