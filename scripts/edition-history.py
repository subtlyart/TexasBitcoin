"""Reproduce the December 2026 comparison from frozen exports. Never read live routes."""
import csv
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1] / "public"


def edition(path, date):
    return {"date": date, "path": "/" + path,
            "sha256": hashlib.sha256((root / path).read_bytes()).hexdigest()}


def sites(file):
    with (root / file["path"][1:]).open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream, strict=True))
    records = {row["id"]: row for row in rows}
    if len(records) != len(rows):
        raise ValueError("Duplicate site ID")
    return records


def compare(before, after, labels):
    changes = []
    for key in sorted(before.keys() | after.keys()):
        old, new = before.get(key), after.get(key)
        if isinstance(old, dict) and isinstance(new, dict):
            changes.extend(compare(old, new, {k[len(key)+1:]: v for k, v in labels.items()
                                              if k.startswith(key + ".")}))
        elif old != new:
            category, field = labels[key]
            changes.append(dict(category=category, field=field, before=old, after=new))
    return changes


mining = [edition("reports/2026/sites.csv", "2026-12-12"),
          edition("history/sites-2026-12-23.csv", "2026-12-23")]
reserve = [edition("reports/2026/reserve.json", "2026-12-12"),
           edition("history/reserve-2026-12-20.json", "2026-12-20")]
a, b = map(sites, mining)
if a.keys() != b.keys() or [k for k in a if a[k] != b[k]] != ["cipher-barber-lake"]:
    raise ValueError("Review mining comparison commentary")
left, right = [(records["cipher-barber-lake"]) for records in (a, b)]
mine_changes = compare(left, right, {
    "capacity_context": ("Operations", "Capacity context"),
    "notes": ("Operations", "Operator update"),
    "last_verified": ("Verification", "Site checked"),
    "source_urls": ("Sources", "Supporting documents"),
})
old, new = [json.loads((root / f["path"][1:]).read_text()) for f in reserve]
if old["funds"]["tranches"] != new["funds"]["tranches"]:
    raise ValueError("Review purchase comparison commentary")
ledger_changes = compare(old, new, {
    "updated": ("Export fields", "Edition date"),
    "funds.last_verified": ("Verification", "Funding checked"),
    "reporting.last_verified": ("Verification", "Reporting checked"),
    "funds.appropriation_history_url": ("Sources", "Appropriation record"),
    "estimate.history_url": ("Sources", "Price history"),
    "funds.appropriation_date": ("Context", "Appropriation date"),
    "funds.appropriation_date_note": ("Context", "Budget documentation"),
    "reporting.reconciliation_note": ("Context", "Reporting cutoff"),
    **{k: ("Export fields", v) for k, v in {
        "structure": "Fund structure", "stages": "Custody milestones", "citation": "Citation",
        "attribution": "Attribution", "license": "License", "license_scope": "License scope",
        "reported_cost_usd": "Reported cost in USD",
    }.items()},
})
history = [
    dict(id="mining", title="Texas Bitcoin Mining Map", files=mining, changes=mine_changes,
         summary="One of 13 sites changed. At Barber Lake, Cipher reported the first 51 MW of computing load ready for service. The 300 MW site figure stayed the same."),
    dict(id="reserve", title="Texas Strategic Bitcoin Reserve ledger", files=reserve, changes=ledger_changes,
         summary="Both reported purchases stayed the same. The later edition documents the appropriation and explains why the holdings cutoff precedes the purchases."),
]
print(json.dumps(history, ensure_ascii=False, indent=2))
