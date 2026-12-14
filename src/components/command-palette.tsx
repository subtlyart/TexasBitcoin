"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import type { SiteIndexEntry } from "@/lib/site-index";

const FILTERS: { label: string; test: (item: SiteIndexEntry) => boolean }[] = [
  { label: "All", test: () => true },
  { label: "Law & Reserve", test: (item) => item.wing === "Law & policy" || /reserve|law|bill/i.test(item.href) },
  { label: "Grid & Mining", test: (item) => item.wing === "The grid" || /mining|ercot/i.test(item.href) },
  { label: "Metro Hub", test: (item) => item.href.startsWith("/events") },
  { label: "Reference", test: (item) => item.wing === "Reference" || item.wing === "History & places" },
  { label: "Glossary", test: (item) => item.href.includes("glossary") },
  { label: "Español", test: (item) => item.href.startsWith("/es") },
];

// Short tag per result; Reference-type entries get the cooler tone.
function tagFor(item: SiteIndexEntry): { label: string; cool: boolean } {
  if (item.href.includes("glossary")) return { label: "Glossary", cool: true };
  if (item.href.startsWith("/events")) return { label: "Events", cool: false };
  const labels: Record<string, string> = {
    "Law & policy": "Law", "The grid": "Grid", Enforcement: "Cases", "History & places": "History",
    Institutions: "Office", "People — Legislature": "People", "People — office": "People",
    Reference: "Reference", "Builders & culture": "Culture", "Base layer & frontier": "Tech",
  };
  const label = labels[item.wing] ?? item.wing;
  return { label, cool: label === "Reference" || label === "History" };
}

function highlight(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-accent/25 text-foreground">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [wingFilter, setWingFilter] = useState("All");
  const [active, setActive] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  function openPalette() {
    setQuery("");
    setActive(0);
    setOpen(true);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setActive(0);
          }
          return !prev;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    function onOpen() {
      setQuery("");
      setActive(0);
      setOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("tx-open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("tx-open-search", onOpen);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const trigger = document.activeElement;
    dialog.showModal();
    inputRef.current?.focus();
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement) trigger.focus();
    };
  }, [open]);

  const [siteIndex, setSiteIndex] = useState<SiteIndexEntry[]>([]);
  const [indexError, setIndexError] = useState(false);
  useEffect(() => {
    if (!open || siteIndex.length) return;
    const controller = new AbortController();
    fetch("/search-index.json", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Search index unavailable");
        return res.json();
      })
      .then(setSiteIndex)
      .catch(() => { if (!controller.signal.aborted) setIndexError(true); });
    return () => controller.abort();
  }, [open, siteIndex.length]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filter = FILTERS.find((f) => f.label === wingFilter) ?? FILTERS[0];
    const pool = siteIndex.filter(filter.test);
    if (!q) return pool.slice(0, 14);
    const terms = q.split(/\s+/);
    return pool
      .filter((item) => {
        const hay = `${item.title} ${item.wing} ${item.keywords ?? ""}`.toLowerCase();
        return terms.every(term => hay.includes(term));
      })
      .slice(0, 14);
  }, [query, wingFilter, siteIndex]);

  useEffect(() => {
    if (open) dialogRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  }, [open, active, results]);

  function navigate(entry: SiteIndexEntry) {
    setOpen(false);
    if (entry.href === "/sources") window.location.assign(entry.href);
    else router.push(entry.href);
  }

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      navigate(results[active]);
    }
  }

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={openPalette}
        aria-keyshortcuts="Control+k Meta+k"
        title="Search pages (Cmd+K)"
        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-surface px-2 text-xs text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Index</span>
        <kbd className="hidden rounded border border-border px-1 font-mono text-[10px] text-muted-2 md:inline">
          ⌘K
        </kbd>
        <span className="sr-only">Search pages</span>
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          aria-label="Index"
          onCancel={() => setOpen(false)}
          className="fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none items-start justify-center overflow-y-auto bg-transparent px-4 pt-20 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-border px-3.5 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                ref={inputRef}
                aria-label="Search the index"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to a page, wing, bill, or institution…"
                className="min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-2 focus-visible:outline-accent"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="rounded p-1 text-muted hover:bg-surface-2 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex gap-1.5 overflow-x-auto border-b border-border px-3 py-2">
              {FILTERS.map((w) => (
                <button
                  key={w.label}
                  type="button"
                  onClick={() => {
                    setWingFilter(w.label);
                    setActive(0);
                  }}
                  className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-[11px] font-medium transition-colors ${
                    wingFilter === w.label
                      ? "bg-accent text-[#1a1206]"
                      : "bg-surface-2 text-muted hover:text-foreground"
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>

            <div className="max-h-80 overflow-y-auto p-1.5">
              {results.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted">
                  {siteIndex.length ? "No matching pages." : indexError ? "Search unavailable. Reopen the index to retry." : "Loading index…"}
                </p>
              ) : (
                results.map((item, idx) => {
                  const tag = tagFor(item);
                  const isActive = idx === active;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => navigate(item)}
                      onMouseEnter={() => setActive(idx)}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative grid w-full grid-cols-[4.75rem_1fr_auto] items-start gap-x-2.5 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isActive ? "bg-surface-2 text-foreground" : "text-muted hover:bg-surface-2/60 hover:text-foreground"
                      }`}
                    >
                      <span aria-hidden="true" className={`absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent ${isActive ? "opacity-100" : "opacity-0"}`} />
                      <span
                        className={`mt-0.5 truncate rounded-[5px] border px-1.5 py-0.5 text-center text-[10px] font-semibold uppercase tracking-wider ${
                          tag.cool ? "border-border bg-surface-2 text-muted" : "border-accent/30 bg-accent/10 text-accent-soft"
                        }`}
                      >
                        {tag.label}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-foreground">{highlight(item.title, query)}</span>
                        {item.description && (
                          <span className="mt-0.5 block truncate text-xs text-muted-2">{item.description}</span>
                        )}
                      </span>
                      <span aria-hidden="true" className={`self-center text-xs text-muted-2 ${isActive ? "opacity-100" : "opacity-0"}`}>↵</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
