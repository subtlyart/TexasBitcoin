// Read the HTML readers receive, so citation lists and feed dates have one editor.
import { readdir, readFile, writeFile, access, copyFile } from "node:fs/promises";
import htmlParser from "next/dist/compiled/node-html-parser/index.js";

const { parse } = htmlParser;
// Next's deployment adapter stores prerenders by route hash. next start uses
// the ordinary app directory. Present both as the same set of route files.
const cache = ".next/server/route-cache";
const adapted = await access(cache).then(() => true, () => false);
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
const records = new Map();
const entries = [];
const inbound = new Set();
const links = [];
const anchors = new Map();
const errors = [];
const index = JSON.parse(await read(artifacts.get("search-index.json.body")));
const searchable = new Set(index.map((item) => item.href));
const sitemap = parse(await read(artifacts.get("sitemap.xml.body")));
const listed = new Set(sitemap.querySelectorAll("loc").map((tag) => new URL(tag.text).pathname));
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
  anchors.set(path, new Set(doc.querySelectorAll("[id]").map((el) => el.id)));
  if (doc.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex")) continue;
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
  for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) {
    const root = JSON.parse(script.innerHTML);
    for (const obj of root["@graph"] ?? (Array.isArray(root) ? root : [root])) {
      for (const ref of [].concat(obj.citation || [])) record(ref.url || ref, ref.name, path);
      if (!["Article", "NewsArticle", "BlogPosting", "Report", "TechArticle"].includes(obj["@type"])) continue;
      if (path.startsWith("/texas-bitcoin-case-tracker/")) continue;
      if (!obj.datePublished || !obj.dateModified) {
        errors.push("Missing article publication/update date: " + path);
        continue;
      }
      entries.push({ path, title: obj.headline || title, published: new Date(obj.datePublished).toISOString(), updated: new Date(obj.dateModified).toISOString() });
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
  if (pages.has(to) || ["/sources", "/feed.xml"].includes(to)) continue;
  try { await access("public" + to); } catch {
    if (!artifacts.has(to.slice(1) + ".body")) errors.push(from + " links to missing " + to);
  }
}
if (errors.length) throw new Error([...new Set(errors)].join("\n"));
entries.sort((a,b) => b.updated.localeCompare(a.updated) || a.path.localeCompare(b.path));
await writeFile("public/feed.xml", `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>TexasBitcoin articles and references</title><id>${origin}/feed.xml</id><updated>${entries[0].updated}</updated><author><name>TexasBitcoin</name></author><link rel="self" href="${origin}/feed.xml"/><link href="${origin}/"/>
${entries.map((e) => `<entry><id>${origin}${e.path}</id><title>${escape(e.title)}</title><link href="${origin}${e.path}"/><published>${e.published}</published><updated>${e.updated}</updated><summary>${escape(e.title)}</summary></entry>`).join("\n")}</feed>`);
const groups = new Map();
for (const [url, item] of records) {
  const u = new URL(url);
  const group = (official(u) ? "Primary records · " : "Other cited sources · ") + u.hostname.replace(/^www\./, "");
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push(`<li><a href="${escape(url)}">${escape(item.label)}</a><small> Cited in ${[...item.pages].sort().map((p) => `<a href="${escape(p)}">${escape(pages.get(p))}</a>`).join(", ")}</small></li>`);
}
await writeFile("public/sources.html", `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Primary sources and citations · TexasBitcoin</title><link rel="canonical" href="${origin}/sources"><link rel="alternate" type="application/atom+xml" href="/feed.xml"><style>html{color-scheme:light dark}body{font:1rem/1.55 system-ui;max-width:65rem;margin:2rem auto;padding:0 1rem}details{padding:.4rem 0}summary{cursor:pointer;font-weight:600}li{margin:.65rem 0;overflow-wrap:anywhere}small{display:block}</style></head><body><nav><a href="/">TexasBitcoin</a> · <a href="/feed.xml">Article feed</a></nav><main><h1>Primary sources and citations</h1><p>Open a publisher to find a record and the TexasBitcoin pages that cite it. Government and grid records appear first.</p>${[...groups].sort(([a],[b]) => Number(b.startsWith("Primary")) - Number(a.startsWith("Primary")) || a.localeCompare(b)).map(([group, rows]) => `<details><summary>${escape(group)} (${rows.length})</summary><ul>${rows.sort().join("")}</ul></details>`).join("")}</main></body></html>`);
// Vercel snapshots public assets before postbuild. Publish these two outputs
// alongside the other static files in its Build Output API directory.
if (await access(".next/output/config.json").then(() => true, () => false)) {
  for (const name of ["feed.xml", "sources.html"]) {
    await copyFile("public/" + name, ".next/output/static/" + name);
  }
}
console.log(`Verified ${pages.size} pages; generated ${entries.length} feed entries and ${records.size} source links.`);
