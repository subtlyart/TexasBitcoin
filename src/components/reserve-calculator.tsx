"use client";

import { useState } from "react";
import { estimatePosition, type ShareRange } from "@/lib/reserve-estimate";

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});
const percent = new Intl.NumberFormat("en-US", {
  style: "percent", signDisplay: "exceptZero", maximumFractionDigits: 1,
});

export function ReserveCalculator({ shares, close, date, cost }: {
  shares: ShareRange;
  close: number;
  date: string;
  cost: number;
}) {
  const [input, setInput] = useState(close.toFixed(2));
  const price = Number(input);
  const valid = /^\d{1,6}(?:\.\d{1,4})?$/.test(input) && price > 0;
  const estimate = valid ? estimatePosition(shares, price) : null;

  return (
    <section id="reserve-calculator" className="scroll-mt-28 rounded-xl border border-border bg-surface p-5">
      <h3 className="font-display text-2xl font-semibold">Reserve value calculator</h3>
      <p id="estimate-note" className="mt-2 text-sm text-muted">
        Try a hypothetical IBIT share price in dollars. This uses the purchase estimates above and assumes Texas kept all the shares. The published estimate stays unchanged.
      </p>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="text-sm font-medium">
          IBIT price per share (USD)
          <input type="text" inputMode="decimal" value={input} onChange={event => setInput(event.target.value)}
            aria-describedby="estimate-note estimate-output" aria-invalid={!valid}
            className="mt-1 block min-h-11 w-44 rounded-lg border border-border bg-background px-3 text-base tabular-nums focus-visible:outline-accent" />
        </label>
        <button type="button" onClick={() => setInput(close.toFixed(2))}
          className="min-h-11 text-sm text-accent-soft underline underline-offset-4">Use {date} close</button>
      </div>
      <output id="estimate-output" aria-live="polite" className="mt-5 block border-t border-border pt-4 tabular-nums">
        {estimate ? <>
          <span className="block text-sm text-muted">Illustrative value</span>
          <strong className="block font-display text-xl text-accent-soft sm:text-3xl">
            {dollars.format(estimate.low_usd)} to {dollars.format(estimate.high_usd)}
          </strong>
          <span className="text-sm">{percent.format(estimate.low_usd / cost - 1)} to {percent.format(estimate.high_usd / cost - 1)} versus reported cost</span>
        </> : "Enter a positive price below $1 million with up to four decimal places."}
      </output>
    </section>
  );
}
