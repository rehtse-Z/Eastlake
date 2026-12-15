# HANDOFF — Eastlake Shorewalk

Last updated 2026-12-14. Read this first; rules are in `CLAUDE.md`, the visual system in `DESIGN.md`, usage in `README.md`.

## Status
- **Final Presentation** (`#/present/1`): 24 live slides plus 1 draft, **6:40 planned** (limit 7:00). It builds and runs offline (`npm run build`).
- **Explore** (`#/explore`), **mobile demo** (`#/demo`): working.
- **Design Lab** (`#/lab/...`): Slide Canvas, Prototype, Motion, Design System. These are development-only and not linked from Presentation mode.
- **PDF** (`npm run pdf`): 16:9 and 11 × 17, 26 pages each (24 slides plus 2 appendix pages). Both were generated and spot-checked on 2026-12-14. The output goes to `exports/`, which is git-ignored.
- **Not a git repository yet.** No commits have been made. Ask before `git init` and the first commit.

## Latest Figma sync (page 524:3, 2026-12-14)
I re-exported frames and compared them by md5 against the previous sync.

| Change in Figma | Done here |
|---|---|
| New frame 897:1032, banners in place (Shore Walk / Lake Union) | New chapter 12 with the original photo (resized from 4096 px to 2400 px) |
| 822:2745 now holds the photo "Banner_Mockup 1" | Chapter 11 shows it; the old placeholder is gone |
| New frame 897:1037, floor mural V2 on the street with its own inset (the fish is inside the map art) | New chapter 17, with the inset at 2× |
| 822:1873 Banners: now 4 banners in two pairs (280 × 589 at x 217/514/1028/1325, y 245) | Replaced the 5 old banners with the 4 originals (665 × 1400) |
| 825:324 Inspiration: swatches removed, photo at y 100 | Swatches removed, photo moved |
| 822:3101 / 822:3449: photo crops anchored bottom-right | Set the object-position for both to `100% 100%` |
| Map insets, large sign, moodboard | Re-exported at 2× (insets 912 × 918, moodboard JPG) and 3× (large sign 3237 × 1737) |

Unchanged: the cover, Solution, Route, Moodboard layout, Type, Touchpoints, the section covers, Floor mural, Large/Small signs, Lynn, Signs in place and Thank you.

## Recent revision requests (done)
- **Type system:** both dividers under the HEADLINE row were deleted.
- **Signs in place:** only the left map inset is kept.
- **Every header divider is a 1 px hairline** (`--rule: 1px`).

## Physical-to-digital sequence
`src/sequence/DigitalExperience.tsx`
- The phases are explicit: COVER → SCENE → PHONE_ENTER → NFC_TAP → LOADING_REVEAL → (presenter →) PHONE_ZOOM → FISH_ANIMATION → LIVE_DEMO.
- Timings are in `SEQUENCE_TIMING`. The Motion Lab tunes them per tab and prints the values to paste back into the file.
- The lab-only props `onPhase` and `holdAt` (freeze frame) are unused by the deck.
- `SEQUENCE_TUNING.slowMo` is always 1 in the deck.
- Verified on 2026-12-14 in the deck: → holds on the loading screen, → zooms, the fish walks and the demo goes live.
- Verified in the lab: freeze at PHONE_ZOOM holds.

## Open issues / needs the team
1. **Future improvements (822:7860)** is still a note in Figma. It stays `draft` and is skipped in the live run.
2. **The AI disclosure** in the PDF appendix is marked DRAFT. The team must write its own statement (`src/app/Print.tsx`).
3. **The type-system body sample** is lorem ipsum in Figma and is kept verbatim.
4. **Digital section label:** "TOUCHPOINT 04" is used here, but Figma's draft cover says "TOUCHPOINT 03 / On THE GO????" (see README → deviations).
5. **Brand fonts** load only where they are installed (`local()`); everywhere else, including the headless PDF on this machine if they are missing, falls back to Geist. Check the PDF on the machine that has the fonts.
6. **Not verified:** real fullscreen on the projector, a clicker, or a physical phone.

## Lab notes
- The Canvas flags drafts, `.placeholder` elements and images that fail to load. Today the only flag is Future improvements (draft).
- Reordering happens in `src/content/chapters.ts`; the Canvas has no drag-reorder.
- The Design System lab sets CSS variables on `<html>` and removes them when you leave the lab. It is a lightweight panel because DialKit is not installed.
- `src/content/mockups.ts` (the missing-mockup registry) currently has nothing missing; the `banner` entry is unused.

## Next suggested steps
- Get the team's sign-off on the new banner and mural V2 slides and on the timing (banners 22 s, the two mockups 8 s each).
- Fill in the AI disclosure, then run `npm run pdf` for submission.
- Run `git init` and make a baseline commit once the team approves.
