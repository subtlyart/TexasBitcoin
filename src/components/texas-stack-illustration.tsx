import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { graphicTheme as ink } from "@/lib/graphic-theme";

const networkNodes = [
  { x: 50, y: 77 },
  { x: 113, y: 99 },
  { x: 176, y: 52 },
  { x: 269, y: 52 },
  { x: 311, y: 91 },
  { x: 372, y: 56 },
  { x: 429, y: 77 },
];

function TransmissionTower({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeWidth={1.6}>
      <path d="M-21 0 -11-51 0-74 11-51 21 0M-11-51H11M-15-32H15M-18-15H18M-11-51 15-32-18-15 21 0M11-51-15-32 18-15-21 0" />
      <path d="M-24-49 0-66 24-49ZM-30-31 0-49 30-31Z" />
    </g>
  );
}

export function TexasStackIllustration() {
  return (
    <figure className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-border bg-surface lg:max-w-none">
      <svg
        viewBox="0 0 480 380"
        width={480}
        height={380}
        className="block h-auto w-full"
        role="img"
        aria-labelledby="texas-stack-title"
        aria-describedby="texas-stack-description"
      >
        <title id="texas-stack-title">The Texas Stack</title>
        <desc id="texas-stack-description">
          An editorial illustration of four layers. Rolling prairie grounds
          the power grid, ruled lines suggest the public record, and connected
          nodes represent the Bitcoin tools built above it.
        </desc>

        <rect width={480} height={380} fill={ink.paper} />

        {/* The frontier */}
        <path d="M50 77 113 99 176 52H269L311 91 372 56 429 77M311 91 397 108 429 77"
          fill="none" stroke={ink.pine} strokeWidth={1.5} />
        {networkNodes.map(({ x, y }, index) => (
          <rect key={x} x={x - 6} y={y - 6} width={12} height={12}
            fill={index % 2 ? ink.rust : ink.pine} />
        ))}
        <circle cx={397} cy={108} r={4} fill={ink.paper} stroke={ink.pine} strokeWidth={1.5} />

        {/* The public record */}
        <g stroke={ink.pine} strokeWidth={1}>
          <path d="M32 135H448M32 195H448" />
          <path d="M32 150H448M32 165H448M32 180H448" opacity={0.45} />
          <path d="M83 135V195" stroke={ink.rust} opacity={0.65} />
          <path d="M101 157H153M101 173H127M202 157H288M202 173H260M340 157H392M340 173H414" strokeWidth={2} />
        </g>

        {/* The grid */}
        <g fill="none" stroke={ink.pine} strokeWidth={1.4} strokeLinejoin="round">
          <path d="M0 245Q43 266 84 246Q158 272 239 225Q320 273 398 246Q445 264 480 246" />
          <path d="M0 253Q43 274 84 254Q158 279 239 234Q320 280 398 254Q445 272 480 254" />
          <TransmissionTower x={84} y={287} scale={0.68} />
          <TransmissionTower x={239} y={285} />
          <TransmissionTower x={398} y={285} scale={0.68} />
        </g>

        {/* The land */}
        <path d="M0 289C78 267 141 283 211 288S351 254 480 285V380H0Z" fill={ink.pine} />
        <path d="M0 312C83 288 153 296 237 321S396 337 480 302V380H0Z" fill={ink.rust} />
        <path d="M0 350C87 323 171 312 249 332S393 379 480 356V380H0Z" fill={ink.pine} />
        <g fill="none" stroke={ink.paper} strokeWidth={1.15} opacity={0.8}>
          <path d="M0 304C90 279 153 290 239 314S398 328 480 294" />
          <path d="M0 335C96 308 177 306 252 326S394 368 480 345" />
          <path d="M0 365C92 340 174 331 252 350S369 383 437 377" opacity={0.55} />
        </g>
      </svg>

      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-t border-border px-4 py-3 text-sm">
        <span className="font-medium text-foreground">The Texas Stack</span>
        <Link
          href="/bitcoin-mining-map-texas"
          className="inline-flex items-center gap-1.5 rounded-sm font-medium text-accent-soft underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Explore the mining map
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </figcaption>
    </figure>
  );
}
