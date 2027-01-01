"use client";

import { labPath } from "@/lib/mining-lab";
import { computeMining, MINER_PRESETS } from "@/lib/mining-calculator";
import { scenarioPath } from "@/lib/mining-scenario";
import { atPrice, compare, grid, pennyPath, readTrial, type Trial } from "@/lib/penny";
import { replaceMiningQuery, useMiningQuery } from "./use-mining-query";

const number = (v: number, places = 2) => v.toLocaleString("en-US", { maximumFractionDigits: places });
const dollars = (v: number) => (Math.abs(v) < 0.005 ? 0 : v).toLocaleString("en-US", { style: "currency", currency: "USD" });
const cents = (v: number) => number(v * 100, 5) + "¢";
const button = "min-h-11 rounded-lg border border-border px-3 text-sm hover:border-star disabled:opacity-40";
const heading = "font-display text-2xl font-semibold sm:text-3xl";

function Curve({ result, rate, max }: { result: ReturnType<typeof computeMining>; rate: number; max: number }) {
  if (!result.kwhDay) return <p className="my-5">This fleet is idle. Choose positive uptime and fewer than 24 hours of curtailment in the calculator to test electricity prices.</p>;
  const start = result.grossRevenueDay - result.poolFeeDay;
  const end = start - max * result.kwhDay;
  const compact = (v: number) => v.toLocaleString("en-US", {style:"currency", currency:"USD", notation:"compact", maximumFractionDigits:1});
  const x = (value: number) => 82 + 418 * value / max;
  const zero = 26 + 158 * result.breakEvenRate / max;
  const y = 26 + 158 * rate / max;
  const cross = x(result.breakEvenRate);
  const title = "Daily operating result falls from " + dollars(start) + " at free power to " + dollars(end) + " at " + cents(max) + " per kWh. Break-even at " + cents(result.breakEvenRate) + ".";
  return <figure className="my-5">
    <svg role="img" viewBox="0 0 524 222" className="w-full text-sm tabular-nums">
      <title>{title}</title>
      <path d={`M82 26 L${cross} ${zero} H82 Z`} fill="#23bc99" fillOpacity=".14" />
      <path d={`M${cross} ${zero} H500 V184 Z`} fill="#dc6956" fillOpacity=".16" />
      <path d={`M82 26 V184 M82 ${zero} H500`} fill="none" stroke="currentColor" strokeOpacity=".5" />
      <path d={`M${cross} 26 V184`} stroke="currentColor" strokeDasharray="4 5" opacity=".6" />
      <path d="M82 26 L500 184" stroke="currentColor" strokeWidth="2.5" />
      <circle cx={cross} cy={zero} r="6" className="fill-surface stroke-foreground" strokeWidth="2.5" />
      <circle cx={x(rate)} cy={y} r="8" className="fill-star stroke-background" strokeWidth="2" />
      <g fill="currentColor" fontSize="16">
        <text x="73" y="31" textAnchor="end">{compact(start)}</text>
        <text x="73" y="189" textAnchor="end">{compact(end)}</text>
        {zero > 50 && zero < 160 && <text x="73" y={zero + 5} textAnchor="end">$0</text>}
        <text x="82" y="211">0¢</text>
        <text x="291" y="211" textAnchor="middle">Electricity per kWh</text>
        <text x="500" y="211" textAnchor="end">{cents(max)}</text>
      </g>
    </svg>
    <figcaption className="text-sm">○ Break-even at {cents(result.breakEvenRate)}/kWh · <span className="text-star">●</span> Selected rate at {cents(rate)}/kWh</figcaption>
  </figure>;
}

