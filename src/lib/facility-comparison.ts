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

type Stage = "Mining" | "Acquisition" | "Announced" | "Contracted" | "Construction" |
  "Conversion" | "Ready" | "Delivered" | "Proposed" | "Review";

// Dates retain the precision of the disclosure. A report date does not
// establish the first day a facility operated.
type Entry = [date: string, stage: Stage, label: string, sourceId: number];
const history: Record<string, Entry[]> = {
  "galaxy-helios": [
    ["2022-12", "Acquisition", "Galaxy acquired the Helios mine from Argo Blockchain.", 40],
    ["2024-11", "Announced", "Galaxy reported a nonbinding term sheet for high-performance computing.", 41],
    ["2025-03", "Contracted", "The first 15-year CoreWeave lease covered 133 MW of critical IT load.", 42],
    ["2025-04", "Announced", "CoreWeave exercised an option for additional capacity.", 43],
    ["2025-06", "Construction", "Galaxy reported construction of the AI data center in its June quarter filing.", 42],
    ["2026-07", "Delivered", "Galaxy announced delivery of the first 133 MW of critical IT load to CoreWeave.", 44],
  ],
  "riot-rockdale": [
    ["2022-03", "Mining", "Fortune documented mining at the Rockdale complex.", 3],
    ["2026-08", "Contracted", "Riot reported a 20-year lease for 191 MW of critical IT capacity.", 25],
    ["2026-11", "Contracted", "Riot identified 50 MW for AMD and 191 MW for Anthropic, including future deliveries.", 29],
  ],
  "bitdeer-rockdale": [
    ["2021-10", "Mining", "CNBC documented Bitdeer mining in Rockdale.", 4],
    ["2026-11", "Review", "Bitdeer was evaluating AI use. Its 179 MW expansion was under construction and excluded from 563 MW online.", 32],
  ],
  "riot-corsicana": [
    ["2025-01", "Review", "Riot’s January update described AI opportunities alongside 400 MW developed for mining.", 2],
    ["2026-11-04", "Contracted", "The powered land lease became binding. Delivery of 910 MW of IT capacity was scheduled to start in June 2027.", 29],
  ],
  "mara-granbury": [
    ["2025", "Conversion", "MARA’s annual report described AI inference integration without a separate capacity figure.", 35],
  ],
  "corz-denton": [
    ["2025-02", "Contracted", "Core Scientific reported about 260 MW of contracted computing load after expansion.", 13],
    ["2025-10-30", "Review", "CoreWeave said the acquisition ended while the commercial partnership continued.", 36],
  ],
  "cipher-odessa": [["2025", "Mining", "Cipher reported a 207 MW mining facility in Odessa.", 9]],
  "cipher-black-pearl": [
    ["2025", "Mining", "Cipher launched Bitcoin mining at Black Pearl.", 10],
    ["2026-02", "Conversion", "Cipher stopped mining at Black Pearl.", 31],
    ["2026-08", "Contracted", "The first computing lease phase began. The 300 MW gross figure spans multiple phases.", 31],
  ],
  "hut8-king-mountain": [["2022", "Mining", "The wind farm mining site was reported operational.", 12]],
  "layer1-ward": [["2020-02", "Mining", "Layer1 began mining. The 100 MW figure was a target.", 15]],
  "hut8-beacon-point": [["2026", "Contracted", "Hut 8 reported two 352 MW IT leases at a purpose-built AI campus.", 21]],
  "cipher-barber-lake": [
    ["2025", "Contracted", "Cipher leased the purpose-built Barber Lake site to Fluidstack.", 23],
    ["2026-09-25", "Contracted", "Cipher announced an extension to a 20-year lease.", 28],
    ["2026-11-02", "Ready", "Cipher reported the first 51 MW of computing load ready for service.", 39],
  ],
  "mara-matagorda": [["2026", "Proposed", "MARA reported rights for up to 2 GW pending grid review and approvals. No start date confirmed.", 34]],
};

export function milestones(records: MiningSite[]) {
  return records.flatMap(record => history[record.id].map(([date, stage, label, sourceId]) =>
    ({ record, date, stage, label, sourceId }))).sort((a, b) => a.date.localeCompare(b.date));
}

export const stages = [...new Set(Object.values(history).flat().map(row => row[1]))].sort();

export function selection(value: string, records: MiningSite[]) {
  const ids = new Set(records.map(s => s.id));
  return [...new Set(value.split(",").filter(id => ids.has(id)))].slice(0, 3);
}
