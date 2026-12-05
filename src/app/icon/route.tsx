import { starIcon } from "@/lib/star-icon";

export const dynamic = "force-static";

export function GET() {
  return starIcon(32);
}
