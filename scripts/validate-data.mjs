#!/usr/bin/env node
// Validates the hand-edited structured data files before every build.
// Run: npm run validate   (also runs automatically as `prebuild` and in CI)
//
// Each file has a schema below: required fields, enums, and format checks.
// Errors name the file, the entry, and the field, so an editor can fix a
// typo in seconds. Exit code 1 on any error.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const errors = [];

const isIsoDate = (v) => {
  if (typeof v !== "string" || !ISO.test(v)) return false;
  const [y, m, d] = v.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
};
const isHttpsUrl = (v) => {
  try {
    return new URL(v).protocol === "https:";
  } catch {
    return false;
  }
};
const nonEmpty = (v) => typeof v === "string" && v.trim().length > 0;

const SCHEMAS = {
  "src/data/money-law.json": {
    list: "milestones",
    key: "id",
    required: ["id", "title", "date", "category", "status", "actor", "summary", "source_url", "source_label", "last_verified"],
    enums: {
      category: ["Statute", "Reserve Custody", "Regulatory Guidance", "Case Law"],
      status: ["enacted", "in-force", "pending", "died", "guidance", "precedent"],
    },
    dates: ["date", "last_verified"],
    urls: ["source_url"],
    sitePaths: ["related_href"],
  },
  "src/data/cities.json": {
    list: "cities",
    key: "slug",
    required: ["slug", "name", "region", "summary", "district_slug", "source_url", "source_label", "last_verified"],
    enums: {
      metro: ["Austin", "Dallas–Fort Worth", "Houston", "San Antonio", null],
      district_slug: ["northern", "southern", "eastern", "western"],
    },
    dates: ["last_verified"],
    urls: ["source_url"],
    slugs: ["slug"],
  },
};

const today = new Date().toISOString().slice(0, 10);

for (const [file, schema] of Object.entries(SCHEMAS)) {
  let data;
  try {
    data = JSON.parse(readFileSync(join(root, file), "utf8"));
  } catch (e) {
    errors.push(`${file}: cannot parse JSON (${e.message})`);
    continue;
  }
  if (!isIsoDate(data.last_verified)) errors.push(`${file}: top-level last_verified must be YYYY-MM-DD`);
  const rows = data[schema.list];
  if (!Array.isArray(rows) || rows.length === 0) {
    errors.push(`${file}: "${schema.list}" must be a non-empty array`);
    continue;
  }
  const seen = new Set();
  rows.forEach((row, i) => {
    const where = `${file} › ${schema.list}[${i}]${row?.[schema.key] ? ` (${row[schema.key]})` : ""}`;
    for (const f of schema.required) if (!nonEmpty(row[f])) errors.push(`${where}: missing required field "${f}"`);
    for (const [f, allowed] of Object.entries(schema.enums ?? {})) {
      if (f in row || !allowed.includes(null)) {
        if (!allowed.includes(row[f] ?? null)) errors.push(`${where}: "${f}" is "${row[f]}", expected one of ${allowed.map(String).join(", ")}`);
      }
    }
    for (const f of schema.dates ?? []) {
      if (row[f] !== undefined && !isIsoDate(row[f])) errors.push(`${where}: "${f}" must be a real date as YYYY-MM-DD`);
      else if (row[f] > today) errors.push(`${where}: "${f}" (${row[f]}) is in the future`);
    }
    for (const f of schema.urls ?? []) if (row[f] !== undefined && !isHttpsUrl(row[f])) errors.push(`${where}: "${f}" must be an https:// URL`);
    for (const f of schema.sitePaths ?? []) if (row[f] !== undefined && !/^\/[a-z0-9\-/#]*$/.test(row[f])) errors.push(`${where}: "${f}" must be an on-site path like /some-page`);
    for (const f of schema.slugs ?? []) if (row[f] !== undefined && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(row[f])) errors.push(`${where}: "${f}" must be lowercase-kebab-case`);
    for (const s of row.additional_sources ?? []) {
      if (!nonEmpty(s.label) || !isHttpsUrl(s.url)) errors.push(`${where}: each additional_sources item needs a label and an https:// url`);
    }
    if (row[schema.key] !== undefined) {
      if (seen.has(row[schema.key])) errors.push(`${where}: duplicate ${schema.key} "${row[schema.key]}"`);
      seen.add(row[schema.key]);
    }
  });
  if (!errors.some((e) => e.startsWith(file))) console.log(`✓ ${file}: ${rows.length} entries`);
}

if (errors.length) {
  console.error(`\n✗ ${errors.length} data error(s):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
