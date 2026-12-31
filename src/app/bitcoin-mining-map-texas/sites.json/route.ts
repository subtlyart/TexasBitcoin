import { MAP_LAST_VERIFIED, miningSites, miningSources, STATUS_LABELS } from "@/lib/mining-sites";
import { mining as edition } from "@/lib/datasets";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    ...edition.metadata,
    full_source_review: MAP_LAST_VERIFIED,
    methodology: "MW is a map marker size. Read mwLabel for whether it measures deployed, leased or proposed capacity. These figures cannot be added to estimate grid demand. Site dates include proposed starts.",
    statuses: STATUS_LABELS,
    sites: miningSites,
    sources: miningSources,
  });
}
