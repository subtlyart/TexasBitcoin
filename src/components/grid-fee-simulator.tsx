"use client";

import { useState, type PointerEvent } from "react";
import {
  computeGridFees, FLOOR_SHARE, PLACEHOLDER_RATE, TERM_PAYMENTS, THRESHOLD_MW,
  type BindingTest, type GridFeeInputs,
} from "@/lib/grid-fees";

const ORDER = "https://interchange.puc.texas.gov/Documents/58000_89_1711276.PDF";
const DOCKET = "https://interchange.puc.texas.gov/search/filings/?ControlNumber=58000";
// One pair that clears contrast and color-vision checks on both themes' surfaces.
const OLD = "#c96a00";
const NEW = "#3a80d8";

const usd = (v: number, digits = 0) => v.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });
const compact = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 });
const num = (v: number, digits = 1) => v.toLocaleString("en-US", { maximumFractionDigits: digits });

const FIELDS: { key: keyof GridFeeInputs; label: string; unit: string; min: number; max: number; step: number; help: string }[] = [
  { key: "contractedMw", label: "Contracted peak", unit: "MW", min: 0, max: 5000, step: 5, help: `The minimum applies to new sites of ${THRESHOLD_MW} MW or more.` },
  { key: "utilizationPct", label: "Average utilization", unit: "%", min: 0, max: 100, step: 1, help: "Average load as a share of contracted peak." },
  { key: "curtailmentPct", label: "Peaks curtailed", unit: "%", min: 0, max: 100, step: 1, help: "Share of billed peaks the site switches off through: four a year under 4CP, twelve under 12CP." },
  { key: "highestDemandPct", label: "Highest demand all year", unit: "%", min: 0, max: 100, step: 1, help: "Share of contracted peak, at any hour. Counted as at least your average utilization." },
  { key: "ratePerKwMonth", label: "Transmission rate (your input)", unit: "$/kW-month", min: 0, max: 100, step: 0.25, help: `$${PLACEHOLDER_RATE} is a round placeholder, not a tariff. Rates vary by utility; enter yours.` },
];

const WHY: Record<BindingTest, string> = {
  floor: "The 85% floor sets this bill.",
  "highest-demand": "The site's own highest demand sets this bill, because it is above the 85% floor.",
  "12cp": "12CP demand sets this bill.",
  "no-minimum": `Below ${THRESHOLD_MW} MW there is no minimum, so 12CP demand alone sets this bill.`,
};

// Sized so 16-unit labels render at 14px or more on a 375px phone.
const W = 320, H = 250, L = 58, R = 8, T = 12, B = 50;
const px = (pct: number) => L + (pct / 100) * (W - L - R);

