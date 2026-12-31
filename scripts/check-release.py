"""Verify the public discovery files and editorial assets after deployment."""
import argparse
import csv
import hashlib
import io
import json
import re
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree

# Cloudflare's Browser Integrity Check answers urllib's default agent with 403 (error 1010).
USER_AGENT = "texasbitcoin-release-check/1.0 (+https://texasbitcoin.com)"


def fetch(url):
    return urlopen(Request(url, headers={"User-Agent": USER_AGENT}), timeout=15)


ORIGIN = "https://texasbitcoin.com"
ARTICLE = "/texas-comptroller-bitcoin"


class AnswerParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_answer = False
        self.text = []

    def handle_starttag(self, tag, attrs):
        if tag == "p":
            self.in_answer = dict(attrs).get("id") == "short-answer"

    def handle_endtag(self, tag):
        if tag == "p":
            self.in_answer = False

    def handle_data(self, data):
        if self.in_answer:
            self.text.append(data)


AUDIT_PATH = "/ai-quantum-bitcoin-security-texas"


class ArticleParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_h1 = False
        self.headings = []
        self.script = None
        self.schema_headlines = []

    def handle_starttag(self, tag, attrs):
        if tag == "h1":
            self.in_h1 = True
            self.headings.append("")
        elif tag == "script" and dict(attrs).get("type") == "application/ld+json":
            self.script = ""

    def handle_data(self, data):
        if self.in_h1:
            self.headings[-1] += data
        if self.script is not None:
            self.script += data

    def handle_endtag(self, tag):
        if tag == "h1":
            self.in_h1 = False
        elif tag == "script" and self.script is not None:
            record = json.loads(self.script)
            if isinstance(record, dict) and record.get("@type") == "Article":
                self.schema_headlines.append(record.get("headline"))
            self.script = None


def check_audit_headline(html):
    metadata = Path(__file__).resolve().parents[1] / "src/app" / AUDIT_PATH.strip("/") / "article.json"
    expected = json.loads(metadata.read_text(encoding="utf-8"))["headline"]
    article = ArticleParser()
    article.feed(html)
    article.close()
    if [" ".join(h.split()) for h in article.headings] != [expected]:
        raise ValueError(f"{AUDIT_PATH}: visible headline differs from the checked-out release")
    if article.schema_headlines != [expected]:
        raise ValueError(f"{AUDIT_PATH}: Article JSON-LD headline differs from the checked-out release")


class EmblemParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.classes = set()
        self.in_header = False
        self.favicon = None
        self.news_desk = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "section" and attrs.get("id") == "latest-updates":
            self.news_desk = True
        if tag == "header":
            self.in_header = True
        if tag == "svg":
            classes = attrs.get("class", "").split()
            if self.in_header and "big-tex" in classes:
                raise ValueError("Site header contains the Big Tex portrait")
            self.classes.update(classes)
        elif tag == "link" and "icon" in attrs.get("rel", "").split():
            href = attrs.get("href", "")
            if href.partition("?")[0] == "/icon.svg":
                self.favicon = href

    def handle_endtag(self, tag):
        if tag == "header":
            self.in_header = False


def check_emblems(read):
    for path, variants in (("/", ()), ("/events/austin/flyer", ("print",))):
        page = EmblemParser()
        page.feed(read(path))
        page.close()
        for variant in variants:
            if f"big-tex--{variant}" not in page.classes:
                raise ValueError(f"{path}: missing {variant} emblem")
        if path == "/":
            if not page.news_desk:
                raise ValueError("Homepage is missing the latest updates section")
            if not page.favicon:
                raise ValueError("Homepage is missing its SVG favicon link")
            source = Path(__file__).resolve().parents[1] / "src/app/icon.svg"
            if read(page.favicon) != source.read_text(encoding="utf-8"):
                raise ValueError("Linked favicon differs from the checked-out release")


class DatasetPage(HTMLParser):
    """Read the server-rendered catalog, citation and linked downloads."""

    def __init__(self, html):
        super().__init__()
        self.schemas = []
        self.ids = []
        self.archive = {}
        self.credits = {}
        self.edition = None
        self.links = set()
        self.licenses = set()
        self.citation = ""
        self.in_citation = self.in_schema = False
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.append(attrs["id"])
        if tag == "section":
            self.edition = attrs.get("id")
        if self.edition and tag == "a" and "download" in attrs:
            self.archive[self.edition] = attrs.get("href")
        if tag == "script":
            self.in_schema = attrs.get("type") == "application/ld+json"
        if tag == "p":
            self.in_citation = attrs.get("data-citation") == "dataset"
        if tag == "a":
            self.links.add(attrs.get("href"))
            if attrs.get("rel") == "license":
                self.licenses.add(attrs.get("href"))

    def handle_data(self, data):
        if self.edition:
            self.credits[self.edition] = self.credits.get(self.edition, "") + data
        if self.in_schema:
            self.schemas.append(json.loads(data))
        if self.in_citation:
            self.citation += data

    def handle_endtag(self, tag):
        if tag == "section":
            self.edition = None
        if tag == "script":
            self.in_schema = False
        if tag == "p":
            self.in_citation = False

    def schema(self, kind):
        matches = [s for s in self.schemas if isinstance(s, dict) and s.get("@type") == kind]
        if len(matches) != 1:
            raise ValueError(f"Expected one {kind}, found {len(matches)}")
        return matches[0]


