import auditArticle from "@/app/ai-quantum-bitcoin-security-texas/article.json";
import { trackerStats } from "@/lib/case-tracker";
import { cities } from "@/lib/cities";
import { socialCardSize } from "@/lib/graphic-theme";

export const cards: Record<string, { title: string; kicker: string; stat?: string }> = {
  "bitcoin-mining-map-texas": { title: "Texas Bitcoin Mining Map", kicker: "The grid", stat: "Capacity · AI conversions" },
  "history-of-bitcoin-in-texas": { title: "The History of Bitcoin in Texas", kicker: "History & places", stat: "2014 → 2025" },
  "texas-bitcoin-public-records": { title: "Texas Bitcoin in the public record", kicker: "Investigations" },
  research: { title: "Texas Bitcoin Research Library", kicker: "Reports and data" },
  "texas-bitcoin-by-the-numbers-2026": { title: "Texas Bitcoin by the Numbers", kicker: "2026 annual report" },
  "bitcoin-country": { title: "Bitcoin Country", kicker: "History & places", stat: "Three Texas stories" },
  "buy-house-bitcoin-texas": { title: "Can I buy a house with Bitcoin in Texas?", kicker: "Texas real estate" },
  "accepting-bitcoin-texas": { title: "Can a Texas business accept Bitcoin?", kicker: "Texas merchant guide" },
  "kristi-hobbs-ercot": { title: "Kristi Hobbs on Bitcoin mines and the Texas grid", kicker: "Voices" },
  events: { title: "Texas Bitcoin Events — Meetups & Conferences", kicker: "Texas community" },
  "bitcoin-mining-ercot": { title: "Bitcoin Mining and ERCOT: How the Texas Grid Treats Miners", kicker: "The grid", stat: "54B kWh LFL · SB 6" },
  "puct-58000-large-load-grid-fees": { title: "How Texas Will Bill Large Loads for the Grid", kicker: "The grid", stat: "12CP · 85% minimum" },
  "buy-and-hold-bitcoin-texas": { title: "Buy and Hold Bitcoin in Texas", kicker: "Reference", stat: "The coin, not the pitch" },
  "ercot-bitcoin": { title: "ERCOT and Bitcoin: The Load It Counts as a Resource", kicker: "The grid" },
  "start-here": { title: "Start Here — New to Bitcoin in Texas?", kicker: "Getting started" },
  "texas-bitcoin-case-tracker": { title: "Texas Bitcoin Case Tracker", kicker: "Enforcement", stat: `${trackerStats.case_count} DOJ releases` },
  "texas-bitcoin-law-timeline": { title: "The Texas Bitcoin Law Timeline", kicker: "Law & policy", stat: "2014 – 2026" },
  "texas-comptroller-bitcoin": { title: "The Texas Comptroller and Bitcoin: The Office That Holds It", kicker: "Reserve custody" },
  "texas-strategic-bitcoin-reserve": { title: "The Texas Strategic Bitcoin Reserve", kicker: "Law & policy", stat: "SB 21 · $10M" },
  "texas-bitcoin-reserve-report": { title: "The First Texas Bitcoin Reserve Report", kicker: "Reserve reporting" },
  "who-holds-the-texas-bitcoin-reserve": { title: "Who Holds the Texas Bitcoin Reserve?", kicker: "Reserve custody" },
  "ai-quantum-bitcoin-security-texas": { title: auditArticle.headline, kicker: "The base layer", stat: "AI bugs · quantum keys" },
  "zcash-privacy-coins-texas": { title: "Privacy Comes to Wall Street, and Maybe to Dallas", kicker: "Texas law" },
  ...Object.fromEntries(cities.map(city => ["events-" + city.slug, {
    title: `Bitcoin Meetups in ${city.name}, Texas`, kicker: "Metro events",
  }])),
};

export function cardImages(key: string) {
  return [{ url: "/reference-card/" + key, ...socialCardSize, alt: cards[key].title }];
}
