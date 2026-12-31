import { DatasetCredit } from "@/components/dataset-credit";
import { reserve, reportStatus } from "@/lib/datasets";
import { Check, Circle, CircleDot } from "lucide-react";
import { watchUpdated, ledger, deployedUsd, undeployedUsd, usd } from "@/lib/reserve-ledger";
import { formatIsoDate } from "@/lib/money-law";
import { EligibilityChecker } from "@/components/eligibility-checker";
import { reserveMilestones } from "@/lib/reserve-milestones";

const src = "text-accent-soft underline decoration-accent/30 underline-offset-2 hover:text-accent";

function Src({ url, label }: { url: string; label: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={src}>
      {label}
    </a>
  );
}

/** The reserve's living ledger: funds, custody stage, who sits where, and the eligibility test. */
export function ReserveLedger() {
  const { funds, stages, comptroller, committee, eligibility, office, reporting } = ledger;
  const deployedPct = Math.min(100, (deployedUsd / funds.appropriated_usd) * 100);

  return (
    <section
      id="reserve-ledger"
      aria-labelledby="reserve-ledger-title"
      className="reserve-ledger mt-8 scroll-mt-24 rounded-2xl border border-accent/30 bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="reserve-ledger-title" className="font-display text-xl font-semibold tracking-tight">
          Reserve ledger
        </h2>
        <p className="text-xs text-muted-2">Updated {formatIsoDate(watchUpdated)}</p>
      </div>

      <p className="mt-3 text-sm text-muted">Appropriation, purchases, estimated market value, custody milestones and reporting dates for the Texas Strategic Bitcoin Reserve.</p>
      <p className="mt-2 text-sm text-muted">
        <a className={src} href="/texas-strategic-bitcoin-reserve/purchases.csv" data-action="reserve_csv_click" download>Download reported purchases (CSV)</a>{" · "}
        <a className={src} href="/texas-strategic-bitcoin-reserve/ledger.json" data-action="reserve_json_click" download>Download ledger and sources (JSON)</a>
      </p>
      <DatasetCredit {...reserve.metadata} review={reserve.review} />

      {/* Funds */}
      <h3 className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
        Appropriation vs. deployment
      </h3>
      <dl className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border text-center">
        {[
          ["Appropriated", usd(funds.appropriated_usd)],
          ["Reported IBIT acquisition cost", `≈${usd(deployedUsd)}`],
          ["Estimated remainder", `≈${usd(undeployedUsd)}`],
        ].map(([k, v]) => (
          <div key={k} className="bg-surface-2/60 p-3">
            <dt className="text-[11px] uppercase tracking-wider text-muted-2">{k}</dt>
            <dd className="mt-1 font-display text-lg font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
        <div className="h-full bg-accent" style={{ width: `${deployedPct}%` }} />
      </div>
      <ul className="mt-3 space-y-1 text-xs leading-relaxed text-muted">
        {funds.tranches.map((t) => (
          <li key={t.date}>
            <time dateTime={t.date} className="tabular-nums text-muted-2">{formatIsoDate(t.date)}</time>{" "}
            · {t.summary} <Src url={t.source_url} label={t.source_label} />
          </li>
        ))}
        <li>
          Appropriation: {funds.appropriation_note ? `${funds.appropriation_note} ` : ""}
          <Src url={funds.source_url} label={funds.appropriation_source_label} />
        </li>
      </ul>

      {/* Custody stepper */}
      <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
        Custody transition
      </h3>
      <ol className="mt-3 grid gap-3 sm:grid-cols-5">
        {stages.map((s) => {
          const Icon = s.state === "done" ? Check : s.state === "current" ? CircleDot : Circle;
          return (
            <li
              key={s.id}
              aria-current={s.state === "current" ? "step" : undefined}
              className={`rounded-xl border p-3 text-xs ${
                s.state === "current"
                  ? "border-accent bg-accent/[0.07]"
                  : s.state === "done"
                    ? "border-border"
                    : "border-dashed border-border opacity-80"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${s.state === "upcoming" ? "text-muted-2" : "text-accent"}`}
                  aria-hidden="true"
                />
                <span className="sr-only">
                  {s.state === "done" ? "Done:" : s.state === "current" ? "Current stage:" : "Not yet:"}
                </span>
                <span className="font-semibold text-foreground">{s.title}</span>
              </div>
              <p className="mt-1 text-muted-2">{s.date ? formatIsoDate(s.date) : "Pending"}</p>
              <p className="mt-1.5 leading-relaxed text-muted">{s.summary}</p>
              <p className="mt-1.5">
                <Src url={s.source_url} label={s.source_label} />
              </p>
            </li>
          );
        })}
      </ol>

      {/* Reporting & office: the two dated obligations outside the custody track */}
      <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
        Reporting &amp; office
      </h3>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-accent/40 p-3 text-xs">
          <dt className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-foreground">
              {reporting.title} ({reporting.statute})
            </span>
            <span className="rounded-full border border-accent/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-soft">
              {reportStatus}
            </span>
          </dt>
          <dd className="mt-1">
            <p className="text-muted-2">
              Due <time dateTime={reporting.due}>{formatIsoDate(reporting.due)}</time> · checked{" "}
              {formatIsoDate(reporting.last_verified)}
            </p>
            <p className="mt-1.5 leading-relaxed text-muted">{reporting.summary}</p>
            {reporting.status === "published" && reporting.filing_url && <Src url={reporting.filing_url} label="Read the Comptroller’s report" />}
            <p className="mt-1.5"><Src url={reporting.source_url} label={reporting.source_label} /></p>
          </dd>
        </div>
        <div className="rounded-xl border border-border p-3 text-xs">
          <dt className="font-semibold text-foreground">{office.title}</dt>
          <dd className="mt-1">
            <p className="text-muted-2">
              <time dateTime={office.date}>{formatIsoDate(office.date)}</time>
            </p>
            <p className="mt-1.5 leading-relaxed text-muted">{office.summary}</p>
            <p className="mt-1.5"><Src url={office.source_url} label={office.source_label} /></p>
          </dd>
        </div>
      </dl>

      {/* Milestones: one dated list, Confirmed on Record vs. Pending / Upcoming */}
      <h3 id="reserve-milestones" className="mt-7 scroll-mt-24 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
        Statutory &amp; reserve milestones
      </h3>
      <ol className="mt-3 divide-y divide-border rounded-xl border border-border text-xs">
        {reserveMilestones().map((m) => (
          <li key={m.id} id={`milestone-${m.id}`} data-status={m.status} className="grid gap-1 p-3 sm:grid-cols-[7.5rem_9.5rem_1fr] sm:gap-3">
            <span className="tabular-nums text-muted-2">
              {m.date ? <time dateTime={m.date}>{formatIsoDate(m.date)}</time> : "No date set"}
            </span>
            <span className={`self-start justify-self-start rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${m.status === "confirmed" ? "border-accent/50 text-accent-soft" : "border-dashed border-border text-muted-2"}`}>
              {m.status === "confirmed" ? "Confirmed on record" : "Pending / upcoming"}
            </span>
            <span className="leading-relaxed text-muted">
              <span className="font-semibold text-foreground">{m.title}.</span> {m.summary}{" "}
              <Src url={m.source_url} label={m.source_label} />{" "}
              <span className="text-muted-2">(checked {formatIsoDate(m.last_verified)})</span>
              {(m.id === "appropriation" || m.id === "biennial-report") && (
                <a className={src + " block mt-1"} href={m.id === "appropriation"
                  ? "/research?compare=reserve&filter=Context&field=appropriation-date&field=budget-documentation#history-reserve"
                  : "/research?compare=reserve&filter=Context&field=reporting-cutoff#history-reserve"}>
                  Compare December 2026 {m.id === "appropriation" ? "funding records" : "reporting notes"}
                </a>
              )}
            </span>
          </li>
        ))}
      </ol>

      {/* People */}
      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">Comptroller (custody)</h3>
          <p className="mt-2 text-sm text-foreground">
            {comptroller.name}, since {formatIsoDate(comptroller.since)}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {comptroller.note} <Src url={comptroller.source_url} label={comptroller.source_label} />
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">Advisory committee (5)</h3>
          <ul className="mt-2 space-y-0.5 text-sm text-muted">
            {committee.members.map((m) => (
              <li key={m.name}>
                <span className="text-foreground">{m.name}</span>{" "}
                <span className="text-xs text-muted-2">· {m.role}</span>
              </li>
            ))}
          </ul>
          <p className="mt-1 text-xs text-muted">
            {committee.note} <Src url={committee.source_url} label={committee.source_label} />
          </p>
        </div>
      </div>

      {/* Eligibility */}
      <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
        SB 21 eligibility check
      </h3>
      <p className="mb-4 mt-2 text-sm leading-relaxed text-muted">
        {eligibility.rule} <Src url={eligibility.source_url} label={eligibility.source_label} />
      </p>
      <EligibilityChecker
        assets={eligibility.assets}
        floor={eligibility.floor_usd}
        windowMonths={eligibility.window_months}
      />
    </section>
  );
}
