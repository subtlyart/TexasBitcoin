"use client";

import { useState } from "react";
import { projects, delivery } from "@/lib/megawatt-gap";

const views = [
  { key: "contracted", label: "Contracted IT", note: "The IT capacity covered by each agreement. A powered land lease and a finished data hall put different obligations on the operator." },
  { key: "gross", label: "Gross power", note: "Power for the whole facility, including cooling and electrical systems. Only figures covering the same project scope are shown." },
  { key: "delivered", label: "Delivered IT", note: "Only IT capacity reported delivered counts here. A readiness notice alone leaves delivery unconfirmed." },
] as const;

export function MegawattTracker() {
  const [view, setView] = useState<(typeof views)[number]>(views[0]);
  return <section className="my-8 rounded-xl border border-star/60 bg-surface p-4 sm:p-7" aria-labelledby="tracker">
    <h2 id="tracker" className="font-display text-2xl font-semibold">What does the number cover?</h2>
    <div role="group" aria-label="Capacity measure" className="my-4 flex flex-wrap gap-2">
      {views.map(v => <button key={v.key} aria-pressed={v.key === view.key} onClick={() => setView(v)}
        className="min-h-11 cursor-pointer rounded-lg border border-border px-3 text-sm font-semibold aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-[#1a1206]">{v.label}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p className="max-w-2xl text-sm leading-relaxed text-muted">{view.note}</p>
      <div aria-hidden="true" className="mt-6 flex justify-between border-b border-border pb-1 text-xs tabular-nums text-muted"><span>0</span><span>500</span><span>1,000 MW</span></div>
      {projects.map(p => {
        const value = p[view.key];
        const gap = delivery(p);
        const note = view.key === "contracted" ? p.basis : view.key === "gross"
          ? (value === null ? "The 400 MW mining figure has a different scope." : p.scope)
          : gap ? gap.percent + "% delivered · " + gap.remaining + " MW in later phases"
          : p.ready !== null ? p.ready + " MW reported ready for service" : "Future powered pad handovers";
        return <div className="my-5" key={p.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <a href={"#" + p.id} className="font-semibold hover:underline">{p.name} ↓</a>
            <strong className="font-display text-xl tabular-nums">{value !== null ? value + " MW" : view.key === "gross" ? "No matching figure" : "Unconfirmed"}</strong>
          </div>
          {value !== null && <div aria-hidden="true" className="my-2 h-3 overflow-hidden rounded-sm bg-background">
            <div className={"h-full " + (view.key === "delivered" ? "bg-emerald-400" : view.key === "gross" ? "bg-star" : "bg-accent")} style={{ width: value / 10 + "%" }} />
          </div>}
          <p className="mt-1 text-sm text-muted">{note} {p.refs.map(n => <a key={n} className="inline-block px-1 text-accent-soft underline" href={"#evidence-" + n}>[{n}]</a>)}</p>
        </div>;
      })}
    </div>
    <p className="border-t border-border pt-4 text-xs leading-relaxed text-muted">Same scale in every view. Missing evidence leaves a blank, never a zero. These figures describe capacity, not measured electricity consumption.</p>
  </section>;
}
