import Link from "next/link";
import { EditorialGraphic } from "@/components/editorial-graphic";
import { DISTRICTS, formatDate, trackedCases, trackerDerived } from "@/lib/case-tracker";

const districts = DISTRICTS.map((district) => ({
  ...district,
  count: trackedCases.filter((entry) => entry.district === district.name).length,
}));
const scale = Math.max(1, ...districts.map(({ count }) => count));

export function CaseDistrictFigure() {
  return (
    <EditorialGraphic
      id="case-district-counts"
      title="Tracked releases by federal district"
      label="Dataset generated"
      date={formatDate(trackerDerived.lastUpdated)}
      caption={
        <>
          {trackerDerived.earliestYear && trackerDerived.latestDate && (
            <>Announcement dates span {trackerDerived.earliestYear} through {formatDate(trackerDerived.latestDate)}.{" "}</>
          )}
          Counts cover public DOJ releases for tracked § 1960 and
          cryptocurrency-related cases in Texas. Each release is attributed to
          the district named in the release. The bars share one scale.{" "}
          <a href="#how-is-this-tracker-built" className="text-[var(--graphic-pine)] underline underline-offset-2">Read the methodology</a>.
        </>
      }
    >
      <ul className="grid gap-4">
        {districts.map(({ slug, short, cities, count }) => (
          <li key={slug} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(9rem,1fr)_minmax(0,2fr)_auto]">
            <div>
              <Link
                href={`/texas-bitcoin-case-tracker/district/${slug}`}
                className="font-semibold text-[var(--graphic-pine)] underline underline-offset-2"
              >
                {short} District
              </Link>
              <p className="text-xs text-[var(--graphic-muted)]">{cities}</p>
            </div>
            <div aria-hidden="true" className="col-span-2 row-start-2 h-2.5 bg-[var(--graphic-rule)] sm:col-span-1 sm:col-start-2 sm:row-start-1">
              <div className="h-full bg-[var(--graphic-pine)]" style={{ width: `${count / scale * 100}%` }} />
            </div>
            <span className="col-start-2 row-start-1 text-right font-mono text-sm tabular-nums sm:col-start-3">
              {count} {count === 1 ? "release" : "releases"}
            </span>
          </li>
        ))}
      </ul>
    </EditorialGraphic>
  );
}
