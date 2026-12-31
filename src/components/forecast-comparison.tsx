"use client";

import { useState } from "react";
import { changes, type Edition } from "@/lib/forecast-changes";

export function ForecastComparison({ editions }: { editions: Edition[] }) {
  const [index, setIndex] = useState(editions.length - 1);
  const [operator, setOperator] = useState("");
  const before = editions[index - 1], after = editions[index];
  const operators = new Map(editions.flatMap(e => e.records.map(r => [r.site, r.operator] as const)));
  const rows = changes(before, after).filter(({row}) => !operator || row.site === operator);
  const notes = after.notes.filter(n => !operator || n.site === operator);
  return <section className="my-10" aria-labelledby="compare-title">
    <h2 className="font-display text-3xl" id="compare-title">What changed this quarter?</h2>
    <div className="my-5 flex flex-wrap gap-4">
      <label className="text-sm">Quarter ends
        <select className="mt-1 block rounded-lg border border-border bg-surface p-3" value={index} onChange={e => setIndex(Number(e.target.value))}>
          {editions.slice(1).map((e,i) => <option key={e.date} value={i+1}>{editions[i].date} → {e.date}</option>)}
        </select>
      </label>
      <label className="text-sm">Operator history
        <select className="mt-1 block rounded-lg border border-border bg-surface p-3" value={operator} onChange={e => setOperator(e.target.value)}>
          <option value="">All operators</option>
          {Array.from(operators, ([key,name]) => <option key={key} value={key}>{name}</option>)}
        </select>
      </label>
    </div>
    <p aria-live="polite" className="mb-3 text-sm text-muted">{rows.length} milestone{rows.length === 1 ? "" : "s"} · {after.date}. Missing coverage tells us nothing about progress on site.</p>
    {notes.map(n => <p key={n.site} className="mb-4 border-l-2 border-star pl-4">{n.text} <a className="text-accent-soft underline" href={n.source.url}>Source</a></p>)}
    {!rows.length && !notes.length && <p>No disclosures for this operator in the selected editions. Try a later quarter.</p>}
    {rows.map(({row,prior,label}) => {
      const conflict = label.includes("Conflicting");
      return <article data-forecast={row.id} key={row.id} className="mb-4 rounded-xl border border-border bg-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-star">{row.operator} · {label}</p>
        <h3 className="my-3 font-display text-xl">{row.title}</h3>
        <dl className="grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="text-muted">{conflict ? "Filing" : "Original target"}</dt><dd>{row.original}</dd></div>
          <div><dt className="text-muted">At {before.date}</dt><dd>{prior
            ? <a href={"#" + before.date + "-" + row.id} className="underline">{prior.latest}</a>
            : "Not individually covered"}</dd></div>
          <div><dt className="text-muted">{conflict ? "Same-day release" : row.status === "Delivered" ? "Confirmed handover" : "At " + after.date}</dt><dd>{row.latest}</dd></div>
        </dl>
        <p className="my-3 text-sm leading-relaxed">{row.result}</p>
        <a className="text-sm text-accent-soft underline" href={"#" + after.date + "-" + row.id}>View dated evidence →</a>
      </article>;
    })}
  </section>;
}
