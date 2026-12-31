"use client";

import { useSyncExternalStore } from "react";
import { InfrastructureBriefing, PrintSources } from "./infrastructure-briefing";
import { briefingPath, readFilters, unfiltered, type Filters } from "@/lib/delivery-calendar";
import { evidence, facilities, quarters, selectEntries, statuses } from "@/lib/delivery-calendar";

const link = "text-accent-soft underline underline-offset-4 hover:text-foreground";
const tone = {
  Scheduled: "border-star text-star",
  Delivered: "border-emerald-400 text-emerald-400",
  Revised: "border-sky-400 text-sky-300",
  "Awaiting confirmation": "border-accent text-accent-soft",
};

function subscribe(sync: () => void) {
  window.addEventListener("popstate", sync);
  window.addEventListener("briefingchange", sync);
  return () => {
    window.removeEventListener("popstate", sync);
    window.removeEventListener("briefingchange", sync);
  };
}

export function DeliveryCalendar() {
  const query = useSyncExternalStore(subscribe, () => location.search, () => "");
  const filters = readFilters(query);
  const { quarter, site, status } = filters;
  const entries = selectEntries(quarter, site, status);
  function update(change: Partial<Filters>) {
    const path = briefingPath({ ...filters, ...change }).split("#")[0];
    if (path === location.pathname + location.search && !location.hash) return;
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("briefingchange"));
  }
  return <section className="my-8" aria-labelledby="calendar">
    <div className="no-print">
    <h2 id="calendar" className="font-display text-2xl font-semibold">Explore by quarter</h2>
    <div className="my-4 grid gap-3 text-sm sm:grid-cols-2 [&_select]:mt-1 [&_select]:block [&_select]:min-h-11 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-border [&_select]:bg-surface [&_select]:px-2">
      <label>Project<select value={site} onChange={e => update({site: e.target.value})}>
        <option value="">All projects</option>
        {Object.entries(facilities).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select></label>
      <label>Status<select value={status} onChange={e => update({status: e.target.value})}>
        <option value="">All statuses</option>
        {statuses.map(s => <option key={s}>{s}</option>)}
      </select></label>
    </div>
    <div role="group" aria-label="Quarter" className="grid grid-cols-[auto_repeat(4,minmax(0,1fr))] items-center gap-1.5 sm:gap-2">
      {quarters.map((q, i) => {
        const count = selectEntries(q, site, status).length;
        return <div className="contents" key={q}>
          {i % 4 === 0 && <strong className="pr-1 text-sm tabular-nums">{q.slice(0, 4)}</strong>}
          <button aria-label={q} aria-pressed={quarter === q} onClick={() => update({quarter: quarter === q ? "" : q})}
            className="flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-md border border-border bg-surface text-xs aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-[#1a1206] sm:flex-row sm:gap-3">
            <span>{q.slice(-2)}</span><strong className="text-base tabular-nums">{count || "—"}</strong>
          </button>
        </div>;
      })}
    </div>
    <p className="mt-3 text-xs leading-relaxed text-muted">Counts show matching records. A window spanning two quarters appears in both. Select a quarter again to clear it. A dash means no matching record.</p>
    <div className="mt-4 flex items-center justify-between gap-3 border-y border-border py-1 text-sm">
      <p role="status">{entries.length} {entries.length === 1 ? "record" : "records"} · {quarter || "All quarters"}</p>
      <button className={"min-h-11 cursor-pointer " + link} onClick={() => update(unfiltered)}>Reset filters</button>
    </div>
    </div>
    <InfrastructureBriefing filters={filters} key={query} />
    {!entries.length && <p className="py-6">No records match these filters. Try another quarter or reset the filters.</p>}
    {entries.map(row => <article key={row.id} id={row.id} className="scroll-mt-24 border-b border-border py-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <a className={link} href={"/the-megawatt-gap#" + row.site}>{facilities[row.site]}</a>
        <span className={"border-l-2 pl-2 text-xs font-semibold " + tone[row.status]}>{row.status}</span>
      </div>
      <h3 className="my-3 font-display text-2xl font-semibold">{row.title}</h3>
      <dl className="grid gap-3 rounded-lg bg-surface p-4 text-sm sm:grid-cols-2 [&_dt]:mb-1 [&_dt]:text-xs [&_dt]:uppercase [&_dt]:tracking-wider [&_dt]:text-muted">
        <div><dt>{row.id === "corsicana-first" ? "Filing" : "Earlier forecast"}</dt><dd>{row.original}</dd></div>
        <div><dt>{row.id === "corsicana-first" ? "Same-day announcement" : row.status === "Delivered" ? "Reported delivery" : "Current window"}</dt><dd>{row.latest}</dd></div>
      </dl>
      <p className="my-3 leading-relaxed">{row.result}</p>
      <ul className="space-y-2 text-sm">{row.refs.map(key => <li key={key}><a className={link} href={evidence[key].url}>{evidence[key].label}</a></li>)}</ul>
    </article>)}
    <PrintSources filters={filters} />
  </section>;
}