export function PennyExperiment() {
  const { base, trial, invalid } = readTrial(useMiningQuery());
  const { current, running, paused, payment, lost, avoided, difference, alternative, penny } = compare(base, trial);
  const { rates, prices } = grid(base);
  const cells = prices.map(price => rates.map(rate => computeMining(atPrice(base, rate, price).inputs).netProfitDay));
  const peak = Math.max(0.01, ...cells.flat().map(Math.abs));
  const machine = MINER_PRESETS.find(m => m.id === base.machine);
  const max = Math.max(0.1, Math.ceil(Math.max(base.inputs.electricityRate + 0.03, current.breakEvenRate * 1.25) * 100) / 100, trial.rate);
  const remaining = 24 - base.inputs.curtailedHours;
  const change = (values: Partial<Trial>) => replaceMiningQuery(pennyPath(base, { ...trial, ...values }));
  const step = (amount: number) => change({ rate: Math.min(1e12, Math.max(0, Number((trial.rate + amount).toPrecision(14)))) });
  return <div className="my-9 space-y-10 [overflow-wrap:anywhere]">
    {invalid && <p role="alert">Invalid scenario values. The affected settings have been reset.</p>}
    <section aria-labelledby="penny-heading" className="rounded-xl border border-border bg-surface p-4 sm:p-7">
      <p className="mb-2 text-sm text-muted">{base.inputs.quantity} × {machine?.name ?? "Custom miner"} · {number(current.hours, 4)} h/day · {number(current.kwhDay)} kWh/day</p>
      <h2 id="penny-heading" className={heading}>Move the rate by one penny</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2" role="status">
        <div><p className="text-sm text-muted">Daily operating result</p>
          <p data-result="daily" className="font-display text-4xl text-star">{dollars(current.netProfitDay)}</p></div>
        <div><p className="text-sm text-muted">Daily electricity bill</p>
          <p data-result="bill" className="font-display text-4xl">{dollars(current.powerCostDay)}</p></div>
      </div>
      <Curve result={current} rate={trial.rate} max={max} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button className={button} disabled={trial.rate <= 0} onClick={() => step(-0.01)}>−1¢</button>
        <strong className="tabular-nums">{cents(trial.rate)}/kWh</strong>
        <button className={button} disabled={trial.rate >= 1e12} onClick={() => step(0.01)}>+1¢</button>
      </div>
      <input className="h-11 w-full accent-star" aria-label="Electricity price in cents per kWh" type="range" step="any" min="0" max={Math.min(1e12,max)*100} value={trial.rate * 100} onChange={e => change({rate: Number((e.target.valueAsNumber / 100).toFixed(5))})} />
      <p className="leading-relaxed">Each additional 1¢/kWh costs this fleet <strong>{dollars(penny)} a day</strong>, or {dollars(penny * 365)} over 365 identical days. The extra cost comes from energy use, so changing the Bitcoin price leaves it unchanged.</p>
      <p className="mt-3 text-sm text-muted">Bitcoin at {dollars(trial.price)} · {base.inputs.poolFeePct}% pool fee · {base.inputs.overheadPct}% cooling share · {base.inputs.uptimePct}% uptime outside {base.inputs.curtailedHours} curtailed hours.</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button className={button} onClick={() => replaceMiningQuery(pennyPath(base))}>Reset comparison</button>
      <a className="mb-3 block text-accent-soft underline" href={labPath(base, trial)}>Use these inputs in the Mining Lab →</a>
        <a className="text-accent-soft underline" href={scenarioPath(running)}>Open selected rates in the calculator →</a>
      </div>
    </section>

    <section aria-labelledby="heatmap-heading">
      <h2 className={heading} id="heatmap-heading">What if Bitcoin moves too?</h2>
      <p className="my-3 text-sm leading-relaxed">Choose a cell to update the chart and curtailment comparison. Each cell shows the daily result in dollars. Positive values earn a surplus and negative values show a shortfall. The grid stays centered near the starting inputs.</p>
      <p className="mt-2 text-xs text-muted sm:hidden">Columns show cents per kWh. Cells show rounded US dollars. Select one for the exact result.</p>
      <div className="overflow-x-auto pb-2 [overflow-wrap:normal]">
        <table aria-label="Daily result by Bitcoin price and electricity rate" className="w-full border-separate border-spacing-0.5 whitespace-nowrap text-xs tabular-nums sm:border-spacing-1 sm:text-sm">
          <thead><tr><th className="sticky left-0 bg-background text-left" scope="col">BTC<span className="hidden sm:inline"> (USD)</span></th>{rates.map(rate => <th key={rate} scope="col">{cents(rate)}<span className="hidden sm:inline">/kWh</span></th>)}</tr></thead>
          <tbody>{prices.map((price, row) => <tr key={price}>
            <th scope="row" className="sticky left-0 bg-background pr-1 text-left">{number(price)}</th>
            {rates.map((rate, col) => {
              const value = cells[row][col];
              const intensity = 0.09 + Math.abs(value) / peak * 0.26;
              const color = Math.abs(value) < 0.005 ? "transparent" : value > 0 ? `rgb(16 185 129 / ${intensity})` : `rgb(239 68 68 / ${intensity})`;
              return <td key={rate}><button className="min-h-12 w-full min-w-11 rounded-md px-1 aria-pressed:ring-2 aria-pressed:ring-inset aria-pressed:ring-star sm:p-2"
                style={{ backgroundColor: color }}
                aria-label={dollars(price) + " per BTC at " + cents(rate) + " per kWh, " + dollars(value) + " per day"}
                aria-pressed={trial.rate === rate && trial.price === price} onClick={() => change({ price, rate })}>
                  <span className="sm:hidden">{Math.abs(value) < 1 && Math.abs(value) >= 0.005 ? (value < 0 ? "−<1" : "+<1") : number(value, 0)}</span>
                  <span className="hidden sm:inline">{dollars(value)}</span>
                </button></td>;
            })}
          </tr>)}</tbody>
        </table>
      </div>
      <p aria-live="polite" className="text-xs text-muted">Selected pair · {dollars(trial.price)} per BTC and {cents(trial.rate)}/kWh · {dollars(current.netProfitDay)} per day</p>
    </section>

    <section aria-labelledby="pause-heading" className="border-y border-border py-7">
      <h2 className={heading} id="pause-heading">What is an hour offline worth?</h2>
      <p className="mt-3 leading-relaxed">Compare the current schedule with an extra pause. Assume the same price throughout the day. Any credit is a hypothetical payment per megawatt-hour avoided, on top of the electricity savings.</p>
      <div className="my-5 grid gap-3 sm:grid-cols-2">
        <label className="text-sm">Extra pause · {number(trial.pause)} h
          <input className="block h-11 w-full accent-star" type="range" aria-label="Extra pause in hours" min={0} max={remaining} step="any" disabled={!remaining} value={trial.pause} onChange={e => change({pause:Math.min(remaining, Math.round(e.target.valueAsNumber * 4) / 4)})} />
        </label>
        <label className="text-sm">Optional credit · {dollars(trial.credit)}/MWh
          <input className="block h-11 w-full accent-star" type="range" aria-label="Credit per avoided MWh" min={0} max={200} value={trial.credit} onChange={e => change({credit:e.target.valueAsNumber})} />
        </label>
      </div>
      <dl className="divide-y divide-border text-sm tabular-nums">
        {[["Current daily result", current.netProfitDay],["Electricity saved", current.powerCostDay - paused.powerCostDay],
          ["Revenue forgone after pool fees", -lost],["Optional credit", payment],["Daily result with pause", alternative]].map(([label, amount]) =>
          <div key={label} className="flex flex-wrap justify-between gap-2 py-2"><dt>{label}</dt><dd>{dollars(Number(amount))}</dd></div>)}
      </dl>
      <p className="mt-4 rounded-lg bg-surface p-4 font-semibold" role="status" data-result="pause">
        {number(avoided, 3)} kWh avoided · {Math.abs(difference) < 0.005 ? "No change to the nearest cent" : dollars(Math.abs(difference)) + (difference > 0 ? " more" : " less") + " per day with the pause"}
      </p>
      <p className="mt-3 text-sm text-muted">The pause applies before uptime. No credit is assumed by default. This example does not establish eligibility for a demand response program. The calculator link above keeps the original schedule. Copy this page’s address to share the full comparison.</p>
    </section>
  </div>;
}
