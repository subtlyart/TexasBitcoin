import { deployedUsd, ledger, valuation, watchUpdated } from "@/lib/reserve-ledger";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const { structure, funds, stages, reporting } = ledger;
  return Response.json({
    title: "Texas Strategic Bitcoin Reserve ledger",
    attribution: site.name,
    url: site.url + "/texas-strategic-bitcoin-reserve#reserve-ledger",
    updated: watchUpdated,
    structure, funds, stages, reporting,
    reported_cost_usd: deployedUsd,
    estimate: {
      ...ledger.valuation, ...valuation, official: false,
      unrealized_change_usd: { low: valuation.low_usd - deployedUsd, high: valuation.high_usd - deployedUsd },
    },
  });
}
