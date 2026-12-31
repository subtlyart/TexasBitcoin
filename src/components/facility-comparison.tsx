"use client";

import { useEffect, useState } from "react";
import { csvDownload } from "@/lib/csv";
import { site } from "@/lib/site";
import { MAP_UPDATED, miningSites, miningSources, STATUS_LABELS, type MiningSite } from "@/lib/mining-sites";
import { MILESTONES_UPDATED, measures, milestones, stages, selection, type Basis } from "@/lib/facility-comparison";

const path = "/bitcoin-mining-map-texas";
const defaults = ["riot-rockdale", "bitdeer-rockdale", "riot-corsicana"];
const sources = new Map(miningSources.map(s => [s.id, s]));
const link = "text-accent-soft underline underline-offset-4 hover:text-foreground";
const accents: Record<Basis, string> = {
  Online: "border-emerald-500", Ready: "border-teal-500", Delivered: "border-teal-500",
  Developed: "border-star", Contracted: "border-sky-500", Construction: "border-accent",
  Proposed: "border-dashed border-accent", Site: "border-muted", Historical: "border-dotted border-muted",
  Gross: "border-star",
};

function Evidence({ record }: { record: MiningSite }) {
  return <span className="inline-flex flex-wrap gap-2">
    {record.sourceIds.map(id => {
      const source = sources.get(id)!;
      return <a key={id} className={link} href={source.url} title={source.label}
        aria-label={record.name + " · " + source.label}>[{id}]</a>;
    })}
  </span>;
}

function citation(record: MiningSite) {
  return site.name + ". “" + record.name + ".” Texas Bitcoin Mining Map. Checked " +
    record.verified + ". " + site.url + path + "#record-" + record.id;
}

async function download(records: MiningSite[], url: string) {
  const filename = "texas-facilities-" + MAP_UPDATED + ".csv";
  const response = csvDownload(filename, records.map(record => ({
    facility: record.name, operator: record.operator, location: record.location,
    status: STATUS_LABELS[record.status], capacity_context: record.mwLabel,
    measurement_types: measures(record).map(m => m.kind).join(" | "),
    milestones: milestones([record]).map(m => m.date + " " + m.stage + " · " + m.label + " " + sources.get(m.sourceId)!.url).join(" | "),
    notes: record.story, checked: record.verified, dataset_updated: MAP_UPDATED,
    source_urls: record.sourceIds.map(id => sources.get(id)!.url).join(" | "),
    citation: citation(record), comparison_url: url,
  })));
  await save(filename, response);
}

async function save(filename: string, response: Response) {
  const anchor = document.createElement("a");
  anchor.href = URL.createObjectURL(await response.blob());
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 30000);
}

const years = [...new Set(milestones(miningSites).map(m => m.date.slice(0, 4)))];
const initial = { scope: "", eventYear: "", stage: "" };

function timelineLink(ids: string[], filters: typeof initial) {
  const url = new URL(path, site.url);
  url.searchParams.set("compare", ids.join(","));
  for (const [key, value] of Object.entries(filters)) {
    if (value) url.searchParams.set(key, value);
  }
  return url.href + "#conversion-timeline";
}