export function GridFeeSimulator() {
  const [text, setText] = useState<Record<keyof GridFeeInputs, string>>({
    contractedMw: "100", utilizationPct: "95", curtailmentPct: "90", highestDemandPct: "100", ratePerKwMonth: String(PLACEHOLDER_RATE),
  });
  const [hover, setHover] = useState<number | null>(null);

  // An empty box counts as its minimum; out-of-range entries are clamped to the range shown.
  const inputs = Object.fromEntries(FIELDS.map((f) => {
    const v = text[f.key].trim() === "" ? f.min : Number(text[f.key]);
    return [f.key, Math.min(f.max, Math.max(f.min, Number.isFinite(v) ? v : f.min))];
  })) as unknown as GridFeeInputs;

  const at = (curtailmentPct: number) => computeGridFees({ ...inputs, curtailmentPct });
  const r = computeGridFees(inputs);
  const start = at(0), end = at(100);
  const covered = r.binding !== "no-minimum";
  const floorUsd = inputs.contractedMw * FLOOR_SHARE * 1000 * inputs.ratePerKwMonth * 12;
  const top = Math.max(inputs.contractedMw * 1000 * inputs.ratePerKwMonth * 12, 1);
  const py = (v: number) => T + (1 - v / top) * (H - T - B);
  const breakEven = r.floorBreakEvenPct;
  const shown = hover ?? inputs.curtailmentPct;
  const probe = at(shown);

  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const pct = (((e.clientX - box.left) / box.width) * W - L) / (W - L - R) * 100;
    setHover(Math.round(Math.min(100, Math.max(0, pct))));
  };
  const link = "underline decoration-accent/30 underline-offset-2 hover:text-accent-soft";

  return (
    <figure className="rounded-2xl border border-border bg-surface p-5 sm:p-6" aria-label="4CP and 12CP grid-fee simulator">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label htmlFor={`gf-${f.key}`} className="text-sm font-medium">{f.label}</label>
            <div className="mt-1 flex items-center rounded-lg border border-border bg-background focus-within:border-accent">
              <input id={`gf-${f.key}`} type="number" inputMode="decimal" min={f.min} max={f.max} step={f.step}
                value={text[f.key]} onChange={(e) => setText((p) => ({ ...p, [f.key]: e.target.value }))}
                aria-describedby={`gf-${f.key}-help`} className="w-full min-w-0 bg-transparent px-3 py-2 text-sm outline-none" />
              <span className="shrink-0 pr-3 text-xs text-muted-2">{f.unit}</span>
            </div>
            <p id={`gf-${f.key}-help`} className="mt-1 text-xs leading-snug text-muted-2">{f.help}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2" aria-live="polite">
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
      {r.floorTermUsd !== null && (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The 85% test alone commits this site to {compact(r.floorTermUsd)} over {TERM_PAYMENTS} monthly payments if your rate never changes. Real rates will.
        </p>
      )}

      <h3 className="mt-7 text-base font-semibold">Where curtailing stops paying</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        {!covered
          ? `Below ${THRESHOLD_MW} MW, each peak skipped still lowers the bill under both formulas.`
          : `${breakEven > 0
              ? `Once this site curtails through ${num(breakEven)}% of peaks, its 12CP demand drops under the 85% floor.`
              : "This site's average load is already at or under the 85% floor, so the break-even is zero."} ${
              r.binding === "highest-demand"
                ? `Its highest demand keeps the bill at ${num(r.updated.billedMw)} MW even before that. Holding demand down all year is what lowers it, to 85% of contracted peak at best.`
                : "Skipping more peaks saves nothing under the new rule."}`}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
        <span className="flex items-center gap-2"><span aria-hidden className="h-0.5 w-5" style={{ background: OLD }} />Peak demand alone (4CP, or 12CP with no minimum)</span>
        {covered && <span className="flex items-center gap-2"><span aria-hidden className="h-0.5 w-5" style={{ background: NEW }} />12CP with minimum bill</span>}
        {covered && <span className="flex items-center gap-2"><span aria-hidden className="w-5" style={{ borderTop: "2px dashed var(--muted)" }} />85% floor, {compact(floorUsd)}</span>}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full max-w-md touch-pan-y" role="img"
        aria-labelledby="gf-chart-title"
        onPointerMove={move} onPointerDown={move} onPointerLeave={() => setHover(null)}>
        <title id="gf-chart-title">{`Annual transmission bill against share of peaks curtailed. Peak demand alone falls from ${compact(start.legacy.annualUsd)} to $0. ${covered ? `With the minimum bill it stays at ${compact(end.updated.annualUsd)}.` : ""}`}</title>
        {[0, 0.5, 1].map((s) => (
          <g key={s}>
            <line x1={L} x2={W - R} y1={py(top * s)} y2={py(top * s)} stroke="var(--border)" />
            <text x={L - 6} y={py(top * s) + 5} textAnchor="end" fontSize="16" fill="var(--muted)">{compact(top * s)}</text>
          </g>
        ))}
        {[0, 50, 100].map((p) => (
          <text key={p} x={px(p)} y={H - B + 20} textAnchor={p === 100 ? "end" : "middle"} fontSize="16" fill="var(--muted)">{p}%</text>
        ))}
        <text x={(L + W - R) / 2} y={H - 8} textAnchor="middle" fontSize="16" fill="var(--muted)">Peaks curtailed</text>
        {covered && <line x1={L} x2={W - R} y1={py(floorUsd)} y2={py(floorUsd)} stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="6 4" />}
        <line x1={px(shown)} x2={px(shown)} y1={T} y2={H - B} stroke="var(--muted-2)" />
        <line x1={px(0)} y1={py(start.legacy.annualUsd)} x2={px(100)} y2={py(end.legacy.annualUsd)} stroke={OLD} strokeWidth="2" strokeLinecap="round" />
        {/* The new-rule bill is flat: highest demand is never below average load, so no curtailment moves it. */}
        {covered && <line x1={px(0)} y1={py(start.updated.annualUsd)} x2={px(100)} y2={py(end.updated.annualUsd)} stroke={NEW} strokeWidth="2" strokeLinecap="round" />}
        {covered && breakEven > 0 && (
          <g>
            <circle cx={px(breakEven)} cy={py(floorUsd)} r="5" fill="var(--foreground)" stroke="var(--surface)" strokeWidth="2" />
            <text x={px(breakEven) + 9} y={py(floorUsd) - 7} fontSize="16" fill="var(--foreground)">Break-even {num(breakEven)}%</text>
          </g>
        )}
        <circle cx={px(shown)} cy={py(probe.legacy.annualUsd)} r="5" fill={OLD} stroke="var(--surface)" strokeWidth="2" />
        {covered && <circle cx={px(shown)} cy={py(probe.updated.annualUsd)} r="5" fill={NEW} stroke="var(--surface)" strokeWidth="2" />}
      </svg>
      <p className="mt-1 text-xs tabular-nums text-muted">
        At {num(shown)}% curtailed: {compact(probe.legacy.annualUsd)} on peak demand alone{covered && `, ${compact(probe.updated.annualUsd)} with the minimum bill`}.
      </p>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted">Show the figures as a table</summary>
        <table className="mt-2 w-full max-w-2xl text-left text-xs tabular-nums">
          <thead className="text-muted"><tr><th className="py-1 font-medium">Peaks curtailed</th><th className="font-medium">4CP, a year</th><th className="font-medium">New rule, a year</th></tr></thead>
          <tbody>
            {[0, 25, 50, 75, 100].map((p) => (
              <tr key={p} className="border-t border-border"><td className="py-1">{p}%</td><td>{usd(at(p).legacy.annualUsd)}</td><td>{usd(at(p).updated.annualUsd)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>

      <figcaption className="mt-5 space-y-2 border-t border-border pt-3 text-xs leading-relaxed text-muted-2">
        <p>
          <strong className="font-medium text-muted">How it works.</strong> Annual bill = billed MW × 1,000 × rate × 12. Peak demand = contracted MW × utilization × (1 − peaks curtailed). For a new interconnection of {THRESHOLD_MW} MW or more, the new rule bills the greatest of 85% of contracted peak, the site&apos;s highest non-coincident peak in the 12 months ending September 30, and its 12CP demand (<a href={ORDER} target="_blank" rel="noopener noreferrer" className={link}>16 TAC § 25.193(f), order signed December 17, 2026</a>).
        </p>
        <p>
          <strong className="font-medium text-muted">What it assumes.</strong> Load is flat between curtailments, a skipped peak means zero demand, and one rate applies to both formulas. In practice rates will be reset for 12CP, and twelve peaks are harder to hit than four.
        </p>
        <p>
          <strong className="font-medium text-muted">What it leaves out.</strong> Expansions, which use a separate formula; co-location; phased service; line losses; distribution, energy and other charges; financial security; and termination fees. City utilities and cooperatives set their own retail rates. Sites already energized when the interconnection rule took effect are not covered unless they expand. 4CP billing continues until new rates are approved.
        </p>
        <p>
          A teaching model, not a bill estimate, a quote, or financial, investment or legal advice. Check your utility&apos;s tariff and the <a href={DOCKET} target="_blank" rel="noopener noreferrer" className={link}>Project No. 58000 docket</a>.
        </p>
      </figcaption>
    </figure>
  );
}
