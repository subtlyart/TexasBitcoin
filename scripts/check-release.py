"""Verify the public discovery files and a flagship answer after deployment."""
import argparse
import re
from datetime import datetime
from html.parser import HTMLParser
from urllib.request import urlopen
from xml.etree import ElementTree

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


def check(base, revision):
    def read(path):
        with urlopen(base + path, timeout=15) as response:
            return response.read().decode("utf-8")

    directory = read("/llms.txt")
    if revision and f"<!-- Revision: {revision} -->" not in directory:
        raise ValueError(f"/llms.txt does not identify release {revision}")

    urls = re.findall(r"^- \[.*?\]\((https://texasbitcoin\.com/[^)]*)\): ", directory, re.M)
    if ORIGIN + ARTICLE not in urls or len(urls) != len(set(urls)):
        raise ValueError("/llms.txt has missing or duplicate canonical entries")

    items = ElementTree.fromstring(read("/rss.xml")).findall("./channel/item")
    for item in items:
        updated = item.findtext("{http://www.w3.org/2005/Atom}updated")
        if not updated or datetime.fromisoformat(updated.replace("Z", "+00:00")).tzinfo is None:
            raise ValueError(f"Invalid RSS update timestamp for {item.findtext('link')}")
    if len(items) != len(urls) or {item.findtext("link") for item in items} != set(urls):
        raise ValueError("RSS and llms.txt list different canonical routes")

    answer = AnswerParser()
    answer.feed(read(ARTICLE))
    if not 45 <= len("".join(answer.text).split()) <= 60:
        raise ValueError(f"{ARTICLE} is missing its 45–60 word answer")
    print(f"Verified {len(urls)} canonical entries, RSS timestamps and the Comptroller answer.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--origin", default=ORIGIN)
    parser.add_argument("--revision")
    args = parser.parse_args()
    check(args.origin.rstrip("/"), args.revision)
