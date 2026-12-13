// Run against a local build with CHROME_PATH set. Resolve printed links to public URLs.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage();
  const path = "/texas-bitcoin-by-the-numbers-2026";
  const response = await page.goto(new URL(path, process.argv[2] || "http://localhost:3000").href);
  assert.equal(response.status(), 200);
  await page.emulateMedia({ media: "print" });
  await page.evaluate(async () => {
    document.title = "Texas Bitcoin by the Numbers (2026)";
    await document.fonts.ready;
  });
  const heights = await page.locator("article section").evaluateAll(nodes => nodes.map(n => n.offsetHeight));
  console.log(heights);
  assert.equal(heights.length, 3);
  assert.ok(heights.every(height => height < 1020), "Check report page overflow");
  await page.pdf({ path: "public/reports/2026/texas-bitcoin-2026.pdf", format: "Letter", printBackground: true, tagged: true });
} finally {
  await browser.close();
}
