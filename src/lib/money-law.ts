// Texas Money Law & Strategic Reserve tracker: typed access to
// src/data/money-law.json. The JSON is the editable source of truth, and
// scripts/validate-data.mjs checks it on every build. Reserve custody *status*
// (the "who holds what, right now" rows) is not duplicated here: it is read
// from lib/custody.ts, so the custody watch page and this tracker can't drift.

import data from "@/data/money-law.json";

export const MONEY_LAW_CATEGORIES = [
  "Statute",
  "Reserve Custody",
  "Regulatory Guidance",
  "Case Law",
] as const;

export type MoneyLawCategory = (typeof MONEY_LAW_CATEGORIES)[number];

export type MoneyLawStatus =
  | "enacted"
  | "in-force"
  | "pending"
  | "died"
  | "guidance"
  | "precedent";

export const STATUS_LABELS: Record<MoneyLawStatus, string> = {
  enacted: "Enacted",
  "in-force": "In force",
  pending: "Pending",
  died: "Died",
  guidance: "Guidance",
  precedent: "Federal precedent",
};

export interface MoneyLawSource {
  label: string;
  source_url: string;
  last_verified: string;
}

export interface MoneyLawMilestone {
  id: string;
  title: string;
  date: string;
  category: MoneyLawCategory;
  status: MoneyLawStatus;
  actor: string;
  summary: string;
  source_url: string;
  source_label: string;
  additional_sources?: MoneyLawSource[];
  related_href?: string;
  last_verified: string;
}

export const MONEY_LAW_LAST_VERIFIED: string = data.last_verified;

export const moneyLawMilestones = (data.milestones as MoneyLawMilestone[])
  .slice()
  .sort((a, b) => a.date.localeCompare(b.date));

const MONTHS = [
  "January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December",
];

/** Format an ISO date without going through Date (no timezone drift). */
export function formatIsoDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
