"use client";
import { track } from "@vercel/analytics";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import {
  miningSites,
  miningSources,
  MAP_UPDATED,
  siteLaw,
  STATUS_LABELS,
  YEAR_MAX,
  YEAR_MIN,
  type MiningSite,
  type SiteStatus,
} from "@/lib/mining-sites";

import { projectTexasPoint, TEXAS_BORDER_PATH } from "@/lib/texas-map-geometry";

// Reference cities, for orientation only.
const CITIES: { name: string; lat: number; lng: number }[] = [
  { name: "Austin", lat: 30.267, lng: -97.743 },
  { name: "Dallas", lat: 32.777, lng: -96.797 },
  { name: "Houston", lat: 29.76, lng: -95.36 },
  { name: "San Antonio", lat: 29.424, lng: -98.49 },
  { name: "El Paso", lat: 31.76, lng: -106.49 },
];

// --- Rendering ---------------------------------------------------------------
const STATUS_COLORS: Record<SiteStatus, string> = {
  mining: "#f7931a",
  hybrid: "#ffb454",
  ai: "#6fc7b4",
  announced: "#8b93c9", // periwinkle — planned, not yet built
  historic: "#756f63",
};

/** Status as of a given map year — a conversion can precede delivery. */
function statusAt(site: MiningSite, year: number): SiteStatus {
  if (site.status === "historic") return "historic";
  if (site.status === "announced") return "announced";
  // AI-native campuses never mined — they show their status from the start.
  if (site.aiNative) return site.status;
  if (site.id === "galaxy-helios" && year === 2025) return "hybrid";
  if (site.pivotYear && year >= site.pivotYear) return site.status;
  return "mining";
}

function pinRadius(mw: number) {
  return 3 + Math.sqrt(mw) * 0.45;
}

const defaultYear = Number(MAP_UPDATED.slice(0, 4));
const sources = new Map(miningSources.map(source => [source.id, source]));

function readView() {
  const url = new URL(window.location.href);
  const record = url.hash.startsWith("#record-") ? url.hash.slice(8) : null;
  const requested = record || url.searchParams.get("facility");
  const site = miningSites.find(s => s.id === requested);
  const input = Number(url.searchParams.get("year"));
  const year = !record && Number.isInteger(input) && input >= YEAR_MIN && input <= YEAR_MAX
    ? input : Math.max(defaultYear, site?.yearOnline ?? YEAR_MIN);
  const status = url.searchParams.get("status");
  const filter: SiteStatus | "all" = !record && status && Object.hasOwn(STATUS_LABELS, status)
    ? status as SiteStatus : "all";
  const selected = site?.id ?? (requested || url.searchParams.has("year") ? null : "riot-rockdale");
  return { year, filter, selected };
}

