import { deployedUsd, ledger, valuation } from "@/lib/reserve-ledger";
import { reserve as edition } from "@/lib/datasets";

export const dynamic = "force-static";

export function GET() {
  const { structure, funds, stages, reporting } = ledger;
  return Response.json({
    ...edition.metadata,
    structure, funds, stages, reporting,
    reported_cost_usd: deployedUsd,
    estimate: { ...ledger.valuation, ...valuation, official: false },
  });
}
