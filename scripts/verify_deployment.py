"""Watch a Vercel deployment without depending on a deployment_status event."""
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import Request, urlopen

SITE = "https://texasbitcoin.com"
DELAYS = (0, 15, 30, 45, 60, 60, 60, 60, 60)


def api(path):
    url = f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}/{path}"
    headers = {"Authorization": "Bearer " + os.environ["GITHUB_TOKEN"]}
    with urlopen(Request(url, headers=headers), timeout=12) as response:
        return json.load(response)


def deployment(sha, environment):
    records = api(f"deployments?sha={sha}&environment={environment}&per_page=100")
    for record in records:
        if (record["sha"] == sha and record["environment"] == environment
                and record["creator"]["login"] == "vercel[bot]"):
            statuses = api(f"deployments/{record['id']}/statuses?per_page=1")
            if not statuses:
                return "no status", ""
            status = statuses[0]
            url = status.get("environment_url") or status.get("target_url") or ""
            return status["state"], url
    return "no deployment", ""


def live_revision():
    request = Request(SITE + "/llms.txt", headers={
        "User-Agent": "texasbitcoin-release-check/1.0 (+https://texasbitcoin.com)",
        "Cache-Control": "no-cache",
    })
    with urlopen(request, timeout=15) as response:
        markers = re.findall(rb"<!-- Revision: ([0-9a-f]{40}) -->", response.read())
    return markers[0].decode() if len(markers) == 1 else "missing or ambiguous"


def check_site(sha):
    return subprocess.run(
        [sys.executable, "scripts/check-release.py", "--revision", sha],
        check=True, capture_output=True, text=True, timeout=150,
    ).stdout.strip()


def monitor(sha, environment, delays=DELAYS):
    production = environment == "Production"
    checks = "Waiting for matching revision" if production else "Production checks skipped"
    failures = 0
    for attempt, delay in enumerate(delays, 1):
        time.sleep(delay)
        try:
            state, url = deployment(sha, environment)
        except (OSError, ValueError, KeyError) as error:
            state, url = f"API error ({error})", ""
        observed = sha if state == "success" else "unconfirmed"
        if production:
            try:
                observed = live_revision()
            except OSError as error:
                observed = f"Unavailable ({error})"
            checks = "Waiting for matching revision"
        passed = state == "success" and observed == sha
        # Even without a GitHub deployment record, report the actual site health.
        if production and observed == sha and (passed or attempt == len(delays)):
            try:
                checks = check_site(sha)
            except (subprocess.SubprocessError, OSError) as error:
                checks = (getattr(error, "stderr", "") or str(error)).strip()[-600:]
                failures += 1
                passed = False
        print(f"Attempt {attempt}: {state}, observed {observed}, {checks}", flush=True)
        if passed or failures >= 2 or state in ("error", "failure"):
            break

    result = "Passed" if passed else "Failed"
    report = f"""## {environment} release — {result}

| Check | Result |
| --- | --- |
| Expected revision | {sha} |
| {'Public revision' if production else 'Vercel revision'} | {observed} |
| Vercel deployment | {state} |
| Attempts | {attempt} |

"""
    if re.fullmatch(r"https://[a-zA-Z0-9.-]+\.vercel\.app/?", url):
        report += f"[Open deployment]({url})\n\n"
    report += "    " + checks.replace("\n", "\n    ") + "\n"
    if not passed:
        report += "\nCheck Vercel build logs, Git integration and branch rules. "
        report += "For a stale revision, check the production alias and CDN cache.\n" if production else (
            "Use a fresh commit on preview/ rather than copying a previously skipped SHA.\n")
    return passed, report


def main():
    event = os.environ["GITHUB_EVENT_NAME"]
    sha = os.environ["GITHUB_SHA"]
    environment = "Production"
    if event == "deployment_status":
        sha = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
        if sha != os.environ["DEPLOYMENT_SHA"]:
            print("Ignoring a deployment event for a superseded main revision.")
            return 0
    elif os.environ["GITHUB_REF"].startswith("refs/heads/preview/"):
        environment = "Preview"
    passed, report = monitor(sha, environment)
    print(report)
    with Path(os.environ["GITHUB_STEP_SUMMARY"]).open("a") as summary:
        summary.write(report)
    return 0 if passed else 1


if __name__ == "__main__":
    sys.exit(main())
