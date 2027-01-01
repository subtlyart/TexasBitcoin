// Read the HTML readers receive, so citation lists and feed dates have one editor.
import { eligible } from "../src/lib/partner-policy.mjs";
import { mkdir, readdir, readFile, writeFile, access, copyFile } from "node:fs/promises";
import htmlParser from "next/dist/compiled/node-html-parser/index.js";

const { parse } = htmlParser;
// Next's deployment adapter stores prerenders by route hash. next start uses
// the ordinary app directory. Present both as the same set of route files.
const cache = ".next/server/route-cache";
const adapted = await access(".next/server/app/search-index.json.body").then(() => false, () => true);
const dir = adapted ? cache : ".next/server/app";
const artifacts = new Map();
for (const relative of await readdir(dir, { recursive: true })) {
  if (!relative.endsWith(".body") && !relative.endsWith(".html")) continue;
  const key = adapted ? relative.split("/$/")[1] : relative;
  if (key) artifacts.set(key, dir + "/" + relative);
}
const origin = "https://texasbitcoin.com";
const read = (path) => readFile(path, "utf8");
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);
// Freeze both formats under a new date when the published records change.
const milestonePath = "mining-ai-milestones/milestones.";
const edition = JSON.parse(await read(artifacts.get(milestonePath + "json.body"))).version;
for (const ext of ["csv", "json"]) {
  const snapshot = "public/history/milestones-" + edition + "." + ext;
  if (await read(snapshot) !== await read(artifacts.get(milestonePath + ext + ".body"))) {
    throw new Error("Milestone edition differs from " + snapshot + ". Publish a new dated edition.");
  }
}
const pages = new Map();
const descriptions = new Map();
const records = new Map();
const entries = [];
const glossaryTerms = [];
const inbound = new Set();
const links = [];
const anchors = new Map();
const errors = [];
const index = JSON.parse(await read(artifacts.get("search-index.json.body")));
const searchable = new Set(index.map((item) => item.href));
const sitemap = parse(await read(artifacts.get("sitemap.xml.body")));
const sitemapRows = new Map(sitemap.querySelectorAll("url").map((row) => [
  new URL(row.querySelector("loc").text).pathname, row,
]));
const listed = new Set(sitemapRows.keys());
const flagshipPages = new Set([
  "/zcash-privacy-coins-texas", "/texas-strategic-bitcoin-reserve",
  "/texas-bitcoin-law-timeline", "/texas-comptroller-bitcoin", "/buy-and-hold-bitcoin-texas",
]);
const lastModified = (path) => sitemapRows.get(path)?.querySelector("lastmod")?.text;
// First appearance on main, from git log --first-parent --diff-filter=A for
// these reference pages. Article publication dates come from their JSON-LD.
const referencePublished = new Map(Object.entries({
  "/texas-online-casino": "2026-12-16",
  "/texas-gambling-bills-2027": "2026-12-16",
  "/where-to-buy-bitcoin-texas": "2026-12-16",
  "/mining-ai-milestones": "2026-12-31",
  "/research": "2026-12-31",
  "/start-here": "2026-10-13T23:34:04-05:00",
  "/texas-bitcoin-glossary": "2026-10-14T00:25:07-05:00",
  "/events": "2026-07-08T17:08:40-05:00",
  "/es/empieza-aqui": "2026-11-29T19:17:25-06:00",
  "/texas-bitcoin-resources": "2026-07-27T18:18:56-05:00",
  "/bitcoin-mining-calculator-texas": "2026-10-31T15:41:37-05:00",
}));
const texasToday = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const partners = JSON.parse(await read("src/data/partners.json")).partners;
const ledger = JSON.parse(await read("src/data/reserve-ledger.json"));
const eventData = JSON.parse(await read("src/data/events.json"));
const cities = eventData.cities;
for (const city of cities) {
  for (const suffix of ["", "/flyer"]) referencePublished.set("/events/" + city.slug + suffix, city.published);
}
function addEntry(path, title, published, modified) {
  const first = Date.parse(published);
  const last = Math.max(first, Date.parse(modified), Date.parse(lastModified(path) ?? modified));
  if (!Number.isFinite(last)) throw new Error("Invalid feed dates for " + path);
  const updated = new Date(last).toISOString();
  entries.push({ path, title, published: new Date(first).toISOString(), updated });
  const stamp = sitemapRows.get(path)?.querySelector("lastmod");
  if (stamp) stamp.set_content(updated);
}
const official = (u) => /(?:\.gov|\.uscourts\.gov)$/.test(u.hostname) || /(^|\.)(ercot\.com|txsmartbuy\.gov|federalreserve\.org|capitol\.state\.tx\.us|statutes\.legis\.state\.tx\.us)$/.test(u.hostname);
function record(url, label, path) {
  if (!URL.canParse(url) || !/^https?:$/.test(new URL(url).protocol)) return;
  const key = new URL(url).href;
  if (new URL(key).origin === origin) return;
  if (!records.has(key)) records.set(key, { label: label || key, pages: new Set() });
  records.get(key).pages.add(path);
}
for (const [file, location] of artifacts) {
  if (!file.endsWith(".html") || file.startsWith("_") || file === "404.html" || file === "500.html") continue;
  const path = file === "index.html" ? "/" : "/" + file.slice(0, -5);
  const doc = parse(await read(location));
  const title = doc.querySelector("h1")?.text.trim() || path;
  pages.set(path, title);
  const description = doc.querySelector("#short-answer")?.text || doc.querySelector('meta[name="description"]')?.getAttribute("content");
  if (description) descriptions.set(path, description.replace(/\s+/g, " ").trim());
  anchors.set(path, new Set(doc.querySelectorAll("[id]").map((el) => el.id)));
  const schemas = doc.querySelectorAll('script[type="application/ld+json"]').map(script => {
    try {
      const root = JSON.parse(script.innerHTML);
      for (const graph of [].concat(root)) {
        if (graph["@context"] !== "https://schema.org") throw new Error("missing schema.org context");
        for (const node of graph["@graph"] ?? [graph]) {
          if (typeof node["@type"] !== "string" || !node["@type"]) throw new Error("missing node type");
          if (["BreadcrumbList", "ItemList"].includes(node["@type"]) &&
              !(Array.isArray(node.itemListElement) && node.itemListElement.every((item, i) =>
                item["@type"] === "ListItem" && item.position === i + 1 && (item.name || item.item?.name)))) throw new Error("invalid list entries");
        }
      }
      return root;
    } catch (cause) {
      throw new Error("Invalid JSON-LD on " + path, { cause });
    }
  });
  for (const svg of doc.querySelectorAll("svg")) {
    const box = (svg.getAttribute("viewBox") ?? "").trim().split(/[ ,]+/).map(Number);
    if (box.length !== 4 || !box.every(Number.isFinite) || box[2] <= 0 || box[3] <= 0) errors.push(path + " invalid SVG viewBox");
    if (svg.getAttribute("role") === "img" && !svg.querySelector("title")?.text.trim()) errors.push(path + " unnamed graphic");
  }
  for (const img of doc.querySelectorAll("img")) if (!img.hasAttribute("alt")) errors.push(path + " image missing alt");
  for (const placement of doc.querySelectorAll("[data-partner]")) {
    if (!index.some(entry => entry.href === path && entry.commercial) ||
        !placement.querySelector('[data-disclosure] a[href="/disclosure"]') ||
        !partners.some(p => eligible(p, path))) errors.push(path + " unauthorized commercial module");
  }
  for (const a of doc.querySelectorAll("a[href]")) {
    const u = new URL(a.getAttribute("href"), origin + path);
    if (u.origin === origin) {
      if (u.pathname.startsWith("/r/")) {
        const partner = partners.find(p => "/r/" + p.slug === u.pathname);
        if (!partner || partner.fee_model !== "referral" || !eligible(partner, path) ||
            !index.some(entry => entry.href === path && entry.commercial) ||
            u.searchParams.get("from") !== path || a.getAttribute("rel") !== "sponsored nofollow noopener" ||
            !a.closest("[data-partner]")?.querySelector('[data-disclosure] a[href="/disclosure"]'))
          errors.push(path + " invalid or undisclosed referral");
        continue;
      }
      links.push([path, u.pathname, decodeURIComponent(u.hash.slice(1))]);
      if (u.pathname !== path) inbound.add(u.pathname);
    }
    else if (official(u)) record(u.href, a.text.trim(), path);
  }
  if (doc.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex")) {
    if (path !== "/the-seam" && !/^\/texas-bitcoin-case-tracker\/[^/]+$/.test(path)) errors.push("Unexpected noindex directive: " + path);
    if (listed.has(path) || searchable.has(path)) errors.push(path + " indexed despite noindex");
    continue;
  }
  if (["/", "/texas-bitcoin-reserve-report", "/who-holds-the-texas-bitcoin-reserve", "/texas-strategic-bitcoin-reserve", "/texas-bitcoin-law-timeline", "/texas-comptroller-bitcoin", "/buy-and-hold-bitcoin-texas", "/invest-in-texas-bitcoin"].includes(path)) {
    const panel = doc.querySelector('aside[aria-label="Reserve status"]');
    if (!panel || !panel.querySelectorAll("a").some(a => a.getAttribute("href") === ledger.funds.source_url) ||
        !panel.text.includes(ledger.stages.find(s => s.id === "rfp").summary) ||
        !panel.text.includes("$" + ledger.valuation.close_usd.toFixed(2)) ||
        !panel.text.includes("Report " + ledger.reporting.status)) errors.push(path + " divergent reserve status");
  }
  if (path === "/texas-strategic-bitcoin-reserve") {
    // Milestones panel: every ledger date rendered once, with its source and a status that matches the build date.
    const rows = doc.querySelectorAll("#reserve-ledger li[data-status]");
    const expected = [ledger.reporting.due, ledger.office.date, ...ledger.legislative.map(l => l.date), ...ledger.funds.tranches.map(t => t.date)];
    for (const date of expected) if (!rows.some(li => li.querySelector(`time[datetime="${date}"]`))) errors.push(path + " milestone missing date " + date);
    for (const li of rows) {
      const date = li.querySelector("time")?.getAttribute("datetime");
      if (!li.querySelector('a[href^="https://"]')) errors.push(path + " milestone without source: " + li.id);
      const pendingByDate = date && date > texasToday;
      if (li.getAttribute("data-status") === "confirmed" && pendingByDate) errors.push(path + " future milestone marked confirmed: " + li.id);
    }
    if (ledger.reporting.status !== "published" && rows.find(li => li.id === "milestone-biennial-report")?.getAttribute("data-status") !== "pending") errors.push(path + " unpublished report not shown as pending");
  }
  if (flagshipPages.has(path)) {
    const bar = doc.querySelector('nav[aria-label="Stack layer"]');
    const destinations = new Set(bar?.querySelectorAll("a").map((link) => link.getAttribute("href")));
    for (const href of ["/texas-strategic-bitcoin-reserve#reserve-ledger", "/texas-bitcoin-law-timeline#money-law-tracker", "/who-holds-the-texas-bitcoin-reserve", "/texas-bitcoin-case-tracker"]) {
      if (!destinations.has(href)) errors.push(path + " tracker bar missing " + href);
    }
  }
  for (const event of eventData.conferences) {
    const city = cities.find(c => c.name === event.metro);
    if (path !== "/events" && (!city || path !== "/events/" + city.slug)) continue;
    const row = doc.querySelectorAll("li").find(li => li.querySelectorAll("a").some(a => a.getAttribute("href") === event.url && a.text.includes(event.name)));
    if (!row) { errors.push(path + " missing conference: " + event.name); continue; }
    const label = `${event.edition_year} Edition Held — Check Organizer for ${event.edition_year + 1} Dates`;
    const record = row.querySelector('script[type="application/ld+json"]');
    if (Boolean(event.start_date && event.end_date) !== Boolean(record)) errors.push(path + " missing or undated Event: " + event.name);
    if (record) {
      const data = JSON.parse(record.innerHTML);
      if (data["@type"] !== "Event" || data.name !== event.name || data.startDate !== event.start_date || data.endDate !== event.end_date || data.url !== event.url) errors.push(path + " conference schema drift: " + event.name);
    }
    if (record && [event.start_date, event.end_date].some(date => !row.querySelector(`time[datetime="${date}"]`))) {
      errors.push(path + " missing visible conference date range: " + event.name);
    }
    const held = event.end_date && event.end_date < texasToday || event.next_edition_status === "completed_awaiting_next";
    const badge = row.querySelector(".directory-status");
    if (held && (!row.text.includes(label) || !badge?.text.trim().endsWith("Edition held"))) {
      errors.push(path + " incorrect completed edition status for " + event.name);
    }
    if (held && event.start_date && event.end_date && path === "/events") {
      const rows = doc.querySelectorAll(".calendar-row").filter(r => r.text.startsWith(event.name + " "));
      if (!rows.length || rows.some(r => !r.text.includes("Edition held") || r.querySelector('[data-state="confirmed"]'))) {
        errors.push(path + " calendar marks a completed edition incorrectly: " + event.name);
      }
    }
    const visibleRow = parse(row.toString());
    for (const script of visibleRow.querySelectorAll("script")) script.remove();
    if (/\b\d{4}-\d{2}-\d{2}\b/.test(visibleRow.text)) errors.push(path + " visible ISO date for " + event.name);
  }
  if (path === "/events") {
    for (const city of cities) {
      const region = doc.querySelector("#" + city.slug);
      const hub = "/events/" + city.slug;
      if (!region?.querySelector(`a[href="${hub}"]`) || !region.querySelector(`a[href="${hub}/flyer"]`) ||
          !region.querySelector(`time[datetime="${city.last_verified}"]`)) errors.push("Incomplete city listing: " + hub);
    }
  }
  for (const city of cities) {
    const hub = "/events/" + city.slug;
    if (path === hub + "/flyer") {
      const expected = eventData.meetups.filter(m => m.metro === city.name);
      const rows = doc.querySelectorAll("ul.flyer-list li");
      if (rows.length !== expected.length || expected.some(m => !rows.some(row =>
        row.querySelector("strong")?.text === m.name &&
        row.querySelector("a")?.getAttribute("href") === m.url &&
        row.querySelector("time")?.getAttribute("datetime") === m.last_verified))) {
        errors.push(path + " flyer differs from verified meetup records");
      }
    }
    if (path === hub) {
      const siblings = doc.querySelector('nav[aria-label="Other Texas cities"]')?.querySelectorAll("a").map(a => a.getAttribute("href")) ?? [];
      if (siblings.length !== cities.length - 1 || cities.some(other => other !== city && !siblings.includes("/events/" + other.slug))) {
        errors.push(path + " incomplete other-hubs navigation");
      }
      if (!doc.querySelector(`a[href="${hub}/flyer"]`) || !doc.querySelector('a[lang="es"][href="/es/empieza-aqui"]')) {
        errors.push(path + " missing flyer or Spanish guide");
      }
    }
    if (path !== "/events" && path !== hub) continue;
    const region = path === hub ? doc : doc.querySelector("#" + city.slug);
    const expected = eventData.meetups.filter(m => m.metro === city.name);
    const rows = region?.querySelectorAll("[data-meetup-rows] li") ?? [];
    if (rows.length !== expected.length || expected.some(m => !rows.some(row =>
      row.querySelector("h3,h4")?.text.trim() === m.name &&
      row.querySelector("a")?.getAttribute("href") === m.url &&
      row.querySelector("time")?.getAttribute("datetime") === m.last_verified))) {
      errors.push(path + " meetup records differ from events.json for " + city.name);
    }
  }
  if (!searchable.has(path)) errors.push("Missing from command palette: " + path);
  if (!listed.has(path)) errors.push("Missing from sitemap: " + path);
  if (referencePublished.has(path)) addEntry(path, title, referencePublished.get(path), lastModified(path));
  const visible = parse(doc.toString());
  for (const el of visible.querySelectorAll("script, style, template, .gloss-pop, [hidden]")) el.remove();
  const normalize = value => value.replace(/\s+/g, " ").trim();
  const copy = normalize(visible.querySelector("body").text);
  const visibleLinks = new Set(visible.querySelectorAll("a[href]").map(a => new URL(a.getAttribute("href"), origin + path).href));
  // Check the published copy, including FAQ answers, separately from frozen datasets.
  if (["/bitcoin-mining-map-texas", "/texas-bitcoin-miners-ai-pivot", "/galaxy-digital-bitcoin",
    "/mining-ai-milestones", "/the-disappearing-bitcoin-mine"].includes(path)) {
    if (!copy.includes("by June 30, 2026") || !copy.includes("133 MW") ||
        ![...visibleLinks].some(url => url.endsWith("/glxy-20260630xpressrelease.htm"))) {
      errors.push(path + " missing Helios service date, capacity or quarterly evidence");
    }
    if (/133 MW[^.]{0,55}(?:in|on) July (?:6, )?2026|on July 6, 2026,? (?:Galaxy|it) delivered|Helios deliver on July/i.test(copy)) {
      errors.push(path + " confuses the July announcement with the Helios handover");
    }
  }
  const checkText = (field, value) => {
    if (typeof value !== "string" || !value || !copy.includes(normalize(value))) errors.push(path + " invisible " + field + ": " + value);
  };
  if (flagshipPages.has(path) && path !== "/zcash-privacy-coins-texas" && !doc.querySelector("#short-answer")) errors.push(path + " missing answer capsule");
  if (visible.querySelectorAll("h2").some(h => /^(frequently asked questions|preguntas frecuentes)$/i.test(h.text.trim())) &&
      !schemas.flatMap(s => s["@graph"] ?? s).some(s => s["@type"] === "FAQPage")) errors.push(path + " missing FAQ schema");
  if (path === "/texas-bitcoin-glossary" && !schemas.some(s => s["@type"] === "DefinedTermSet")) errors.push(path + " missing glossary schema");
  for (const root of schemas) {
    for (const obj of root["@graph"] ?? (Array.isArray(root) ? root : [root])) {
      if (typeof obj["@type"] !== "string" || !obj["@type"]) errors.push(path + " schema node missing type");
      for (const ref of [].concat(obj.citation || [])) record(ref.url || ref, ref.name, path);
      const article = ["Article", "NewsArticle", "BlogPosting", "Report", "TechArticle"].includes(obj["@type"]);
      for (const field of ["name", "headline", "description"]) {
        if (obj[field]) checkText(field, obj[field]);
      }
      const kind = obj["@type"];
      if (kind === "Event" && (obj.location?.["@type"] !== "Place" || obj.subjectOf?.["@type"] !== "CreativeWork")) errors.push(path + " invalid event record");
      if (article || ["FAQPage", "DefinedTermSet", "Event"].includes(kind)) {
        const work = kind === "Event" ? obj.subjectOf : obj;
        if (!work || !Array.isArray(work.citation) || !work.citation.length) errors.push(path + " missing " + kind + " citations");
        for (const ref of work?.citation ?? []) {
          if (ref.name) checkText("citation label", ref.name);
          const url = ref.url || ref;
          if (!URL.canParse(url) || !["https:", "http:"].includes(new URL(url).protocol) || !visibleLinks.has(new URL(url).href)) errors.push(path + " invalid or invisible citation: " + url);
        }
        if (Date.parse(work?.dateModified) < Date.parse(work?.datePublished)) errors.push(path + " update precedes publication");
        for (const field of ["datePublished", "dateModified"]) {
          const value = work?.[field];
          const date = new Date(value);
          if (!/^\d{4}-\d{2}-\d{2}/.test(value) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value.slice(0, 10)) {
            errors.push(path + " invalid " + field);
            continue;
          }
          const formats = ["long", "short"].map(month => date.toLocaleDateString(path.startsWith("/es/") ? "es" : "en-US", {
            month, day: "numeric", year: "numeric", timeZone: "UTC",
          }));
          if (![value, ...formats].some(label => copy.includes(label))) errors.push(path + " missing visible " + field + ": " + value);
        }
      }
      if (kind === "FAQPage" && !(Array.isArray(obj.mainEntity) && obj.mainEntity.length && obj.mainEntity.every(q => q["@type"] === "Question" && q.acceptedAnswer?.["@type"] === "Answer"))) errors.push(path + " malformed FAQ");
      if (kind === "DefinedTermSet" && !(Array.isArray(obj.hasDefinedTerm) && obj.hasDefinedTerm.length && obj.hasDefinedTerm.every(t => t["@type"] === "DefinedTerm"))) errors.push(path + " malformed term set");
      if (article) {
        if (!obj.headline) errors.push(path + " missing article headline");
      }
      if (obj["@type"] === "FAQPage") for (const q of obj.mainEntity) {
        checkText("question", q.name);
        checkText("answer", q.acceptedAnswer.text);
        if (!copy.replace(/\s/g, "").includes(normalize(q.name + q.acceptedAnswer.text).replace(/\s/g, ""))) {
          errors.push(path + " FAQ answer is not paired with its visible question: " + q.name);
        }
      }
      if (obj["@type"] === "DefinedTermSet") for (const term of obj.hasDefinedTerm) {
        const url = new URL(term.url);
        if (url.origin !== origin || url.pathname !== path || !anchors.get(path).has(url.hash.slice(1))) errors.push(path + " glossary anchor: " + term.name);
        glossaryTerms.push({ url: url.href, name: term.name });
        checkText("term", term.name);
        checkText("definition", term.description);
        if ([].concat(term.sameAs ?? []).some(url => !visibleLinks.has(new URL(url).href))) errors.push(path + " missing glossary reference: " + term.name);
      }
      if (obj["@type"] === "ItemList") for (const entry of obj.itemListElement ?? []) {
        if (entry.item?.["@type"] !== "EventSeries") continue;
        checkText("meetup series", entry.item.name);
        if (!visibleLinks.has(entry.item.url)) errors.push(path + " missing meetup organizer link");
      }
      if (obj["@type"] === "Event") {
        for (const value of [obj.name, obj.location.name]) checkText("event", value);
        if (!visibleLinks.has(obj.url)) errors.push(path + " invisible organizer URL");
        if (obj.endDate < texasToday && obj.eventStatus?.endsWith("EventScheduled")) errors.push(path + " expired scheduled event");
      }
      if (article && descriptions.has(path) && doc.querySelector("#short-answer")) {
        const capsule = doc.querySelector("#short-answer").text.trim();
        const count = capsule.split(/\s+/).length;
        if (count < 45 || count > 60 || capsule !== obj.description) errors.push(path + " invalid answer capsule");
      }
      const datedReference = ["WebPage", "CollectionPage"].includes(obj["@type"]) && obj.datePublished;
      if (!article && !datedReference) continue;
      if (path.startsWith("/texas-bitcoin-case-tracker/")) continue;
      if (!obj.datePublished || !obj.dateModified) {
        errors.push("Missing article publication/update date: " + path);
        continue;
      }
      if (!referencePublished.has(path)) addEntry(path, obj.headline || title, obj.datePublished, obj.dateModified);
    }
  }
}
for (const path of [...listed].filter((p) => p.startsWith("/events/") || ["/es/empieza-aqui", "/buy-and-hold-bitcoin-texas", "/texas-comptroller-bitcoin", "/sources"].includes(p))) {
  if (!inbound.has(path)) errors.push("Missing internal navigation to " + path);
}
if (sitemapRows.size !== sitemap.querySelectorAll("url").length) errors.push("Duplicate sitemap entry");
if (searchable.size !== index.length) errors.push("Duplicate command-menu destination");
if (!searchable.has("/sources") || !listed.has("/sources")) errors.push("Sources must appear in search and sitemap");
for (const [from, to, hash] of links) {
  // The submission form reads this fragment to preselect a city.
  const formState = to === "/events/submit" && /^city=[a-z-]+$/.test(hash);
  if (hash && anchors.has(to) && !anchors.get(to).has(hash) && !formState) errors.push(from + " links to missing " + to + "#" + hash);
  if (pages.has(to) || ["/sources", "/feed.xml", "/rss.xml"].includes(to)) continue;
  try { await access("public" + to); } catch {
    if (!artifacts.has(to.slice(1) + ".body")) errors.push(from + " links to missing " + to);
  }
}
// The source index first reached main with #132. Its citations follow the
// reference pages, so their most recent change also updates the index.
const sourceIndexPublished = "2026-12-01T00:19:10-06:00";
addEntry("/sources", "Primary Record & Docket Index", sourceIndexPublished,
  entries.map((entry) => entry.updated).sort().at(-1));
