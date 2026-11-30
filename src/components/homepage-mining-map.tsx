import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { miningSites } from "@/lib/mining-sites";
import { projectTexasPoint, TEXAS_BORDER_PATH } from "@/lib/texas-map-geometry";

const labels = [
  { id: "cipher-odessa", name: "Odessa", dy: -19 },
  { id: "mara-granbury", name: "Granbury", dy: -19 },
  { id: "riot-corsicana", name: "Corsicana", dy: 9 },
  { id: "riot-rockdale", name: "Rockdale", dy: 9 },
];

export function HomepageMiningMap() {
  return (
    <figure className="mx-auto w-full max-w-md rounded-xl border border-border bg-surface p-3 sm:p-4 lg:max-w-none">
      <svg
        viewBox="-18 -8 735 686"
        width="735"
        height="686"
        className="mx-auto h-auto w-full max-w-[22rem]"
        role="img"
        aria-labelledby="home-mining-map-title"
      >
        <title id="home-mining-map-title">Selected Texas mining locations: Odessa, Granbury, Corsicana, and Rockdale</title>
        <path d={TEXAS_BORDER_PATH} fill="var(--surface-2)" stroke="var(--muted-2)" strokeWidth="2" />
        {labels.map(({ id, name, dy }) => {
          const site = miningSites.find((entry) => entry.id === id);
          if (!site) return null;
          const [x, y] = projectTexasPoint(site.lat, site.lng);
          return (
            <g key={id}>
              <circle cx={x} cy={y} r="8" fill="var(--accent)" stroke="var(--surface)" strokeWidth="3" />
              <text
                x={x + 15}
                y={y + dy}
                dominantBaseline="middle"
                fill="var(--foreground)"
                stroke="var(--surface)"
                strokeWidth="5"
                paintOrder="stroke"
                fontSize="32"
                fontWeight="600"
              >
                {name}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="border-t border-border px-1 pt-3 text-sm leading-relaxed text-muted">
        Selected Texas Bitcoin mining locations, from the Permian Basin to Central Texas.
        <Link
          href="/bitcoin-mining-map-texas"
          className="mt-2 flex w-fit items-center gap-2 rounded-sm font-semibold text-accent-soft underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Explore the full mining map
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </figcaption>
    </figure>
  );
}
