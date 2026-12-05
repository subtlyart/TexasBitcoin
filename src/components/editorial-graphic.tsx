import type { CSSProperties, ReactNode } from "react";
import { graphicTheme as theme } from "@/lib/graphic-theme";

const colors = {
  "--graphic-paper": theme.paper,
  "--graphic-surface": theme.surface,
  "--graphic-rule": theme.rule,
  "--graphic-ink": theme.ink,
  "--graphic-muted": theme.muted,
  "--graphic-pine": theme.pine,
  "--graphic-steel": theme.steel,
  "--graphic-warning": theme.warning,
} as CSSProperties;

export const graphicCard = "min-w-0 border border-[color:var(--graphic-rule)]! bg-[var(--graphic-surface)] p-4";
export const graphicLabel = "text-xs font-semibold uppercase tracking-[0.11em] text-[var(--graphic-pine)]";

export function GraphicStamp({ label, date }: { label: string; date: string }) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 border px-2.5 py-1.5 text-xs font-semibold"
      style={{ borderColor: theme.rule, backgroundColor: theme.surface, color: theme.pine }}>
      {label}
      <span className="font-mono tabular-nums">{date}</span>
    </span>
  );
}

export function EditorialGraphic({
  id, title, label, date, children, caption, source,
}: {
  id: string;
  title: string;
  label: string;
  date: string;
  children: ReactNode;
  caption: ReactNode;
  source?: ReactNode;
}) {
  return (
    <figure id={id} aria-labelledby={`${id}-title`} aria-describedby={`${id}-caption`}
      style={colors}
      className="my-10 scroll-mt-24 border border-[color:var(--graphic-rule)]! bg-[var(--graphic-paper)] p-4 text-[var(--graphic-ink)] sm:p-6">
      <div className="mb-5">
        <GraphicStamp label={label} date={date} />
        <p id={`${id}-title`} className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight">
          {title}
        </p>
      </div>
      {children}
      <figcaption id={`${id}-caption`} className="mt-5 border-t border-[color:var(--graphic-rule)]! pt-3 text-sm leading-relaxed text-[var(--graphic-muted)]">
        {caption}
        {source && <span className="mt-1 block">{source}</span>}
      </figcaption>
    </figure>
  );
}
