import editions from "../../../public/history/changes-2026-12.json";
import { cities, cityPath } from "@/lib/cities";
import { DISTRICTS } from "@/lib/case-tracker";
import { indexedCasePages } from "@/lib/case-detail";

import { terms, termSlug } from "@/lib/glossary";
import { siteIndex } from "@/lib/site-index";

export const dynamic = "force-static";
export function GET() {
  return Response.json([
    ...siteIndex,
    ...editions.flatMap(dataset => dataset.files.map(file => {
      const date = new Date(file.date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
      return {
        title: dataset.title + " · " + date,
        href: "/research#history-" + dataset.id + "-" + file.date,
        wing: "Reference",
        keywords: [dataset.id, file.date, date.replace(",", ""), "archive edition historical dataset",
          dataset.id === "mining" ? "Barber Lake CSV" : "IBIT purchases JSON"].join(" "),
        description: "Archived edition · " + file.date + " · Download and compare",
      };
    })),
    ...terms.map(t => ({ title: t.term, href: "/texas-bitcoin-glossary#" + termSlug(t.term), wing: "Reference", keywords: "glossary" })),
    ...cities.flatMap((c) => [
      { title: c.name + " Bitcoin meetups", href: cityPath(c), wing: "Builders & culture", keywords: c.slug === "dallas-fort-worth" ? "dfw" : "" },
      { title: c.name + " printable meetup flyer", href: cityPath(c) + "/flyer", wing: "Builders & culture", keywords: c.slug === "dallas-fort-worth" ? "dfw" : "" },
    ]),
    ...DISTRICTS.map((d) => ({ title: d.name, href: "/texas-bitcoin-case-tracker/district/" + d.slug, wing: "Enforcement" })),
    ...indexedCasePages().map((c) => ({ title: c.title, href: "/texas-bitcoin-case-tracker/" + c.slug, wing: "Enforcement" })),
  ]);
}
