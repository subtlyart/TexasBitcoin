import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { miningSites } from "@/lib/mining-sites";
import { projectTexasPoint, TEXAS_BORDER_PATH } from "@/lib/texas-map-geometry";

const labels = [
  { id: "cipher-odessa", name: "Odessa", dx: 24, dy: 40 },
  { id: "mara-granbury", name: "Granbury", dx: 25, dy: -25 },
  { id: "riot-corsicana", name: "Corsicana", dx: -26, dy: 5 },
  { id: "riot-rockdale", name: "Rockdale", dx: 26, dy: 14 },
];

export function HomepageMiningMap() {
  return (
    <figure className="mx-auto w-full max-w-md rounded-xl border border-border bg-surface p-3 sm:p-4 lg:max-w-none">
      <svg
        viewBox="-18 -8 735 686"
        width={735}
        height={686}
        className="mx-auto block h-auto w-full max-w-[23rem]"
        role="img"
        aria-labelledby="home-mining-map-title"
        aria-describedby="home-mining-map-desc"
      >
        <title id="home-mining-map-title">Selected Texas Bitcoin mining locations</title>
        <desc id="home-mining-map-desc">
          Four marked locations on an outline of Texas: Odessa in the west,
          Granbury and Corsicana in north-central Texas, and Rockdale farther south.
          Markers show location only.
        </desc>
        <path
          d={TEXAS_BORDER_PATH}
          fill="var(--surface-2)"
          stroke="var(--muted-2)"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <g aria-hidden="true" fontSize={36} fontWeight={600}>
          {labels.map(({ id, name, dx, dy }) => {
            const site = miningSites.find((entry) => entry.id === id);
            if (!site) return null;
            const [x, y] = projectTexasPoint(site.lat, site.lng);
            return (
              <g key={id}>
                <path
                  d={`M ${x} ${y} l ${dx * 0.7} ${dy * 0.8}`}
                  fill="none"
                  stroke="var(--muted-2)"
                  vectorEffect="non-scaling-stroke"
                />
                <circle cx={x} cy={y} r={8} fill="var(--accent)" stroke="var(--surface)" vectorEffect="non-scaling-stroke" />
                <text
                  x={x + dx}
                  y={y + dy}
                  textAnchor={dx < 0 ? "end" : "start"}
                  dominantBaseline="middle"
                  fill="var(--foreground)"
                  stroke="var(--surface-2)"
                  strokeWidth={5}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {name}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <figcaption className="mt-2 border-t border-border px-1 pt-3 text-sm leading-relaxed text-muted">
        <p>Selected Texas Bitcoin mining locations, from the Permian Basin to Central Texas.</p>
        <Link
          href="/bitcoin-mining-map-texas"
          className="mt-2 inline-flex items-center gap-2 rounded-sm font-semibold text-accent-soft underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Explore the full mining map
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </figcaption>
    </figure>
  );
}
