type EventRow = {
  id: string;
  date: string;
  site_id: string;
  stage: string;
  milestone: string;
  source_url: string;
};

export function changesBetween(before: EventRow[], after: EventRow[]) {
  const previous = new Map(before.map(row => [row.id, row]));
  const current = new Map(after.map(row => [row.id, row]));
  if (previous.size !== before.length || current.size !== after.length) {
    throw new Error("Duplicate milestone ID");
  }
  const changes: { id: string; field: string; from: string; to: string }[] = [];
  for (const row of after) {
    const old = previous.get(row.id);
    if (!old) {
      changes.push({ id: row.id, field: "Added", from: "", to: row.milestone });
      continue;
    }
    if (old.site_id !== row.site_id) throw new Error("Reassigned milestone ID " + row.id);
    for (const key of ["date", "stage", "milestone", "source_url"] as const) {
      if (old[key] === row[key]) continue;
      const amounts = (value: string) => value.match(/[\d,.]+\s*(?:MW|GW)\b/gi)?.join("|");
      const field = key === "milestone" && amounts(old[key]) !== amounts(row[key])
        ? "Reported capacity" : key.replace("_", " ");
      changes.push({ id: row.id, field, from: old[key], to: row[key] });
    }
  }
  for (const row of before) {
    if (!current.has(row.id)) changes.push({ id: row.id, field: "Removed", from: row.milestone, to: "" });
  }
  return changes;
}
