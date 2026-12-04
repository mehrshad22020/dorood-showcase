/* Screenshot + overflow/error/font verification for the r7 landing.
   Run after `vite preview --port 4177` is serving the built app. */
import { chromium } from "playwright-core";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const BASE = "http://127.0.0.1:4177/";
const OUT = "/home/hatch/workspace/dorood-redesign/r7/preview-shots";
const WIDTHS = [390, 768, 1024, 1280, 1440];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--no-sandbox", "--force-prefers-reduced-motion"],
});

const results = [];

for (const w of WIDTHS) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: 800 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));

  await page.goto(BASE, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1500);

  await page.screenshot({ path: `${OUT}/r7-hero-${w}.png` });

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    bodyScrollWidth: document.body.scrollWidth,
  }));

  // Scroll through so whileInView blocks fire before the full-page capture.
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y <= h; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/r7-full-${w}.png`, fullPage: true });

  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    const loaded = [...document.fonts]
      .filter((f) => f.status === "loaded")
      .map((f) => `${f.family} ${f.weight}`);
    const measure = (text, family) => {
      const c = document.createElement("canvas").getContext("2d");
      c.font = `32px "${family}"`;
      return c.measureText(text).width;
    };
    const sample = "پچژگکی";
    const digits = "۰۱۲۳۴۵۶۷۸۹";
    const mixed = "کلاس زندهٔ درود — doroodapp.ir";
    return {
      loadedFaces: loaded,
      vazirmatnLoaded: loaded.some((f) => f.startsWith("Vazirmatn")),
      h1Font: getComputedStyle(document.querySelector("h1")).fontFamily,
      bodyFont: getComputedStyle(document.body).fontFamily,
      glyphWidths: {
        vazirmatn: measure(sample, "Vazirmatn"),
        serif: measure(sample, "serif"),
        vazirmatnDigits: measure(digits, "Vazirmatn"),
        serifDigits: measure(digits, "serif"),
        vazirmatnMixed: measure(mixed, "Vazirmatn"),
        serifMixed: measure(mixed, "serif"),
      },
    };
  });

  // Section presence (all 10 blocks + footer)
  const sections = await page.evaluate(() => {
    const ids = ["live-room", "roles", "journey", "net", "timetable", "pricing", "compare", "faq", "demo"];
    return Object.fromEntries(ids.map((id) => [id, Boolean(document.getElementById(id))]));
  });

  results.push({ width: w, overflow, errors, fonts, sections });
  console.log(JSON.stringify({ width: w, overflow, errorCount: errors.length, errors, fonts, sections }));
  await ctx.close();
}

await browser.close();
writeFileSync(`${OUT}/r6-verification.json`, JSON.stringify(results, null, 2));
console.log("done");
