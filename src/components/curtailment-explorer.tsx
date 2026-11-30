"use client";

import { useState } from "react";
import {
  breakevenPerMwh,
  type GridConstant,
  type GridScenario,
} from "@/lib/grid-scenarios";

interface Props {
  scenarios: GridScenario[];
  fleet: GridConstant;
  share: GridConstant;
  eea: GridConstant;
  cap: GridConstant;
}

const n = (v: number) => Math.round(v).toLocaleString("en-US");

function eeaLevel(reserves: number, t: number[]): 0 | 1 | 2 | 3 {
  if (reserves < t[2]) return 3;
  if (reserves < t[1]) return 2;
  if (reserves < t[0]) return 1;
  return 0;
}

function Slider(p: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
  help: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <label htmlFor={p.id} className="font-medium text-foreground">
          {p.label}
        </label>
        <output htmlFor={p.id} className="tabular-nums text-accent-soft">
          {p.unit === "$" ? `$${n(p.value)}/MWh` : `${n(p.value)} ${p.unit}`}
        </output>
      </div>
      <input
        id={p.id}
        type="range"
        min={p.min}
        max={p.max}
        step={p.step}
        value={p.value}
        onChange={(e) => p.onChange(Number(e.target.value))}
        aria-describedby={`${p.id}-help`}
        className="mt-2 w-full accent-[var(--accent)]"
      />
      <p id={`${p.id}-help`} className="mt-1 text-xs text-muted-2">
        {p.help}
      </p>
    </div>
  );
}

/**
 * One decision, explained: does a flexible miner run, or hand power back to
 * the grid? Server-renders with the first preset; sliders are native range
 * inputs; the result panel has a fixed min-height so nothing shifts.
 */
export function CurtailmentExplorer({ scenarios, fleet, share, eea, cap }: Props) {
  const [s, setS] = useState(scenarios[0]);
  const [active, setActive] = useState<string | null>(scenarios[0].id);
  const set = (k: keyof GridScenario) => (v: number) => {
    setS((prev) => ({ ...prev, [k]: v }));
    setActive(null);
  };

  const fleetMw = fleet.value as number;
  const shed = share.value as number;
  const thresholds = eea.value as number[];
  const breakeven = breakevenPerMwh(s.hashprice, s.efficiency);
  const level = eeaLevel(s.reserves, thresholds);
  const priceSays = s.price > breakeven;
  const curtail = priceSays || level > 0;
  const mwBack = curtail ? fleetMw * shed : 0;
  const valuePerHour = mwBack * s.price;
  const preset = scenarios.find((x) => x.id === active);
  const link = "underline decoration-accent/30 underline-offset-2 hover:text-accent-soft";

  return (
    <figure className="rounded-2xl border border-border bg-surface p-5 sm:p-6" aria-label="ERCOT curtailment explorer">
      <div role="group" aria-label="Preset scenarios" className="flex flex-wrap gap-2">
        {scenarios.map((sc) => (
          <button
            key={sc.id}
            type="button"
            aria-pressed={active === sc.id}
            onClick={() => {
              setS(sc);
              setActive(sc.id);
            }}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              active === sc.id
                ? "border-accent bg-accent text-[#1a1206]"
                : "border-border bg-surface-2 text-muted hover:text-foreground"
            }`}
          >
            {sc.title}
          </button>
        ))}
      </div>
      <p className="mt-2 min-h-[2.5rem] text-xs leading-relaxed text-muted-2">
        {preset ? (
          <>
            {preset.summary}{" "}
            <a href={preset.source_url} target="_blank" rel="noopener noreferrer" className={link}>
              Based on: {preset.source_label}
            </a>
          </>
        ) : (
          "Custom settings."
        )}
      </p>

      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <Slider id="ce-price" label="Real-time power price" unit="$" value={s.price} min={0} max={9000} step={10} onChange={set("price")}
            help={`Today's offer cap is $${n(cap.value as number)}/MWh; during Uri it was $9,000.`} />
          <Slider id="ce-hash" label="Hashprice" unit="$/PH/day" value={s.hashprice} min={20} max={150} step={1} onChange={set("hashprice")}
            help="What one petahash a second earns in a day. Illustrative; it moves with Bitcoin's price and fees." />
          <Slider id="ce-eff" label="Machine efficiency" unit="J/TH" value={s.efficiency} min={12} max={40} step={1} onChange={set("efficiency")}
            help="Lower is newer and more efficient, and raises the price a miner can afford." />
          <Slider id="ce-res" label="Grid operating reserves" unit="MW" value={s.reserves} min={0} max={10000} step={100} onChange={set("reserves")}
            help={`ERCOT declares emergencies (EEA 1–3) below ${thresholds.map(n).join(" / ")} MW.`} />
        </div>

        <div className="min-h-[19rem] rounded-xl border border-border bg-background/40 p-4" aria-live="polite">
          <p className="text-xs uppercase tracking-[0.15em] text-muted-2">The miner&apos;s breakeven</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums">${n(breakeven)}/MWh</p>
          <p className="mt-0.5 text-xs text-muted-2">= hashprice ÷ (0.024 × J/TH)</p>

          <p className={`mt-4 text-lg font-semibold ${curtail ? "text-[#6f9e6a]" : "text-accent-soft"}`}>
            {curtail ? "Curtails: power goes back to the grid" : "Mines: power is cheap enough to use"}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {priceSays
              ? `Power at $${n(s.price)} costs more than the $${n(breakeven)} a megawatt-hour of mining earns, so switching off is simply the better trade; no grid order is needed.`
              : `Power at $${n(s.price)} is under the $${n(breakeven)} breakeven, so on price alone the machines keep running.`}
            {level > 0 &&
              ` Reserves are below ${n(thresholds[level - 1])} MW, so ERCOT is in Energy Emergency Alert ${level}: miners enrolled in emergency and demand-response services are paid to drop load on instruction, whatever the price.`}
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-xs text-muted-2">Returned to the grid</dt>
              <dd className="font-display text-xl font-semibold tabular-nums">{n(mwBack)} MW</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-2">Market value of that power</dt>
              <dd className="font-display text-xl font-semibold tabular-nums">${n(valuePerHour)}/hr</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs leading-relaxed text-muted-2">
            Assumes ~{n(fleetMw)} MW of mining load shedding {(shed * 100).toFixed(1)}%, as in December 2022. A miner
            on a fixed-price contract can be credited roughly this value for power it doesn&apos;t use; demand-response
            and ancillary-service programs pay separately for standing ready to cut.
          </p>
        </div>
      </div>

      <figcaption className="mt-5 border-t border-border pt-3 text-xs leading-relaxed text-muted-2">
        A teaching model, not a forecast or a trading tool. Sources:{" "}
        {[fleet, share, eea, cap].map((c, i) => (
          <span key={c.id}>
            {i > 0 && " · "}
            <a href={c.source_url} target="_blank" rel="noopener noreferrer" className={link}>
              {c.source_label}
            </a>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