const feedPaths = new Set(entries.map((e) => e.path));
if (feedPaths.size !== entries.length) errors.push("Duplicate canonical feed entry");
for (const path of listed) {
  const utility = ["/", "/about", "/disclaimer", "/disclosure", "/partners", "/events/submit"].includes(path);
  if (!utility && !path.startsWith("/texas-bitcoin-case-tracker/") && !feedPaths.has(path)) errors.push("Missing dated feed entry: " + path);
  if (!searchable.has(path) || (!pages.has(path) && path !== "/sources")) errors.push("Sitemap route missing from search or build: " + path);
}
for (const href of searchable) {
  const { pathname, hash } = new URL(href, origin);
  if (!listed.has(pathname) || (hash && !anchors.get(pathname)?.has(decodeURIComponent(hash.slice(1))))) errors.push("Invalid search destination: " + href);
}
for (const id of anchors.get("/texas-bitcoin-glossary") ?? []) {
  if (id.startsWith("term-") && !searchable.has("/texas-bitcoin-glossary#" + id)) errors.push("Missing glossary search entry: " + id);
}
for (const file of await readdir("src/app", { recursive: true })) {
  if (!/(^|\/)page\.tsx$/.test(file) || file.includes("[")) continue;
  const route = "/" + file.replace(/(^|\/)page\.tsx$/, "");
  if (!pages.has(route)) errors.push("Page missing static output: " + route);
}
const robots = await read(artifacts.get("robots.txt.body"));
if (!/^Allow: \/$/mi.test(robots) || !robots.includes("Sitemap: " + origin + "/sitemap.xml")) errors.push("robots.txt missing crawl or sitemap directive");
for (const path of referencePublished.keys()) if (!entries.some((entry) => entry.path === path)) errors.push("Missing reference feed entry: " + path);
if (errors.length) throw new Error([...new Set(errors)].join("\n"));
entries.sort((a,b) => b.updated.localeCompare(a.updated) || a.path.localeCompare(b.path));
await mkdir("public", { recursive: true });
await writeFile("public/feed.xml", `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>TexasBitcoin articles and references</title><id>${origin}/feed.xml</id><updated>${entries[0].updated}</updated><author><name>TexasBitcoin</name></author><link rel="self" href="${origin}/feed.xml"/><link href="${origin}/"/>
${entries.map((e) => `<entry><id>${origin}${e.path}</id><title>${escape(e.title)}</title><link href="${origin}${e.path}"/><published>${e.published}</published><updated>${e.updated}</updated><summary>${escape(e.title)}</summary></entry>`).join("\n")}</feed>`);
// Sitemaps expose lastmod; RSS uses pubDate and the Atom extension for updates.
await writeFile(artifacts.get("sitemap.xml.body"), sitemap.toString());
const glossaryFeedIndex = "<ul>" + glossaryTerms.map(t => `<li><a href="${escape(t.url)}">${escape(t.name)}</a></li>`).join("") + "</ul>";
const rssItems = entries.map((e) => `<item><title>${escape(e.title)}</title><link>${origin}${e.path}</link><guid>${origin}${e.path}</guid>${e.path === "/texas-bitcoin-glossary" ? "<description>" + escape(glossaryFeedIndex) + "</description>" : ""}<pubDate>${new Date(e.published).toUTCString()}</pubDate><atom:updated>${e.updated}</atom:updated></item>`);
// Utility pages and case records lack verified site publication dates. RSS
// permits undated items, so do not turn a DOJ announcement into a pubDate.
for (const path of listed) {
  if (feedPaths.has(path)) continue;
  const url = origin + path;
  const modified = lastModified(path);
  if (!Number.isFinite(Date.parse(modified))) throw new Error("Missing sitemap lastmod: " + path);
  rssItems.push(`<item><title>${escape(pages.get(path) || path)}</title><link>${url}</link><guid>${url}</guid><atom:updated>${new Date(modified).toISOString()}</atom:updated></item>`);
}
await writeFile("public/rss.xml", `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>TexasBitcoin</title><link>${origin}</link><description>Texas Bitcoin essays and reference updates</description><atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml"/><lastBuildDate>${new Date(entries[0].updated).toUTCString()}</lastBuildDate>
${rssItems.join("\n")}</channel></rss>`);
const rssLinks = new Set(parse(await read("public/rss.xml")).querySelectorAll("item guid").map(el => el.text));
for (const path of listed) {
  if (!rssLinks.has(origin + path)) throw new Error("RSS missing canonical page " + path);
}
const groups = new Map();
for (const [url, item] of records) {
  const u = new URL(url);
  const group = (official(u) ? "Primary records · " : "Other cited sources · ") + u.hostname.replace(/^www\./, "");
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push(`<li><a href="${escape(url)}">${escape(item.label)}</a><small> Cited in ${[...item.pages].sort().map((p) => `<a href="${escape(p)}">${escape(pages.get(p))}</a>`).join(", ")}</small></li>`);
}
// Pin the intended records so a removed citation cannot silently select another source.
const caseRows = JSON.parse(await read("src/data/texas-cases.json")).cases;
const sentencing = caseRows.find(row => row.id === "1b5b3144-d6a1-4815-8290-fa46deb42e68");
if (!sentencing) throw new Error("Source finder missing the selected DOJ sentencing record");

