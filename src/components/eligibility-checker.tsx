"use client";

import { useState } from "react";
import type { LedgerAsset } from "@/lib/reserve-ledger";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const isoLabel = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};

function fmt(n: number) {
  return n >= 1e12 ? `$${+(n / 1e12).toFixed(2)}T` : `$${Math.round(n / 1e9)}B`;
}

/**
 * SB 21 eligibility readout: pick an asset (or enter a 24-month average) and
 * see it against the $500B floor. Server-renders the first asset, so the
 * readout is complete without JavaScript; the bar has a fixed height (no CLS).
 */
export function EligibilityChecker({
  assets,
  floor,
  windowMonths,
}: {
  assets: LedgerAsset[];
  floor: number;
  windowMonths: number;
}) {
  const [sel, setSel] = useState(0);
  const [custom, setCustom] = useState("");
  const customUsd = Number(custom) * 1e9;
  const usingCustom = custom.trim() !== "" && Number.isFinite(customUsd) && customUsd >= 0;
  const value = usingCustom ? customUsd : assets[sel].market_cap_usd;
  const passes = value >= floor;
  const scale = Math.max(floor * 2.2, value * 1.05);
  const pct = (n: number) => `${Math.min(100, (n / scale) * 100)}%`;

  return (
    <div>
      <div role="group" aria-label="Choose an asset" className="flex flex-wrap gap-2">
        {assets.map((a, i) => (
          <button
            key={a.name}
            type="button"
            aria-pressed={!usingCustom && sel === i}
            onClick={() => {
              setSel(i);
              setCustom("");
            }}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              !usingCustom && sel === i
                ? "border-accent bg-accent text-[#1a1206]"
                : "border-border bg-surface text-muted hover:text-foreground"
            }`}
          >
            {a.name}
          </button>
        ))}
        <label className="inline-flex items-center gap-1.5 text-xs text-muted">
          or a {windowMonths}-month average of $
          <input
            inputMode="decimal"
            value={custom}
            onChange={(e) => setCustom(e.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="350"
            aria-label={`Hypothetical ${windowMonths}-month average market cap, in billions of dollars`}
            className="w-16 rounded border border-border bg-background px-2 py-1 text-foreground"
          />
          B
        </label>
      </div>

      <div className="relative mt-5 h-7 rounded-full bg-surface-2" aria-hidden="true">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: pct(value), background: passes ? "#6f9e6a" : "#a0554b" }}
        />
        <div className="absolute inset-y-[-4px] w-0.5 bg-foreground" style={{ left: pct(floor) }} />
      </div>
      <div className="relative mt-1 h-4 text-[11px] text-muted-2" aria-hidden="true">
        <span className="absolute -translate-x-1/2" style={{ left: pct(floor) }}>
          $500B floor
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted" aria-live="polite">
        <strong className={passes ? "text-[var(--positive)]" : "text-[var(--negative)]"}>
          {passes ? "Clears the floor." : "Falls short."}
        </strong>{" "}
        {usingCustom ? (
          <>A {windowMonths}-month average of {fmt(value)} would {passes ? "" : "not "}qualify under SB 21.</>
        ) : (
          <>
            {assets[sel].name}: {fmt(value)} on {isoLabel(assets[sel].as_of)}. {assets[sel].summary}{" "}
            <a
              href={assets[sel].source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-soft underline decoration-accent/30 underline-offset-2"
            >
              {assets[sel].source_label}
            </a>
          </>
        )}
      </p>
    </div>
  );
}
