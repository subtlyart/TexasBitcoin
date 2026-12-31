"use client";

import { useState } from "react";
import { transitions } from "@/lib/mine-transitions";

const lenses = [
  ["before", "Before"], ["after", "Data center"], ["fleet", "Mining equipment"],
] as const;

export function MineComparison() {
  const [focus, setFocus] = useState("all");
  const visible = transitions.filter(t => focus === "all" || focus === t.id);
  return <section aria-labelledby="compare-mines" className="my-10 border-y border-star/50 py-7">
    <h2 id="compare-mines" className="font-display text-3xl">Follow the machines</h2>
    <p className="mt-2 text-sm leading-relaxed">Compare the original mine, the data center project and the last documented use of the equipment. Choose a site for a closer look.</p>
    <div role="group" aria-label="Choose a mine" className="no-print my-5 flex flex-wrap gap-2">
      {[{id: "all", name: "Compare all"}, ...transitions].map(t =>
        <button key={t.id} aria-pressed={focus === t.id} onClick={() => setFocus(t.id)}
          className="min-h-11 rounded-lg border border-border px-3 text-sm aria-pressed:border-star aria-pressed:bg-star aria-pressed:text-black">{t.name}</button>)}
    </div>
    <div aria-live="polite" className={"grid gap-4 " + (focus === "all" ? "md:grid-cols-3" : "")}>
      {visible.map(t => <article key={t.id} data-mine={t.id} className="rounded-xl border border-border bg-surface p-5">
        <h3 className="font-display text-2xl">{t.name}</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-star">{t.outcome}</p>
        <ol className={"mt-4 grid gap-4 " + (focus === "all" ? "" : "md:grid-cols-3")}>
          {lenses.map(([key,label],i) => <li key={key} className="border-t border-border pt-3 text-sm leading-relaxed">
            <h4 className="mb-1 font-semibold text-accent-soft">{label}</h4>
            {t[key]} {t.refs[i].map(n => <a key={n} href={"#source-" + n} className="mr-1 text-accent-soft underline" aria-label={"Source " + n}>[{n}]</a>)}
          </li>)}
        </ol>
      </article>)}
    </div>
    <p className="mt-5 text-sm text-muted">EH/s measures quintillions of hash attempts per second. Deployed capacity describes what installed machines could do. An operating average measures what they actually did over a period. MW measures power.</p>
  </section>;
}
