"use client";

import { useState } from "react";
import { replaceMiningQuery, useMiningQuery } from "./use-mining-query";
import { MiningStatement } from "./mining-statement";
import { calculatorPath, readScenario, scenarioPath, type Scenario } from "@/lib/mining-scenario";
import {
  computeMining,
  MINER_PRESETS,
  NETWORK_AS_OF,
  TEXAS_RATES,
  type CalcInputs,
} from "@/lib/mining-calculator";

const usd = (n: number, dp = 2) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: dp, maximumFractionDigits: dp });

const num = (n: number, dp = 0) =>
  n.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });

interface FieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
  max?: number;
  whole?: boolean;
  suffix?: string;
  hint?: string;
}

function Field({ label, value, onChange, step = 1, min = 0, max = 1e12, whole = false, suffix, hint }: FieldProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const valid = (v: number) => v >= min && v <= max && (!whole || Number.isInteger(v));
  const invalid = draft !== null && (!draft || !valid(Number(draft)));
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted">{label}</span>
      <div className="mt-1 flex items-center rounded-lg border border-border bg-background focus-within:border-accent">
        <input
          type="number"
          inputMode="decimal"
          value={draft ?? value}
          max={max}
          aria-invalid={invalid}
          onBlur={() => setDraft(null)}
          min={min}
          step={min === 0.000001 ? "any" : step}
          onChange={e => {
            setDraft(e.target.value);
            if (valid(e.target.valueAsNumber)) onChange(e.target.valueAsNumber);
          }}
          className="min-w-0 w-full bg-transparent px-3 py-2 text-sm text-foreground outline-none"
        />
        {suffix && <span className="shrink-0 pr-3 text-xs text-muted-2">{suffix}</span>}
      </div>
      {invalid && <span className="block text-xs text-red-400">Use {whole ? "whole numbers" : "a value"} from {min} to {max}. Last valid value retained.</span>}
      {hint && <span className="mt-1 block text-[11px] leading-snug text-muted-2">{hint}</span>}
    </label>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "pos" | "neg" }) {
  const color = tone === "pos" ? "text-accent-soft" : tone === "neg" ? "text-red-400" : "text-foreground";
  return (
    <div className="min-w-0 rounded-lg border border-border bg-background p-3 [overflow-wrap:anywhere]">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-2">{label}</p>
      <p className={`mt-1 font-display text-xl font-semibold tabular-nums ${color}`}>{value}</p>
    </div>
  );
}

function update(scenario?: Scenario) {
  replaceMiningQuery(scenario ? scenarioPath(scenario) : calculatorPath + "#scenario");
}

