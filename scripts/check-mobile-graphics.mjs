import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
// Run against a production build with Chrome installed (or set CHROME_PATH).
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
});
try {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const eventErrors = [];
  page.on("pageerror", error => {
    if (new URL(page.url()).pathname === "/events") eventErrors.push(error.message);
  });
  await page.addInitScript(() => {
    window.loadShift = 0;
    window.actions = [];
    window.va = (type, payload) => { if (type === "event") window.actions.push(payload.name); };
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.loadShift += entry.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  for (const [path, selector] of [
    ["/sources", "main"],
    ["/", "#latest-updates"],
    ["/", "#coverage"],
    ["/", "#research-desk"],
    ["/about", ".big-tex--hero"],
    ["/history", ".big-tex--hero"],
    ["/start-here", "#merchant-settlement"],
    ["/texas-strategic-bitcoin-reserve", "#reserve-custody-flow"],
    ["/buy-and-hold-bitcoin-texas", "#fixed-purchases"],
    ["/buy-and-hold-bitcoin-texas", "#claim-path"],
    ["/events", ".event-directory"],
    ["/events/austin/flyer", ".flyer"],
    ["/texas-bitcoin-law-timeline", ".law-timeline"],
    ["/texas-bitcoin-reserve-report", "#filing-checklist"],
    ["/events/austin", 'section[aria-labelledby="quickstart"]'],
    ["/bitcoin-mining-map-texas", ".site-map"],
    ["/bitcoin-mining-map-texas", "#site-capacity"],
    ["/bitcoin-mining-map-texas", "#site-agreements"],
    ["/bitcoin-mining-ercot", "#grid-dispatch"],
    ["/bitcoin-mining-ercot", "#grid-fee-simulator"],
    ["/puct-58000-large-load-grid-fees", "#simulator"],
    ["/puct-58000-large-load-grid-fees", "#coverage"],
  ]) {
    const response = await page.goto(new URL(path, process.argv[2] || "http://localhost:3000").href);
    assert.equal(response.status(), 200, path);
    if (selector === ".site-map") {
      await page.locator("#interactive-map").scrollIntoViewIfNeeded();
      await page.locator(selector).waitFor({ state: "visible" });
    }
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await page.evaluate(() => window.loadShift), 0, path + " load CLS");
    const issues = await page.locator(selector).evaluate(root => {
      const issues = [];
      if (root.scrollWidth > root.clientWidth + 1) issues.push("horizontal overflow");
      for (const svg of [root, ...root.querySelectorAll("svg")].filter(node => node.tagName.toLowerCase() === "svg")) {
        const box = svg.viewBox.baseVal;
        if (!box.width || !box.height) issues.push("missing viewBox");
      }
      for (const t of root.querySelectorAll("text")) {
        if (!t.getBoundingClientRect().width) continue;
        const pixels = parseFloat(getComputedStyle(t).fontSize) * t.getScreenCTM().a;
        if (pixels < 14) issues.push(t.textContent + " renders at " + pixels + "px");
        const box = t.getBoundingClientRect();
        const frame = t.ownerSVGElement.getBoundingClientRect();
        if (box.right > frame.right + 1 || box.left < frame.left - 1 || box.top < frame.top - 1 || box.bottom > frame.bottom + 1) issues.push(t.textContent + " clips");
      }
      return issues;
    });
    assert.deepEqual(issues, [], path);
    if (path === "/sources") {
      const rows = page.getByRole("region", { name: "Find a primary record" }).getByRole("listitem");
      assert.equal(await rows.count(), 3);
      for (const row of await rows.all()) {
        const links = row.getByRole("link");
        assert.equal(await links.count(), 2);
        for (const link of await links.all()) {
          const box = await link.boundingBox();
          assert.ok(box && box.height >= 44 && box.x >= 0 && box.x + box.width <= 375);
        }
      }
    }
    if (selector === "#research-desk") {
      const desk = page.locator(selector);
      const data = await (await page.request.get(new URL("/bitcoin-mining-map-texas/sites.json", page.url()).href)).json();
      const ledger = await (await page.request.get(new URL("/texas-strategic-bitcoin-reserve/ledger.json", page.url()).href)).json();
      const editions = await (await page.request.get(new URL("/history/changes-2026-12.json", page.url()).href)).json();
      const outlook = desk.getByRole("link", { name: /Read the quarterly briefing/ });
      const outlookPath = await outlook.getAttribute("href");
      assert.match(outlookPath, /delivery-calendar\?quarter=2027-Q1#briefing$/);
      const metrics = desk.locator("nav a");
      assert.equal(await metrics.count(), 4);
      assert.ok((await metrics.nth(0).innerText()).includes(new Intl.NumberFormat("en-US", {
        style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2,
      }).format(ledger.reported_cost_usd)));
      assert.ok((await metrics.nth(1).innerText()).includes(String(data.sites.length)));
      assert.ok((await metrics.nth(3).innerText()).includes(String(editions.flatMap(d => d.files).length)));
      assert.equal(await desk.locator("#site-mix + p time").getAttribute("datetime"), data.updated);
      const targets = [];
      for (const group of await desk.locator("details").all()) {
        await group.locator("summary").press("Enter");
        assert.equal(await desk.locator("details[open]").count(), 1);
        for (const anchor of await group.locator("a").all()) {
          assert.ok(await anchor.isVisible());
          const box = await anchor.boundingBox();
          assert.ok(box && box.height >= 44 && box.x >= 0 && box.x + box.width <= 375);
          targets.push(await anchor.getAttribute("href"));
        }
      }
      assert.deepEqual(targets.sort(), data.sites.map(s => "/bitcoin-mining-map-texas#record-" + s.id).sort());
      await page.goto(new URL(targets[0], page.url()).href);
      for (const target of targets) assert.equal(await page.locator("#" + target.split("#")[1]).count(), 1);
    }
    if (path === "/texas-strategic-bitcoin-reserve") {
      const price = page.getByLabel("IBIT price per share (USD)");
      const output = page.locator("#estimate-output");
      const initial = await output.innerText();
      const published = await page.locator('aside[aria-label="Reserve status"]').innerText();
      await price.fill("-1");
      assert.equal(await price.getAttribute("aria-invalid"), "true");
      await price.fill("42.125");
      assert.equal(await price.getAttribute("aria-invalid"), "false");
      assert.notEqual(await output.innerText(), initial);
      assert.equal(await page.locator('aside[aria-label="Reserve status"]').innerText(), published);
      await page.locator("#reserve-calculator button").click();
      await page.locator("[data-action=reserve_csv_click]").click();
      assert.deepEqual(await page.evaluate(() => window.actions), ["reserve_csv_click"]);
      assert.equal(await output.innerText(), initial);
    }
    if (path === "/events") {
      const regions = page.locator(".directory-metro:visible");
      const total = await regions.count();
      const houston = page.locator('.metro-chart a[href="#houston"]');
      await houston.focus();
      await page.keyboard.press("Enter");
      assert.equal(await regions.count(), 1);
      assert.equal(await regions.first().getAttribute("id"), "houston");
      await page.emulateMedia({ media: "print" });
      assert.equal(await regions.count(), total);
      await page.emulateMedia({ media: "screen" });
      await page.locator("#houston .directory-reset").click();
      assert.deepEqual(eventErrors, [], "Event directory hydration");
      assert.equal(await regions.count(), total);
    }
    if (selector === ".site-map") {
      const filter = page.getByLabel(/Site status in/);
      await filter.selectOption("ai");
      const filtered = await page.locator('.site-map [tabindex="0"]').count();
      await filter.selectOption("all");
      assert.deepEqual(await page.evaluate(() => window.actions), ["map_filter_change", "map_filter_change"]);
      assert.ok(filtered > 0 && filtered < await page.locator('.site-map [tabindex="0"]').count());
      const pin = page.locator('.site-map [tabindex="0"]').last();
      await pin.focus();
      const name = await page.locator('figcaption[aria-label="Selected site"] p').first().innerText();
      assert.ok((await pin.getAttribute("aria-label")).startsWith(name + ","));
    }
  }
  const origin = process.argv[2] || "http://localhost:3000";
  await page.goto(new URL("/start-here#bitcoin-for-texans", origin).href);
  const hub = page.locator("#bitcoin-for-texans");
  assert.ok(await hub.evaluate(el => el.scrollWidth <= el.clientWidth));
  const guides = await hub.locator("a").evaluateAll(links => links.map(link => link.href));
  assert.equal(new Set(guides).size, 5);
  for (const href of guides) {
    const response = await page.goto(href);
    assert.equal(response.status(), 200, href);
    const { hash } = new URL(href);
    await page.locator(hash || "h1").first().waitFor({ state: "visible" });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), href);
  }
  await page.goto(new URL("/research#data", origin).href);
  const archive = page.locator("#history");
  assert.equal(await archive.locator("section[id]").count(), 4);
  const manifest = await page.request.get(new URL("/history/changes-2026-12.json", origin).href);
  assert.ok(manifest.ok());
  for (const entry of await manifest.json()) {
    for (const file of entry.files) {
      const response = await page.request.get(new URL(file.path, origin).href);
      assert.ok(response.ok(), file.path);
      assert.equal(createHash("sha256").update(await response.body()).digest("hex"), file.sha256);
      const panel = archive.locator("#history-" + entry.id + "-" + file.date);
      assert.equal(await panel.locator("a[download]").getAttribute("href"), file.path);
    }
  }
  for (const id of ["mining", "reserve"]) {
    const comparison = archive.locator("#history-" + id);
    await comparison.getByRole("button", { name: "Verification", exact: true }).click();
    const fields = comparison.locator("details");
    assert.equal(await fields.count(), id === "mining" ? 1 : 2);
    await fields.first().locator("summary").click();
    assert.ok(await fields.first().locator("div").first().isVisible());
    await comparison.getByRole("button", { name: "All", exact: true }).click();
    assert.equal(await fields.count(), id === "mining" ? 4 : 15);
    await fields.evaluateAll(items => items.forEach(item => { item.open = true; }));
    assert.ok(await comparison.evaluate(el => el.scrollWidth <= el.clientWidth), id);
  }
  const credits = await page.locator('#data a[href$="#dataset-credit"]').evaluateAll(
    links => links.map(link => link.href)
  );
  assert.equal(new Set(credits).size, 3);
  for (const href of credits) {
    await page.goto(href);
    const panel = page.locator("#dataset-credit");
    const citation = await panel.locator("[data-citation]").textContent();
    assert.ok(citation.includes("CC BY 4.0"));
    assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth), href);
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true, value: { writeText: async text => { window.copiedText = text; } },
      });
    });
    const copy = panel.getByRole("button", { name: "Copy citation" });
    await copy.focus();
    await copy.press("Enter");
    await panel.getByText("Citation copied.").waitFor();
    assert.equal(await page.evaluate(() => window.copiedText), citation);
    await page.evaluate(() => { Object.defineProperty(navigator, "clipboard", { value: undefined }); });
    await copy.click();
    await panel.getByText(/copy it manually/).waitFor();
    assert.equal(await panel.locator("[data-citation]").textContent(), citation);
  }
  for (const [path, expected] of [
    ["/bitcoin-mining-map-texas", ["capacity-context", "operator-update"]],
    ["/texas-strategic-bitcoin-reserve", ["appropriation-date", "budget-documentation"]],
    ["/texas-strategic-bitcoin-reserve", ["reporting-cutoff"]],
  ]) {
    await page.goto(new URL(path, origin).href);
    const href = await page.locator('a[href*="field=' + expected[0] + '"]').first().getAttribute("href");
    await page.goto(new URL(href, origin).href);
    const panel = page.locator(new URL(href, origin).hash);
    await panel.locator("details[open]").first().waitFor();
    assert.deepEqual(await panel.locator("details[open]").evaluateAll(rows => rows.map(row => row.dataset.field)), expected);
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async text => { window.shared = text; } },
    }));
    await panel.getByRole("button", { name: "Copy comparison link" }).click();
    assert.equal(await page.evaluate(() => window.shared), "https://texasbitcoin.com" + href);
  }
  for (const entry of await manifest.json()) {
    for (const file of entry.files) {
      await page.keyboard.press("Control+k");
      const dialog = page.getByRole("dialog", { name: "Index" });
      const input = dialog.getByRole("textbox");
      await input.fill(entry.id + " " + file.date);
      await dialog.getByText("Archive", { exact: true }).first().waitFor();
      await input.press("Enter");
      await page.waitForURL("**/research#history-" + entry.id + "-" + file.date);
    }
  }
  const mapPath = "/bitcoin-mining-map-texas";
  const records = await (await page.request.get(new URL(mapPath + "/sites.json", origin).href)).json();
  const index = await (await page.request.get(new URL("/search-index.json", origin).href)).json();
  const facility = page.getByLabel("Find a facility");
  const selected = page.locator('figcaption[aria-label="Selected site"]');
  await page.goto(new URL(mapPath + "#record-mara-matagorda", origin).href);
  await page.locator("#interactive-map").scrollIntoViewIfNeeded();
  await facility.waitFor();
  assert.equal(await facility.inputValue(), "mara-matagorda");
  assert.equal(await page.getByLabel("Map year").inputValue(), "2027");
  for (const site of records.sites) {
    const href = mapPath + "#record-" + site.id;
    assert.equal(index.find(item => item.href === href)?.title, site.name);
    await facility.selectOption(site.id);
    assert.equal(await selected.locator("p").first().textContent(), site.name);
    assert.ok((await selected.innerText()).includes(site.mwLabel));
    assert.ok((await page.locator('.site-map [aria-pressed="true"]').getAttribute("aria-label")).startsWith(site.name + ","));
    assert.equal(await selected.locator("details a").count(), site.sourceIds.length);
    assert.equal(await selected.getByText("Full site record").getAttribute("href"), "#" + href.split("#")[1]);
  }
  await facility.selectOption("cipher-barber-lake");
  await page.getByLabel("Site status in").selectOption("ai");
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
    value: { writeText: async text => { window.mapLink = text; } },
  }));
  await page.getByRole("button", { name: "Copy map link" }).click();
  await page.getByText("Map link copied.", { exact: false }).first().waitFor();
  const shared = await page.evaluate(() => window.mapLink);
  await page.goto(shared);
  await facility.waitFor();
  assert.equal(await facility.inputValue(), "cipher-barber-lake");
  assert.equal(await page.getByLabel("Map year").inputValue(), "2027");
  assert.equal(await page.getByLabel("Site status in").inputValue(), "ai");
  await selected.getByText("Compare December 2026 updates").waitFor();
  await page.keyboard.press("Control+k");
  const search = page.getByRole("dialog", { name: "Index" });
  await search.getByText("Facilities", { exact: true }).click();
  await search.getByRole("textbox").fill("Mitchell County Cipher AI");
  await search.getByText("Cipher Barber Lake", { exact: true }).waitFor();
  await search.getByRole("textbox").press("Enter");
  await page.waitForURL("**/bitcoin-mining-map-texas#record-cipher-barber-lake");
  await page.locator("#record-cipher-barber-lake").getByText("Show Cipher Barber Lake on the map").click();
  await facility.waitFor();
  assert.equal(await facility.inputValue(), "cipher-barber-lake");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await selected.getByText("Compare this site").click();
  const comparison = page.locator("#site-capacity");
  const slots = comparison.getByRole("combobox", { name: /^Facility [123]/ });
  await comparison.locator("article:only-child h3").waitFor({ timeout: 8000 });
  assert.equal(await slots.first().inputValue(), "cipher-barber-lake");
  await slots.nth(1).selectOption("mara-matagorda");
  await slots.nth(2).selectOption("galaxy-helios");
  const chosen = "cipher-barber-lake,mara-matagorda,galaxy-helios";
  assert.equal(new URL(page.url()).searchParams.get("compare"), chosen);
  await page.reload();
  await comparison.getByText("No start date confirmed", { exact: false }).waitFor();
  assert.deepEqual(await slots.evaluateAll(nodes => nodes.map(n => n.value)), chosen.split(","));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
    value: { writeText: async text => { window.comparisonText = text; } },
  }));
  await comparison.getByText("Copy comparison link").click();
  const permalink = await page.evaluate(() => window.comparisonText);
  assert.equal(new URL(permalink).searchParams.get("compare"), chosen);
  await comparison.getByText("Copy citations").click();
  const citations = await page.evaluate(() => window.comparisonText);
  const downloaded = page.waitForEvent("download");
  await comparison.getByText("Download CSV", { exact: false }).click();
  const csv = readFileSync(await (await downloaded).path(), "utf8");
  assert.ok(csv.includes(permalink));
  for (const item of records.sites) {
    const included = chosen.split(",").includes(item.id);
    assert.equal(citations.includes("#record-" + item.id), included);
    assert.equal(csv.includes("#record-" + item.id), included);
    if (included) assert.ok(csv.includes(item.mwLabel));
  }
  const timeline = page.locator("#conversion-timeline");
  await timeline.getByLabel("Timeline sites").selectOption("all");
  await timeline.getByLabel("Milestone year").selectOption("2026");
  await timeline.getByLabel("Milestone stage").selectOption("Delivered");
  assert.equal(await timeline.locator("li").count(), 1);
  await timeline.getByText("Copy timeline link").click();
  const timelineLink = await page.evaluate(() => window.comparisonText);
  assert.equal(new URL(timelineLink).searchParams.get("stage"), "Delivered");
  assert.equal(new URL(timelineLink).searchParams.get("eventYear"), "2026");
  assert.equal(new URL(timelineLink).searchParams.has("year"), false);
  const exported = page.waitForEvent("download");
  await timeline.getByText("Download milestones CSV").click();
  const rows = readFileSync(await (await exported).path(), "utf8").trim().split("\r\n");
  assert.equal(rows.length, 2);
  assert.ok(rows[1].includes("2026-07") && rows[1].includes("galaxy-completes-phase-i") && rows[1].includes(timelineLink));
  const target = new URL(timelineLink);
  await page.goto("about:blank");
  await page.goto(new URL(target.pathname + target.search + target.hash, origin).href);
  await timeline.getByText("Galaxy Helios", { exact: true }).first().waitFor();
  assert.equal(await timeline.locator("li").count(), 1);
  await timeline.getByLabel("Milestone year").selectOption("2020");
  assert.ok(await timeline.getByText("Download milestones CSV").isDisabled());
  await timeline.getByText("Reset timeline").click();
  assert.equal(await timeline.getByLabel("Timeline sites").inputValue(), "");
  await slots.nth(1).selectOption("");
  assert.equal(await slots.nth(1).inputValue(), "galaxy-helios");
  await page.goto(new URL(mapPath + "?compare=galaxy-helios#conversion-timeline", origin).href);
  await timeline.getByText("6 milestones", { exact: false }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => {
    const top = document.getElementById("conversion-timeline").getBoundingClientRect().top;
    return top >= 0 && top < innerHeight / 2;
  });
  await page.keyboard.press("Control+k");
  await search.getByRole("textbox").fill("AI mining timeline CSV");
  await search.getByText("Texas Bitcoin mining and AI milestones", { exact: true }).click();
  await page.waitForURL("**/mining-ai-milestones");
  assert.equal(await page.locator('article[id^="txm-"]').count(), 28);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole("link", { name: "Permanent link for txm-006" }).click();
  await page.waitForURL("**/mining-ai-milestones#txm-006");
  assert.ok((await page.locator("#txm-006").innerText()).includes("133 MW"));
  await page.goto(new URL("/the-megawatt-gap", origin).href);
  const tracker = page.getByRole("region", { name: "What does the number cover?" });
  for (const [label, expected] of [
    ["Contracted IT", ["526 MW", "910 MW", "207 MW"]],
    ["Gross power", ["800 MW", "No matching figure", "300 MW"]],
    ["Delivered IT", ["133 MW", "Unconfirmed", "Unconfirmed"]],
  ]) {
    const control = tracker.getByRole("button", { name: label });
    await control.focus();
    await control.press("Enter");
    await tracker.getByRole("button", { name: label, pressed: true }).waitFor();
    assert.deepEqual(await tracker.locator("strong").allTextContents(), expected);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  assert.match(await tracker.innerText(), /393 MW in later phases/);
  assert.match(await tracker.innerText(), /51 MW reported ready/);
  await tracker.getByText("Riot Corsicana", { exact: false }).click();
  await page.waitForURL("**/the-megawatt-gap#corsicana");
  for (const [id, count] of [["helios", 6], ["corsicana", 3], ["barber-lake", 3]]) {
    const history = page.locator("#" + id + " details");
    await history.locator("summary").click();
    assert.equal(await history.locator("li").count(), count);
    assert.ok(await history.evaluate(el => el.scrollWidth <= el.clientWidth));
  }
  const schedule = await page.locator("#corsicana").innerText();
  assert.ok(schedule.includes("June 2027") && schedule.includes("September 2027"));
  assert.equal(await page.locator('li[id^="evidence-"] a[href^="https://"]').count(), 8);
  await page.goto(new URL("/texas-ai-delivery-calendar", origin).href);
  const board = page.getByRole("region", { name: "Explore by quarter" });
  assert.equal(await board.locator("article").count(), 8);
  assert.equal(await board.getByRole("group", { name: "Quarter" }).locator("button").count(), 12);
  await board.getByRole("combobox", { name: "Project" }).selectOption("corsicana");
  for (const q of ["2027 Q2", "2027 Q3"]) {
    const button = board.getByRole("button", { name: q });
    await button.focus();
    await button.press("Enter");
    await board.getByRole("button", { name: q, pressed: true }).waitFor();
    assert.equal(await board.locator("article").count(), 1);
    assert.equal(await board.locator("article").getAttribute("id"), "corsicana-first");
  }
  await board.getByRole("combobox", { name: "Status" }).selectOption("Delivered");
  await board.getByText(/No records match/).waitFor();
  assert.ok(await board.getByRole("button", { name: "Download CSV" }).isDisabled());
  await board.getByText("Reset filters").click();
  await board.getByRole("combobox", { name: "Status" }).selectOption("Revised");
  assert.equal(await board.locator("article").getAttribute("id"), "halls-3-4");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await board.getByRole("button", { name: "2027 Q1" }).click();
  await board.getByRole("combobox", { name: "Project" }).selectOption("barber-lake");
  const params = new URL(page.url()).searchParams;
  assert.equal(params.get("project"), "barber-lake");
  assert.equal(params.get("quarter"), "2027-Q1");
  assert.equal(params.get("status"), "revised");
  await page.goBack();
  await page.waitForFunction(() => !location.search.includes("project="));
  assert.equal(await board.getByRole("combobox", { name: "Project" }).inputValue(), "");
  await page.goForward();
  await page.waitForFunction(() => location.search.includes("project="));
  await page.reload();
  await board.getByRole("button", { name: "2027 Q1", pressed: true }).waitFor();
  assert.equal(await board.locator("article").getAttribute("id"), "halls-3-4");
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
    value: { writeText: async text => { window.brief = text; } },
  }));
  await board.getByText("Copy briefing link").click();
  await board.getByText("Briefing link copied.").waitFor();
  const brief = new URL(await page.evaluate(() => window.brief));
  assert.equal(brief.search, new URL(page.url()).search);
  assert.equal(brief.hash, "#briefing");
  const briefFile = page.waitForEvent("download");
  await board.getByRole("button", { name: "Download CSV" }).click();
  const exportedLines = readFileSync(await (await briefFile).path(), "utf8").trim().split("\r\n");
  assert.equal(exportedLines.length, 2);
  assert.ok(exportedLines[1].includes("halls-3-4") && exportedLines[1].includes(brief.href));
  await page.emulateMedia({ media: "print" });
  assert.ok(await page.locator("#briefing-title").isVisible());
  assert.ok(await page.locator('[aria-label="Briefing citations"]').isVisible());
  assert.equal(await page.locator('[aria-label="Briefing citations"] p').count(), 2);
  assert.ok(!(await page.locator("#briefing button").first().isVisible()));
  await page.emulateMedia({ media: "screen" });

  await page.goto(new URL("/mining-lab", origin).href);
  await page.waitForLoadState("networkidle");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole("combobox", { name: "Practice machine" }).selectOption("s21xp");
  await page.getByRole("slider", { name: "Practice machine count" }).fill("157");
  assert.ok(await page.getByText(/Solved. You doubled/).isVisible());
  await page.getByRole("button", { name: /Break even/ }).click();
  await page.getByLabel("Your estimate in cents per kWh").fill("5.74");
  assert.ok(await page.getByText(/Solved. Break-even/).isVisible());
  await page.getByRole("button", { name: /Switch off/ }).click();
  await page.getByRole("slider", { name: "Practice electricity rate" }).fill("6");
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  assert.ok(await page.getByText("Solved.", { exact: true }).isVisible());
  await page.getByRole("button", { name: "Save scenario on this device" }).click();
  await page.getByRole("link", { name: "Edit inputs", exact: true }).click();
  await page.waitForLoadState("networkidle");
  await page.getByRole("spinbutton", { name: /^Pool fee/ }).fill("2");
  await page.getByRole("link", { name: /Use these inputs in the Mining Lab/ }).click();
  await page.waitForLoadState("networkidle");
  assert.equal(new URL(page.url()).searchParams.get("poolFeePct"), "2");
  await page.getByRole("button", { name: "Restore saved scenario" }).click();
  assert.equal(new URL(page.url()).searchParams.get("poolFeePct"), "1");
  await page.getByRole("button", { name: "Forget saved scenario" }).click();

  await page.goto(new URL("/one-megawatt-experiment", origin).href);
  await page.waitForLoadState("networkidle");
  const floors = page.locator("[data-floor]");
  assert.equal(await floors.count(), 2);
  assert.equal(await floors.first().locator('rect[opacity="1"]').count(), 329);
  assert.equal(await floors.last().locator('rect[opacity="1"]').count(), 274);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole("button", { name: /S21 Pro/ }).click();
  assert.equal(await floors.last().getAttribute("data-floor"), "s21pro");
  await page.getByLabel("Comparison machine").selectOption("m66s");
  assert.match(await floors.last().innerText(), /5,406 W/);
  await page.getByRole("slider", { name: "Full curtailment" }).press("End");
  assert.match(await floors.last().innerText(), /0 kWh/);
  await page.getByRole("button", { name: "Reset experiment" }).click();
  assert.match(await floors.last().innerText(), /73.98/);
  await page.getByLabel("Comparison machine").selectOption("a15pro");
  for (const [name, value] of [["Electricity rate", "5"], ["Cooling & support", "10"],
    ["Uptime outside curtailment", "90"], ["Full curtailment", "4"]]) {
    await page.getByRole("slider", { name }).fill(value);
  }
  await page.reload({ waitUntil: "networkidle" });
  assert.ok((await floors.last().innerText()).includes("$897.19"));
  await page.getByRole("link", { name: /From Megawatts to Money/ }).click();
  await page.waitForLoadState("networkidle");
  const operating = page.getByRole("region", { name: "Operating statement" });
  assert.equal(await page.getByLabel("Machine", { exact: true }).inputValue(), "a15pro");
  assert.ok((await operating.innerText()).includes("245 × Canaan"));
  assert.ok((await operating.innerText()).includes("$897.19"));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByLabel("Statement period").selectOption("3");
  assert.ok((await operating.innerText()).includes("$327,474.35"));
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
    configurable: true, value: { writeText: async value => { window.scenarioLink = value; } },
  }));
  await page.getByRole("button", { name: "Copy scenario link" }).click();
  const scenarioLink = await page.evaluate(() => window.scenarioLink);
  assert.equal(scenarioLink, "https://texasbitcoin.com" + new URL(page.url()).pathname + new URL(page.url()).search + "#scenario");
  const statementFile = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download statement CSV" }).click();
  const statementLines = readFileSync(await (await statementFile).path(), "utf8").trim().split("\r\n");
  assert.equal(statementLines.length, 5);
  assert.ok(statementLines[1].includes("897.19") && statementLines[1].includes(scenarioLink));
  await page.emulateMedia({ media: "print" });
  assert.ok((await operating.innerText()).includes("$897.19"));
  assert.ok(!(await page.getByLabel("Machine", { exact: true }).isVisible()));
  await page.emulateMedia({ media: "screen" });
  await page.getByRole("link", { name: /The Price of One Penny/ }).click();
  await page.waitForLoadState("networkidle");
  assert.ok(await page.getByRole("table", { name: /Daily result by Bitcoin/ }).evaluate(table =>
    table.scrollWidth <= table.parentElement.clientWidth && table.rows[1].cells[0].offsetHeight < 80));
  const pennyResult = page.locator('[data-result="daily"]');
  const pauseResult = page.locator('[data-result="pause"]');
  assert.equal(await pennyResult.innerText(), "$133.09");
  assert.match(await pauseResult.innerText(), /6.65 less/);
  await page.getByRole("button", { name: "+1¢", exact: true }).click();
  assert.equal(await pennyResult.innerText(), "-$46.35");
  assert.match(await pauseResult.innerText(), /2.32 more/);
  await page.getByRole("button", { name: /44,990.00 per BTC at 5¢/ }).click();
  await page.getByLabel("Credit per avoided MWh").fill("10");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await pennyResult.innerText(), "$133.09");
  assert.match(await pauseResult.innerText(), /2.32 more/);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole("button", { name: "Reset comparison" }).click();
  assert.equal(await page.getByLabel("Credit per avoided MWh").inputValue(), "0");
  await page.getByRole("link", { name: "Open selected rates in the calculator" }).click();
  await page.waitForLoadState("networkidle");
  assert.ok((await operating.innerText()).includes("245 × Canaan"));
  await page.getByRole("spinbutton", { name: /^Curtailment/ }).fill("24");
  await page.reload({ waitUntil: "networkidle" });
  assert.ok((await operating.innerText()).includes("Idle fleet"));
  await page.goto(new URL("/bitcoin-mining-calculator-texas", origin).href);
  await page.waitForLoadState("networkidle");
  await page.getByLabel("Machine", { exact: true }).selectOption("s19xp");
  assert.equal(await page.getByLabel(/Power draw/).inputValue(), "3031.5");
  assert.match(await page.locator("option:checked").first().innerText(), /3,031.5 W/);

  await page.goto(new URL("/the-disappearing-bitcoin-mine", origin).href);
  await page.waitForLoadState("networkidle");
  const minePicker = page.getByRole("group", { name: "Choose a mine" });
  assert.equal(await page.locator("[data-mine]").count(), 3);
  for (const name of ["Helios", "Black Pearl", "Rockdale"]) {
    const button = minePicker.getByRole("button", { name });
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("[data-mine]").count(), 1);
    assert.equal(await page.locator("[data-mine] h3").innerText(), name);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await minePicker.getByRole("button", { name: "Compare all" }).click();
  assert.equal(await page.locator("[data-mine]").count(), 3);
  await page.locator('[data-mine="black-pearl"] a').last().click();
  assert.equal(new URL(page.url()).hash, "#source-7");

  await page.goto(new URL("/forecast-ledger", origin).href);
  await page.waitForLoadState("networkidle");
  assert.equal(await page.locator("[data-forecast]").count(), 8);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByLabel("Operator history").selectOption("corsicana");
  assert.equal(await page.locator("[data-forecast]").count(), 3);
  await page.getByLabel("Quarter ends").selectOption("2026-09-30");
  assert.ok(await page.getByText(/No disclosures for this operator/).isVisible());
  await page.getByLabel("Operator history").selectOption("helios");
  const ledgerQuery = "?end=2026-09-30&operator=helios";
  assert.equal(new URL(page.url()).search, ledgerQuery);
  await page.goBack();
  await page.getByText(/No disclosures for this operator/).waitFor();
  await page.goForward();
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("[data-forecast]").count(), 2);
  assert.equal(await page.getByLabel("Operator history").inputValue(), "helios");
  assert.equal(await page.getByLabel("Quarter ends").inputValue(), "2026-09-30");
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
    configurable: true, value: { writeText: async value => { window.ledgerCopy = value; } },
  }));
  const ledgerUrl = "https://texasbitcoin.com/forecast-ledger" + ledgerQuery;
  await page.getByRole("button", { name: "Copy comparison link" }).click();
  assert.equal(await page.evaluate(() => window.ledgerCopy), ledgerUrl);
  await page.getByRole("button", { name: "Copy citation" }).click();
  const citationText = await page.evaluate(() => window.ledgerCopy);
  assert.ok(citationText.includes("Retrospective") && citationText.endsWith(ledgerUrl));
  const ledgerDownload = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download CSV" }).click();
  const ledgerCSV = readFileSync(await (await ledgerDownload).path(), "utf8").trim().split("\r\n");
  assert.equal(ledgerCSV.length, 3);
  assert.ok(ledgerCSV.slice(1).every(line => line.includes(ledgerUrl) && line.includes("Galaxy Helios")));
  await page.emulateMedia({ media: "print" });
  assert.ok(await page.locator('[aria-label="Comparison sources"]').isVisible());
  assert.ok(!(await page.locator("#edition-2026-12-31").isVisible()));
  assert.ok(!(await page.getByLabel("Quarter ends").isVisible()));
  await page.emulateMedia({ media: "screen" });
  await page.locator('[data-forecast="helios-first"] a').last().click();
  assert.equal(new URL(page.url()).hash, "#2026-09-30-helios-first");
  for (const date of ["2026-06-30", "2026-09-30", "2026-12-31"]) {
    const path = "/history/forecast-" + date + ".json";
    const response = await page.request.get(new URL(path, origin).href);
    assert.deepEqual(await response.body(), readFileSync("public" + path));
  }
} finally {
  await browser.close();
}