const finderTopics = [
  {
    question: "How does ERCOT connect large electricity users?",
    title: "PUCT Approves ERCOT's Batch Zero Process for Connecting Large Electricity Users While Protecting System Reliability for Texans",
    url: "https://www.ercot.com/news/release/06182026-puct-approves-ercots",
    guide: "/ercot-bitcoin", guideLabel: "ERCOT and Bitcoin",
  },
  {
    question: "When does Texas require a money-transmission license?",
    title: "Supervisory Memorandum 1037 · Regulatory Treatment of Virtual Currencies Under the Money Services Modernization Act (PDF)",
    url: "https://dob.texas.gov/sites/default/files/files/consumer-information/sm1037.pdf",
    guide: "/bitcoin-money-transmission-texas", guideLabel: "Texas licensing guide",
  },
  {
    question: "What was the outcome of a federal crypto case in Texas?",
    title: sentencing.title, url: sentencing.doj_url,
    guide: "/texas-bitcoin-case-tracker", guideLabel: "Browse the federal case tracker",
  },
];
const finderRows = finderTopics.map(({ question, title, url, guide, guideLabel }) => {
  if (!official(new URL(url)) || !records.get(url)?.pages.has(guide) || !listed.has(guide)) {
    throw new Error("Source finder missing primary citation on " + guide + ": " + url);
  }
  return `<li><h3>${escape(question)}</h3><a href="${escape(url)}">${escape(title)}</a><small><a href="${escape(guide)}">${escape(guideLabel)}</a></small></li>`;
}).join("");
const finder = `<section aria-labelledby="find-record"><h2 id="find-record">Find a primary record</h2><ul class="finder">${finderRows}</ul></section>`;
await writeFile("public/sources.html", `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Primary Record &amp; Docket Index · TexasBitcoin</title><link rel="canonical" href="${origin}/sources"><link rel="alternate" type="application/atom+xml" href="/feed.xml"><style>html{color-scheme:light dark}body{font:1rem/1.55 system-ui;max-width:65rem;margin:2rem auto;padding:0 1rem}details{padding:.4rem 0}summary{cursor:pointer;font-weight:600}li{margin:.65rem 0;overflow-wrap:anywhere}small{display:block}
.finder{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(17rem,100%),1fr));gap:0 1.5rem;list-style:none;margin:0;padding:0}
.finder li{border-top:1px solid currentColor;padding-top:.6rem;margin:0 0 .75rem}
.finder h3{font:600 1.12rem/1.35 Georgia,serif;margin:0 0 .25rem}
.finder a{display:inline-flex;align-items:center;min-height:44px;text-underline-offset:.16em}
.finder small{font-size:.875rem}
@media print{.finder li{break-inside:avoid}}</style></head><body><nav><a href="/">TexasBitcoin</a> · <a href="/feed.xml">Article feed</a></nav><main><h1>Primary Record &amp; Docket Index</h1>${finder}<h2>Browse by publisher</h2><nav aria-label="Find an agency">${[["capitol.texas.gov","Texas Legislature"],["dob.texas.gov","Department of Banking"],["txsmartbuy.gov","ESBD"],["sec.gov","SEC"],["fincen.gov","FinCEN"],["justice.gov","DOJ"],["ercot.com","ERCOT"]].filter(([host]) => groups.has("Primary records · " + host)).map(([host,label]) => `<a href="#${host}">${label}</a>`).join(" · ")}</nav><p>Open a publisher to find a record and the TexasBitcoin pages that cite it. Government and grid records appear first.</p>${[...groups].sort(([a],[b]) => Number(b.startsWith("Primary")) - Number(a.startsWith("Primary")) || a.localeCompare(b)).map(([group, rows]) => `<details id="${escape(group.split(" · ")[1])}"><summary>${escape(group)} (${rows.length})</summary><ul>${rows.sort().join("")}</ul></details>`).join("")}</main></body></html>`);
descriptions.set("/sources", "Primary records and other cited sources, grouped by publisher.");
const directory = [...listed].sort().map(path => {
  const description = descriptions.get(path);
  if (!description) throw new Error("Missing discovery description: " + path);
  return `- [${pages.get(path) || "Primary Record & Docket Index"}](${origin}${path}): ${description}`;
});
const revision = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA;
await writeFile("public/llms.txt", [
  "# TexasBitcoin", "", "> Independent intelligence on Bitcoin, energy and financial infrastructure in Texas.",
  "Free to read. Underwriting and referral fees are disclosed at the point of use. No financial, investment, legal or tax advice.",
  ...(/^[a-f0-9]{40}$/.test(revision ?? "") ? [`<!-- Revision: ${revision} -->`] : []),
  "", "## Canonical pages", "", ...directory, "",
].join("\n"));
// Read the generated artifacts back before the deployment adapter collects them.
const directoryPaths = new Set();
for (const line of (await read("public/llms.txt")).split("\n").filter(line => line.startsWith("- ["))) {
  const match = line.match(/^- \[.*\]\((https:\/\/texasbitcoin\.com\/[^)]*)\): .+$/);
  if (!match || directoryPaths.has(match[1])) throw new Error("Invalid or duplicate llms.txt entry: " + line);
  directoryPaths.add(match[1]);
}
const rssDates = new Map();
for (const item of parse(await read("public/rss.xml")).querySelectorAll("item")) {
  const url = item.querySelector("guid")?.text;
  const updated = item.childNodes.find(node => node.rawTagName === "atom:updated")?.text;
  if (!url || rssDates.has(url) || !Number.isFinite(Date.parse(updated))) throw new Error("Invalid RSS entry: " + url);
  rssDates.set(url, updated);
}
for (const city of cities) {
  for (const suffix of ["", "/flyer"]) {
    const path = "/events/" + city.slug + suffix;
    if (!pages.has(path) || !listed.has(path) || !searchable.has(path) || !rssDates.has(origin + path)) {
      throw new Error("Missing regional page or discovery entry: " + path);
    }
  }
}
if (rssDates.size !== listed.size || directoryPaths.size !== listed.size) throw new Error("Discovery route counts differ");
for (const path of listed) {
  const url = origin + path;
  if (!directoryPaths.has(url) || !rssDates.has(url) || Date.parse(rssDates.get(url)) !== Date.parse(lastModified(path))) throw new Error("Discovery mismatch: " + path);
}
const sourcesDoc = parse(await read("public/sources.html"));
anchors.set("/sources", new Set(sourcesDoc.querySelectorAll("[id]").map(el => el.id)));
// Validate the full editorial history, including entries below the homepage cutoff.
const updates = JSON.parse(await read("src/data/editorial-updates.json"));
for (const { date, href, title, summary, artwork } of updates) {
  const timestamp = Date.parse(date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(timestamp) ||
      new Date(timestamp).toISOString().slice(0, 10) !== date || date > texasToday) {
    throw new Error(`Invalid editorial update date: ${date} (${title})`);
  }
  if (!title?.trim() || !summary?.trim() || (artwork !== undefined && artwork !== "dallas")) {
    throw new Error(`Invalid editorial update content: ${href}`);
  }
  const url = new URL(href, origin);
  if (url.origin !== origin || href !== url.pathname + url.hash || !listed.has(url.pathname) ||
      (url.hash && !anchors.get(url.pathname)?.has(decodeURIComponent(url.hash.slice(1))))) {
    throw new Error(`Invalid editorial update destination: ${href}`);
  }
}
const expectedUpdates = updates.toSorted((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
const homepageModified = Date.parse(lastModified("/"));
if (!Number.isFinite(homepageModified) || homepageModified < Date.parse(expectedUpdates[0]?.date)) {
  throw new Error("Homepage sitemap lastmod must cover the newest editorial update");
}
const homepage = parse(await read(artifacts.get("index.html")));
const visibleUpdates = homepage.querySelectorAll("#latest-updates h2 a");
if (visibleUpdates.length !== 3 || visibleUpdates.some((link, i) =>
  link.getAttribute("href") !== expectedUpdates[i]?.href || link.text !== expectedUpdates[i]?.title)) {
  throw new Error("Homepage must lead with the three newest editorial updates in date order");
}
for (const a of sourcesDoc.querySelectorAll("a[href]")) {
  const u = new URL(a.getAttribute("href"), origin + "/sources");
  if (u.origin === origin && ((!pages.has(u.pathname) && u.pathname !== "/sources" && u.pathname !== "/feed.xml") ||
    (u.hash && !anchors.get(u.pathname)?.has(decodeURIComponent(u.hash.slice(1)))))) throw new Error("Broken source index link: " + u.href);
}
for (const [from, to, hash] of links) {
  if (to === "/sources" && hash && !anchors.get(to).has(hash)) throw new Error(from + " missing source index anchor: " + hash);
}
// Palette entries, including fragment links, inherit their canonical page's revision.
// Whole-page entries also carry their meta description (trimmed) for the result's second line.
const decode = (text) => text.replace(/&(#x27|#39|quot|amp|lt|gt);/g, (_, e) => ({ "#x27": "'", "#39": "'", quot: '"', amp: "&", lt: "<", gt: ">" })[e]);
const snippet = (raw) => { const text = decode(raw); return text.length > 110 ? text.slice(0, 107).replace(/\s+\S*$/, "") + "…" : text; };
await writeFile("public/generated-search-index.json", JSON.stringify(index.map(item => {
  const { pathname, hash } = new URL(item.href, origin);
  const description = !hash && descriptions.get(pathname);
  return { ...item, ...(description && { description: snippet(description) }), lastmod: lastModified(pathname) };
})));
// Vercel snapshots public assets before postbuild. Publish generated outputs
// alongside the other static files in its Build Output API directory.
if (await access(".next/output/config.json").then(() => true, () => false)) {
  await copyFile(artifacts.get("sitemap.xml.body"), ".next/output/static/sitemap.xml");
  for (const name of ["feed.xml", "rss.xml", "sources.html", "llms.txt", "generated-search-index.json"]) {
    await copyFile("public/" + name, ".next/output/static/" + name);
  }
}
console.log(`Verified ${pages.size} pages; generated ${entries.length} feed entries and ${records.size} source links.`);
