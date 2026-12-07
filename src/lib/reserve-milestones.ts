// Strategic Bitcoin Reserve & statutory milestones: one list, derived from
// src/data/reserve-ledger.json, so every page that cites a reserve date reads
// the same record. Edit the JSON, never this file, to change a date or source.
import { ledger, usd } from "@/lib/reserve-ledger";

export type MilestoneStatus = "confirmed" | "pending";

export interface Milestone {
  id: string;
  title: string;
  /** YYYY-MM-DD; absent for a step with no scheduled date. */
  date?: string;
  status: MilestoneStatus;
  summary: string;
  source_url: string;
  source_label: string;
  last_verified: string;
}

/** Today's date in Texas (America/Chicago), YYYY-MM-DD. */
export const texasToday = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

const stage = (id: string) => {
  const found = ledger.stages.find((s) => s.id === id);
  if (!found) throw new Error(`reserve-ledger.json: missing stage "${id}"`);
  return found;
};

/** The custody RFP stage; its last_verified is the latest ESBD award check. */
export const rfpStage = stage("rfp");
export const rfpCheckedIso = rfpStage.last_verified;

type Sourced = { source_url: string; source_label: string; last_verified: string };
const pick = (s: Sourced): Sourced => ({ source_url: s.source_url, source_label: s.source_label, last_verified: s.last_verified });

export function reserveMilestones(today = texasToday()): Milestone[] {
  const { funds, office, reporting, legislative } = ledger;
  // A dated event is on the record once its date has arrived in Texas.
  const dated = (date?: string): MilestoneStatus => (date && date <= today ? "confirmed" : "pending");
  const byState = (s: { state: string }): MilestoneStatus => (s.state === "done" ? "confirmed" : "pending");
  const enacted = stage("enacted");
  const committee = stage("committee");
  const direct = stage("direct");
  const rows: Milestone[] = [
    { id: "sb21-enacted", title: enacted.title, date: enacted.date, status: dated(enacted.date), summary: enacted.summary, ...pick(enacted) },
    {
      id: "appropriation", title: `${usd(funds.appropriated_usd)} appropriation`, status: "confirmed",
      summary: funds.appropriation_note ?? "Appropriated to the reserve in the enrolled SB 1.",
      source_url: funds.source_url, source_label: funds.appropriation_source_label, last_verified: funds.last_verified,
    },
    ...funds.tranches.map((t, i) => ({ id: `tranche-${i + 1}`, title: t.title, date: t.date, status: dated(t.date), summary: t.summary, ...pick(t) })),
    { id: "committee", title: committee.title, date: committee.date, status: dated(committee.date), summary: committee.summary, ...pick(committee) },
    { id: "comptroller-transition", title: office.title, date: office.date, status: dated(office.date), summary: office.summary, ...pick(office) },
    // An open procurement stays pending until the ledger records an award.
    { id: "custody-rfp", title: rfpStage.title, date: rfpStage.date, status: byState(rfpStage), summary: rfpStage.summary, ...pick(rfpStage) },
    { id: "direct-custody", title: direct.title, date: direct.date, status: byState(direct), summary: direct.summary, ...pick(direct) },
    {
      id: "biennial-report", title: `${reporting.title} due (${reporting.statute})`, date: reporting.due,
      status: reporting.status === "published" ? "confirmed" : "pending", summary: reporting.summary, ...pick(reporting),
    },
    ...legislative.map((l) => ({ id: l.id, title: l.title, date: l.date, status: dated(l.date), summary: l.summary, ...pick(l) })),
  ];
  return rows.sort((a, b) => (a.date ?? "9999").localeCompare(b.date ?? "9999"));
}
