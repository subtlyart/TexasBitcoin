import { conferences, isHeld } from "@/lib/events";

export const dynamic = "force-static";

function escapeText(value: string) {
  return value.replaceAll("\\", "\\\\").replace(/\r?\n/g, "\\n").replace(/[,;]/g, "\\$&");
}

// RFC 5545 counts octets, including the leading space on continuation lines.
function fold(line: string) {
  let result = "";
  let length = 0;
  for (const char of line) {
    const size = Buffer.byteLength(char);
    if (length + size > 75) {
      result += "\r\n ";
      length = 1;
    }
    result += char;
    length += size;
  }
  return result;
}

const day = (iso: string) => iso.replaceAll("-", "");

export function GET() {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TexasBitcoin//Texas conferences//EN"];
  for (const e of conferences) {
    if (e.next_edition_status !== "confirmed" || !e.start_date || !e.end_date || isHeld(e)) continue;
    const end = new Date(e.end_date);
    end.setUTCDate(end.getUTCDate() + 1); // All-day DTEND is exclusive.
    lines.push("BEGIN:VEVENT",
      "UID:" + encodeURIComponent(e.name) + "-" + e.edition_year + "@texasbitcoin.com",
      "DTSTAMP:" + day(e.last_verified) + "T000000Z",
      "DTSTART;VALUE=DATE:" + day(e.start_date),
      "DTEND;VALUE=DATE:" + day(end.toISOString().slice(0, 10)),
      "SUMMARY:" + escapeText(e.name), "LOCATION:" + escapeText(e.location),
      "URL:" + e.url, "END:VEVENT");
  }
  return new Response([...lines, "END:VCALENDAR", ""].map(fold).join("\r\n"), {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="texas-bitcoin-conferences.ics"' },
  });
}
