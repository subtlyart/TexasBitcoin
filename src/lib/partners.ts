import data from "@/data/partners.json";
import { eligible } from "./partner-policy.mjs";
import { siteIndex } from "./site-index";

export type Partner = {
  slug: string;
  name: string;
  category: "exchange" | "sweepstakes" | "crypto-casino" | "custody" | "hardware" | "mining" | "other";
  url: string;
  code: string | null;
  utm: Record<string, string>;
  status: "draft" | "paused" | "live";
  disclosure_note: string;
  fee_model: "flat" | "referral";
  last_verified: string;
  allowed_paths: string[];
  excluded_paths: string[];
  texas_record: string | null;
};

export function placements(path: string) {
  if (!siteIndex.some(page => page.href === path && page.commercial)) return [];
  return (data.partners as Partner[]).filter(p => eligible(p, path));
}
