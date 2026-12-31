import { csvDownload } from "@/lib/csv";
import { rows } from "@/lib/milestone-data";

export const dynamic = "force-static";

export function GET() {
  return csvDownload("texas-mining-ai-milestones.csv", rows);
}
