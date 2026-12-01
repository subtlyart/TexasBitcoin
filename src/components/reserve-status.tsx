import { ledger } from "@/lib/reserve-ledger";

export function ReserveStatus() {
  const procurement = ledger.stages.find((stage) => stage.id === "rfp");
  const report = ledger.reporting;
  return (
    <aside aria-label="Reserve status" className="my-6 space-y-2 rounded-xl border border-border bg-surface p-5">
      <h2 className="font-display text-xl">Filing &amp; custody watch</h2>
      <details>
        <summary className="cursor-pointer">Reserve milestones and sources</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {ledger.stages.filter((s) => ["enacted", "committee"].includes(s.id)).map((s) => (
            <li key={s.id}>{s.date} · <a className="underline" href={s.source_url}>{s.title}</a></li>
          ))}
          <li><a className="underline" href={ledger.funds.source_url}>{ledger.funds.appropriated_usd.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} appropriated</a></li>
          <li>{ledger.funds.tranches[0].date} · <a className="underline" href={ledger.funds.tranches[0].source_url}>{ledger.funds.tranches[0].summary}</a></li>
          <li>{ledger.office.date} · <a className="underline" href={ledger.office.source_url}>{ledger.office.summary}</a></li>
        </ul>
      </details>
      {procurement && <p><a className="underline" href={procurement.source_url}>Custody procurement</a> · {procurement.last_verified}. {procurement.summary}</p>}
      <p><a className="underline" href={report.source_url}>{report.source_label}</a> · Checked {report.last_verified}. Report {report.status}, due {report.due}.</p>
    </aside>
  );
}
