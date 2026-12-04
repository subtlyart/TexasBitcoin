import { deployedUsd, ledger, usd } from "@/lib/reserve-ledger";
import { formatIsoDate } from "@/lib/money-law";

const link =
  "underline decoration-accent/40 underline-offset-[3px] hover:text-accent-soft";

export function ReserveStatus() {
  const procurement = ledger.stages.find((stage) => stage.id === "rfp");
  const report = ledger.reporting;
  return (
    <aside
      aria-label="Reserve status"
      className="my-6 space-y-4 rounded-xl border border-border bg-surface p-5 tabular-nums"
    >
      <h2 className="font-display text-xl">Filing &amp; custody watch</h2>
      <p className="text-sm leading-relaxed text-muted">
        <a href={ledger.structure.source_url} className={link}>
          {ledger.structure.title}
        </a>
        {" · "}
        {ledger.structure.summary} Checked {ledger.structure.last_verified}.
      </p>
      <dl className="space-y-3 border-t border-border pt-4 text-sm leading-relaxed">
        <div>
          <dt className="font-semibold text-foreground">Legislative appropriation</dt>
          <dd className="text-muted">
            {usd(ledger.funds.appropriated_usd)} authorized.{" "}
            <a className={link} href={ledger.funds.source_url}>
              Enrolled SB 1 appropriation
            </a>
            .
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">Reported IBIT purchases</dt>
          <dd className="text-muted">
            {ledger.funds.tranches.map((t) => (
              <p key={t.date}>
                {formatIsoDate(t.date)} · about {usd(t.amount_usd)}.{" "}
                <a className={link} href={t.source_url}>
                  {t.source_label}
                </a>
                .
              </p>
            ))}
            <p>
              Combined reported acquisition cost: about {usd(deployedUsd)}. The
              shares’ market value changes with their price.
            </p>
          </dd>
        </div>
      </dl>
      <details className="border-t border-border pt-3 text-sm">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium">
          Reserve milestones and sources
        </summary>
        <ul className="mt-2 space-y-2 text-muted">
          {ledger.stages
            .filter((s) => ["enacted", "committee"].includes(s.id))
            .map((s) => (
              <li key={s.id}>
                {s.date} ·{" "}
                <a className={link} href={s.source_url}>
                  {s.title}
                </a>
              </li>
            ))}
          <li>
            {ledger.office.date} ·{" "}
            <a className={link} href={ledger.office.source_url}>
              {ledger.office.summary}
            </a>
          </li>
        </ul>
      </details>
      {procurement && (
        <p className="text-sm leading-relaxed text-muted">
          <a className={link} href={procurement.source_url}>
            Custody procurement
          </a>
          {" · "}
          {procurement.last_verified}. {procurement.summary}
        </p>
      )}
      <p className="text-sm leading-relaxed text-muted">
        <a className={link} href={report.source_url}>
          {report.statute}
        </a>{" "}
        sets the filing deadline of {formatIsoDate(report.due)}. The holdings
        snapshot is dated {formatIsoDate(report.snapshot_date)}, before both
        reported 2025 purchases.
      </p>
      <p className="text-sm leading-relaxed text-muted">
        Report {report.status} · Checked {formatIsoDate(report.last_verified)}.
        {report.status === "published" && (
          <>
            {" "}
            <a href={report.filing_url} className={link}>
              Read the Comptroller’s filing
            </a>
            . {report.summary}
          </>
        )}
      </p>
    </aside>
  );
}
