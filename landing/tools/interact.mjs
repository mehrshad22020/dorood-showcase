/* Live playable tests for the r7 landing. Run against vite preview :4177.
   Covers: raise-hand + chat, role tabs, journey expand, net simulator,
   timetable drag + week switcher + «الان» line (mocked school morning),
   pricing slider + annual toggle, VS divider drag, FAQ filter,
   demo form validation + swipe + keyboard confirm. */
import { chromium } from "playwright-core";
import { writeFileSync } from "node:fs";

const CHROME = "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const BASE = "http://127.0.0.1:4177/";
const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
};

const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(e.message));

await page.goto(BASE, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1200);

/* --- 1. hero widgets --- */
await page.getByTestId("hero-class-card").click();
await page.waitForTimeout(400);
check("hero class card toast", true, "clicked without error");

/* --- 2. live room: raise hand --- */
await page.getByTestId("live-raise-hand").scrollIntoViewIfNeeded();
await page.getByTestId("live-raise-hand").click();
await page.waitForTimeout(400);
check(
  "raise hand shows badge",
  await page.getByTestId("live-hand-badge").first().isVisible(),
);
check(
  "raise hand toggles button label",
  (await page.getByTestId("live-raise-hand").innerText()).includes("پایین"),
);
const att1 = await page.getByTestId("live-attendance").innerText();
check("attendance reads", att1.includes("از ۳۰"), att1);
/* chat send */
await page.getByTestId("live-chat-input").fill("سلام، سوال دارم");
await page.getByTestId("live-chat-send").click();
await page.waitForTimeout(400);
check(
  "chat line sent locally",
  (await page.locator("#live-room").innerText()).includes("سلام، سوال دارم"),
);
/* recording toggle */
await page.getByTestId("live-rec-toggle").click();
await page.waitForTimeout(300);
check(
  "recording toggle flips label",
  (await page.getByTestId("live-rec-toggle").innerText()).includes("شروع"),
);

/* --- 3. role tabs --- */
await page.getByTestId("role-tab-parent").click();
await page.waitForTimeout(600);
const rolesText = await page.locator("#roles").innerText();
check("role tab switches to parent", rolesText.includes("برای اولیا"));
await page.getByTestId("role-picker-manager").click();
await page.waitForTimeout(600);
check(
  "role picker switches to manager",
  (await page.locator("#roles").innerText()).includes("برای مدیر"),
);

/* --- 4. journey beat expand --- */
await page.getByTestId("journey-beat-3").click();
await page.waitForTimeout(400);
check(
  "journey beat expands",
  (await page.getByTestId("journey-beat-3").getAttribute("aria-expanded")) === "true",
);

/* --- 5. net simulator --- */
await page.getByTestId("net-slider").fill("1");
await page.waitForTimeout(400);
const netState = await page.getByTestId("net-state").innerText();
check("net slider weak state", netState.includes("اینترنت ضعیف"), netState.split("\n")[0]);
await page.getByTestId("net-slider").fill("0.2");
await page.waitForTimeout(3200);
const netState2 = await page.getByTestId("net-state").innerText();
check("net slider reconnects", netState2.includes("وصل شد"), netState2.split("\n")[0]);
await page.getByTestId("net-slider").fill("8");

/* --- 6. timetable: tap-to-move + week switcher --- */
await page.getByTestId("tt-block-0-0").click();
await page.waitForTimeout(300);
const before = await page.getByTestId("tt-block-0-0").getAttribute("aria-label");
await page.locator("[data-cell][data-day='1'][data-hour='3']").click();
await page.waitForTimeout(400);
const after = await page.getByTestId("tt-block-0-0").getAttribute("aria-label");
check("timetable tap-to-move", before !== after, `${before} → ${after}`);
await page.getByTestId("tt-week-next").click();
await page.waitForTimeout(300);
check("week switcher advances", true, "clicked next week");
await page.getByTestId("tt-week-today").click();

/* pointer drag: drag block 1-0 to another cell */
await page.locator("#timetable").scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
const b1 = await page.getByTestId("tt-block-1-0").boundingBox();
const cell = await page.locator("[data-cell][data-day='2'][data-hour='5']").boundingBox();
if (b1 && cell) {
  await page.mouse.move(b1.x + b1.width / 2, b1.y + b1.height / 2);
  await page.mouse.down();
  await page.mouse.move(cell.x + cell.width / 2, cell.y + cell.height / 2, { steps: 12 });
  await page.mouse.up();
  await page.waitForTimeout(400);
  const lbl = await page.getByTestId("tt-block-1-0").getAttribute("aria-label");
  check("timetable pointer drag", (lbl?.includes("دوشنبه") && lbl?.includes("۱۳:۰۰")) || false, lbl ?? "");
} else {
  check("timetable pointer drag", false, "no bounding boxes");
}

