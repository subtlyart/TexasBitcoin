import { timeline } from "./datasets";
import { milestones } from "./facility-comparison";
import { miningSites, miningSources } from "./mining-sites";

export const version = timeline.metadata.updated + "-v2";
const sources = new Map(miningSources.map(source => [source.id, source]));
export const rows = milestones(miningSites).map(({ id, record, date, stage, label, sourceId }) => {
  const source = sources.get(sourceId);
  if (!source || !record.sourceIds.includes(sourceId)) throw new Error("Invalid source for " + id);
  return {
    id, date, precision: date.length === 4 ? "year" : date.length === 7 ? "month" : "day",
    site_id: record.id, facility: record.name, operator: record.operator, location: record.location,
    stage, milestone: label, source: source.label, source_url: source.url,
    event_url: timeline.metadata.url + "#" + id, edition: version,
  };
});

export const description = rows.length + " sourced milestones across " + new Set(rows.map(r => r.site_id)).size +
  " Texas facilities. Follow mining operations, AI proposals, contracts, construction and delivery.";
export const dataset = {
  ...timeline.metadata, version, description, methodology: timeline.review,
  archive: timeline.metadata.url + "#editions", milestones: rows,
};
