# Dorood — Live Classroom & Webinar Platform (Persian/RTL)

> 🔒 **Commercial product — the source code is private.** Screenshots and technical details below. Demo video coming soon.

Dorood is a Persian-first, right-to-left platform for running live online classes and webinars — built for real classrooms: WebRTC rooms with a stage, granular roles & permissions, interactive tools (chat, Q&A, polls, whiteboard), session recording with a searchable archive, and attendance reporting.

Engineered by one developer with a structured AI-assisted workflow (agent handoffs, acceptance reports, CI-gated merges): **475 commits**, **158 integration/spec test files**, and CI on every push — a full vitest integration suite, a 64-check REST + Socket.IO smoke suite, and a Playwright responsive matrix (10 sections × 4 viewports × 3 roles).

## Redesigned landing (December 2026)

A from-scratch redesign of the Dorood landing page lives in [`landing/`](landing/) — a standalone Vite + React 18 + TypeScript + Tailwind v4 app (Persian RTL, Vazirmatn, official blue + gold palette, glass design, 10 interactive blocks: playable live-room demo, role tabs, Jalali timetable, pricing calculator, live-filter FAQ). Copy is taken verbatim from the real product (5 plans, 31 FAQ answers); demo content is labelled as sample. Run it with `cd landing && npm install && npm run dev`.

## Screenshots

| Live room — full session toolbar | AI assistant — live classroom game |
|---|---|
| ![Live room](screenshots/room.png) | ![AI game](screenshots/ai-game.png) |
| ![Assistant catalog](screenshots/assistant.png) | |

## Highlights

- 🔴 **Live rooms** — microphone, screen sharing (WebRTC mesh), stage, speaker & live-trade views, speaking/typing indicators, waiting room with host approval
- 👥 **Roles & access** — owner, assistant, observer, speaker, analyst, viewer + 18 granular per-action permissions + invisible admin mode
- 💬 **Live interactions** — realtime chat with pinned messages, role-gated private DMs enforced server-side, Q&A, polls, shared whiteboard, reactions, raise-hand
- 🧠 **AI assistant** — quiz builder, in-class games, lesson notes, admin assistant, parent-report analysis through an LLM gateway (graceful degradation when offline)
- 🎥 **Recording & archive** — client-side recording with chunked upload, range-supported playback, full session archive (chat, polls, files, attendance)
- 📊 **Reporting & scheduling** — attendance reports, management summaries, sensitive-activity logs, Jalali calendar, auto start/end, ICS calendar export
- 🔐 **Security** — constant-time passphrase comparison, server-side authorization on every action, rate limiting, hardened proxy/header handling
- 🧪 **Testing discipline** — vitest integration suites, 64-check smoke suite (REST + Socket.IO), Playwright responsive matrix, CI green on every push

## Tech stack

**Backend:** Fastify 5 · Socket.IO · Prisma (SQLite) · JWT · WebRTC · optional LiveKit SFU
**Frontend:** React 18 · Vite · TypeScript · zustand · custom RTL design system (mobile-first)
**Ops:** GitHub Actions CI · nginx + Let's Encrypt deploys · Docker Compose

## Status

Production-deployed in 2026; being introduced to schools as a commercial offering.

---

*By [mehrshad22020](https://github.com/mehrshad22020) — see also [Badannameh](https://github.com/mehrshad22020/badannameh), my open-source interactive 3D anatomy atlas.*
