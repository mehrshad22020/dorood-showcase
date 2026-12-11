# Dorood Landing — AI build (from the information prompt)

Persian RTL landing page for **Dorood** — online class + meeting platform for schools.
Built by an external AI from a pure-information prompt (`prompt-dorood-ai.md`: real
capabilities, real prices, locked palette/fonts/buttons — no build instructions),
then fixed and verified by Muse.

## What it is

- **Stack:** Vite 7 + React 19 + TypeScript + Tailwind v4, `vite-plugin-singlefile`
  (build output is one self-contained `preview.html`, fonts inlined).
- **Sections:** hero with live classroom mock, honest numbers (۲۷۰ / ۹ ماه / ۹۹٪ / ۴۰ روز),
  interactive classroom explorer (8 demos: whiteboard, chat, Q&A, polls, hand-raise,
  waiting room, management, stage), LiveKit SFU vs WebRTC mesh, attendance with the
  10-minute rule, Jalali weekly calendar, 40-day recording archive, exams/homework/
  lesson plans/library, school console (14 tabs + council permission matrix),
  parents portal + tuition (no payment gateway) + SMS wallet, 5 real plans with a
  calculator, an "Honest" section listing what Dorood does NOT have, FAQ, demo form.
- **Facts:** all prices from `pricing.ts` (شروع ۴٬۳۰۰٬۰۰۰ / پایه ۵٬۹۰۰٬۰۰۰ /
  رشد ۹٬۴۰۰٬۰۰۰ / کامل ۱۲٬۸۰۰٬۰۰۰ / سازمانی ۱۷٬۰۰۰٬۰۰۰ تومان در ماه). No invented
  logos, testimonials, stats or contact details. AI features are labelled demo-only.

## Fixes applied after the first preview (2026-12-11)

1. **Mobile header overflow (390px):** both header CTAs were clipped at the left edge.
   Root cause: `.btn` is unlayered CSS, so its `display: inline-flex` beat Tailwind's
   `hidden` utility. Fixed with a plain `@media (max-width: 639.5px)` rule
   (`.nav-cta { display: none !important; }`) in `src/index.css`; the demo CTA lives
   in the mobile menu instead.
2. **Density:** section padding `py-24` → `py-16 lg:py-20` (12 sections) + tighter
   section heads. The page is still long (15 sections) — every real capability is listed.
3. **Whiteboard was sparse:** seed strokes extended (circle + radius, green triangle,
   parabola with axis and gold vertex).
4. **School console "نمای کلی" was one line:** now shows the 3 real numbers
   (۲۷۰ دانش‌آموز، ۹ ماه قرارداد با یک هنرستان، ۹۹٪ دسترس‌پذیری).
5. **Final CTA was a solid blue block:** now a light tint band (`bg-tint/60`) with
   ink text and a white form card.

Verified after the fixes: desktop hero, full page, mobile 390px (header fits,
nothing clipped), whiteboard, console overview, light CTA band, footer.

## Run it

```bash
npm install
npm run dev      # preview on http://localhost:5173
npm run build    # production build into dist/ (single-file index.html)
```

`preview.html` in this folder is the built output of the current source — open it
directly in a browser, no server needed.

## Notes

- This does **not** replace `landing/` (Round 7 redesign) in this repo; it lives
  beside it as `landing-ai/`.
- The demo form has no backend (`TODO` in `src/components/CTA.tsx`) — submissions
  only show a success state.
- The production source of Dorood itself is private (`mehrshad22020/dorood`).