export function MiningMap() {
  const [initial] = useState(readView);
  const [filter, setFilter] = useState(initial.filter);
  const [year, setYear] = useState(initial.year);
  const [feedback, setFeedback] = useState({ url: "", message: "" });
  const [playing, setPlaying] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(initial.selected);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => {
      setYear((y) => {
        if (y >= YEAR_MAX) {
          setPlaying(false);
          return y;
        }
        return y + 1;
      });
    }, 1100);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing]);

  useEffect(() => {
    function restore() {
      if (!window.location.hash.startsWith("#record-") && window.location.hash !== "#interactive-map") return;
      const view = readView();
      setYear(view.year);
      setFilter(view.filter);
      setSelectedId(view.selected);
      setPlaying(false);
    }
    window.addEventListener("hashchange", restore);
    window.addEventListener("popstate", restore);
    return () => {
      window.removeEventListener("hashchange", restore);
      window.removeEventListener("popstate", restore);
    };
  }, []);

  const visible = useMemo(
    () => miningSites.filter((s) => s.yearOnline <= year && (filter === "all" || statusAt(s, year) === filter)),
    [year, filter]
  );

  // Marker sizes mix proposals, leases and operating figures. Only count records.
  const counts = useMemo(() => Array.from({ length: YEAR_MAX - YEAR_MIN + 1 }, (_, i) => {
    const year = YEAR_MIN + i;
    return { year, count: miningSites.filter(s => s.yearOnline <= year &&
      (filter === "all" || statusAt(s, year) === filter)).length };
  }), [filter]);
  const maxCount = Math.max(1, ...counts.map(p => p.count));
  const selected = visible.find(s => s.id === selectedId);
  const params = new URLSearchParams({ year: String(year), status: filter });
  if (selected) params.set("facility", selected.id);
  const shareUrl = window.location.origin + "/bitcoin-mining-map-texas?" + params + "#interactive-map";

  async function share() {
    setPlaying(false);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setFeedback({ url: shareUrl, message: "Map link copied." });
    } catch {
      setFeedback({ url: shareUrl, message: "Select and copy this map link." });
    }
  }

  function togglePlay() {
    if (!playing && year >= YEAR_MAX) setYear(YEAR_MIN);
    setPlaying((p) => !p);
  }

  return (
    <figure className="rounded-2xl border border-border bg-surface p-4 sm:p-6">
      <label className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        Site status in {year}
        <select className="w-full rounded-lg border border-border bg-background px-3 py-2 sm:w-auto" value={filter}
          onChange={e => { setPlaying(false); setFilter(e.target.value as SiteStatus | "all"); track("map_filter_change"); }}>
          <option value="all">All sites</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
        </select>
      </label>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <label className="flex min-w-0 flex-1 flex-col gap-1">
          Find a facility
          <select className="min-h-11 w-full min-w-0 rounded-lg border border-border bg-background px-2"
            value={selected?.id ?? ""} onChange={e => {
              const site = miningSites.find(s => s.id === e.target.value);
              setPlaying(false);
              setSelectedId(site?.id ?? null);
              if (site && !visible.includes(site)) {
                setYear(Math.max(year, site.yearOnline));
                setFilter("all");
              }
            }}>
            <option value="">Select a site</option>
            {miningSites.map(s => <option value={s.id} key={s.id}>{s.name}</option>)}
          </select>
        </label>
        <button type="button" className="min-h-11 self-end rounded-lg border border-border px-2 text-accent-soft hover:underline" onClick={share}>
          Copy map link
        </button>
      </div>
      <div role="status" className="text-sm [overflow-wrap:anywhere]">
        {feedback.url === shareUrl && <>{feedback.message} <span className="select-all">{shareUrl}</span></>}
      </div>
      <p className="mb-4 text-xs leading-relaxed text-muted">The timeline counts mapped sites, including proposals in their projected start year. Pin sizes use the latest capacity figures. Operating loads, leases and plans measure different things.</p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause the timeline" : "Play the timeline from 2019"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-[#1a1206] transition-colors hover:bg-accent-soft"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>
        <div className="flex min-w-40 flex-1 flex-col gap-1">
          <input
            type="range"
            min={YEAR_MIN}
            max={YEAR_MAX}
            step={1}
            value={year}
            onChange={(e) => {
              setPlaying(false);
              setYear(Number(e.target.value));
            }}
            aria-label="Map year"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-2 accent-[#f7931a]"
          />
          <div className="flex justify-between text-[10px] tabular-nums text-muted-2">
            <span>{YEAR_MIN}</span>
            <span>{YEAR_MAX}</span>
          </div>
        </div>
        <div className="flex items-baseline gap-3">
          <span className="font-display text-3xl font-semibold tabular-nums text-accent">
            {year}
          </span>
          <span className="text-xs text-muted-2 tabular-nums">
            {visible.length} site{visible.length === 1 ? "" : "s"} shown
          </span>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-1 text-xs text-muted">Sites matching the filter by map year</p>
        <svg
          viewBox="0 0 700 48"
          preserveAspectRatio="none"
          role="img"
          aria-labelledby="capacity-curve-title"
          className="h-12 w-full"
        >
          <title id="capacity-curve-title">{`Mapped sites in ${year}: ${visible.length}`}</title>
          {(() => {
            const W = 700;
            const H = 48;
            const PAD_T = 5;
            const sx = (yr: number) =>
              ((yr - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * W;
            const sy = (count: number) => PAD_T + (H - PAD_T) * (1 - count / maxCount);
            const line = (pts: { year: number; count: number }[]) =>
              pts
                .map(
                  (p, i) =>
                    `${i ? "L" : "M"}${sx(p.year).toFixed(1)} ${sy(p.count).toFixed(1)}`
                )
                .join(" ");
            const upto = counts.filter((p) => p.year <= year);
            const curr = upto[upto.length - 1];
            const area =
              `M${sx(YEAR_MIN).toFixed(1)} ${H} ` +
              upto
                .map((p) => `L${sx(p.year).toFixed(1)} ${sy(p.count).toFixed(1)}`)
                .join(" ") +
              ` L${sx(curr.year).toFixed(1)} ${H} Z`;
            return (
              <>
                {/* full curve, faint — the whole arc of the story */}
                <path
                  d={line(counts)}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1.5"
                />
                {/* filled growth up to the current year */}
                <path d={area} fill="var(--accent)" fillOpacity={0.14} />
                <path
                  d={line(upto)}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle
                  cx={sx(curr.year)}
                  cy={sy(curr.count)}
                  r="3"
                  fill="var(--accent)"
                />
              </>
            );
          })()}
        </svg>
      </div>

      {/* The map */}
      <svg
        viewBox="0 0 700 675"
        role="group"
        aria-label={`Map of Texas showing industrial Bitcoin mining and AI sites online or announced by ${year}`}
        width="700" height="675"
        className="site-map mt-4 h-auto w-full"
      >
        <path
          d={TEXAS_BORDER_PATH}
          fill="var(--surface-2)"
          stroke="var(--border)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {CITIES.map((c) => {
          const [x, y] = projectTexasPoint(c.lat, c.lng);
          // Keep edge-of-map labels (e.g. El Paso) from clipping on the viewBox.
          const anchor = x < 40 ? "start" : x > 660 ? "end" : "middle";
          return (
            <g key={c.name} aria-hidden="true">
              <circle cx={x} cy={y} r="2" fill="var(--muted-2)" />
              <text
                x={x}
                y={y + 14}
                textAnchor={anchor}
                fontSize="10"
                fill="var(--muted-2)"
              >
                {c.name}
              </text>
            </g>
          );
        })}

        {miningSites.map((site) => {
          const [x, y] = projectTexasPoint(site.lat, site.lng);
          const on = visible.includes(site);
          const st = statusAt(site, year);
          const color = STATUS_COLORS[st];
          const isAnnounced = st === "announced";
          const r = pinRadius(site.mw);
          const isSelected = selectedId === site.id;
          const isHovered = hoveredId === site.id;
          return (
            <g
              key={site.id}
              className="mining-pin"
              style={{
                opacity: on ? 1 : 0,
                transform: on ? "scale(1)" : "scale(0.2)",
                transformOrigin: `${x}px ${y}px`,
                pointerEvents: on ? "auto" : "none",
              }}
            >
              {isSelected && on && (
                <circle
                  className="mining-pin-halo"
                  cx={x}
                  cy={y}
                  r={r + 6}
                  fill="none"
                  stroke={color}
                  strokeWidth="1.5"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={r}
                fill={color}
                fillOpacity={isAnnounced ? (isHovered ? 0.24 : 0.14) : isHovered ? 0.42 : 0.28}
                stroke={color}
                strokeWidth={isHovered ? 2.5 : 1.5}
                strokeDasharray={isAnnounced ? "4 2.5" : undefined}
                tabIndex={on ? 0 : -1}
                role="button"
                aria-pressed={isSelected}
                aria-hidden={!on}
                aria-label={`${site.name}, ${site.mwLabel}, ${STATUS_LABELS[st]}, ${site.yearOnline}`}
                className="cursor-pointer outline-none transition-[stroke-width] hover:stroke-[3] focus-visible:stroke-[4]"
                onClick={() => setSelectedId(site.id)}
                onMouseEnter={() => setHoveredId(site.id)}
                onMouseLeave={() => setHoveredId((h) => (h === site.id ? null : h))}
                onFocus={() => { setHoveredId(site.id); setSelectedId(site.id); }}
                onBlur={() => setHoveredId((h) => (h === site.id ? null : h))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(site.id);
                  }
                }}
              />
              <circle cx={x} cy={y} r="2.2" fill={color} pointerEvents="none" />
              {isSelected && on && !isHovered && (
                <text
                  x={x}
                  y={y - r - 6}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--foreground)"
                  pointerEvents="none"
                >
                  {site.name}
                </text>
              )}
            </g>
          );
        })}

        {/* Hover / focus preview — floats above the pointed-at pin */}
        {(() => {
          const site = miningSites.find((s) => s.id === hoveredId);
          if (!site || !visible.includes(site)) return null;
          const [x, y] = projectTexasPoint(site.lat, site.lng);
          const r = pinRadius(site.mw);
          const st = statusAt(site, year);
          const color = STATUS_COLORS[st];
          const name = site.name;
          const sub = `${site.mwLabel} · ${STATUS_LABELS[st]}`;
          const w = Math.max(name.length * 6.3, sub.length * 5.3) + 20;
          const h = 34;
          const bx = Math.max(4, Math.min(x - w / 2, 700 - w - 4));
          const above = y - r - 10 - h;
          const by = above < 2 ? y + r + 10 : above;
          return (
            <g pointerEvents="none" className="hidden sm:block">
              <rect
                x={bx}
                y={by}
                width={w}
                height={h}
                rx={6}
                fill="var(--background)"
                stroke={color}
                strokeOpacity={0.55}
              />
              <text x={bx + 10} y={by + 15} fontSize="11" fontWeight="600" fill="var(--foreground)">
                {name}
              </text>
              <text x={bx + 10} y={by + 28} fontSize="10" fill={color}>
                {sub}
              </text>
            </g>
          );
        })()}
      </svg>

      {/* Legend */}
      <div className="mt-2 border-t border-border pt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
        {(Object.keys(STATUS_LABELS) as SiteStatus[]).map((s) => (
          <span key={s} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ border: `2px ${s === "announced" ? "dashed" : "solid"} ${STATUS_COLORS[s]}`, background: s === "announced" ? "transparent" : STATUS_COLORS[s] }}
            />
            {STATUS_LABELS[s]}
          </span>
        ))}
        <span className="text-muted-2">Larger pins indicate greater capacity</span>
      </div>

      {/* Selected site card */}
      {selected ? (
        <figcaption aria-label="Selected site" className="mt-4 rounded-xl border border-border bg-background p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-lg font-semibold">{selected.name}</p>
            <p className="text-xs text-muted-2">
              {selected.location} · Checked {selected.verified}
            </p>
          </div>
          <p className="mt-1 text-sm font-medium text-foreground">
            {year} map · {STATUS_LABELS[statusAt(selected, year)]}
          </p>
          <p className="mt-2 text-sm">
            Latest capacity label · {selected.mwLabel}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{selected.story}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 text-sm text-accent-soft underline underline-offset-4">
            <a className="inline-flex min-h-11 items-center" href={"#record-" + selected.id}>Full site record</a>
            <a className="inline-flex min-h-11 items-center" href={"?compare=" + selected.id + "#site-capacity"}>Compare this site</a>
            {selected.id === "cipher-barber-lake" &&
              <a className="inline-flex min-h-11 items-center" href="/research?compare=mining&filter=Operations&field=capacity-context&field=operator-update#history-mining">Compare December 2026 updates</a>}
          </div>
          <details className="border-t border-border text-sm">
            <summary className="cursor-pointer py-3">Supporting documents ({selected.sourceIds.length})</summary>
            <ul className="space-y-2 pb-3">
              {selected.sourceIds.map(n => {
                const source = sources.get(n)!;
                return <li key={n}><a className="underline underline-offset-4" href={source.url}>[{n}] {source.label}</a></li>;
              })}
            </ul>
          </details>
          {siteLaw[selected.id] && (
            <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted">
              <span className="font-medium text-foreground">{siteLaw[selected.id].rule}.</span>{" "}
              {siteLaw[selected.id].note}{" "}
              <Link href={siteLaw[selected.id].href} className="font-medium text-accent-soft underline decoration-accent/40 underline-offset-2 hover:decoration-accent">
                The rule, explained
              </Link>
            </p>
          )}
        </figcaption>
      ) : (
        <figcaption className="mt-4 rounded-xl border border-border p-5">Select a visible site to read its capacity and sources.</figcaption>
      )}
    </figure>
  );
}