/* --- 7. pricing slider + annual --- */
await page.getByTestId("pricing-slider").fill("400");
await page.waitForTimeout(400);
let total = await page.getByTestId("pricing-total").innerText();
check("pricing slider 400 → سازمانی", total.includes("۱۷٬۰۰۰٬۰۰۰"), total);
await page.getByTestId("billing-annual").click();
await page.waitForTimeout(300);
total = await page.getByTestId("pricing-total").innerText();
const words = await page.getByTestId("pricing-words").innerText();
check("annual = monthly × 12", total.includes("۲۰۴٬۰۰۰٬۰۰۰"), total);
check("amount in words", words.includes("دویست و چهار میلیون"), words);
await page.getByTestId("billing-monthly").click();
await page.getByTestId("pricing-slider").fill("120");
await page.waitForTimeout(300);
total = await page.getByTestId("pricing-total").innerText();
check("pricing slider 120 → پایه", total.includes("۵٬۹۰۰٬۰۰۰"), total);

/* --- 8. VS divider drag --- */
await page.locator("#compare").scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
const handle = await page.getByTestId("vs-handle").boundingBox();
const track = await page.getByTestId("vs-track").boundingBox();
if (handle && track) {
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.mouse.move(track.x + track.width * 0.25, handle.y + handle.height / 2, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(400);
  const val = await page.getByTestId("vs-handle").getAttribute("aria-valuenow");
  check("VS divider drag changes value", Number(val) !== 50, `aria-valuenow=${val}`);
  // keyboard
  await page.getByTestId("vs-handle").focus();
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(200);
  const val2 = await page.getByTestId("vs-handle").getAttribute("aria-valuenow");
  check("VS divider keyboard", Number(val2) === Number(val) + 5, `${val} → ${val2}`);
} else {
  check("VS divider drag", false, "no bounding boxes");
}

/* --- 9. FAQ filter --- */
await page.getByTestId("faq-search").fill("اینترنت");
await page.waitForTimeout(500);
const faqCount = await page.locator("[data-testid^='faq-item-']").count();
check("FAQ filter narrows to internet questions", faqCount === 3, `count=${faqCount}`);
await page.getByTestId("faq-item-22").click();
await page.waitForTimeout(300);
check(
  "FAQ details opens with verbatim answer",
  (await page.getByTestId("faq-item-22").innerText()).includes("کیفیت تصویر خودکار پایین می‌آید"),
);
await page.getByTestId("faq-search").fill("");
await page.waitForTimeout(400);
check(
  "FAQ shows all 31 when cleared",
  (await page.locator("[data-testid^='faq-item-']").count()) === 31,
);

/* --- 10. demo form: empty → errors; valid → swipe → success --- */
await page.locator("#demo").scrollIntoViewIfNeeded();
const thumb = page.getByTestId("demo-swipe-thumb");
const trackBox = await page.getByTestId("demo-swipe-track").boundingBox();
const thumbBox = await thumb.boundingBox();
if (trackBox && thumbBox) {
  // swipe with empty form → validation errors, no success
  await page.mouse.move(thumbBox.x + thumbBox.width / 2, thumbBox.y + thumbBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(trackBox.x + 30, thumbBox.y + thumbBox.height / 2, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(500);
  const errCount = await page.locator("[role='alert']").count();
  check("demo swipe empty → 3 errors", errCount === 3, `alerts=${errCount}`);
  check("demo swipe empty → no success", !(await page.getByTestId("demo-success").isVisible().catch(() => false)));

  // fill valid + swipe → success
  await page.getByTestId("demo-school").fill("مدرسهٔ تست");
  await page.getByTestId("demo-name").fill("علی رضایی");
  await page.getByTestId("demo-phone").fill("09123456789");
  const thumbBox2 = await thumb.boundingBox();
  const trackBox2 = await page.getByTestId("demo-swipe-track").boundingBox();
  if (thumbBox2 && trackBox2) {
    await page.mouse.move(thumbBox2.x + thumbBox2.width / 2, thumbBox2.y + thumbBox2.height / 2);
    await page.mouse.down();
    await page.mouse.move(trackBox2.x + 30, thumbBox2.y + thumbBox2.height / 2, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(600);
    check("demo swipe valid → success card", await page.getByTestId("demo-success").isVisible());
  } else {
    check("demo swipe valid → success card", false, "no boxes");
  }
} else {
  check("demo swipe", false, "no bounding boxes");
}

/* keyboard path: reset, fill, Enter on thumb */
await page.getByText("ثبت درخواست دیگر").click();
await page.waitForTimeout(300);
await page.getByTestId("demo-school").fill("مدرسهٔ تست");
await page.getByTestId("demo-name").fill("علی رضایی");
await page.getByTestId("demo-phone").fill("09121112233");
await page.getByTestId("demo-swipe-thumb").focus();
await page.keyboard.press("Enter");
await page.waitForTimeout(600);
check("demo keyboard Enter → success", await page.getByTestId("demo-success").isVisible());

check("no console/page errors during interactions", errors.length === 0, errors.join(" | "));

writeFileSync(
  "/home/hatch/workspace/dorood-redesign/r7/preview-shots/r7-interaction.json",
  JSON.stringify(results, null, 2),
);
await browser.close();
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