export function FacilityComparison() {
  const [filters, setFilters] = useState(initial);
  const [ids, setIds] = useState(defaults);
  const [timelineCopy, setTimelineCopy] = useState(false);
  const [message, setMessage] = useState("");
  const [manual, setManual] = useState("");
  useEffect(() => {
    function restore() {
      const chosen = selection(new URLSearchParams(location.search).get("compare") ?? "", miningSites);
      const params = new URLSearchParams(location.search);
      setFilters({
        scope: params.get("scope") === "all" ? "all" : "",
        stage: stages.find(s => s === params.get("stage")) ?? "",
        eventYear: years.find(y => y === params.get("eventYear")) ?? "",
      });
      setIds(chosen.length ? chosen : defaults);
      setMessage("");
      setManual("");
    }
    restore();
    // A one-site link removes two cards above the anchor on narrow screens.
    // Align after hydration and font loading, once the selected cards have settled.
    let active = true;
    if (location.hash === "#conversion-timeline") {
      void document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        if (active && location.hash === "#conversion-timeline") {
          document.getElementById("conversion-timeline")?.scrollIntoView({ behavior: "instant" });
        }
      })));
    }
    window.addEventListener("popstate", restore);
    return () => {
      active = false;
      window.removeEventListener("popstate", restore);
    };
  }, []);

  const records = ids.map(id => miningSites.find(s => s.id === id)!);
  const url = site.url + path + "?compare=" + ids.join(",") + "#site-capacity";
  const citations = records.map(record => citation(record) + "\n" +
    record.sourceIds.map(id => sources.get(id)!.url).join("\n")).join("\n\n");

  const events = milestones(filters.scope ? miningSites : records).filter(m =>
    m.date.startsWith(filters.eventYear) && (!filters.stage || filters.stage === m.stage));
  const timelineUrl = timelineLink(ids, filters);

  function filter(change: Partial<typeof initial>) {
    const next = { ...filters, ...change };
    setFilters(next);
    setMessage("");
    setManual("");
    const url = new URL(timelineLink(ids, next));
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }

  function choose(slot: number, value: string) {
    const next = [...ids];
    if (value) next[slot] = value;
    else next.splice(slot, 1);
    setIds(next);
    setFilters(initial);
    setMessage("");
    setManual("");
    const location = new URL(window.location.href);
    for (const key of Object.keys(initial)) location.searchParams.delete(key);
    location.searchParams.set("compare", next.join(","));
    location.hash = "site-capacity";
    window.history.replaceState(window.history.state, "", location);
  }

  async function copy(text: string, label: string) {
    setTimelineCopy(label === "Timeline link");
    try {
      await navigator.clipboard.writeText(text);
      setManual("");
      setMessage(label + " copied.");
    } catch {
      setManual(text);
      setMessage("Select the text below to copy it manually.");
    }
  }

  const feedback = <><p role="status" className="text-sm">{message}</p>
        {manual && <p className="select-all whitespace-pre-wrap text-sm [overflow-wrap:anywhere]">{manual}</p>}</>;

  return (
    <section id="site-capacity" aria-labelledby="comparison-heading" className="my-10 scroll-mt-24 border-y border-star/60 py-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-star">Facility comparison · {MAP_UPDATED}</p>
      <h2 id="comparison-heading" className="mt-2 font-display text-3xl font-semibold">What do the megawatts measure?</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Choose up to three sites. A lease can cover future delivery, and a site rating can include the same equipment.
        Keep the figures separate. None measures real-time grid demand.
      </p>
      <div className="my-5 grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map(slot => (
          <label key={slot} className="min-w-0 text-sm font-medium">
            Facility {slot + 1}
            <select className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-surface px-2"
              value={ids[slot] ?? ""} disabled={slot > ids.length} onChange={e => choose(slot, e.target.value)}>
              <option value="" disabled={ids.length === 1 && slot === 0}>{ids[slot] ? "Remove site" : "Add a site"}</option>
              {miningSites.map(s => <option key={s.id} value={s.id} disabled={ids.includes(s.id) && ids[slot] !== s.id}>{s.name}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className={"grid gap-3 " + (ids.length === 3 ? "md:grid-cols-3" : ids.length === 2 ? "sm:grid-cols-2" : "")}>
        {records.map(record => (
          <article key={record.id} className="min-w-0 rounded-xl border border-border bg-surface p-4">
            <h3 className="font-display text-xl font-semibold"><a className="hover:underline" href={"#record-" + record.id}>{record.name}</a></h3>
            <p className="text-sm text-muted">{record.operator} · {record.location}</p>
            <p className="mt-2 text-sm font-medium">{STATUS_LABELS[record.status]}</p>
            <dl className="my-4 space-y-3">
              {measures(record).map(({ kind, label }) => (
                <div key={label} className={"border-l-4 pl-3 " + accents[kind]}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{kind}</dt>
                  <dd className="mt-1 font-display text-xl leading-tight tabular-nums">{label}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-muted">Checked {record.verified}</p>
            <details className="mt-2 border-t border-border text-sm leading-relaxed">
              <summary className="cursor-pointer py-3 text-accent-soft">Context and sources</summary>
              <p>{record.story}</p>
              <Evidence record={record} />
            </details>
          </article>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-sm [&>button]:min-h-11 [&>button]:cursor-pointer [&>button]:rounded-lg [&>button]:border [&>button]:border-border [&>button]:px-3">
        <button className="bg-accent font-semibold text-[#1a1206] hover:bg-accent-soft" onClick={() => copy(url, "Comparison link")}>Copy comparison link</button>
        <button className="hover:text-accent-soft" onClick={() => copy(citations, "Citations")}>Copy citations</button>
        <button className="hover:text-accent-soft" onClick={() => download(records, url)}>Download CSV ↓</button>
      </div>
      {!timelineCopy && feedback}
      <p className="mt-3 text-xs leading-relaxed text-muted">Links reopen the selection with the latest records. Save the CSV for this edition. <a className={link} href="#dataset-credit">Attribution and reuse</a></p>
      <section id="conversion-timeline" className="mt-8 scroll-mt-24 border-t border-border pt-6" aria-labelledby="history-title">
        <h3 id="history-title" className="font-display text-2xl font-semibold">Bitcoin mining and AI timeline</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">Follow a mine from the first announcement to delivery, or compare it with a purpose-built campus. Dates mark events or reports at the precision available. A lease can cover future phases. Repeated figures can describe the same capacity.</p>
        <a className={"mt-2 inline-block text-sm " + link} href="/mining-ai-milestones">Full dataset, permanent event links and archived editions →</a>
        <p className="mt-2 text-sm"><a className={link} href="/texas-ai-delivery-calendar">Quarterly AI delivery calendar →</a></p>
        <p className="mt-2 text-sm"><a className={link} href="/the-megawatt-gap">The Megawatt Gap · Track delivery at Helios, Corsicana and Barber Lake</a></p>
        <div className="my-4 grid gap-3 text-sm sm:grid-cols-3 [&_select]:mt-1 [&_select]:block [&_select]:min-h-11 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-border [&_select]:bg-surface [&_select]:px-2">
          <label>Timeline sites
            <select value={filters.scope} onChange={e => filter({ scope: e.target.value })}>
              <option value="">Selected facilities</option><option value="all">All {miningSites.length} sites</option>
            </select>
          </label>
          <label>Milestone year
            <select value={filters.eventYear} onChange={e => filter({ eventYear: e.target.value })}>
              <option value="">All years</option>
              {years.map(year => <option key={year}>{year}</option>)}
            </select>
          </label>
          <label>Milestone stage
            <select value={filters.stage} onChange={e => filter({ stage: e.target.value })}>
              <option value="">All stages</option>
              {stages.map(stage => <option key={stage}>{stage}</option>)}
            </select>
          </label>
        </div>
        <p aria-live="polite" className="text-sm text-muted">{events.length} {events.length === 1 ? "milestone" : "milestones"} · {filters.scope ? "All sites" : "Selected facilities"} · <button className={link} onClick={() => filter(initial)}>Reset timeline</button></p>
        {!events.length && <p className="py-4">No matching milestones. Try another year or stage.</p>}
        <ol className="divide-y divide-border">
          {events.map(({ id, record, date, stage, label, sourceId }) => (
            <li key={id} className="grid gap-1 py-4 text-sm sm:grid-cols-[7rem_1fr_2fr] sm:gap-4">
              <span className="font-semibold tabular-nums text-star">{date}</span>
              <a href={"#record-" + record.id} className="font-medium hover:underline">{record.name}</a>
              <div><strong className="mr-2 text-xs uppercase tracking-wide">{stage}</strong>{label}
                <a href={sources.get(sourceId)!.url} className={"mt-1 block text-xs " + link}>[{sourceId}] {sources.get(sourceId)!.label}</a>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-4 text-sm [&>button]:min-h-11">
          <button className={link} onClick={() => copy(timelineUrl, "Timeline link")}>Copy timeline link</button>
          <button disabled={!events.length} className={link + " disabled:opacity-50"} onClick={() => {
            const filename = "texas-milestones-" + MILESTONES_UPDATED + ".csv";
            void save(filename, csvDownload(filename, events.map(m => ({
              id: m.id, event_url: site.url + "/mining-ai-milestones#" + m.id, date: m.date, facility: m.record.name, stage: m.stage, milestone: m.label,
              source: sources.get(m.sourceId)!.label, source_url: sources.get(m.sourceId)!.url,
              dataset_updated: MILESTONES_UPDATED, timeline_url: timelineUrl,
            }))));
          }}>Download milestones CSV</button>
        </div>
        {timelineCopy && feedback}
      </section>
    </section>
  );
}
