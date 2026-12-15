# AGENTS.md

Instructions for any coding agent working on Eastlake Shorewalk.

**The rules live in [`CLAUDE.md`](CLAUDE.md).** Read it first; this file does not repeat or override it. Then read [`HANDOFF.md`](HANDOFF.md) for current status and [`DESIGN.md`](DESIGN.md) for the visual system.

Quick reference:
- Install / run: `npm install`, `npm run dev` (port 5173), `npm run build`, `npm run pdf` (needs the dev server or `npm run preview` running and Google Chrome installed).
- Content: `src/content/slides.ts` (copy) and `src/content/chapters.ts` (order, owners, timing, Figma node ids).
- Do not invent content; do not replace team artwork; keep lab/dev UI out of Presentation mode and the PDF.
- After a meaningful session, update `HANDOFF.md`.
