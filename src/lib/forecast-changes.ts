type Source = { label: string; url: string };
export type Edition = {
  date: string;
  compiled: string;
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

export function comparisonPath(end: string, operator: string) {
  const params = new URLSearchParams({ end });
  if (operator) params.set("operator", operator);
  return "/forecast-ledger?" + params;
}

export function comparison(editions: Edition[], query: string) {
  const params = new URLSearchParams(query);
  const selected = editions.findIndex(e => e.date === params.get("end"));
  const index = selected > 0 ? selected : editions.length - 1;
  const before = editions[index - 1], after = editions[index];
  const operators = new Map(editions.flatMap(e => e.records.map(r => [r.site, r.operator] as const)));
  const requested = params.get("operator") ?? "";
  const operator = operators.has(requested) ? requested : "";
  const matches = (item: { site: string }) => !operator || item.site === operator;
  const rows = changes(before, after).filter(({row}) => matches(row));
  const notes = after.notes.filter(matches);
  const name = operators.get(operator) ?? "All operators";
  const timeline = [...operators].filter(([key]) => !operator || key === operator).map(([key, title]) => ({
    key, title, points: editions.slice(0, index + 1).map(e => ({
      date: e.date, records: e.records.filter(r => r.site === key), notes: e.notes.filter(n => n.site === key),
    })).filter(p => p.records.length || p.notes.length),
  })).filter(group => group.points.length);
  return { before, after, operator, operators, rows, notes, name, timeline };
}

// Count the Corsicana lease once. Historical calendar rows cannot establish
// an additional confirmation just because they remain in a later edition.
export function highlights(view: ReturnType<typeof comparison>) {
  const counts = [
    { title: "New leases", value: 0 },
    { title: "Changed windows", value: 0 },
    { title: "New confirmations", value: 0 },
    { title: "Conflicting dates", value: 0 },
  ];
  for (const {row, prior} of view.rows) {
    if (row.id === "corsicana-first") {
      if (!prior) counts[0].value++;
      if (row.status === "Awaiting confirmation") counts[3].value++;
    } else if (row.status === "Delivered") {
      if (prior?.status !== "Delivered") counts[2].value++;
    } else if (prior ? prior.latest !== row.latest : row.status === "Revised") {
      counts[1].value++;
    }
  }
  return counts;
}

export function comparisonRows(view: ReturnType<typeof comparison>, url: string) {
  const { before, after, rows, notes, operators } = view;
  const milestones = rows.map(({row, prior, label}) => ({
    from: before.date, through: after.date, operator: row.operator, milestone: row.id,
    title: row.title, change: label, status: row.status, original_or_filing: row.original,
    prior_window: prior?.latest ?? "", latest_or_release: row.latest, evidence: row.result,
    prior_sources: prior?.sources.map(s => s.url).join(" | ") ?? "",
    sources: row.sources.map(s => s.url).join(" | "), comparison: url,
  }));
  // A construction update can be the only evidence for a project in a quarter.
  return [...milestones, ...notes.map(n => ({
    from: before.date, through: after.date, operator: operators.get(n.site), milestone: "",
    title: "Project note", change: "", status: "", original_or_filing: "",
    prior_window: "", latest_or_release: "", evidence: n.text, prior_sources: "",
    sources: n.source.url, comparison: url,
  }))];
}
