import { MAP_UPDATED, miningSites, miningSources, STATUS_LABELS } from "@/lib/mining-sites";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    title: "Texas Bitcoin Mining Map",
    attribution: site.name,
    url: site.url + "/bitcoin-mining-map-texas",
    license: "https://creativecommons.org/licenses/by/4.0/",
    updated: MAP_UPDATED,
    methodology: "MW is a map marker size. Read mwLabel for whether it measures deployed, leased or proposed capacity. These figures cannot be added to estimate grid demand. Site dates include proposed starts.",
    statuses: STATUS_LABELS,
    sites: miningSites,
    sources: miningSources,
  });
}
