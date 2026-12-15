# HANDOFF — Eastlake Shorewalk

Last updated 2026-12-15. Read this first; rules are in `CLAUDE.md`, the visual system in `DESIGN.md`, usage in `README.md`.

## Status
- **Final Presentation** (`#/present/1`): 38 live slides plus 1 draft, **6:52 planned** (limit 7:00). The two EXTRAS slides after Thank you have no speaking time. It builds and runs offline (`npm run build`).
- **Live site:** https://eastlake-shorewalk.vercel.app (Vercel redeploys on every push to `main` of github.com/rehtse-Z/Eastlake).
- **Explore** (`#/explore`), **mobile demo** (`#/demo`): working.
- **Design Lab** (`#/lab/...`): Slide Canvas, Prototype, Motion, Design System. These are development-only and not linked from Presentation mode.
- **PDF** (`npm run pdf`): 16:9 and 11 × 17. The generated appendix is gone; the team's own Team contributions and AI usage slides print last. Not re-generated since this sync.

## Latest Figma sync (page 524:3, 2026-12-15): Cat + Yaya

| Change in Figma | Done here |
|---|---|
| Cover 554:909: team line "Catherine, YAYA, ESTHER" | `CATHERINE, YAYA, ESTHER` |
| Problem 555:937: new question | Copy replaced verbatim |
| Route 555:927: new map 1012:767 (stops, stars, red route) at x 671, no display title | `maps/route-v2.svg`, red line draws on; old base/line layers removed |
| New 965:815 VISUAL ELEMENTS (blue), between Inspiration and Type | New chapter 7: 9 elements as SVG, names as real text |
| Touchpoints 858:341: item 04 now "04_UP CLOSE, ON THE GO" | Updated |
| New explainers 963:110 / 963:169 / 963:243 (dark) with route-map panels | New chapters 11, 16, 22 on white; panels and drawings exported as SVG, TP03 sign shapes rebuilt from Figma's rects |
| TP02 order: "on the street" (897:1037) now before Fairview (822:3449) | Reordered |
| Floor mural 822:5910: new art "Floor Mural Slim" 1088:1631 | `murals/floor-mural-slim.svg` |
| Small signs 822:7104: now 8 signs | All 8 at 2× (`signage/small/`) |
| New 951:2470 P-Patch road photo | New chapter 26 (photo resized to 2400 px) |
| 822:7341 now the Fairview lead-up photo with a sign mockup on it | Chapter 27 uses Figma's composite as one JPG (1.25×, 2400 px) |
| New 915:484 Public Shore sign photo with label + fish, no map | Chapter 28 |
| New EXTRAS 915:374 Team contributions, 998:1035 AI usage | Chapters 32–33, verbatim; replace the generated PDF appendix |

Timing was rebalanced to fit the new slides (covers 4 s, explainers 10 s, mockups 6–7 s).

## Esther's walkthrough (Figma Slides 28–33, 2026-12-15)
- The TP04 cover (Slide 28) is now its own chapter 29, then A map for discovery (1056:755) and Walkthrough 01–04 (1056:24, 1056:72, 1056:166, 1056:290) as chapters 30–34, 8 s each. Then comes the animation (chapter 35, 80 → 50 s).
- Left-column text is live text, copied verbatim. The phone screens are 2× PNG exports of the Figma frames. The Slide 29 illustration is the slide's own SVG export cropped to the right side (`mobile/walkthrough/map-for-discovery.svg`).
- The sequence now opens on the still Public Shore scene (no second cover). The COVER phase stays for the Motion Lab.

## Recent revision requests (done)
- **Type system:** both dividers under the HEADLINE row were deleted.
- **Signs in place:** only the left map inset is kept.
- **No header divider line on any slide** (removed 2026-12-15).

## Physical-to-digital sequence
`src/sequence/DigitalExperience.tsx`
- The phases are explicit: (COVER, lab only) → SCENE → PHONE_ENTER → NFC_TAP → LOADING_REVEAL → (presenter →) PHONE_ZOOM → FISH_ANIMATION → LIVE_DEMO.
- Timings are in `SEQUENCE_TIMING`. The Motion Lab tunes them per tab and prints the values to paste back into the file.
- The lab-only props `onPhase` and `holdAt` (freeze frame) are unused by the deck.
- `SEQUENCE_TUNING.slowMo` is always 1 in the deck.
- Verified on 2026-12-14 in the deck: → holds on the loading screen, → zooms, the fish walks and the demo goes live.
- Verified in the lab: freeze at PHONE_ZOOM holds.

## Open issues / needs the team
1. **Owner conflict:** the Team contributions slide says Catherine did *big signage* and Yaya *small signage*, but the Figma rows put Large sign + Lynn under YAYA and Small signs + sign mockups under CAT. `chapters.ts` still follows the rows. Ask the team which is right.
2. **Slide 29 (1056:755) eyebrow** says "04 / RETURN TO THE WALK" in Figma (same as Slide 33). It is kept verbatim; check whether it should read differently.
3. **Future improvements (822:7860)** is still a note in Figma. It stays `draft` and is skipped in the live run.
4. **The type-system body sample** is lorem ipsum in Figma and is kept verbatim.
5. **Digital section label:** "TOUCHPOINT 04" is used here (Cat's overview: "04_UP CLOSE, ON THE GO").
6. **Brand fonts** load only where they are installed (`local()`); elsewhere Geist is the fallback, so explainer text wraps slightly differently from Figma (box widths were matched by eye).
7. **Floor mural on white:** cream tiles in the mural nearly vanish on the white slide (they read on Figma's dark background).
8. **Not verified:** real fullscreen on the projector, a clicker, a physical phone, and a fresh PDF run.

## Lab notes
- The Canvas flags drafts, `.placeholder` elements and images that fail to load. Today the only flag is Future improvements (draft).
- Reordering happens in `src/content/chapters.ts`; the Canvas has no drag-reorder.
- The Design System lab sets CSS variables on `<html>` and removes them when you leave the lab. It is a lightweight panel because DialKit is not installed.
- `src/content/mockups.ts` (the missing-mockup registry) currently has nothing missing; the `banner` entry is unused.

## Next suggested steps
- Resolve the signage owner conflict (issue 1).
- Run `npm run pdf` for submission.
