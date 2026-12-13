type Cell = string | number | undefined;

function encode(value: Cell) {
  if (typeof value === "number") return String(value);
  // Keep editorial text literal in spreadsheets, including formula prefixes.
  const text = (value ?? "").replace(/^(?=\s*[=+@-])/, "'");
  return '"' + text.replaceAll('"', '""') + '"';
}

export function csvDownload(filename: string, rows: Record<string, Cell>[]) {
  const columns = Object.keys(rows[0]);
  const lines = [columns, ...rows.map(row => columns.map(key => row[key]))];
  // UTF-8 signature for desktop spreadsheet readers and RFC 4180 line endings.
  const body = lines.map(line => line.map(encode).join(",")).join("\r\n");
  return new Response("\uFEFF" + body + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
