"use client";

import { useEffect, useState } from "react";
import { csvDownload } from "@/lib/csv";
import { site } from "@/lib/site";
import { MAP_UPDATED, miningSites, miningSources, STATUS_LABELS, type MiningSite } from "@/lib/mining-sites";
import { measures, milestones, selection, type Basis } from "@/lib/facility-comparison";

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
    milestones: milestones([record]).map(m => m.year + " " + m.label).join(" | "),
    notes: record.story, checked: record.verified, dataset_updated: MAP_UPDATED,
    source_urls: record.sourceIds.map(id => sources.get(id)!.url).join(" | "),
    citation: citation(record), comparison_url: url,
  })));
  const anchor = document.createElement("a");
  anchor.href = URL.createObjectURL(await response.blob());
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 30000);
}

export function FacilityComparison() {
  const [ids, setIds] = useState(defaults);
  const [message, setMessage] = useState("");
  const [manual, setManual] = useState("");
  useEffect(() => {
    function restore() {
      const chosen = selection(new URLSearchParams(location.search).get("compare") ?? "", miningSites);
      setIds(chosen.length ? chosen : defaults);
      setMessage("");
      setManual("");
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  const records = ids.map(id => miningSites.find(s => s.id === id)!);
  const url = site.url + path + "?compare=" + ids.join(",") + "#site-capacity";
  const citations = records.map(record => citation(record) + "\n" +
    record.sourceIds.map(id => sources.get(id)!.url).join("\n")).join("\n\n");

  function choose(slot: number, value: string) {
    const next = [...ids];
    if (value) next[slot] = value;
    else next.splice(slot, 1);
    setIds(next);
    setMessage("");
    setManual("");
    const location = new URL(window.location.href);
    location.searchParams.set("compare", next.join(","));
    location.hash = "site-capacity";
    window.history.replaceState(window.history.state, "", location);
  }

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setManual("");
      setMessage(label + " copied.");
    } catch {
      setManual(text);
      setMessage("Select the text below to copy it manually.");
    }
  }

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
      <h3 className="mt-7 font-display text-2xl font-semibold">Mining and AI timeline</h3>
      <p className="mb-3 text-sm text-muted">Map years mark site entries and evidence of a change in use. A transition can span several years.</p>
      <ol className="divide-y divide-border">
        {milestones(records).map(({ record, year, label }) => (
          <li key={record.id + label} className="grid grid-cols-[3rem_1fr] items-baseline gap-x-2 py-3 text-sm sm:grid-cols-[4rem_1fr_1.3fr]">
            <span className="font-semibold tabular-nums text-star">{year}</span>
            <a href={"#record-" + record.id} className="font-medium hover:underline">{record.name}</a>
            <span className="col-start-2 text-muted sm:col-start-3">{label} <Evidence record={record} /></span>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2 text-sm [&>button]:min-h-11 [&>button]:cursor-pointer [&>button]:rounded-lg [&>button]:border [&>button]:border-border [&>button]:px-3">
        <button className="bg-accent font-semibold text-[#1a1206] hover:bg-accent-soft" onClick={() => copy(url, "Comparison link")}>Copy comparison link</button>
        <button className="hover:text-accent-soft" onClick={() => copy(citations, "Citations")}>Copy citations</button>
        <button className="hover:text-accent-soft" onClick={() => download(records, url)}>Download CSV ↓</button>
      </div>
      <p role="status" className="text-sm">{message}</p>
      {manual && <p className="select-all whitespace-pre-wrap text-sm [overflow-wrap:anywhere]">{manual}</p>}
      <p className="mt-3 text-xs leading-relaxed text-muted">Links reopen the selection with the latest records. Save the CSV for this edition. <a className={link} href="#dataset-credit">Attribution and reuse</a></p>
    </section>
  );
}