def check_dataset(page, library, path, data, files):
    schema = page.schema("Dataset")
    catalog = library.schema("CollectionPage")["hasPart"]
    license_url = "https://creativecommons.org/licenses/by/4.0/"
    catalog_url = ORIGIN + "/research#data"
    if (catalog["@id"] != catalog_url or schema["includedInDataCatalog"]["@id"] != catalog_url
            or schema["@id"] not in {d["@id"] for d in catalog["dataset"]}
            or path + "#dataset-credit" not in library.links or "/research#data" not in page.links):
        raise ValueError(f"{path}: broken research catalog link")
    if (schema["license"] != license_url or data["license"] != license_url
            or license_url not in page.licenses or data["license_scope"] not in schema["creditText"]):
        raise ValueError(f"{path}: inconsistent compilation license")
    if (schema["url"] != data["url"] or data["url"].split("#")[0] != ORIGIN + path
            or schema["name"] != data["title"] or schema["dateModified"] != data["updated"]
            or schema["creator"]["name"] != data["attribution"]
            or page.citation != data["citation"]
            or any(data[k] not in page.citation for k in
                   ("title", "attribution", "updated", "url", "license", "license_scope"))):
        raise ValueError(f"{path}: data and citation disagree")
    expected = [(ORIGIN + path + "/" + files[0], "application/json"),
                (ORIGIN + path + "/" + files[1], "text/csv")]
    actual = [(item["contentUrl"], item["encodingFormat"]) for item in schema["distribution"]]
    if sorted(actual) != sorted(expected) or any(
            path + "/" + file not in page.links & library.links for file in files):
        raise ValueError(f"{path}: missing or incorrect dataset downloads")


def check_row(row, expected, updated, label):
    if set(row) != set(expected):
        raise ValueError(f"{label}: unexpected CSV columns")
    for key, value in expected.items():
        # Match the spreadsheet formula protection used by the CSV writer.
        if isinstance(value, str) and re.match(r"^\s*[=+@-]", value):
            value = "'" + value
        if row[key] != ("" if value is None else str(value)):
            raise ValueError(f"{label}: CSV and JSON disagree on {key}")
    if datetime.fromisoformat(row["last_verified"]) > datetime.fromisoformat(updated):
        raise ValueError(f"{label}: verification after dataset update")


def check_exports(base, read):
    def rows(path):
        with fetch(base + path) as response:
            if response.headers.get_content_type() != "text/csv" or response.headers.get_content_disposition() != "attachment":
                raise ValueError(f"Invalid CSV download headers at {path}")
            return list(csv.DictReader(io.StringIO(response.read().decode("utf-8-sig"), newline=""), strict=True))

    library = DatasetPage(read("/research"))
    path = "/mining-ai-milestones"
    page = DatasetPage(read(path))
    payload = json.loads(read(path + "/milestones.json"))
    check_dataset(page, library, path, payload, ("milestones.json", "milestones.csv"))
    events = payload["milestones"]
    ids = {event["id"] for event in events}
    if not events or len(ids) != len(events) or rows(path + "/milestones.csv") != events:
        raise ValueError("Missing, duplicated or inconsistent milestone records")
    for event in events:
        key = event["id"]
        if (page.ids.count(key) != 1 or event["source_url"] not in page.links
                or event["event_url"] != ORIGIN + path + "#" + key or event["edition"] != payload["updated"]):
            raise ValueError("Invalid milestone citation for " + key)
    for ext in ("csv", "json"):
        archive = "/history/milestones-" + payload["updated"] + "." + ext
        if archive not in page.links or read(archive) != read(path + "/milestones." + ext):
            raise ValueError("Published milestones differ from archived edition " + archive)

    mining = "/bitcoin-mining-map-texas"
    data = json.loads(read(mining + "/sites.json"))
    check_dataset(DatasetPage(read(mining)), library, mining, data, ("sites.json", "sites.csv"))
    sources = {item["id"]: item["url"] for item in data["sources"]}
    if len(sources) != len(data["sources"]) or len({s["id"] for s in data["sites"]}) != len(data["sites"]):
        raise ValueError("Duplicate mining site or source identifier")
    for row, item in zip(rows(mining + "/sites.csv"), data["sites"], strict=True):
        check_row(row, {
            "id": item["id"], "name": item["name"], "operator": item["operator"],
            "location": item["location"], "latitude": item["lat"], "longitude": item["lng"],
            "status": data["statuses"][item["status"]], "capacity_context": item["mwLabel"],
            "map_marker_mw_non_additive": item["mw"], "actual_or_proposed_start_year": item["yearOnline"],
            "pivot_year": item.get("pivotYear"), "notes": item["story"], "last_verified": item["verified"],
            "source_urls": " | ".join(sources[key] for key in item["sourceIds"]), "citation_url": data["url"],
        }, data["updated"], item["id"])

    reserve = "/texas-strategic-bitcoin-reserve"
    ledger = json.loads(read(reserve + "/ledger.json"))
    check_dataset(DatasetPage(read(reserve)), library, reserve, ledger, ("ledger.json", "purchases.csv"))
    purchases = rows(reserve + "/purchases.csv")
    for row, item in zip(purchases, ledger["funds"]["tranches"], strict=True):
        check_row(row, {
            "purchase_date": item["date"], "purchase": item["title"], "reported_cost_usd": item["amount_usd"],
            "notes": item["summary"], "source": item["source_label"], "source_url": item["source_url"],
            "last_verified": item["last_verified"], "citation_url": ledger["url"],
        }, ledger["updated"], item["date"])
    if sum(int(row["reported_cost_usd"]) for row in purchases) != ledger["reported_cost_usd"]:
        raise ValueError("Purchase CSV total differs from reported cost")
    return library


