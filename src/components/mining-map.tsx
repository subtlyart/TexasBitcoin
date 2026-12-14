"use client";
import { track } from "@vercel/analytics";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import {
  miningSites,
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
  historic: "#948c7e",
};

/** Status as of a given map year — sites pivot color the year the GPUs arrive. */
function statusAt(site: MiningSite, year: number): SiteStatus {
  if (site.status === "historic") return "historic";
  if (site.status === "announced") return "announced";
  // AI-native campuses never mined — they show their status from the start.
  if (site.aiNative) return site.status;
  if (site.pivotYear && year >= site.pivotYear) return site.status;
  return "mining";
}

type Filter = SiteStatus | "all" | "converted" | "native";

function sitesAt(year: number, filter: Filter) {
  return miningSites.filter(site => {
    if (site.yearOnline > year) return false;
    const status = statusAt(site, year);
    if (filter === "converted") return status === "ai" && !site.aiNative;
    if (filter === "native") return status === "ai" && site.aiNative;
    return filter === "all" || status === filter;
  });
}

function pinRadius(mw: number) {
  return 3 + Math.sqrt(mw) * 0.45;
}

export function MiningMap() {
  // Default to the present; the final scrubber year reveals announced sites.
  const [filter, setFilter] = useState<Filter>("all");
  const [year, setYear] = useState(Number(MAP_UPDATED.slice(0, 4)));
  const [playing, setPlaying] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>("riot-rockdale");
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

  const visible = sitesAt(year, filter);
  // MW labels mix developed, leased and proposed capacity. Only count sites.
  const counts = useMemo(() => Array.from({ length: YEAR_MAX - YEAR_MIN + 1 }, (_, i) => {
    const year = YEAR_MIN + i;
    return { year, count: sitesAt(year, filter).length };
  }), [filter]);
  const peak = Math.max(...counts.map(point => point.count));
  const selected = visible.find(site => site.id === selectedId) ?? visible[0];

  function togglePlay() {
    if (!playing && year >= YEAR_MAX) setYear(YEAR_MIN);
    setPlaying((p) => !p);
  }

  return (
    <figure className="rounded-2xl border border-border bg-surface p-4 sm:p-6">
      <label className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        Site status in {year}
        <select className="min-h-11 min-w-0 w-full rounded-lg border border-border bg-background px-3 py-2 sm:w-auto" value={filter}
          onChange={e => { setPlaying(false); setFilter(e.target.value as Filter); track("map_filter_change"); }}>
          <option value="all">All sites</option>
          <option value="converted">AI sites that mined Bitcoin</option>
          <option value="native">Purpose-built AI sites</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
        </select>
      </label>
      <p className="mb-4 text-xs text-muted">Pin size uses the latest reported MW, even in earlier years. A lease, a plan and a working mine measure different things. Read the capacity note for each site.</p>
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
          <span role="status" aria-live={playing ? "off" : "polite"} className="text-sm text-muted tabular-nums">
            {visible.length ? `${visible.length} ${visible.length === 1 ? "site" : "sites"}` : "No matches. Try another year or choose All sites."}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs text-muted">
          <span>Matching sites by year</span>
          <span>Peak count · {peak}</span>
        </div>
        <svg
          viewBox="0 0 700 48"
          preserveAspectRatio="none"
          role="img"
          aria-labelledby="capacity-curve-title"
          className="h-12 w-full"
        >
          <title id="capacity-curve-title">{`Matching sites through ${year}: ${visible.length}`}</title>
          {(() => {
            const W = 700;
            const H = 48;
            const PAD_T = 5;
            const sx = (yr: number) =>
              ((yr - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * W;
            const sy = (count: number) => PAD_T + (H - PAD_T) * (1 - count / Math.max(1, peak));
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
          const isSelected = selected?.id === site.id;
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

      {selected && (
        <label className="mt-4 block text-sm">
          Read a site record
          <select className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-background px-3"
            value={selected.id} onChange={event => { setPlaying(false); setSelectedId(event.target.value); }}>
            {visible.map(site => <option key={site.id} value={site.id}>{site.name}</option>)}
          </select>
        </label>
      )}
      {selected ? (
        <figcaption aria-label="Selected site" className="mt-4 rounded-xl border border-border bg-background p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-lg font-semibold">{selected.name}</p>
            <p className="text-xs text-muted-2">
              {selected.location} · Checked {selected.verified}
            </p>
          </div>
          <p className="mt-1 text-sm font-medium text-foreground">
            {selected.mwLabel} · {STATUS_LABELS[statusAt(selected, year)]}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{selected.story}</p>
          <p className="mt-2 text-sm">Sources {selected.sourceIds.map(n => (
            <a key={n} href={`#ms${n}`} className="mr-2 underline" aria-label={`Source ${n} for ${selected.name}`}>[{n}]</a>
          ))}</p>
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
        <figcaption className="mt-4 rounded-xl border border-border p-5">No site records for this selection.</figcaption>
      )}
    </figure>
  );
}
