import { cities, cityPath } from "@/lib/cities";
import { DISTRICTS } from "@/lib/case-tracker";
import { indexedCasePages } from "@/lib/case-detail";

import { siteIndex } from "@/lib/site-index";

export const dynamic = "force-static";
export function GET() {
  return Response.json([
    ...siteIndex,
    ...cities.flatMap((c) => [
      { title: c.name + " Bitcoin meetups", href: cityPath(c), wing: "Builders & culture", keywords: c.slug === "dallas-fort-worth" ? "dfw" : "" },
      { title: c.name + " printable meetup flyer", href: cityPath(c) + "/flyer", wing: "Builders & culture", keywords: c.slug === "dallas-fort-worth" ? "dfw" : "" },
    ]),
    ...DISTRICTS.map((d) => ({ title: d.name, href: "/texas-bitcoin-case-tracker/district/" + d.slug, wing: "Enforcement" })),
    ...indexedCasePages().map((c) => ({ title: c.title, href: "/texas-bitcoin-case-tracker/" + c.slug, wing: "Enforcement" })),
  ]);
}