def check_archive(read, library, paths):
    manifest = "/history/changes-2026-12.json"
    expected = json.loads((Path(__file__).resolve().parents[1] / "public" / manifest[1:]).read_text())
    if manifest not in library.links or json.loads(read(manifest)) != expected:
        raise ValueError("Published edition manifest differs from the release")
    targets = set()
    for dataset in expected:
        for edition in dataset["files"]:
            anchor = f"history-{dataset['id']}-{edition['date']}"
            targets.add(ORIGIN + "/research#" + anchor)
            path = edition["path"]
            if library.archive.get(anchor) != path or library.ids.count(anchor) != 1:
                raise ValueError(f"{anchor}: missing or incorrect archive download")
            if ORIGIN + "/research#" + anchor not in library.credits.get(anchor, ""):
                raise ValueError(f"{anchor}: incorrect edition citation")
            if hashlib.sha256(read(path).encode("utf-8")).hexdigest() != edition["sha256"]:
                raise ValueError(f"{path}: historical file checksum mismatch")
    if not targets.issubset(paths):
        raise ValueError(f"Missing archive search results: {targets - paths}")
    return len(targets)


def check(base, revision):
    def read(path):
        with fetch(base + path) as response:
            return response.read().decode("utf-8")

    library = check_exports(base, read)
    directory = read("/llms.txt")
    if revision and f"<!-- Revision: {revision} -->" not in directory:
        raise ValueError(f"/llms.txt does not identify release {revision}")

    urls = re.findall(r"^- \[.*?\]\((https://texasbitcoin\.com/[^)]*)\): ", directory, re.M)
    if ORIGIN + ARTICLE not in urls or len(urls) != len(set(urls)):
        raise ValueError("/llms.txt has missing or duplicate canonical entries")

    items = ElementTree.fromstring(read("/rss.xml")).findall("./channel/item")
    timestamps = {}
    for item in items:
        updated = item.findtext("{http://www.w3.org/2005/Atom}updated")
        if not updated or datetime.fromisoformat(updated.replace("Z", "+00:00")).tzinfo is None:
            raise ValueError(f"Invalid RSS update timestamp for {item.findtext('link')}")
        timestamps[item.findtext("link")] = updated
    if len(items) != len(urls) or {item.findtext("link") for item in items} != set(urls):
        raise ValueError("RSS and llms.txt list different canonical routes")

    entries = json.loads(read("/search-index.json"))
    paths = {ORIGIN + entry["href"] for entry in entries}
    if not set(urls).issubset(paths) or len(paths) != len(entries):
        raise ValueError("Incomplete or duplicate search destinations")
    for entry in entries:
        url = ORIGIN + entry["href"].partition("#")[0]
        if url not in timestamps or entry.get("lastmod") != timestamps[url]:
            raise ValueError(f"Search timestamp differs from RSS for {entry['href']}")
    archives = check_archive(read, library, paths)
    glossary = next(item for item in items if item.findtext("link") == ORIGIN + "/texas-bitcoin-glossary")
    terms = set(re.findall(r'href="([^"]+#term-[^"]+)"', glossary.findtext("description") or ""))
    if not terms or terms != {url for url in paths if "#term-" in url}:
        raise ValueError("Glossary destinations differ between search and RSS")

    check_audit_headline(read(AUDIT_PATH))
    answer = AnswerParser()
    answer.feed(read(ARTICLE))
    if not 45 <= len("".join(answer.text).split()) <= 60:
        raise ValueError(f"{ARTICLE} is missing its 45–60 word answer")
    check_emblems(read)
    print(f"Verified {len(urls)} canonical entries, {len(entries)} dated search destinations, {archives} archived editions, the milestone snapshot, all three dataset citations and exports, both articles, homepage news desk, favicon and Austin flyer.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--origin", default=ORIGIN)
    parser.add_argument("--revision")
    args = parser.parse_args()
    check(args.origin.rstrip("/"), args.revision)
