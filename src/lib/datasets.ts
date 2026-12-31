import { MILESTONES_UPDATED } from "./facility-comparison";
import { site } from "./site";
import { MAP_LAST_VERIFIED, MAP_UPDATED, miningSites } from "./mining-sites";
import { ledger, watchUpdated } from "./reserve-ledger";
import { formatIsoDate } from "./money-law";

export const catalog = {
  "@type": "DataCatalog",
  "@id": site.url + "/research#data",
  name: "TexasBitcoin current datasets",
  url: site.url + "/research#data",
};

function edition(title: string, path: string, updated: string, review: string, revision = "") {
  const url = site.url + path;
  const license = "https://creativecommons.org/licenses/by/4.0/";
  const scope = "TexasBitcoin’s original compilation only. Third-party material is excluded.";
  const citation = site.name + ". “" + title + ".” Dataset updated " + updated + revision + ". " + url +
    " · CC BY 4.0 (" + license + "). " + scope;
  return {
    review,
    metadata: { title, attribution: site.name, url, updated, license, license_scope: scope, citation },
    schema: {
      "@id": url.includes("#") ? url : url + "#dataset",
      name: title, url, license, dateModified: updated,
      creator: { "@type": "Organization", name: site.name, url: site.url },
      includedInDataCatalog: catalog,
      spatialCoverage: { "@type": "Place", name: "Texas, United States" },
      creditText: site.name + ". " + scope,
    },
  };
}

const checks = miningSites.map(s => s.verified).sort();
export const mining = edition("Texas Bitcoin Mining Map", "/bitcoin-mining-map-texas", MAP_UPDATED,
  "Full source review " + MAP_LAST_VERIFIED + ". Site checks span " +
  formatIsoDate(checks[0]) + " to " + formatIsoDate(checks.at(-1)!) + ".");

const report = ledger.reporting;
export const reportStatus = {
  pending: "Publication unconfirmed", published: "Published", late: "Deadline passed · publication unconfirmed",
}[report.status];
export const reserve = edition("Texas Strategic Bitcoin Reserve ledger",
  "/texas-strategic-bitcoin-reserve#reserve-ledger", watchUpdated,
  "Holdings cutoff " + formatIsoDate(report.snapshot_date) + ". " +
  reportStatus + " as of the " + formatIsoDate(report.last_verified) + " report check.");

export const timeline = edition("Texas Bitcoin mining and AI milestones", "/mining-ai-milestones",
  MILESTONES_UPDATED, "Dates identify events or disclosures at the precision supported by each source. A report date may differ from the start of operations.", " (revision 2)");
