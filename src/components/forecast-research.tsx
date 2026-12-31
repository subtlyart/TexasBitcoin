"use client";

import { useState } from "react";
import { comparisonPath, comparisonRows, highlights, type comparison } from "@/lib/forecast-changes";
import { csvDownload } from "@/lib/csv";
import { site } from "@/lib/site";

type View = ReturnType<typeof comparison>;

export function ForecastResearch({ view }: { view: View }) {
  const { name, operator, before, after, rows, notes, timeline } = view;
  const url = site.url + comparisonPath(after.date, operator);
  const citation = [site.name, "The Forecast Ledger", name, before.date + " to " + after.date,
    after.edition + " · Compiled " + after.compiled, url].join(". ");
  const [message, setMessage] = useState("");
  const [manual, setManual] = useState("");
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setManual("");
      setMessage(value === url ? "Link copied." : "Citation copied.");
    } catch {
      setManual(value);
      setMessage("Select the text below to copy it.");
    }
  }
  async function download() {
    const filename = ["forecast", operator || "all", before.date, after.date].join("-") + ".csv";
    const blob = await csvDownload(filename, comparisonRows(view, url)).blob();
    const anchor = document.createElement("a");
    anchor.download = filename;
    anchor.href = URL.createObjectURL(blob);
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 30000);
  }
  return <>
    <div className="hidden print:block"><p>{citation}</p></div>
    <div className="no-print mb-5">
      <div className="flex flex-wrap gap-2 text-sm [&_button]:min-h-11 [&_button]:rounded-lg [&_button]:border [&_button]:border-border [&_button]:px-3 [&_button:hover]:border-star">
        <button onClick={() => copy(url)}>Copy comparison link</button>
        <button onClick={() => copy(citation)}>Copy citation</button>
        <button onClick={download} disabled={!rows.length && !notes.length} className="disabled:opacity-50">Download CSV</button>
        <button onClick={() => window.print()}>Print comparison</button>
      </div>
      <p className="mt-2 text-sm" role="status">{message}</p>
      {manual && <textarea aria-label="Copy manually" readOnly onFocus={e => e.target.select()} className="w-full rounded-lg bg-surface p-3 text-sm" rows={4} value={manual} />}
    </div>
    {rows.length > 0 && <dl className="mb-4 grid grid-cols-2 gap-3 border-y border-border py-4 sm:grid-cols-4">
      {highlights(view).map(item => <div key={item.title} className="flex flex-col-reverse">
        <dt className="text-sm text-muted">{item.title}</dt>
        <dd className="font-display text-3xl text-star">{item.value}</dd>
      </div>)}
    </dl>}
    {!operator && <p className="mb-4 leading-relaxed">{after.summary}</p>}
    {timeline.length > 0 && <section aria-label="Operator timelines" className="mb-6">
      <h3 className="mb-3 font-display text-xl">Disclosures through {after.date}</h3>
      <div className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(230px,1fr))]">
        {timeline.map(group => <div key={group.key}>
          <h4 className="mb-2 font-semibold">{group.title}</h4>
          <ol className="ml-1 border-l border-star/50 text-sm">
            {group.points.map(point => <li key={point.date} className="relative pb-3 pl-4">
              <span aria-hidden="true" className="absolute -left-1 top-1.5 size-2 rounded-full bg-star" />
              <a className="text-accent-soft underline" href={"#edition-" + point.date}>{point.date}</a>
              {point.notes.map(n => <p key={n.source.url} className="mt-1">{n.text} <a className="text-accent-soft underline" href={n.source.url}>Source</a></p>)}
              {point.records.map(r => <p key={r.id} className="mt-1">{r.title} · {r.status === "Delivered" && "Delivered "}
                {r.id === "corsicana-first" ? r.original + " / " + r.latest : r.status === "Revised" ? r.original + " → " + r.latest : r.latest}</p>)}
            </li>)}
          </ol>
        </div>)}
      </div>
    </section>}
  </>;
}

export function ComparisonSources({ view }: { view: View }) {
  const sources = view.timeline.flatMap(g => g.points.flatMap(p => [
    ...p.notes.map(n => n.source), ...p.records.flatMap(r => r.sources),
  ]));
  if (!sources.length) return null;
  return <section aria-label="Comparison sources" className="hidden print:block">
    <h3>Sources</h3>
    {[...new Map(sources.map(s => [s.url, s])).values()].map(s =>
      <p key={s.url}>{s.label} · {s.url}</p>)}
  </section>;
}
