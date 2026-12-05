import {
  lawMilestones,
  OUTCOME_LABELS,
  type MilestoneOutcome,
} from "@/lib/law-timeline";

// Outcome-coded node colors, keyed to the site palette.
const OUTCOME_COLORS: Record<MilestoneOutcome, string> = {
  enacted: "var(--accent)",
  adopted: "var(--accent-soft)",
  guidance: "var(--star)",
  died: "#a0554b", // muted brick — a failure, stated plainly, not shouted
  action: "#6f9e6a", // muted sage — the law moving from statute into practice
};

const LEGEND_ORDER: MilestoneOutcome[] = [
  "enacted",
  "action",
  "guidance",
  "died",
  "adopted",
];

export function LawTimeline() {
  const outcomesUsed = new Set(lawMilestones.map((m) => m.outcome));

  return (
    <figure className="law-timeline">
      {/* Legend */}
      <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
        {LEGEND_ORDER.filter((o) => outcomesUsed.has(o)).map((o) => (
          <span key={o} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: OUTCOME_COLORS[o] }}
            />
            {OUTCOME_LABELS[o]}
          </span>
        ))}
      </div>

      {/* The spine and its nodes */}
      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[11px] top-0 w-px bg-border sm:left-1/2"
        />

        {lawMilestones.map((m, i) => {
          const year = m.date.slice(0, 4);
          const prevYear = i > 0 ? lawMilestones[i - 1].date.slice(0, 4) : null;
          const onLeft = i % 2 === 0;
          const color = OUTCOME_COLORS[m.outcome];

          return (
            <div key={m.id}>
              {year !== prevYear && (
                <div className="relative z-10 flex py-6 sm:justify-center">
                  <span className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface-2 px-3.5 font-display text-sm font-semibold tabular-nums tracking-wide text-muted">
                    {year}
                  </span>
                </div>
              )}

              <article
                data-milestone-id={m.id}
                className="relative pb-8 pl-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid sm:grid-cols-2 sm:gap-x-12 sm:pl-0"
              >
                {/* Node dot on the spine */}
                <span
                  aria-hidden="true"
                  className="absolute left-1 top-2 z-10 h-3.5 w-3.5 rounded-full border-2 border-background sm:left-1/2 sm:-translate-x-1/2"
                  style={{ background: color }}
                />

                <div
                  className={
                    onLeft
                      ? "sm:col-start-1 sm:text-right"
                      : "sm:col-start-2 sm:text-left"
                  }
                >
                  <div className="rounded-xl border border-border bg-surface p-5">
                    <div
                      className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${
                        onLeft ? "sm:justify-end" : ""
                      }`}
                    >
                      <time
                        dateTime={m.date}
                        className="text-xs tabular-nums text-muted-2"
                      >
                        {m.dateLabel}
                      </time>
                      <span
                        className="rounded-full border px-2 py-0.5 text-xs font-semibold uppercase tracking-wider"
                        style={{
                          color: "var(--foreground)",
                          borderColor: `color-mix(in srgb, ${color} 45%, transparent)`,
                        }}
                      >
                        {OUTCOME_LABELS[m.outcome]}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug">
                      {m.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-2">{m.actor}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {m.summary}{" "}
                      {m.sourceIds.map((n) => (
                        <sup key={n}>
                          <a
                            href={`#lt${n}`}
                            aria-label={`Source ${n}`}
                            className="px-px text-[0.7em] text-accent-soft no-underline hover:text-accent"
                          >
                            [{n}]
                          </a>
                        </sup>
                      ))}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <figcaption className="mt-2 text-xs text-muted-2">
        Every milestone verified against capitol.texas.gov or dob.texas.gov —
        sources below.
      </figcaption>
    </figure>
  );
}