export function MiningCalculator() {
  const query = useMiningQuery();
  const { machine, inputs, invalid } = readScenario(query);
  const preset = MINER_PRESETS.find(m => m.id === machine);
  function set(key: keyof CalcInputs, value: number) {
    update({ machine: key === "hashrateTh" || key === "watts" ? "custom" : machine,
      inputs: { ...inputs, [key]: value } });
  }
  function setNet(key: keyof CalcInputs["network"], value: number) {
    update({ machine, inputs: { ...inputs, network: { ...inputs.network, [key]: value } } });
  }
  function choosePreset(id: string) {
    const m = MINER_PRESETS.find(p => p.id === id);
    update({ machine: id, inputs: m ? { ...inputs, hashrateTh: m.hashrateTh, watts: m.watts, hardwareCostUsd: m.priceUsd } : inputs });
  }
  const r = computeMining(inputs);
  const profitable = r.netProfitDay >= 0;

  return (
    <section
      id="scenario" aria-label="Bitcoin mining profitability calculator"
      className="not-prose scroll-mt-24 rounded-2xl border border-accent/30 bg-surface p-5 sm:p-7"
    >
      <div className="no-print">
      {invalid && <p role="alert" className="mb-3 text-star">This scenario link is incomplete or out of range. Showing the default example.</p>}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl font-semibold tracking-tight">
          From Megawatts to Money
        </h2>
        <span className="text-[11px] text-muted-2">
          Baseline network figures as of {NETWORK_AS_OF} — edit any of them below.
        </span>
      </div>

      <p className="mt-2 text-sm">Units stay fixed when you edit the machine or cooling share here. <button className="text-accent-soft underline" onClick={() => update()}>Reset to one machine</button></p>
      <div className="mt-5 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        {/* ── Inputs ─────────────────────────────────────────── */}
        <div className="min-w-0 space-y-5">
          <div>
            <span className="text-xs font-medium text-muted">Machine</span>
            <select
              aria-label="Machine"
              value={machine}
              onChange={(e) => choosePreset(e.target.value)}
              className="mt-1 w-full min-w-0 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
            >
              {MINER_PRESETS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — {num(m.hashrateTh)} TH/s · {num(m.watts, Number.isInteger(m.watts) ? 0 : 1)} W · {m.efficiency} J/TH
                </option>
              ))}
              <option value="custom">Custom machine…</option>
            </select>
            {preset && <p className="mt-2 text-xs leading-relaxed text-muted">{preset.basis} <a className="text-accent-soft underline" href={preset.source}>Manufacturer specifications</a></p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Hashrate" min={0.000001} value={inputs.hashrateTh} onChange={(v) => { set("hashrateTh", v); }} step={1} suffix="TH/s" />
            <Field label="Power draw" min={0.000001} value={inputs.watts} onChange={(v) => { set("watts", v); }} step={0.5} suffix="W" />
          </div>

          <div>
            <Field
              label="Electricity rate"
              value={inputs.electricityRate}
              onChange={(v) => set("electricityRate", v)}
              step={0.005}
              suffix="$/kWh"
              hint="Power cost is the number that decides Texas mining."
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {TEXAS_RATES.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => set("electricityRate", p.rate)}
                  title={p.note}
                  className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                    Math.abs(inputs.electricityRate - p.rate) < 1e-9
                      ? "border-accent bg-accent/15 text-accent-soft"
                      : "border-border text-muted hover:border-accent/50"
                  }`}
                >
                  {p.label} · {num(p.rate * 100, 1)}¢
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Pool fee" max={100} value={inputs.poolFeePct} onChange={(v) => set("poolFeePct", v)} step={0.25} suffix="%" />
            <Field label="Uptime" max={100} hint="Outside curtailed hours." value={inputs.uptimePct} onChange={(v) => set("uptimePct", v)} step={1} suffix="%" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Cooling & support" value={inputs.overheadPct} max={99} onChange={v => set("overheadPct", v)} suffix="%" hint="Share of total site power." />
            <Field label="Curtailment" value={inputs.curtailedHours} max={24} step={0.5} onChange={v => set("curtailedHours", v)} suffix="h/day" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Hardware cost / unit" value={inputs.hardwareCostUsd} onChange={(v) => { set("hardwareCostUsd", v); }} step={50} suffix="$" hint="0 to skip payback." />
            <Field label="Units" whole max={1e9} value={inputs.quantity} onChange={(v) => set("quantity", v)} step={1} min={1} suffix="×" />
          </div>

          <details className="rounded-lg border border-border bg-background/60 p-3">
            <summary className="cursor-pointer text-xs font-medium text-muted">
              Network assumptions (edit to match the live chain)
            </summary>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Field label="BTC price" value={inputs.network.btcPrice} onChange={(v) => setNet("btcPrice", v)} step={100} suffix="$" />
              <Field label="Network hashrate" min={0.000001} value={inputs.network.networkHashrateEh} onChange={(v) => setNet("networkHashrateEh", v)} step={5} suffix="EH/s" />
              <Field label="Block subsidy" value={inputs.network.blockSubsidyBtc} onChange={(v) => setNet("blockSubsidyBtc", v)} step={0.0625} suffix="BTC" />
              <Field label="Blocks / day" value={inputs.network.blocksPerDay} onChange={(v) => setNet("blocksPerDay", v)} step={1} suffix="blk" />
            </div>
          </details>
        </div>

        {/* ── Results ────────────────────────────────────────── */}
        <div className="min-w-0 space-y-4">
          <div
            className={`rounded-xl border p-5 ${
              profitable ? "border-accent/40 bg-accent/[0.06]" : "border-red-500/40 bg-red-500/[0.06]"
            }`}
          >
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-2">Operating result</p>
            <p className={`mt-1 font-display text-3xl font-semibold tabular-nums [overflow-wrap:anywhere] ${profitable ? "text-accent-soft" : "text-red-400"}`}>
              {usd(r.netProfitDay)}<span className="text-base font-normal text-muted"> / day</span>
            </p>
            <p className="mt-1 text-xs text-muted">
              {r.grossRevenueDay ? num(r.marginPct, 1) + "%" : "—"} margin · {usd(r.profitPerWattDay, 4)} per watt / day
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Stat label="BTC mined / day" value={`₿ ${num(r.btcPerDay, 6)}`} />
            <Stat label="Gross revenue / day" value={usd(r.grossRevenueDay)} />
            <Stat label="Power cost / day" value={usd(r.powerCostDay)} tone="neg" />
            <Stat label="Pool fee / day" value={usd(r.poolFeeDay)} tone="neg" />
            <Stat
              label="Break-even power"
              value={r.kwhDay ? `${num(r.breakEvenRate * 100, 3)}¢ / kWh` : "—"}
              tone={inputs.electricityRate <= r.breakEvenRate ? "pos" : "neg"}
            />
            <Stat
              label="Hardware payback"
              value={r.paybackDays == null ? "—" : `${num(r.paybackDays, 0)} days`}
            />
          </div>

        </div>
      </div>
      </div>
      <MiningStatement scenario={{ machine, inputs }} result={r} />
    </section>
  );
}
