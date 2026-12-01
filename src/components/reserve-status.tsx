import { ledger } from "@/lib/reserve-ledger";

export function ReserveStatus() {
  const procurement = ledger.stages.find((stage) => stage.id === "rfp");
  const report = ledger.reporting;
  return (
    <aside aria-label="Reserve status" className="my-6 space-y-2 rounded-xl border border-border bg-surface p-5">
      <h2 className="font-display text-xl">Reserve status</h2>
      {procurement && <p><a className="underline" href={procurement.source_url}>Custody procurement</a> · {procurement.last_verified}. {procurement.summary}</p>}
      <p><a className="underline" href={report.source_url}>{report.source_label}</a> · Checked {report.last_verified}. Report {report.status}, due {report.due}.</p>
    </aside>
  );
}
