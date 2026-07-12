const { chromium } = require("playwright");
const path = require("path");

const OUT = path.join(__dirname, "..", "resources", "screenshots");

async function main() {
  const fs = require("fs");
  fs.mkdirSync(OUT, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  // 1. Shows tab, NEON ONI show pinned at top
  await page.goto("http://localhost:5173", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, "1-shows-neon-oni.png") });

  // 2. Scroll to a regular show card with door/advance pricing visible
  await page.evaluate(() => window.scrollTo(0, 1400));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, "2-show-card-pricing.png") });

  // 3. Currency dropdown — switch to GBP to show conversion
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.selectOption("header + div select >> nth=1", "GBP").catch(async () => {
    // fallback: find currency select by its options
    const selects = await page.$$("select");
    for (const sel of selects) {
      const opts = await sel.$$eval("option", (os) => os.map((o) => o.value));
      if (opts.includes("GBP")) {
        await sel.selectOption("GBP");
        break;
      }
    }
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, "3-currency-conversion.png") });

  // Reset currency back to JPY for cleanliness of later shots
  {
    const selects = await page.$$("select");
    for (const sel of selects) {
      const opts = await sel.$$eval("option", (os) => os.map((o) => o.value));
      if (opts.includes("JPY")) {
        await sel.selectOption("JPY");
        break;
      }
    }
  }

  // 4. Top Tips tab, phrase table visible
  const tabs = await page.$$("button");
  for (const btn of tabs) {
    const text = (await btn.textContent()) || "";
    if (text.trim() === "Top Tips!") {
      await btn.click();
      break;
    }
  }
  await page.waitForTimeout(300);
  await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll("h2")).find((h) =>
      h.textContent.includes("Romaji"),
    );
    if (heading) heading.scrollIntoView({ block: "start" });
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, "4-top-tips-phrases.png") });

  // 5. Saved shows filter active
  // go back to shows tab
  const tabs2 = await page.$$("button");
  for (const btn of tabs2) {
    const text = (await btn.textContent()) || "";
    if (text.trim() === "Shows") {
      await btn.click();
      break;
    }
  }
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollTo(0, 0));
  // click the first star button to save a show
  const starBtn = await page.$('button[aria-label="Save show"]');
  if (starBtn) await starBtn.click();
  await page.waitForTimeout(200);
  // click the "Saved" filter button
  const filterButtons = await page.$$("button");
  for (const btn of filterButtons) {
    const text = (await btn.textContent()) || "";
    if (text.replace(/\s+/g, " ").trim() === "★ Saved") {
      await btn.click();
      break;
    }
  }
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, "5-saved-filter.png") });

  await browser.close();
  console.log("Done. Screenshots in", OUT);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
