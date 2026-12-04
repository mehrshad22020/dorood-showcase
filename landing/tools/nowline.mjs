/* «الان» line check: freeze the clock to a school morning
   (Wednesday 2026-12-02, 10:30 local) and confirm the red line renders
   inside today's timetable column at the right height. */
import { chromium } from "playwright-core";

const CHROME = "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
await page.clock.install({ time: new Date(2026, 11, 2, 10, 30, 0) });
await page.goto("http://127.0.0.1:4176/", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.locator("#timetable").scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
const line = await page.evaluate(() => {
  const els = [...document.querySelectorAll("#timetable span")].filter((s) =>
    s.textContent?.trim() === "الان",
  );
  if (!els.length) return { found: false };
  const r = els[0].getBoundingClientRect();
  const col = els[0].closest(".relative.flex.flex-col");
  const colR = col ? col.getBoundingClientRect() : null;
  return {
    found: true,
    top: Math.round(r.top),
    colTop: colR ? Math.round(colR.top) : null,
    // 10:30 → 2.5h after 08:00 → 2.5 * 68px = 170px into the column
    offsetInColumn: colR ? Math.round(r.top - colR.top) : null,
  };
});
console.log(JSON.stringify(line));
// Also confirm the week strip shows the mocked week (11 Azar 1405 = Wed Dec 2)
const strip = await page.locator("#timetable").innerText();
console.log("week strip mentions ۱۱ آذر:", strip.includes("۱۱"));
await browser.close();
console.log(line.found && line.offsetInColumn !== null && Math.abs(line.offsetInColumn - 170) < 12 ? "PASS now-line" : "FAIL now-line");
process.exit(line.found && Math.abs((line.offsetInColumn ?? -999) - 170) < 12 ? 0 : 1);
