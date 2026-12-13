import { csvDownload } from "@/lib/csv";
import { ledger } from "@/lib/reserve-ledger";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return csvDownload("texas-reserve-purchases.csv", ledger.funds.tranches.map(row => ({
    purchase_date: row.date,
    purchase: row.title,
    reported_cost_usd: row.amount_usd,
    notes: row.summary,
    source: row.source_label,
    source_url: row.source_url,
    last_verified: row.last_verified,
    citation_url: site.url + "/texas-strategic-bitcoin-reserve#reserve-ledger",
  })));
}
