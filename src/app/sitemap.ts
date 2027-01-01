import { timeline } from "@/lib/datasets";
import { MAP_UPDATED } from "@/lib/mining-sites";
import editorialUpdates from "@/data/editorial-updates.json";
import { watchUpdated } from "@/lib/reserve-ledger";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { DISTRICTS, trackerDerived } from "@/lib/case-tracker";
import { indexedCasePages } from "@/lib/case-detail";
import { conferences, LAST_VERIFIED_ISO, meetups } from "@/lib/events";
import { cities, cityPath } from "@/lib/cities";

export default function sitemap(): MetadataRoute.Sitemap {
  // Real per-page modification dates. A truthful freshness signal beats
  // stamping every route with the current build time (which teaches crawlers
  // to ignore the field). Bump a page's date here when its content materially
  // changes; the case tracker inherits its dataset's generation date.
  // Bump this Texas calendar date for substantive homepage edits outside Latest updates.
  const homepageRevision = [watchUpdated, MAP_UPDATED, "2026-12-31"].sort().at(-1)!;
  const homepageLastMod = editorialUpdates.reduce(
    (latest, update) => update.date > latest ? update.date : latest,
    homepageRevision,
  );
  const directoryDates = [...meetups, ...conferences, ...cities].map(record => record.last_verified);
  const routes = [
    { path: "/texas-bitcoin-public-records", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-23" },
    { path: "/forecast-ledger", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/texas-ai-delivery-calendar", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/mining-lab", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/the-price-of-one-penny", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/one-megawatt-experiment", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/the-disappearing-bitcoin-mine", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/the-megawatt-gap", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/mining-ai-milestones", priority: 0.8, changeFrequency: "monthly" as const, lastMod: timeline.metadata.updated },
    { path: "/research", priority: 0.9, changeFrequency: "weekly" as const, lastMod: [watchUpdated, MAP_UPDATED, "2026-12-31"].sort().at(-1)! },
    { path: "/texas-bitcoin-by-the-numbers-2026", priority: 0.8, changeFrequency: "yearly" as const, lastMod: "2026-12-12" },
    { path: "/bitcoin-country", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/buy-house-bitcoin-texas", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-12" },
    { path: "/accepting-bitcoin-texas", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-12" },
    { path: "/kristi-hobbs-ercot", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-12" },
    { path: "/", priority: 1, changeFrequency: "weekly" as const, lastMod: homepageLastMod },
    { path: "/start-here", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/buy-and-hold-bitcoin-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: [watchUpdated, "2026-12-16"].sort().at(-1)! },
    { path: "/texas-bitcoin-glossary", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-12" },
    { path: "/history-of-bitcoin-in-texas", priority: 0.9, changeFrequency: "monthly" as const, lastMod: "2026-11-30" },
    { path: "/bitcoin-mining-map-texas", priority: 0.9, changeFrequency: "monthly" as const, lastMod: MAP_UPDATED },
    { path: "/texas-bitcoin-law-timeline", priority: 0.8, changeFrequency: "monthly" as const, lastMod: watchUpdated },
    { path: "/texas-strategic-bitcoin-reserve", priority: 0.8, changeFrequency: "monthly" as const, lastMod: [watchUpdated, "2026-12-06"].sort().at(-1)! },
    { path: "/texas-bitcoin-reserve-game-theory", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-10-22" },
    { path: "/who-holds-the-texas-bitcoin-reserve", priority: 0.8, changeFrequency: "weekly" as const, lastMod: [watchUpdated, "2026-12-16"].sort().at(-1)! },
    { path: "/texas-bitcoin-reserve-report", priority: 0.7, changeFrequency: "weekly" as const, lastMod: watchUpdated },
    { path: "/elon-musk-bitcoin-energy", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-08-19" },
    { path: "/ross-ulbricht-silk-road-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-11-14" },
    { path: "/ted-cruz-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-01" },
    { path: "/greg-abbott-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-01" },
    { path: "/dan-patrick-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-11-30" },
    { path: "/kelly-hancock-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/don-huffines-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/sarah-eckhardt-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/jimmy-song-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-11" },
    { path: "/lee-bratcher-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-11" },
    { path: "/parker-lewis-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-11" },
    { path: "/karin-kusano-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-10-04" },
    { path: "/charles-schwertner-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/giovanni-capriglione-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/lois-kolkhorst-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/tan-parker-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-13" },
    { path: "/nathan-johnson-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/phil-king-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-13" },
    { path: "/angela-paxton-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-24" },
    { path: "/ken-king-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/glenn-hegar-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/mayes-middleton-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/texas-attorney-general-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/texas-state-securities-board-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-30" },
    { path: "/texas-public-utility-commission-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-22" },
    { path: "/texas-department-of-banking-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-10-26" },
    { path: "/texas-comptroller-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: [watchUpdated, "2026-12-16"].sort().at(-1)! },
    { path: "/ercot-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-23" },
    { path: "/riot-platforms-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/mara-holdings-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-30" },
    { path: "/core-scientific-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-30" },
    { path: "/cipher-mining-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-23" },
    { path: "/bitdeer-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-30" },
    { path: "/lancium-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-30" },
    { path: "/galaxy-digital-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/hut-8-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-10-27" },
    { path: "/texas-blockchain-council", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-09-30" },
    { path: "/satoshi-nakamoto-institute", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-10-27" },
    { path: "/pierre-rochard-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-10-27" },
    { path: "/central-texas-gun-works-bitcoin", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-11-14" },
    { path: "/early-bitcoin-merchants-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-09-05" },
    { path: "/texas-bitcoin-bills-that-died", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-09-01" },
    { path: "/invest-in-texas-bitcoin", priority: 0.7, changeFrequency: "monthly" as const, lastMod: [watchUpdated, "2026-12-02"].sort().at(-1)! },
    { path: "/texas-bitcoin-case-tracker", priority: 0.8, changeFrequency: "daily" as const, lastMod: trackerDerived.lastUpdated },
    { path: "/texas-crypto-enforcement-report", priority: 0.7, changeFrequency: "weekly" as const, lastMod: [trackerDerived.lastUpdated, "2026-12-23"].sort().at(-1)! },
    { path: "/what-texas-law-says-about-bitcoin", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-11-30" },
    { path: "/rockdale-texas-bitcoin", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-10-26" },
    { path: "/fort-worth-bitcoin", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-10-27" },
    { path: "/did-bitcoin-mining-cause-the-2021-blackout", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-10-26" },
    { path: "/texas-crypto-kiosk-scams", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-11-15" },
    { path: "/doctor-bitcoin", priority: 0.6, changeFrequency: "yearly" as const, lastMod: "2026-07-22" },
    { path: "/doctor-bitcoin-interviews", priority: 0.6, changeFrequency: "monthly" as const, lastMod: "2026-07-22" },
    { path: "/events", priority: 0.8, changeFrequency: "weekly" as const, lastMod: [...directoryDates, LAST_VERIFIED_ISO, "2026-12-06"].sort().at(-1)! },
    { path: "/events/submit", priority: 0.4, changeFrequency: "yearly" as const, lastMod: "2026-11-30" },
    { path: "/es/empieza-aqui", priority: 0.6, changeFrequency: "monthly" as const, lastMod: "2026-12-06" },
    { path: "/texas-bitcoin-resources", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/bitcoin-mining-ercot", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-23" },
    { path: "/puct-58000-large-load-grid-fees", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-23" },
    { path: "/bitcoin-mining-calculator-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/rented-hashrate-cloud-mining", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-10-05" },
    { path: "/bitcoin-estate-planning-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-12" },
    { path: "/texas-gold-vs-bitcoin", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-08-30" },
    { path: "/texas-bitcoin-miners-ai-pivot", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-31" },
    { path: "/bitcoin-frontier-stack-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-11-30" },
    { path: "/run-a-bitcoin-node-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-11-30" },
    { path: "/bitcoin-privacy-guide-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-11-30" },
    { path: "/bitcoin-money-transmission-texas", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-12" },
    { path: "/bitcoin-taxes-texas", priority: 0.8, changeFrequency: "monthly" as const, lastMod: "2026-12-12" },
    { path: "/zcash-privacy-coins-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-05" },
    { path: "/ai-quantum-bitcoin-security-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-12-05" },
    { path: "/bitcoin-energy-engineering-texas", priority: 0.7, changeFrequency: "monthly" as const, lastMod: "2026-10-21" },
    { path: "/texas-bitcoin-bills-2027", priority: 0.7, changeFrequency: "weekly" as const, lastMod: "2026-11-15" },
    { path: "/texas-crypto-archive", priority: 0.5, changeFrequency: "monthly" as const, lastMod: "2026-09-01" },
    { path: "/about", priority: 0.5, changeFrequency: "yearly" as const, lastMod: "2026-12-16" },
    { path: "/disclosure", priority: 0.5, changeFrequency: "yearly" as const, lastMod: "2026-12-16" },
    { path: "/partners", priority: 0.5, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/texas-online-casino", priority: 0.5, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/texas-gambling-bills-2027", priority: 0.5, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/where-to-buy-bitcoin-texas", priority: 0.5, changeFrequency: "monthly" as const, lastMod: "2026-12-16" },
    { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" as const, lastMod: "2026-12-16" },
  ];

  const staticEntries = routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: new Date(r.lastMod),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // District hubs — inherit the dataset's generation date, like the tracker.
  const districtEntries = DISTRICTS.map((d) => ({
    url: `${site.url}/texas-bitcoin-case-tracker/district/${d.slug}`,
    lastModified: new Date(trackerDerived.lastUpdated),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  // Per-case pages — every search-indexed case (adjudicated, charge-only, and
  // genuine asset-seizure announcements alike; only non-case announcements are
  // excluded). Track changes to the dataset and the case record template.
  const caseEntries = indexedCasePages().map((c) => ({
    url: `${site.url}/texas-bitcoin-case-tracker/${c.slug}`,
    lastModified: new Date([trackerDerived.lastUpdated, "2026-12-02"].sort().at(-1)!),
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  const cityEntries = cities.map((c) => ({
    url: `${site.url}${cityPath(c)}`,
    lastModified: new Date(Math.max(...[c.published, c.last_verified, LAST_VERIFIED_ISO, "2026-12-06",
      ...[...meetups, ...conferences].filter(record => record.metro === c.name).map(record => record.last_verified)].map(Date.parse))),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const flyers = cityEntries.map((entry) => ({ ...entry, url: entry.url + "/flyer" }));
  return [...staticEntries, ...districtEntries, ...caseEntries, ...cityEntries, ...flyers, { url: site.url + "/sources", lastModified: new Date("2026-12-06") }];
}
