// Manual editorial export. Run against a local production server after changing
// a selected route title or engraving. No browser is needed during deployment.
import { chromium } from "playwright-core";
import { readFile, readdir, mkdir } from "node:fs/promises";

const origin = process.argv[2] || "http://localhost:3000";
const plates = JSON.parse(await readFile("src/data/social-plates.json", "utf8"));
const art = "src/components/news-desk/art";
const files = await readdir(art);
await mkdir("public/social", { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [key, [kicker, subject, position]] of Object.entries(plates)) {
    const url = new URL(key === "home" ? "/" : "/" + key, origin);
    const response = await page.goto(url.href);
    if (!response.ok() || page.url() !== url.href) throw Error(url.href);
    const title = await page.locator('meta[property="og:title"]').getAttribute("content");
    const filename = files.find(name => name.split(/[-.]/)[0] === subject);
    const image = await readFile(art + "/" + filename, "base64");
    // Use the site's actual font-display face, including its optical sizes.
    await page.evaluate(async ({ title, kicker, position, image }) => {
      const frame = document.createElement("div");
      frame.style.cssText = "position:fixed;inset:0;display:flex;z-index:99999;background:#100f0d;color:#f3eee3";
      frame.innerHTML = `
        <div style="width:540px;padding:52px 36px 48px 48px;display:flex;flex-direction:column">
          <div style="color:#c8a24a;font-size:16px;font-weight:600;letter-spacing:3px;text-transform:uppercase"></div>
          <div style="display:flex;align-items:center;gap:14px;color:#c8a24a;font-size:24px;margin-top:16px">
            ★ <span style="height:1px;background:#c8a24a;flex:1"></span>
          </div>
          <div class="font-display" style="margin:auto 0;font-weight:600;line-height:1.05;letter-spacing:-.035em;text-wrap:balance"></div>
          <div style="font-size:23px;color:#c8a24a">TexasBitcoin.com</div>
        </div>
        <img width="660" height="630" alt="" style="width:660px;height:630px;object-fit:cover">`;
      const column = frame.firstElementChild;
      column.firstElementChild.textContent = kicker;
      const heading = column.children[2];
      const [headline, subtitle] = title.split(/ (?:\||—) /);
      heading.textContent = headline;
      if (subtitle) {
        const line = document.createElement("div");
        line.textContent = subtitle;
        line.style.cssText = "font-size:38px;line-height:1.12;color:#d8b06a;margin-top:20px;letter-spacing:-.01em;font-weight:400";
        heading.append(line);
      }
      const img = frame.querySelector("img");
      img.style.objectPosition = position;
      img.src = "data:image/webp;base64," + image;
      document.body.append(frame);
      await img.decode();
      await document.fonts.ready;
      for (let size = 80; size >= 44; size -= 2) {
        heading.style.fontSize = size + "px";
        if (heading.scrollWidth <= heading.clientWidth && heading.offsetHeight <= 342) return;
      }
      throw Error("Title exceeds plate bounds " + title);
    }, { title, kicker, position, image });
    await page.screenshot({ path: "public/social/" + key + "-1200x630.jpg", quality: 93 });
  }
} finally {
  await browser.close();
}
