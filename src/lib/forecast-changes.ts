type Source = { label: string; url: string };
export type Edition = {
  date: string;
  summary: string;
  edition: string;
  notes: { site: string; text: string; source: Source }[];
  records: {
    id: string; site: string; operator: string; title: string;
    original: string; latest: string; result: string; status: string; sources: Source[];
  }[];
};

// Editorial distinctions require reading the disclosures. A newly covered
// event alone cannot establish a new contract or a change of deadline.
const annotations: Record<string, Record<string, string>> = {
  "2026-09-30": { "helios-second": "New forecast" },
  "2026-12-31": {
    "helios-second": "Narrower window",
    "halls-1-2": "New detail · Target retained",
    "halls-3-4": "New detail · Wider window",
    "hall-5": "New detail · Target retained",
    "corsicana-first": "New lease · Conflicting dates",
    "corsicana-second": "Same lease · Second tranche",
    "corsicana-third": "Same lease · Third tranche",
  },
};

export function changes(before: Edition, after: Edition) {
  return after.records.map(row => {
    const prior = before.records.find(item => item.id === row.id);
    const label = annotations[after.date]?.[row.id] ??
      (row.status === "Delivered" && prior?.status !== "Delivered" ? "Delivery confirmed"
        : !prior ? "New coverage"
        : prior.latest !== row.latest || prior.status !== row.status ? "Updated" : "Unchanged");
    return { row, prior, label };
  });
}
