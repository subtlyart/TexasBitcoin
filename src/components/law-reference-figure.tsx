import { EditorialGraphic } from "@/components/editorial-graphic";
import { LAW_LAST_VERIFIED, lawMilestones, lawSources } from "@/lib/law-timeline";

const selected = [
  { id: "sm-1037", label: "Memo 1037", note: "Texas banking guidance addresses how money transmission rules apply to Bitcoin." },
  { id: "hb-4474-2021", label: "HB 4474", note: "The Texas Uniform Commercial Code defines virtual currency and how to establish control of it." },
  { id: "sb-21-2025", label: "SB 21", note: "Texas establishes a Strategic Bitcoin Reserve under the state comptroller." },
];

const milestones = selected.map(({ id, label, note }) => {
  const milestone = lawMilestones.find((item) => item.id === id);
  const source = milestone && lawSources.find((item) => item.id === milestone.sourceIds[0]);
  if (!milestone || !source) throw new Error(`Missing law timeline record for ${id}`);
  return { label, note, date: milestone.date, source };
});

export function LawReferenceFigure() {
  return (
    <EditorialGraphic
      id="texas-law-reference"
      title="Texas Bitcoin law"
      label="Record verified"
      date={LAW_LAST_VERIFIED}
      caption={
        <>
          Selected milestones in banking guidance, commercial law, and state
          reserves. The sequence shows order, with equal spacing between entries.{" "}
          <a href="#law-timeline" className="underline underline-offset-2">Read the full timeline</a>.
        </>
      }
    >
      <ol className="grid border-l border-[color:var(--graphic-pine)]! sm:grid-cols-3 sm:border-l-0 sm:border-t">
        {milestones.map(({ label, note, date, source }) => (
          <li key={label} className="relative min-w-0 pb-5 pl-4 last:pb-0 sm:pb-0 sm:pl-0 sm:pr-5 sm:pt-4">
            <span aria-hidden="true" className="absolute -left-1 top-2 size-2 rounded-full bg-[var(--graphic-pine)] sm:left-0 sm:top-0 sm:-translate-y-1/2" />
            <time dateTime={date} className="font-mono text-sm font-semibold tabular-nums text-[var(--graphic-pine)]">
              {date.slice(0, 4)}
            </time>
            <p className="mt-1 font-display text-xl font-semibold leading-tight">{label}</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--graphic-muted)]">{note}</p>
            <a
              href={source.url}
              aria-label={`Primary source for ${label}`}
              className="mt-2 inline-block rounded-sm text-sm font-medium text-[var(--graphic-pine)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Primary source
            </a>
          </li>
        ))}
      </ol>
    </EditorialGraphic>
  );
}
