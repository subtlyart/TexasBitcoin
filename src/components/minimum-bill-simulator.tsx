"use client";

import { useState } from "react";
import {
  computeMinimumBill, FLOOR_SHARE, PLACEHOLDER_RATE, SECURITY_MONTHS, TERM_PAYMENTS, THRESHOLD_MW,
  type BindingTest, type MinimumBillInputs,
} from "@/lib/grid-fees";
import { compact, GridFeeFields, num, readFields, usd, type FieldSpec } from "@/components/grid-fee-fields";
import { ORDER_PART_2, ORDER_PART_3 } from "@/lib/puct-58000";

// Same pair as the simulator on /bitcoin-mining-ercot: orange is 4CP, blue is the new rule.
const OLD = "#c96a00";
const NEW = "#3a80d8";

const FIELDS: FieldSpec<keyof MinimumBillInputs>[] = [
  { key: "contractedMw", label: "Contracted peak capacity", unit: "MW", min: 0, max: 5000, step: 5, help: `The minimum applies to new sites of ${THRESHOLD_MW} MW or more.` },
  { key: "utilizationPct", label: "Actual average utilization", unit: "%", min: 0, max: 100, step: 1, help: "Average load as a share of contracted peak. It sets energy use, not the billed MW." },
  { key: "ncpPct", label: "Highest 12-month peak (NCP)", unit: "%", min: 0, max: 100, step: 1, help: "The site's own highest demand at any time in the year, as a share of contracted peak." },
  { key: "coincidentPct", label: "Demand at the 4CP / 12CP peaks", unit: "%", min: 0, max: 100, step: 1, help: "Average load during the ERCOT peak intervals, as a share of contracted peak. Low means the site switches off for them." },
  { key: "ratePerKwMonth", label: "Transmission rate (your input)", unit: "$/kW-month", min: 0, max: 100, step: 0.25, help: `$${PLACEHOLDER_RATE} is a round placeholder, not a tariff. Rates vary by utility; enter yours.` },
];

const WHY: Record<BindingTest, string> = {
  floor: "The 85% floor sets this bill. Using less power, or skipping the peaks, does not lower it.",
  "highest-demand": "The site's own highest demand sets this bill, because it is above the 85% floor.",
  "12cp": "12CP demand sets this bill.",
  "no-minimum": `Below ${THRESHOLD_MW} MW there is no minimum, so 12CP demand alone sets this bill.`,
};

