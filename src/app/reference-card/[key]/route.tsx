import { ImageResponse } from "next/og";
import { EditorialSocialCard } from "@/components/editorial-social-card";
import { cards } from "@/lib/reference-cards";
import { socialCardSize } from "@/lib/graphic-theme";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(cards).map(key => ({ key }));
}

export async function GET(_: Request, { params }: { params: Promise<{ key: string }> }) {
  const card = cards[(await params).key];
  return new ImageResponse(<EditorialSocialCard stat="" snapshot="" domain={site.domain} {...card} />, socialCardSize);
}
