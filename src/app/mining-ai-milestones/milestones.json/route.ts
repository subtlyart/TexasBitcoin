import { dataset } from "@/lib/milestone-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json(dataset);
}