export function MinimumBillSimulator() {
  const [text, setText] = useState<Record<keyof MinimumBillInputs, string>>({
    contractedMw: "100", utilizationPct: "70", ncpPct: "90", coincidentPct: "10", ratePerKwMonth: String(PLACEHOLDER_RATE),
  });
  const inputs: MinimumBillInputs = readFields(FIELDS, text);
  const r = computeMinimumBill(inputs);
  const covered = r.binding !== "no-minimum";
  const difference = r.updated.annualUsd - r.legacy.annualUsd;
  const share = (mw: number) => (inputs.contractedMw > 0 ? (100 * mw) / inputs.contractedMw : 0);
  const tests: { id: BindingTest; name: string; mw: number }[] = [
    { id: "floor", name: "85% of contracted peak", mw: r.floorMw },
    { id: "highest-demand", name: "Highest 12-month peak (NCP)", mw: r.highestMw },
    { id: "12cp", name: "12CP demand", mw: r.coincidentMw },
  ];
  const link = "underline decoration-accent/30 underline-offset-2 hover:text-accent-soft";

  return (
    <figure className="rounded-2xl border border-border bg-surface p-5 sm:p-6" aria-label="Minimum billing demand simulator for new large loads">
      <GridFeeFields prefix="mb" fields={FIELDS} text={text} onChange={(key, value) => setText((p) => ({ ...p, [key]: value }))} />
      {r.ncpRaised && (
        <p className="mt-3 text-sm text-muted">
          Highest 12-month peak is counted as {num(r.effectiveNcpPct)}%. It cannot be lower than average use or demand at the ERCOT peaks.
        </p>
      )}

      {covered && (
        <div className="mt-7">
          <h3 className="text-base font-semibold">Which of the three tests sets the bill?</h3>
          <p className="mt-1 text-sm text-muted">The greatest one does. Bars run from zero to {num(inputs.contractedMw)} MW of contracted peak.</p>
          <ol className="mt-3 space-y-3">
            {tests.map((t) => {
              const binds = t.id === r.binding;
              return (
                <li key={t.id} className="text-sm">
                  <div className="flex flex-wrap justify-between gap-x-4">
                    <span className={binds ? "font-semibold" : "text-muted"}>{t.name}</span>
                    <span className={`tabular-nums ${binds ? "font-semibold" : "text-muted"}`}>{num(t.mw)} MW{binds && " · sets the bill"}</span>
                  </div>
                  <div aria-hidden className="mt-1 h-2 rounded-r bg-surface-2">
                    <div className="h-full rounded-r" style={{ width: `${share(t.mw)}%`, background: binds ? NEW : "var(--muted-2)" }} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <div className="mt-7 grid gap-4 sm:grid-cols-2" aria-live="polite">
        {[
          { name: "Legacy 4CP", color: OLD, bill: r.legacy, why: "Demand at the four summer peaks sets this bill. There is no minimum." },
          { name: covered ? "12CP with minimum bill" : "12CP, no minimum", color: NEW, bill: r.updated, why: WHY[r.binding] },
        ].map((c) => (
          <div key={c.name} className="rounded-xl border border-border bg-background/40 p-4">
            <p className="flex items-center gap-2 text-sm font-medium"><span aria-hidden className="h-0.5 w-5" style={{ background: c.color }} />{c.name}</p>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums">{usd(c.bill.annualUsd)}<span className="text-sm font-normal text-muted"> a year</span></p>
            <p className="mt-1 text-sm tabular-nums text-muted">
              {usd(c.bill.monthlyUsd)} a month on {num(c.bill.billedMw)} MW ·{" "}
              {c.bill.perMwh === null ? "no energy used" : `${usd(c.bill.perMwh, 2)} per MWh used`}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-2">{c.why}</p>
          </div>
        ))}
      </div>
      {difference > 0 && <p className="mt-3 text-sm text-muted">The new rule costs this site {usd(difference)} more a year at the rate entered.</p>}

      {r.termUsd !== null && r.securityUsd !== null && (
        <dl className="mt-5 grid gap-4 border-t border-border pt-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium">{TERM_PAYMENTS} payments</dt>
            <dd className="mt-1 text-muted"><span className="font-semibold tabular-nums text-foreground">{compact(r.termUsd)}</span> if this bill never changed. A site that ends its agreement early owes what is left of the {TERM_PAYMENTS}, at the rates then in effect.</dd>
          </div>
          <div>
            <dt className="font-medium">Security to post</dt>
            <dd className="mt-1 text-muted"><span className="font-semibold tabular-nums text-foreground">{compact(r.securityUsd)}</span>, which is {SECURITY_MONTHS} months of this bill. It is recalculated every year.</dd>
          </div>
        </dl>
      )}

      <figcaption className="mt-5 space-y-2 border-t border-border pt-3 text-xs leading-relaxed text-muted-2">
        <p>
          <strong className="font-medium text-muted">How it works.</strong> Annual bill = billed MW × 1,000 × rate × 12. Under 4CP, billed MW is demand at the peaks. For a new interconnection of {THRESHOLD_MW} MW or more, it is the greatest of {FLOOR_SHARE * 100}% of contracted peak, highest non-coincident peak and 12CP demand (<a href={ORDER_PART_2} target="_blank" rel="noopener noreferrer" className={link}>16 TAC § 25.193(f)(2)(A)</a>). Security and the {TERM_PAYMENTS} payments follow <a href={ORDER_PART_3} target="_blank" rel="noopener noreferrer" className={link}>§ 25.252(d)</a>.
        </p>
        <p>
          <strong className="font-medium text-muted">What it assumes.</strong> The site is energized, one rate applies to both formulas, and demand at the peaks is the same under 4CP and 12CP. In practice rates will be reset for 12CP, and twelve peaks are harder to avoid than four.
        </p>
        <p>
          <strong className="font-medium text-muted">What it leaves out.</strong> Expansions, which use a separate formula; co-location; phased service; line losses; the security and study fees § 25.194 requires; and distribution, energy and other charges. City utilities and cooperatives set their own retail rates.
        </p>
        <p>
          A teaching model that runs in your browser. It is not a bill estimate, a quote, or financial, investment or legal advice.
        </p>
      </figcaption>
    </figure>
  );
}
