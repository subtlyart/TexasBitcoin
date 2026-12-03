// Read the HTML readers receive, so citation lists and feed dates have one editor.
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
const pages = new Map();
const descriptions = new Map();
const records = new Map();
const entries = [];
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
const cities = JSON.parse(await read("src/data/cities.json")).cities;
// First appearance on main, from git log --first-parent --diff-filter=A for
// these reference pages. Article publication dates come from their JSON-LD.
const referencePublished = new Map(Object.entries({
  "/start-here": "2026-10-13T23:34:04-05:00",
  "/texas-bitcoin-glossary": "2026-10-14T00:25:07-05:00",
  "/events": "2026-07-08T17:08:40-05:00",
  "/es/empieza-aqui": "2026-11-29T19:17:25-06:00",
  "/texas-bitcoin-resources": "2026-07-27T18:18:56-05:00",
  "/bitcoin-mining-calculator-texas": "2026-10-31T15:41:37-05:00",
}));
const eventData = JSON.parse(await read("src/data/events.json"));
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
  const schemas = doc.querySelectorAll('script[type="application/ld+json"]').map(script => JSON.parse(script.innerHTML));
  if (doc.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex")) continue;
  if (flagshipPages.has(path)) {
    const bar = doc.querySelector('nav[aria-label="Stack layer"]');
    const destinations = new Set(bar?.querySelectorAll("a").map((link) => link.getAttribute("href")));
    for (const href of ["/texas-strategic-bitcoin-reserve#reserve-ledger", "/texas-bitcoin-law-timeline#money-law-tracker", "/who-holds-the-texas-bitcoin-reserve", "/texas-bitcoin-case-tracker"]) {
      if (!destinations.has(href)) errors.push(path + " tracker bar missing " + href);
    }
  }
  for (const event of eventData.conferences.filter(e => e.next_edition_status === "completed_awaiting_next")) {
    const city = cities.find(c => c.metro === event.metro && event.metro);
    if (path !== "/events" && (!city || path !== "/events/" + city.slug)) continue;
    const label = `${event.edition_year} Edition Held — Check Organizer for ${event.edition_year + 1} Dates`;
    if (!doc.text.includes(label)) errors.push(path + " missing completed edition label for " + event.name);
  }
  if (path === "/events") {
    for (const city of cities) {
      const region = doc.querySelector("#" + city.slug);
      const hub = "/events/" + city.slug;
      if (!region?.querySelector(`a[href="${hub}"]`) || !region.querySelector(`a[href="${hub}/flyer"]`) ||
          !region.querySelector(`time[datetime="${city.last_verified}"]`)) errors.push("Incomplete city listing: " + hub);
    }
  }
  if (!searchable.has(path)) errors.push("Missing from command palette: " + path);
  if (!listed.has(path)) errors.push("Missing from sitemap: " + path);
  for (const a of doc.querySelectorAll("a[href]")) {
    const u = new URL(a.getAttribute("href"), origin + path);
    if (u.origin === origin) {
      links.push([path, u.pathname, decodeURIComponent(u.hash.slice(1))]);
      if (u.pathname !== path) inbound.add(u.pathname);
    }
    else if (official(u)) record(u.href, a.text.trim(), path);
  }
  if (referencePublished.has(path)) addEntry(path, title, referencePublished.get(path), lastModified(path));
  const visible = parse(doc.toString());
  for (const el of visible.querySelectorAll("script, style, template, .gloss-pop, [hidden]")) el.remove();
  const normalize = value => value.replace(/\s+/g, " ").trim();
  const copy = normalize(visible.querySelector("body").text);
  const visibleLinks = new Set(visible.querySelectorAll("a[href]").map(a => new URL(a.getAttribute("href"), origin + path).href));
  const checkText = (field, value) => {
    if (typeof value !== "string" || !value || !copy.includes(normalize(value))) errors.push(path + " invisible " + field + ": " + value);
  };
  if (flagshipPages.has(path) && path !== "/zcash-privacy-coins-texas" && !doc.querySelector("#short-answer")) errors.push(path + " missing answer capsule");
  for (const root of schemas) {
    for (const obj of root["@graph"] ?? (Array.isArray(root) ? root : [root])) {
      for (const ref of [].concat(obj.citation || [])) record(ref.url || ref, ref.name, path);
      const article = ["Article", "NewsArticle", "BlogPosting", "Report", "TechArticle"].includes(obj["@type"]);
      for (const field of ["name", "headline", "description"]) {
        if (obj[field]) checkText(field, obj[field]);
      }
      if (article) {
        if (!obj.headline) errors.push(path + " missing article headline");
        for (const field of ["datePublished", "dateModified"]) {
          const date = new Date(obj[field]);
          const formats = ["long", "short"].map(month => date.toLocaleDateString("en-US", {
            month, day: "numeric", year: "numeric", timeZone: "UTC",
          }));
          if (!Number.isFinite(date.getTime()) || ![obj[field], ...formats].some(label => copy.includes(label))) {
            errors.push(path + " missing visible " + field + ": " + obj[field]);
          }
        }
        if (!Array.isArray(obj.citation) || !obj.citation.length) errors.push(path + " missing citations");
        for (const ref of obj.citation ?? []) {
          if (!visibleLinks.has(ref.url || ref)) errors.push(path + " invisible citation URL: " + (ref.url || ref));
          if (ref.name) checkText("citation label", ref.name);
        }
      }
      if (obj["@type"] === "FAQPage") for (const q of obj.mainEntity) {
        checkText("question", q.name);
        checkText("answer", q.acceptedAnswer.text);
      }
      if (obj["@type"] === "DefinedTermSet") for (const term of obj.hasDefinedTerm) {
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
        for (const value of [obj.name, obj.startDate, obj.endDate, obj.location.name]) checkText("event", value);
        if (!visibleLinks.has(obj.url)) errors.push(path + " invisible organizer URL");
        if (obj.endDate < new Date().toISOString().slice(0, 10) && obj.eventStatus?.endsWith("EventScheduled")) errors.push(path + " expired scheduled event");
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
  const utility = ["/", "/about", "/disclaimer", "/events/submit"].includes(path);
  if (!utility && !path.startsWith("/texas-bitcoin-case-tracker/") && !feedPaths.has(path)) errors.push("Missing dated feed entry: " + path);
  if (!searchable.has(path) || (!pages.has(path) && path !== "/sources")) errors.push("Sitemap route missing from search or build: " + path);
}
for (const path of searchable) if (!listed.has(path)) errors.push("Search route missing from sitemap: " + path);
for (const path of referencePublished.keys()) if (!entries.some((entry) => entry.path === path)) errors.push("Missing reference feed entry: " + path);
if (errors.length) throw new Error([...new Set(errors)].join("\n"));
entries.sort((a,b) => b.updated.localeCompare(a.updated) || a.path.localeCompare(b.path));
await mkdir("public", { recursive: true });
await writeFile("public/feed.xml", `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>TexasBitcoin articles and references</title><id>${origin}/feed.xml</id><updated>${entries[0].updated}</updated><author><name>TexasBitcoin</name></author><link rel="self" href="${origin}/feed.xml"/><link href="${origin}/"/>
${entries.map((e) => `<entry><id>${origin}${e.path}</id><title>${escape(e.title)}</title><link href="${origin}${e.path}"/><published>${e.published}</published><updated>${e.updated}</updated><summary>${escape(e.title)}</summary></entry>`).join("\n")}</feed>`);
// Sitemaps expose lastmod; RSS uses pubDate and the Atom extension for updates.
await writeFile(artifacts.get("sitemap.xml.body"), sitemap.toString());
const rssItems = entries.map((e) => `<item><title>${escape(e.title)}</title><link>${origin}${e.path}</link><guid>${origin}${e.path}</guid><pubDate>${new Date(e.published).toUTCString()}</pubDate><atom:updated>${e.updated}</atom:updated></item>`);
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
await writeFile("public/sources.html", `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Primary Record &amp; Docket Index · TexasBitcoin</title><link rel="canonical" href="${origin}/sources"><link rel="alternate" type="application/atom+xml" href="/feed.xml"><style>html{color-scheme:light dark}body{font:1rem/1.55 system-ui;max-width:65rem;margin:2rem auto;padding:0 1rem}details{padding:.4rem 0}summary{cursor:pointer;font-weight:600}li{margin:.65rem 0;overflow-wrap:anywhere}small{display:block}</style></head><body><nav><a href="/">TexasBitcoin</a> · <a href="/feed.xml">Article feed</a></nav><main><h1>Primary Record &amp; Docket Index</h1><nav aria-label="Find an agency">${[["capitol.texas.gov","Texas Legislature"],["dob.texas.gov","Department of Banking"],["txsmartbuy.gov","ESBD"],["sec.gov","SEC"],["fincen.gov","FinCEN"],["justice.gov","DOJ"],["ercot.com","ERCOT"]].filter(([host]) => groups.has("Primary records · " + host)).map(([host,label]) => `<a href="#${host}">${label}</a>`).join(" · ")}</nav><p>Open a publisher to find a record and the TexasBitcoin pages that cite it. Government and grid records appear first.</p>${[...groups].sort(([a],[b]) => Number(b.startsWith("Primary")) - Number(a.startsWith("Primary")) || a.localeCompare(b)).map(([group, rows]) => `<details id="${escape(group.split(" · ")[1])}"><summary>${escape(group)} (${rows.length})</summary><ul>${rows.sort().join("")}</ul></details>`).join("")}</main></body></html>`);
descriptions.set("/sources", "Primary records and other cited sources, grouped by publisher.");
const directory = [...listed].sort().map(path => {
  const description = descriptions.get(path);
  if (!description) throw new Error("Missing discovery description: " + path);
  return `- [${pages.get(path) || "Primary Record & Docket Index"}](${origin}${path}): ${description}`;
});
const revision = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA;
await writeFile("public/llms.txt", [
  "# TexasBitcoin", "", "> Independent research and reference on Bitcoin, Texas law, public funds, mining and the electrical grid.",
  "Free to read. No logins, sales or referral fees. No financial, investment, legal or tax advice.",
  ...(/^[a-f0-9]{40}$/.test(revision ?? "") ? [`<!-- Revision: ${revision} -->`] : []),
  "", "## Canonical pages", "", ...directory, "",
].join("\n"));
// Vercel snapshots public assets before postbuild. Publish generated outputs
// alongside the other static files in its Build Output API directory.
if (await access(".next/output/config.json").then(() => true, () => false)) {
  await copyFile(artifacts.get("sitemap.xml.body"), ".next/output/static/sitemap.xml");
  for (const name of ["feed.xml", "rss.xml", "sources.html", "llms.txt"]) {
    await copyFile("public/" + name, ".next/output/static/" + name);
  }
}
console.log(`Verified ${pages.size} pages; generated ${entries.length} feed entries and ${records.size} source links.`);
