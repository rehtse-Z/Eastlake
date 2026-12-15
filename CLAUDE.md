# Eastlake Shorewalk — instructions for Claude Code

Interactive presentation + design lab for **Eastlake Shorewalk**, UW DES 467 *Eastlake Uncovered* (Exhibition & Installation Design). Team: **Cat, Yaya, Esther**. React 19 + TypeScript + Vite, CSS-only motion, no runtime Figma calls.

Read `HANDOFF.md` first (status, open issues), `DESIGN.md` for the visual system, `README.md` for keys and file layout.

## Source-of-truth hierarchy (Figma file `VV4vJjD7kpDvE0xwpkQUzy`)
1. **Content, order, copy, artwork, mockups, Cat + Yaya sections:** page `524:3` "12/15 FINAL PRESENTATION!!!". Rows labelled YAYA / CAT / ESTHER; read left → right, then top → bottom.
2. **Visual reference only (type, grid, spacing, hierarchy):** section `761:5` (old STATIC PITCH). Never take content from it.
3. **Mobile website:** `576:226`.
4. **Esther's digital section:** the cinematic NFC → phone-zoom → walking-fish → live-demo spec (see `src/sequence/` and README), not a static slide translation.

"**Sync Figma**" = re-read 524:3, diff frames against the `figma` ids in `src/content/chapters.ts`, re-export changed art (compare fresh frame renders with md5 — they are deterministic), update only what changed. Follow the checklist in README → *Syncing with Figma*.

## Non-negotiables
- Never fabricate research, interviews, statistics, community feedback or copy. Missing content → labelled placeholder or `draft: true`.
- Never replace team artwork with generated, stock or redrawn art. Use Figma exports at 2–3×, or the team's original uploads.
- Never rewrite Cat's or Yaya's copy or add/remove their slides without approval. Copy in `slides.ts` is verbatim.
- No inaccurate geography, no GPS, nothing that implies a live navigation service.
- Don't silently overwrite team members' work; name conflicts before resolving them.
- Dev/lab controls never appear in Presentation mode or in the PDF.

## Where things live
| Change | File |
|---|---|
| Copy, asset paths | `src/content/slides.ts` |
| Order, owner, timing, Figma ids, `draft`/`cover`/`mockup` | `src/content/chapters.ts` |
| Slide layouts (Figma px, 1920 × 1080) | `src/chapters/*.tsx` |
| Shared layouts (cover, mockup, inset) | `src/components/layouts.tsx` |
| NFC → zoom → live sequence | `src/sequence/DigitalExperience.tsx` (+ `styles/sequence.css`) |
| Mobile prototype | `src/mobile/*` (+ `styles/mobile.css`) |
| Tokens | `src/styles/tokens.css` |
| Lab (canvas, prototype, motion, system) | `src/lab/*` — routes `#/lab/...` |
| Print / PDF | `src/app/Print.tsx` — `#/print`, `#/print/tabloid`; `npm run pdf` |

One implementation per thing: the lab renders the real chapter / sequence / mobile components. Never fork a copy for the lab.

## Daily revision workflow (screenshot + short instruction)
1. Identify the exact slide/component/state (overview count, `data-figma` on the `<section>`).
2. Read its current code. 3. Change only that area; use exact values given. 4. Keep unrelated decisions.
5. Check it in the running preview (`.claude/launch.json` → `shorewalk`, port 5173) and screenshot it.
6. Report briefly what changed. Small adjustments: just do them, no plan, no confirmation.

## Animation rules
Explicit phases (`Phase` type), presenter-controlled steps, no auto-advance between chapters, no remounting of persistent elements (the phone is one element from tap to live demo). Hold a requested frame; don't move on by itself. Respect `prefers-reduced-motion`. Durations 200–500 ms for UI, longer only for the camera move. Stability over effects.

## Testing before you say "done"
`npm run build` (tsc + vite). Then in the browser: navigation (→ ← Home End O F D Esc), chapter 21 sequence (cover → tap → hold → zoom → fish → live), mobile demo (map, FRAM/Lynn sheets at 2/3 height, scroll inside, tap outside closes), overview, Explore at 375 px, lab routes, console errors. Say plainly what you could not verify (real fullscreen, projector, fonts on other machines).

## Git
Small changes: commit to the working branch when asked. Big redesigns or alternative directions: propose briefly, then a `feature/*` branch (or a selectable variant); never merge to `main` without approval. Check `git status` before switching or merging. No force-push, no destructive commands without explicit approval. Commit / push / deploy only when the user says so.

## Final presentation
`main` + `#/present/1` is the Final Presentation. It must always build and run offline. Live run ≤ 7:00 (overview shows the planned total). Static PDF: `npm run pdf`.
