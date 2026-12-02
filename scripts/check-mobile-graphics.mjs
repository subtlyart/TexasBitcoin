// Run against a production build with Chrome installed (or set CHROME_PATH).
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
});
try {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  for (const [path, selector] of [
    ["/texas-bitcoin-reserve-report", "#filing-checklist"],
    ["/events/austin", 'section[aria-labelledby="quickstart"]'],
    ["/bitcoin-mining-map-texas", ".site-map"],
    ["/bitcoin-mining-map-texas", "#site-capacity"],
    ["/bitcoin-mining-map-texas", "#site-agreements"],
    ["/bitcoin-mining-ercot", "#grid-dispatch"],
  ]) {
    const response = await page.goto(new URL(path, process.argv[2] || "http://localhost:3000").href);
    assert.equal(response.status(), 200, path);
    await page.evaluate(() => document.fonts.ready);
    const issues = await page.locator(selector).evaluate(root => {
      const issues = [];
      if (root.scrollWidth > root.clientWidth + 1) issues.push("horizontal overflow");
      for (const t of root.querySelectorAll("text")) {
        if (!t.getBoundingClientRect().width) continue;
        const pixels = parseFloat(getComputedStyle(t).fontSize) * t.getScreenCTM().a;
        if (pixels < 14) issues.push(t.textContent + " renders at " + pixels + "px");
        const box = t.getBoundingClientRect();
        const frame = t.ownerSVGElement.getBoundingClientRect();
        if (box.right > frame.right + 1 || box.left < frame.left - 1) issues.push(t.textContent + " clips");
      }
      return issues;
    });
    assert.deepEqual(issues, [], path);
    if (selector === ".site-map") {
      const pin = page.locator('.site-map [tabindex="0"]').last();
      await pin.focus();
      const name = await page.locator('figcaption[aria-label="Selected site"] p').first().innerText();
      assert.ok((await pin.getAttribute("aria-label")).startsWith(name + ","));
    }
  }
} finally {
  await browser.close();
}
