// Run against a production build with npm start and CHROME_PATH set to Chromium.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const baseURL = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ baseURL, viewport: { width: 320, height: 640 } });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const map = "/bitcoin-mining-map-texas";
  const reserve = "/texas-strategic-bitcoin-reserve";
  for (const path of ["/", "/start-here", "/history-of-bitcoin-in-texas", reserve, map]) {
    await page.goto(path);
    assert.equal(await page.locator("h1").count(), 1, path);
    assert.equal(await page.evaluate(() => document.body.scrollWidth), 320, path);
    const meta = name => page.locator(`meta[name="${name}"],meta[property="${name}"]`).getAttribute("content");
    assert.equal(await meta("twitter:title"), await meta("og:title"), path);
    if (path === "/") {
      await page.getByRole("button", { name: /Search pages/ }).first().click();
      const dialog = page.getByRole("dialog");
      await dialog.getByRole("textbox").fill("legal bitcoin texas");
      await dialog.getByText("What Texas Law Says About Bitcoin", { exact: false }).first().waitFor();
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "detached" });
      assert.ok(await page.getByRole("button", { name: /Search pages/ }).first().evaluate(el => el === document.activeElement));
    }
    if (path === reserve) {
      const data = await (await page.request.get(reserve + "/ledger.json")).json();
      const { estimate, reported_cost_usd: cost } = data;
      assert.equal(estimate.official, false);
      for (const bound of ["low", "high"]) {
        assert.equal(estimate.unrealized_change_usd[bound], estimate[bound + "_usd"] - cost);
      }
      const panel = page.locator('aside[aria-label="Reserve status"]');
      assert.match(await panel.innerText(), /Estimated paper gain or loss/);
      console.log(await panel.innerText());
    }
  }
  const figure = page.locator("#interactive-map");
  await figure.scrollIntoViewIfNeeded();
  const filter = figure.getByLabel(/Site status in/);
  const records = figure.getByLabel("Read a site record");
  const { sites } = await (await page.request.get(map + "/sites.json")).json();
  for (const value of ["native", "converted"]) {
    await filter.selectOption(value);
    const expected = sites.filter(site => site.status === "ai" && Boolean(site.aiNative) === (value === "native"));
    assert.deepEqual(await records.locator("option").allTextContents(), expected.map(site => site.name));
    await records.selectOption(expected.at(-1).id);
    assert.ok((await figure.locator("figcaption").innerText()).includes(expected.at(-1).mwLabel));
  }
  await figure.getByLabel("Map year").press("Home");
  await figure.getByText(/No matches/).waitFor();
  await filter.selectOption("announced");
  await figure.getByLabel("Map year").press("End");
  await records.waitFor();
  assert.equal(await page.evaluate(() => document.body.scrollWidth), 320);
  assert.deepEqual(errors, []);
  console.log("Reference checks passed");
} finally {
  await browser.close();
}
