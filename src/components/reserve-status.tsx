import { deployedUsd, ledger, usd } from "@/lib/reserve-ledger";

import { formatIsoDate } from "@/lib/money-law";

export function ReserveStatus() {
  const procurement = ledger.stages.find((stage) => stage.id === "rfp");
  const report = ledger.reporting;
  return (
    <aside aria-label="Reserve status" className="my-6 space-y-2 rounded-xl border border-border bg-surface p-5">
      <h2 className="font-display text-xl">Filing &amp; custody watch</h2>
      <p><a href={ledger.structure.source_url} className="underline">{ledger.structure.title}</a> · {ledger.structure.summary} Checked {ledger.structure.last_verified}.</p>
      <dl className="space-y-2">
        <div><dt className="font-semibold">Legislative appropriation</dt>
          <dd>{usd(ledger.funds.appropriated_usd)} authorized. <a className="underline" href={ledger.funds.source_url}>Enrolled SB 1 appropriation</a>.</dd></div>
        <div><dt className="font-semibold">Reported IBIT purchases</dt>
          <dd>{ledger.funds.tranches.map(t => <p key={t.date}>{formatIsoDate(t.date)} · about {usd(t.amount_usd)}.
            {" "}<a className="underline" href={t.source_url}>{t.source_label}</a>.</p>)}
            <p>Combined reported acquisition cost: about {usd(deployedUsd)}. The shares’ market value changes with their price.</p>
          </dd></div>
      </dl>
      <details>
        <summary className="cursor-pointer">Reserve milestones and sources</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {ledger.stages.filter((s) => ["enacted", "committee"].includes(s.id)).map((s) => (
            <li key={s.id}>{s.date} · <a className="underline" href={s.source_url}>{s.title}</a></li>
          ))}
          <li>{ledger.office.date} · <a className="underline" href={ledger.office.source_url}>{ledger.office.summary}</a></li>
        </ul>
      </details>
      {procurement && <p><a className="underline" href={procurement.source_url}>Custody procurement</a> · {procurement.last_verified}. {procurement.summary}</p>}
      <p><a className="underline" href={report.source_url}>{report.statute}</a> sets the filing deadline of {formatIsoDate(report.due)}.
        The holdings snapshot is dated {formatIsoDate(report.snapshot_date)}, before both reported 2025 purchases.</p>
      <p>Report {report.status} · Checked {formatIsoDate(report.last_verified)}.
        {report.status === "published" && <> <a href={report.filing_url} className="underline">Read the Comptroller’s filing</a>. {report.summary}</>}</p>
    </aside>
  );
}
