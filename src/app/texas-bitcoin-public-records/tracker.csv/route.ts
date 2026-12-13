import { cases } from "../tracker";

export const dynamic = "force-static";

export function GET() {
  const rows = cases.map(c => ({
    reviewed: "2026-12-13", county: c.county, project: c.project,
    source_type: c.basis, abatement_percent: c.percent, first_year: c.start,
    years: c.years, scope: c.terms, target_fte: c.jobs, verified_fte: c.actualFte,
    verified_relief_usd: c.reliefUsd, compliance: c.compliance, next_record: c.next, source: c.source,
  }));
  const csv = [Object.keys(rows[0]), ...rows.map(row => Object.values(row))]
    .map(row => row.map(value => '"' + String(value ?? "").replaceAll('"', '""') + '"').join(","))
    .join("\r\n");
  return new Response(csv + "\r\n", { headers: {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="texas-taxpayer-tracker.csv"',
  } });
}
