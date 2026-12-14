import { csvDownload } from "@/lib/csv";
import { miningSites, miningSources, STATUS_LABELS } from "@/lib/mining-sites";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const sources = new Map(miningSources.map(source => [source.id, source.url]));
  return csvDownload("texas-mining-sites.csv", miningSites.map(record => ({
    id: record.id,
    name: record.name,
    operator: record.operator,
    location: record.location,
    latitude: record.lat,
    longitude: record.lng,
    status: STATUS_LABELS[record.status],
    purpose_built_ai: record.aiNative ? "yes" : "no",
    capacity_context: record.mwLabel,
    map_marker_mw_non_additive: record.mw,
    actual_or_proposed_start_year: record.yearOnline,
    pivot_year: record.pivotYear,
    notes: record.story,
    last_verified: record.verified,
    source_urls: record.sourceIds.map(id => {
      const url = sources.get(id);
      if (!url) throw new Error(`Missing mining source ${id} for ${record.id}`);
      return url;
    }).join(" | "),
    citation_url: site.url + "/bitcoin-mining-map-texas",
  })));
}
