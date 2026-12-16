import { track } from "@vercel/analytics/server";
import { after } from "next/server";
import { placements } from "@/lib/partners";
import { destination } from "@/lib/partner-policy.mjs";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
};

export async function GET(request: Request, context: RouteContext<"/r/[slug]">) {
  const { slug } = await context.params;
  const path = new URL(request.url).searchParams.get("from") ?? "";
  const partner = placements(path).find(p => p.slug === slug && p.fee_model === "referral");
  if (!partner) {
    return new Response(`<!doctype html><html lang="en"><meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <meta name="color-scheme" content="light dark"><title>Link unavailable · TexasBitcoin</title>
      <main><h1>This referral link is unavailable.</h1>
      <p>It may have expired. <a href="/disclosure">Read the funding policy</a> or
      <a href="/">return to TexasBitcoin</a>.</p></main></html>`, {
      status: 404, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
    });
  }
  if (request.method === "GET") {
    after(async () => {
      await track("partner_click", { slug, path }, { request });
    });
  }
  return new Response(null, { status: 302, headers: { ...headers, Location: destination(partner) } });
}
