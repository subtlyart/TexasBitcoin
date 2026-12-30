import { deployedUsd, ledger, valuation, reserveLedgerLicense, watchUpdated } from "@/lib/reserve-ledger";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const { structure, funds, stages, reporting } = ledger;
  return Response.json({
    title: "Texas Strategic Bitcoin Reserve ledger",
    attribution: site.name,
    license: reserveLedgerLicense,
    license_scope: "TexasBitcoin’s original compilation only. Third-party material is excluded.",
    url: site.url + "/texas-strategic-bitcoin-reserve#reserve-ledger",
    updated: watchUpdated,
    structure, funds, stages, reporting,
    reported_cost_usd: deployedUsd,
    estimate: { ...ledger.valuation, ...valuation, official: false },
  });
}
