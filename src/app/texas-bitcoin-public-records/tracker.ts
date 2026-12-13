import { riotSources } from "@/lib/riot";
import { sources } from "./records.json";

export const cases = [
  {
    county: "Navarro", project: "Riot Corsicana LLC", basis: "County packet",
    source: sources[3].url, percent: 50, start: 2025, years: 10,
    terms: "Qualifying improvements and added tangible personal property",
    jobs: "15 by Jan 1, 2025 · 140 total by Jan 1, 2026",
    actualFte: null, reliefUsd: null, compliance: "Unverified",
    next: "Check the signed counterparts, 2026 certification and site staffing schedules. Match each year’s exempt value to the county tax bill.",
  },
  {
    county: "Milam", project: "Riot Rockdale data center", basis: "KXXV reporting",
    source: riotSources.find(s => s.id === 35)!.url, percent: 75, start: 2028, years: 10,
    terms: "Data center project with reported payments in lieu of taxes",
    jobs: null, actualFte: null, reliefUsd: null, compliance: "Future term",
    next: "Obtain the signed agreement and payment schedule. Check which property qualifies, whether hiring conditions apply and how payments offset forgone taxes.",
  },
];
