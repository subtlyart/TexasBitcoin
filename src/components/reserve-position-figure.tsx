import { EditorialGraphic, graphicLabel } from "@/components/editorial-graphic";
import { graphicTheme } from "@/lib/graphic-theme";
import { formatIsoDate } from "@/lib/money-law";
import { reserveSources } from "@/lib/reserve";
import { ledger, usd } from "@/lib/reserve-ledger";

const snapshotDate = "2026-03-02";
const markedUsd = 7_800_000;
const purchases = ledger.funds.tranches.filter((tranche) => tranche.date <= snapshotDate);
const purchaseCost = purchases.reduce((total, tranche) => total + tranche.amount_usd, 0);
const scale = Math.max(purchaseCost, markedUsd);
const valuationSource = reserveSources.find((source) => source.id === 13);

export function ReservePositionFigure() {
  return (
    <EditorialGraphic
      id="reserve-position-snapshot"
      title="The reserve’s initial position"
      label="Historical snapshot"
      date={formatIsoDate(snapshotDate)}
      caption={
        <>
          Approximate U.S. dollars. Both bars use the same scale. The valuation
          reflects the date shown.{" "}
          <a href="#reserve-ledger" className="underline underline-offset-2">Read the reserve ledger</a>.
        </>
      }
    >
      <div className="space-y-5">
        <div>
          <dl className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <dt className={graphicLabel}>Combined purchase cost</dt>
            <dd className="font-mono text-lg font-semibold tabular-nums">{usd(purchaseCost)}</dd>
          </dl>
          <div aria-hidden="true" className="mt-2 flex h-3 gap-px bg-[var(--graphic-rule)]">
            {purchases.map((purchase, index) => (
              <span key={purchase.date} style={{
                width: `${purchase.amount_usd / scale * 100}%`,
                backgroundColor: index % 2 ? graphicTheme.steel : graphicTheme.pine,
              }} />
            ))}
          </div>
          <ul className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            {purchases.map((purchase) => (
              <li key={purchase.date}>
                <p className="font-mono tabular-nums">
                  <time dateTime={purchase.date}>{formatIsoDate(purchase.date)}</time>
                  {" · "}{usd(purchase.amount_usd)}
                </p>
                <a href={purchase.source_url} className="text-[var(--graphic-pine)] underline underline-offset-2">
                  {purchase.source_label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <dl className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <dt className={graphicLabel}>Reported value on {formatIsoDate(snapshotDate)}</dt>
            <dd className="font-mono text-lg font-semibold tabular-nums">{usd(markedUsd)}</dd>
          </dl>
          <div aria-hidden="true" className="mt-2 h-3 bg-[var(--graphic-rule)]">
            <div className="h-full" style={{ width: `${markedUsd / scale * 100}%`, backgroundColor: graphicTheme.rust }} />
          </div>
          {valuationSource && (
            <a href={valuationSource.url} className="mt-3 inline-block text-sm text-[var(--graphic-pine)] underline underline-offset-2">
              Source for the March valuation
            </a>
          )}
        </div>
      </div>
    </EditorialGraphic>
  );
}
