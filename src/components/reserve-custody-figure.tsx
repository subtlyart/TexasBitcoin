import { MechanicsDiagram } from "@/components/mechanics-diagram";
import { EditorialGraphic, graphicCard, graphicLabel } from "@/components/editorial-graphic";
import { formatIsoDate } from "@/lib/money-law";
import { ledger, usd, watchUpdated, type LedgerStage } from "@/lib/reserve-ledger";

const custodySteps = [
  { id: "etf", label: "ETF shares" },
  { id: "rfp", label: "Custody contract" },
  { id: "direct", label: "Direct Bitcoin holdings" },
].map(({ id, label }) => {
  const stage = ledger.stages.find((stage) => stage.id === id);
  if (!stage) throw new Error(`Missing reserve custody stage: ${id}`);
  return { label, ...stage };
});

const statusLabels: Record<LedgerStage["state"], string> = {
  done: "Completed",
  current: "Current step",
  upcoming: "Pending",
};

export function ReserveCustodyFigure() {
  return (
    <EditorialGraphic
      id="reserve-custody-flow"
      title="From ETF shares to direct custody"
      label="Ledger updated"
      date={formatIsoDate(watchUpdated)}
      caption="The comptroller’s biennial report accounts for the reserve and its holdings."
      source={<><a href={ledger.reporting.source_url} className="underline">SB 21, § 403.708</a> · <a href="#reserve-ledger" className="text-[var(--graphic-pine)] underline underline-offset-2">Read the full reserve ledger</a></>}
    >
      <MechanicsDiagram id="reserve-structure" title="What the reserve holds"
        description="Fund 1018 sits outside the state treasury. ETF shares give the fund price exposure. In direct custody, bitcoin itself is held for the reserve."
        root="Fund 1018 · outside the treasury"
        branches={[[ "ETF shares", "The reserve owns shares in a trust." ],
          [ "Direct custody", "Bitcoin is held for the reserve." ]]} />
      <p className="mb-5 text-sm leading-relaxed">
        The Legislature appropriated <a href={ledger.funds.source_url} className="underline">{usd(ledger.funds.appropriated_usd)}</a> to the reserve. The stages below trace how the comptroller holds the assets.
      </p>
      <ol className="grid gap-3 sm:grid-cols-3">
        {custodySteps.map((step) => (
          <li
            key={step.id}
            aria-current={step.state === "current" ? "step" : undefined}
            className={`${graphicCard} flex flex-col ${step.state === "current" ? "border-t-2 border-t-[color:var(--graphic-pine)]!" : step.state === "upcoming" ? "border-dashed" : ""}`}
          >
            <p className={graphicLabel}>{statusLabels[step.state]}</p>
            <p className="mt-2 font-display text-xl font-semibold leading-tight">{step.label}</p>
            {step.date && (
              <time dateTime={step.date} className="mt-2 font-mono text-xs tabular-nums text-[var(--graphic-muted)]">
                {formatIsoDate(step.date)}
              </time>
            )}
            <p className="mb-3 mt-2 text-sm leading-relaxed text-[var(--graphic-muted)]">{step.summary}</p>
            <a href={step.source_url} className="mt-auto w-fit text-sm text-[var(--graphic-pine)] underline underline-offset-2">
              {step.source_label}
            </a>
          </li>
        ))}
      </ol>
    </EditorialGraphic>
  );
}
