"use client";

import { useEffect, useRef, useState } from "react";
import history from "../../public/history/changes-2026-12.json";
import { site } from "@/lib/site";

const link = "text-accent-soft underline underline-offset-4 hover:text-foreground";
const date = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function Value({ value }: { value: unknown }) {
  if (value == null) return <span className="italic text-muted">Field absent from this export</span>;
  if (Array.isArray(value)) return <ul className="space-y-2">{value.map(stage =>
    <li key={stage.id}><a href={stage.source_url} className={link}>{stage.title}</a> · {stage.state}</li>
  )}</ul>;
  if (typeof value === "object" && "source_url" in value && "title" in value) {
    return <a className={link} href={String(value.source_url)}>{String(value.title)}</a>;
  }
  const text = String(value);
  if (!text.startsWith("https://")) return <>{text}</>;
  return <ul>{text.split(" | ").map((url, i) =>
    <li key={url}><a className={link} href={url} title={url}>{i + 1}. {new URL(url).hostname}</a>
      <span className="block text-xs text-muted">{new URL(url).pathname}</span></li>
  )}</ul>;
}

function fieldKey(field: string) {
  return field.toLowerCase().replaceAll(" ", "-");
}

function Comparison({ dataset }: { dataset: typeof history[number] }) {
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");
  const categories = ["All", ...new Set(dataset.changes.map(change => change.category))];
  const changes = dataset.changes.filter(change => filter === "All" || change.category === filter);
  const dates = dataset.files.map(file => date.format(new Date(file.date)));
  const id = "history-" + dataset.id;

  const panel = useRef<HTMLElement>(null);
  const [fallback, setFallback] = useState("");

  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search);
      if (params.get("compare") !== dataset.id) return;
      const category = params.get("filter");
      setFilter(dataset.changes.find(c => c.category === category)?.category ?? "All");
      const expanded = new Set(params.getAll("field"));
      requestAnimationFrame(() => {
        panel.current?.querySelectorAll("details").forEach(row => {
          row.open = expanded.has(row.dataset.field ?? "");
        });
      });
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [dataset]);

  async function share() {
    const url = new URL("/research", site.url);
    url.hash = id;
    url.searchParams.set("compare", dataset.id);
    url.searchParams.set("filter", filter);
    panel.current?.querySelectorAll("details[open]").forEach(row => {
      url.searchParams.append("field", row.getAttribute("data-field")!);
    });
    try {
      await navigator.clipboard.writeText(url.href);
      setFallback("");
      setMessage("Comparison link copied.");
    } catch {
      setFallback(url.href);
      setMessage("Select the comparison link to copy it manually.");
    }
  }

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(label + " citation copied.");
    } catch {
      setMessage("Select the citation text to copy it manually.");
    }
  }

  return (
    <article ref={panel} id={id} className="mt-8 scroll-mt-24 border-t border-border pt-6">
      <h3 className="font-display text-2xl font-semibold">{dataset.title}</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-muted">{dataset.summary}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {dataset.files.map((file, i) => {
          const anchor = id + "-" + file.date;
          const citation = site.name + ". “" + dataset.title + ".” " + dates[i] +
            " edition. " + site.url + "/research#" + anchor + " · CC BY 4.0 (original compilation).";
          return (
            <section key={file.date} id={anchor} className="min-w-0 scroll-mt-24 rounded-xl border border-border bg-surface p-4 target:border-accent">
              <h4 className="font-display text-lg font-semibold"><a href={"#" + anchor}>{dates[i]}</a></h4>
              <p className="mt-2 select-all text-sm leading-relaxed text-muted [overflow-wrap:anywhere]">{citation}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 text-sm">
                <a href={file.path} download className={link}>Download {file.path.endsWith(".csv") ? "CSV" : "JSON"} ↓</a>
                <button type="button" className="min-h-11 cursor-pointer font-semibold text-accent-soft hover:underline"
                  onClick={() => copy(citation, dates[i])}>Copy citation</button>
              </div>
            </section>
          );
        })}
      </div>

      <div className="my-4 flex flex-wrap items-center gap-2" role="group" aria-label={"Filter changes for " + dataset.title}>
        {categories.map(category => (
          <button key={category} type="button" aria-pressed={filter === category} onClick={() => { setFilter(category); setFallback(""); setMessage(""); }}
            className="min-h-11 cursor-pointer rounded-lg border border-border px-3 text-sm aria-pressed:border-accent aria-pressed:bg-accent/10 aria-pressed:text-accent-soft">
            {category}
          </button>
        ))}
        <span aria-live="polite" className="text-sm text-muted">{changes.length} of {dataset.changes.length} fields</span>
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 text-sm">
        <button type="button" className={"min-h-11 cursor-pointer " + link} onClick={share}>Copy comparison link</button>
        <span role="status">{message}</span>
        {fallback && <span className="select-all [overflow-wrap:anywhere]">{fallback}</span>}
      </div>
      {changes.map(change => (
        <details data-field={fieldKey(change.field)} key={change.field} onToggle={() => { setFallback(""); setMessage(""); }} className="border-t border-border py-3">
          <summary className="cursor-pointer font-medium">{change.field}
            <span className="ml-3 text-xs font-normal text-muted">{change.category}</span>
          </summary>
          <div className="mt-3 grid gap-4 text-sm leading-relaxed sm:grid-cols-2">
            {[change.before, change.after].map((value, i) => (
              <div key={i} className="min-w-0 [overflow-wrap:anywhere]">
                <div className="mb-1 text-xs font-semibold text-accent-soft">{dates[i]}</div>
                <Value value={value} />
              </div>
            ))}
          </div>
        </details>
      ))}
    </article>
  );
}

export function EditionHistory() {
  return (
    <section id="history" className="scroll-mt-24 border-t border-border py-9">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-soft">December 2026 archives</p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">What changed between editions?</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Compare the annual report files with later snapshots. Dates identify editions. A newly documented field may describe an earlier event.
        {" "}<a href="https://creativecommons.org/licenses/by/4.0/" className={link}>CC BY 4.0</a> covers the original compilation only.
      </p>
      <a className={"mt-4 inline-block text-sm " + link} download href="/history/changes-2026-12.json">Download both comparisons (JSON) ↓</a>
      {history.map(dataset => <Comparison key={dataset.id} dataset={dataset} />)}
    </section>
  );
}
