import Link from "next/link";
import { LoneStar } from "./lone-star";

// Keep the star rotation on each step of the five-page trail.
export function SeamMark({ to, step }: { to: string; step: 0 | 1 | 2 | 3 | 4 }) {
  return (
    <Link
      href={to}
      title="The seam runs through here."
      className="ml-1.5 inline-flex items-center gap-1 text-sm text-accent-soft underline underline-offset-4 focus-visible:outline-2"
    >
      <LoneStar
        className="size-3"
        style={{ transform: `rotate(${step * 72}deg)` }}
      />
      follow the seam →
    </Link>
  );
}
