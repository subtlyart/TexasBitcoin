import { deployedUsd, ledger, usd } from "@/lib/reserve-ledger";

export function ReserveStatus() {
  const procurement = ledger.stages.find((stage) => stage.id === "rfp");
  const report = ledger.reporting;
  return (
    <aside aria-label="Reserve status" className="my-6 space-y-2 rounded-xl border border-border bg-surface p-5">
      <h2 className="font-display text-xl">Filing &amp; custody watch</h2>
      <p><a href={ledger.structure.source_url} className="underline">{ledger.structure.title}</a> · {ledger.structure.summary} Checked {ledger.structure.last_verified}.</p>
      <p>{usd(ledger.funds.appropriated_usd)} appropriated. Reported IBIT purchases total about {usd(deployedUsd)} at cost.</p>
      <details>
        <summary className="cursor-pointer">Reserve milestones and sources</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {ledger.stages.filter((s) => ["enacted", "committee"].includes(s.id)).map((s) => (
            <li key={s.id}>{s.date} · <a className="underline" href={s.source_url}>{s.title}</a></li>
          ))}
          <li><a className="underline" href={ledger.funds.source_url}>{ledger.funds.appropriated_usd.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} appropriated</a></li>
          {ledger.funds.tranches.map(t => <li key={t.date}>{t.date} · <a className="underline" href={t.source_url}>{t.title}: about {usd(t.amount_usd)}</a> · Checked {t.last_verified}</li>)}
          <li>{ledger.office.date} · <a className="underline" href={ledger.office.source_url}>{ledger.office.summary}</a></li>
        </ul>
      </details>
      {procurement && <p><a className="underline" href={procurement.source_url}>Custody procurement</a> · {procurement.last_verified}. {procurement.summary}</p>}
      <p><a className="underline" href={report.source_url}>{report.source_label}</a> · Checked {report.last_verified}. Report {report.status}, due {report.due}. Holdings snapshot: {report.snapshot_date}.{report.filing_url && <> <a href={report.filing_url} className="underline">Read the filing</a>.</>}</p>
    </aside>
  );
}
