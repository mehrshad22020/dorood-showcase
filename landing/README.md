# Dorood Landing — Round 7 Redesign

Persian RTL landing page for **Dorood** (doroodapp.ir) — a from-scratch redesign of the
product landing, built as a standalone Vite + React 18 + TypeScript + Tailwind v4 app.

## What it is

- **Concept:** «درود را امتحان کن، نه اینکه بخوانی‌اش» — the visitor plays with the product
  on every screen instead of reading about it. 10 interactive blocks: playable live-room
  demo, role tabs (مدیر / معلم / دانش‌آموز / اولیا), scroll journey 07:45 → 20:00,
  weak-internet simulator, draggable Jalali timetable + heatmap, pricing calculator,
  draggable before/after divider, live-filter FAQ (all 31 questions), swipe-to-confirm
  demo form.
- **Design:** glassmorphism — frosted-glass cards, generous spacing, rounded corners.
  Official Dorood palette only: trust-blue `#1D4ED8`, gold `#FBBF24`, ink `#0B1B3A`,
  background `#F4F7FC`. Typeface: Vazirmatn only (self-hosted woff2 in `public/fonts/`).
- **Copy:** taken verbatim from the real product where it exists — the 5 real plans and
  prices from `PLAN_SEEDS`, all 31 FAQ answers verbatim from `faqData.ts`, the real
  headline «کلاس آنلاینی که هوش مصنوعی در دلش نفس می‌کشد». No invented people, classes,
  schools, quotes or events; demo content is labelled «کلاس نمونه» / «شبیه‌سازی».
- **SEO:** title + meta description from the real site, canonical `https://doroodapp.ir/`,
  JSON-LD (WebSite + Organization + 5 Product Offers with IRR = تومان × 10 + FAQPage).

## Run it

```bash
npm install
npm run dev      # preview on http://localhost:5173
npm run build    # production build into dist/
```

Verified: `tsc -b && vite build` clean; 28/28 interaction tests pass
(`tools/interact.mjs`); responsive at 390/768/1024/1280/1440 with no overflow and
0 console errors.

## Notes

- The production source of Dorood itself is private
  (`mehrshad22020/dorood`); this is the landing redesign only.
- The live-rooms section is intentionally absent (visitors have no access to those rooms).
- Two open product questions the owner still needs to decide: the AI add-on policy
  (`AI_ADDON` ۸٬۹۰۰٬۰۰۰ تومان/month exists in `pricing.ts` while the landing shows AI
  as a priced add-on card) and the FAQ contradictions (Q5/Q6) in `faqData.ts`.
- The hero H1 wraps «می‌کشد» alone onto a third line at 1440px — a known one-line
  typographic fix, pending.
