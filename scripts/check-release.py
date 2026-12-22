"""Verify the public discovery files and editorial assets after deployment."""
import argparse
import csv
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


def check_exports(base, read):
    def rows(path):
        with fetch(base + path) as response:
            if response.headers.get_content_type() != "text/csv" or response.headers.get_content_disposition() != "attachment":
                raise ValueError(f"Invalid CSV download headers at {path}")
            return list(csv.DictReader(io.StringIO(response.read().decode("utf-8-sig"), newline=""), strict=True))

    mining = "/bitcoin-mining-map-texas/"
    data = json.loads(read(mining + "sites.json"))
    sources = {item["id"]: item["url"] for item in data["sources"]}
    for row, item in zip(rows(mining + "sites.csv"), data["sites"], strict=True):
        if (row["id"] != item["id"] or row["capacity_context"] != item["mwLabel"] or
                row["source_urls"].split(" | ") != [sources[key] for key in item["sourceIds"]] or
                row["last_verified"] != item["verified"] or row["citation_url"] != data["url"]):
            raise ValueError(f"Mining CSV disagrees with JSON for {item['id']}")

    reserve = "/texas-strategic-bitcoin-reserve/"
    ledger = json.loads(read(reserve + "ledger.json"))
    purchases = rows(reserve + "purchases.csv")
    for row, item in zip(purchases, ledger["funds"]["tranches"], strict=True):
        if (row["purchase_date"] != item["date"] or int(row["reported_cost_usd"]) != item["amount_usd"] or
                row["source_url"] != item["source_url"] or row["last_verified"] != item["last_verified"] or
                row["citation_url"] != ledger["url"]):
            raise ValueError(f"Purchase CSV disagrees with ledger for {item['date']}")
    if sum(int(row["reported_cost_usd"]) for row in purchases) != ledger["reported_cost_usd"]:
        raise ValueError("Purchase CSV total differs from reported cost")


def check(base, revision):
    def read(path):
        with fetch(base + path) as response:
            return response.read().decode("utf-8")

    check_exports(base, read)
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
    print(f"Verified {len(urls)} canonical entries, {len(entries)} dated search destinations, both articles, homepage news desk, favicon and Austin flyer.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--origin", default=ORIGIN)
    parser.add_argument("--revision")
    args = parser.parse_args()
    check(args.origin.rstrip("/"), args.revision)
