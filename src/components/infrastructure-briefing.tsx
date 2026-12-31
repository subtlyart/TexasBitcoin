"use client";

import { useState } from "react";
import { briefingLead, briefingPath, briefingRows, evidence, facilities, reviewDate, selectEntries, statuses, type Filters } from "@/lib/delivery-calendar";
import { csvDownload } from "@/lib/csv";
import { site } from "@/lib/site";

export function InfrastructureBriefing({ filters }: { filters: Filters }) {
  const [feedback, setFeedback] = useState("");
  const [manual, setManual] = useState(false);
  const { quarter, site: project, status } = filters;
  const entries = selectEntries(quarter, project, status);
  const url = site.url + briefingPath(filters);
  const name = facilities[project as keyof typeof facilities] ?? "All projects";

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setManual(false);
      setFeedback("Briefing link copied.");
    } catch {
      setManual(true);
      setFeedback("Select the link to copy it manually.");
    }
  }

  async function download() {
    if (!entries.length) return;
    const filename = "texas-ai-" + (quarter.replace(" ", "-") || "all-quarters") + "-" + reviewDate + ".csv";
    const blob = await csvDownload(filename, briefingRows(filters, url)).blob();
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(blob);
    anchor.download = filename;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 30000);
  }

  return <section id="briefing" aria-labelledby="briefing-title" className="mt-5 scroll-mt-24 rounded-xl border border-star/60 bg-surface p-4 sm:p-6">
    <p className="text-xs font-semibold uppercase tracking-widest text-star">TexasBitcoin · Review {reviewDate}</p>
    <h2 id="briefing-title" className="my-2 font-display text-2xl font-semibold">Texas AI Infrastructure Intelligence Briefing</h2>
    <p className="text-sm font-medium">{quarter || "All quarters"} · {name} · {status || "All statuses"}</p>
    {entries.length > 0 && <p className="mt-3 leading-relaxed">{briefingLead(entries)}</p>}
    {entries.length > 0 && <div className="my-4 divide-y divide-border">
      {statuses.map(label => {
        const group = entries.filter(row => row.status === label);
        if (!group.length) return null;
        return <div className="grid gap-2 py-3 text-sm sm:grid-cols-[12rem_1fr]" key={label}>
          <h3 className="font-semibold text-star">{label} · {group.length}</h3>
          <ul className="space-y-2">{group.map(row => <li key={row.id}>
            <a className="underline decoration-border underline-offset-4 hover:text-accent-soft" href={"#" + row.id}>{facilities[row.site]} · {row.title}</a>
            <span className="block text-muted">{row.id === "corsicana-first" ? row.original + " / " + row.latest :
              row.status === "Revised" ? row.original + " → " + row.latest : row.latest}</span>
          </li>)}</ul>
        </div>;
      })}
    </div>}
    <p className="hidden print:block">Source · {url}</p>
    <div className="no-print mt-3">
      <div className="flex flex-wrap gap-2 text-sm [&_button]:min-h-11 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:border-border [&_button]:px-3 [&_button:disabled]:cursor-default [&_button:disabled]:opacity-50">
        <button className="bg-accent font-semibold text-[#1a1206]" onClick={copy}>Copy briefing link</button>
        <button disabled={!entries.length} onClick={download}>Download CSV</button>
        <button disabled={!entries.length} onClick={() => window.print()}>Print briefing</button>
      </div>
      <p className="mt-3 text-xs text-muted">Links reopen these filters with the latest records. Save a CSV or print for a dated copy with sources. <a href="/forecast-ledger#edition-2026-12-31" className="text-accent-soft underline">Read the December edition</a> or <a href="/forecast-ledger" className="text-accent-soft underline">compare quarters</a>.</p>
      <p role="status" className="mt-1 text-sm">{feedback}</p>
      {manual && <a className="select-all text-sm underline [overflow-wrap:anywhere]" href={url}>{url}</a>}
    </div>
  </section>;
}

export function PrintSources({ filters }: { filters: Filters }) {
  const keys = [...new Set(selectEntries(filters.quarter, filters.site, filters.status).flatMap(row => row.refs))];
  return <section className="hidden print:block" aria-label="Briefing citations">
    <h2>Source documents</h2>
    {keys.map(key => <p key={key}><strong>{evidence[key].label}</strong><br />{evidence[key].url}</p>)}
  </section>;
}
