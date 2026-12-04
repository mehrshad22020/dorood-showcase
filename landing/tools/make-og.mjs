/* Renders the self-hosted OG graphic (1200×630, blue/gold, no photo)
   from tools/og.html in Chromium and writes public/og.png. */
import { chromium } from "playwright-core";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const CHROME = "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(`file://${root}/tools/og.html`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: join(root, "public/og.png") });
await browser.close();
console.log("og.png written");
