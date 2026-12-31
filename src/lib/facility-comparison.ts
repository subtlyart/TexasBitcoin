import type { MiningSite } from "./mining-sites";

// Keys are exact phrases in the published labels. A new measurement needs
// editorial classification before it can appear in the comparison.
const categories = {
  Online: ["563 MW online"],
  Developed: ["700 MW developed", "400 MW developed for mining"],
  Contracted: ["241 MW IT contracted", "910 MW IT lease", "≈260 MW contracted critical IT load",
    "300 MW gross lease · phased delivery", "704 MW leased"],
  Construction: ["179 MW expansion under construction"],
  Proposed: ["Up to 2 GW · approvals pending"],
  Delivered: ["first 133 MW of IT load delivered"],
  Ready: ["first 51 MW of computing load ready, per Cipher"],
  Historical: ["100 MW substation · historical"],
  Site: ["≈300 MW total site capacity", "207 MW mining site", "1 GW campus", "300 MW site", "280 MW"],
  Gross: ["800 MW gross for phases I–III"],
} as const;

export type Basis = keyof typeof categories;
const basis = new Map<string, Basis>();
for (const key of Object.keys(categories) as Basis[]) {
  for (const label of categories[key]) basis.set(label, key);
}

export function measures(record: MiningSite) {
  const labels = basis.has(record.mwLabel) ? [record.mwLabel] : record.mwLabel.split(" · ");
  return labels.map(label => {
    const kind = basis.get(label);
    if (!kind) throw new Error("Unclassified capacity for " + record.id + ": " + label);
    return { kind, label };
  });
}

export function milestones(records: MiningSite[]) {
  return records.flatMap(record => {
    const start = record.status === "announced" ? "Proposed start · approvals pending"
      : record.aiNative ? "AI campus enters the map" : record.status === "historic" ? "Historical record"
      : "Mining site enters the map";
    const events = [{ record, year: record.yearOnline, label: start }];
    if (record.pivotYear) events.push({ record, year: record.pivotYear, label: "AI transition documented" });
    return events;
  }).sort((a, b) => a.year - b.year);
}

export function selection(value: string, records: MiningSite[]) {
  const ids = new Set(records.map(s => s.id));
  return [...new Set(value.split(",").filter(id => ids.has(id)))].slice(0, 3);
}
