# Eastlake Shorewalk — interactive presentation

Final presentation for UW DES 467, *Eastlake Uncovered*, by Cat, Yaya and Esther.
The site has 22 live chapters plus one draft, a live rebuild of the mobile website, and a scrolling Explore Mode.

**Source of truth:** the Figma page **12/15 FINAL PRESENTATION!!!** (`524:3`, file `VV4vJjD7kpDvE0xwpkQUzy`). Its rows are labelled YAYA, CAT and ESTHER and read left to right, then top to bottom. The old STATIC PITCH section (`761:5`) is only a visual reference for type, spacing and the white-and-blue system. The Figma file was read, never modified.

Built with React 19, TypeScript, Vite, CSS custom properties and SVG. Motion uses CSS animations, with no animation library.
Everything runs offline: all assets are local and nothing is fetched from Figma at runtime.

## Start, build, deploy

You need Node 20 or newer. In the session where this was built, Node 22 lives in `../.tools/node-v22.21.1-darwin-arm64/bin`, so put that folder on your `PATH` if `node` isn't installed system-wide.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

`dist/` is a fully static site with relative paths (`base: './'`). Two ways to deploy it:
- Copy it to any static host, such as GitHub Pages, Netlify or a USB stick.
- Open `dist/index.html` through any local web server.

Routes use the hash, so no server configuration is needed.

| URL | What |
|---|---|
| `#/present/1` … `#/present/39` | Presentation Mode (default) = the **Final Presentation** |
| `#/present/36` | Future improvements (draft): reachable from the overview, skipped by → and ← |
| `#/explore` | Explore Mode, one continuous responsive page |
| `#/demo` | Mobile website on its own. Open it on a real phone. |
| `#/lab/canvas` · `prototype` · `motion` · `system` | Design Lab (development only, never shown while presenting) |
| `#/print` · `#/print/tabloid` | Static print views: 16:9 slides, 11 × 17 in landscape |

**PDF export.** With `npm run dev` (or `npm run preview`) running, `npm run pdf` writes `exports/eastlake-shorewalk-16x9.pdf` (1920 × 1080 pages) and `exports/eastlake-shorewalk-11x17.pdf` (slides centred at 16 × 9 in on 17 × 11 in, not stretched, with a caption line). It uses headless Google Chrome; pass another base URL as an argument, or set `CHROME=` to another browser binary. Every slide prints in its final state (the digital chapter on the live homepage); drafts and all controls are left out. The team's own EXTRAS slides (Team contributions, AI usage) print last.

## Presenting

| Key | Action |
|---|---|
| → ↓ Space PageDown | Next build, then next chapter (drafts are skipped) |
| ← ↑ Shift+Space PageUp | Previous build, then previous chapter |
| Home / End | First / last live chapter |
| O | Overview of all chapters (Esc closes) |
| F | Fullscreen |
| T | Show or hide the timer |
| D | Jump straight to the live phone (chapter 21, last build) |
| Esc | Leave the phone and give the keys back to the slides |

**Keys and the phone.** Once you tap or click the phone (or its presenter buttons), slide shortcuts are ignored and a small banner says so. Press Esc, or click anywhere outside the phone, to get the keys back. A clicker's PageDown / PageUp always drive the slides.

**Control bar.** The bar at the bottom fades after 2.5 s without mouse movement. It contains:
- previous / next, the count in the live run, and the section · owner · title
- the timer, showing elapsed time against the 6:52 plan, plus how far ahead or behind you are
- Demo, Overview, Fullscreen and Explore buttons

The timer starts on the first forward move. Click it to pause or resume, and click ↺ to reset it. It turns orange past the plan. Nothing ever auto-advances.

### Running order (6:52 planned, 7:00 limit)

| # | Section | Owner | Chapter | Figma | s |
|---|---|---|---|---|---|
| 01 | Introduction | Yaya | Cover (blue) | 554:909 | 10 |
| 02 |  |  | Problem space | 555:937 | 20 |
| 03 |  |  | Solution | 786:244 | 20 |
| 04 |  |  | Route (the team's map; the red route draws on) | 555:927 | 20 |
| 05 | Visual identity | Cat | Moodboard | 825:276 | 18 |
| 06 |  |  | Visual inspiration | 825:324 | 8 |
| 07 |  |  | Visual elements (blue) | 965:815 | 18 |
| 08 |  |  | Type system | 825:295 | 15 |
| 09 |  |  | Touchpoints | 858:341 | 10 |
| 10 | Touchpoint 01 | Yaya | Street banners (blue cover: FROM A DISTANCE) | 822:1868 | 4 |
| 11 |  |  | 01_From a distance (explainer + route panel) | 963:110 | 10 |
| 12 |  |  | Banners (two double-sided pairs) | 822:1873 | 18 |
| 13 |  |  | Banners in place: Look Around / Follow the Fish | 822:2745 | 6 |
| 14 |  |  | Banners in place: Shore Walk / Lake Union | 897:1032 | 6 |
| 15 | Touchpoint 02 | Cat | Floor murals (blue cover: AT THE FEET) | 822:3096 | 4 |
| 16 |  |  | 02_At the feet (explainer + route panel) | 963:169 | 10 |
| 17 |  |  | Floor mural | 822:5910 | 18 |
| 18 |  |  | Mural: University Bridge | 822:3101 | 7 |
| 19 |  |  | Mural: on the street | 897:1037 | 6 |
| 20 |  |  | Mural: Fairview Park | 822:3449 | 7 |
| 21 | Touchpoint 03 | Yaya | Signage at stops (blue cover: STREET LEVEL) | 822:6442 | 4 |
| 22 |  | Yaya | 03_Street level (explainer + route panel) | 963:243 | 10 |
| 23 |  | Yaya | Large sign | 822:6447 | 18 |
| 24 |  | Yaya | Sign: Lynn St Mini Park | 822:6795 | 7 |
| 25 |  | Cat | Small signs (8) | 822:7104 | 18 |
| 26 |  | Cat | Sign: P-Patch road | 951:2470 | 6 |
| 27 |  | Cat | Sign: Fairview Park lead-up | 822:7341 | 6 |
| 28 |  | Cat | Sign: Public Shore | 915:484 | 6 |
| 29 | Touchpoint 04 | Esther | Mobile site map (blue cover: UP CLOSE, ON THE GO) | 822:7498 | 4 |
| 30 |  |  | A map for discovery (Slide 29) | 1056:755 | 8 |
| 31 |  |  | Walkthrough 01 / Invitation (Slide 30) | 1056:24 | 8 |
| 32 |  |  | Walkthrough 02 / Get oriented (Slide 31) | 1056:72 | 8 |
| 33 |  |  | Walkthrough 03 / Discover a place (Slide 32) | 1056:166 | 8 |
| 34 |  |  | Walkthrough 04 / Return to the walk (Slide 33) | 1056:290 | 8 |
| 35 |  |  | NFC tap → live demo (sequence) | 822:7503, 7511, 7787 | 50 |
| — | Ending | Esther | Future improvements (**draft, skipped**) | 822:7860 | 0 |
| 36 |  | Esther | Thank you (blue) | 822:7795 | 8 |
| 37 | Extras | Esther | Team contributions (team's copy) | 915:374 | 0 |
| 38 |  | Esther | AI usage (team's copy) | 998:1035 | 0 |

The # column is the position in the live run. URLs count every chapter, drafts included, so the draft is `#/present/36`, Thank you is `#/present/37` and the extras are `#/present/38`–`39`. The walkthrough slides (30–34) are Figma text rebuilt as live text; their phone screens are 2× Figma frame exports in `public/assets/mobile/walkthrough/`. Extras have no speaking budget (Q&A).

### Chapter 35: physical-to-digital sequence

One chapter with three builds (the bar shows `35 / 38 · 1/3`). The phone is **one persistent element** from the tap to the live demo; it never leaves and comes back.

| Build | You press → and… | Plays by itself |
|---|---|---|
| 1 | The Public Shore mockup, still (the TP04 cover is now its own slide, 29, before the walkthrough) | — |
| 2 | The same photo, framed as in Figma 822:7503 | 1.1 s to look, then the phone rises from the bottom (0.7 s), touches the sign's NFC mark with a cyan pulse (0.65 s), the screen lights with the loading screen while the photo turns deep blue and the phone settles large on the left, as in 822:7511 (0.65 s). Holds. |
| 3 | The same phone zooms to the centre (0.95 s) while the background resolves to solid #103A93 | Then the fish walks (Figma prototype 576:241 → 243), the homepage dissolves in, and the phone is live: FRAM, Lynn, the full-screen map, 2/3-height sheets that scroll inside, tap outside to close. |

Pressing → mid-animation zooms from wherever the phone is. Bottom right, discreetly: **Replay ↺** and **Skip to live demo ⇥**. ← from build 3 returns to the held loading screen; coming back from the Thank-you slide lands on the live phone as you left it. The presenter buttons beside the live phone (Reset, Replay intro, The walk, Open map, Show FRAM, Show Lynn) jump to any state, which covers the "flow" slide (822:7787). NFC is simulated; there is no hardware integration. Code: `src/sequence/DigitalExperience.tsx` and `src/styles/sequence.css`; timings are in `SEQUENCE_TIMING` (tune them live in `#/lab/motion`), framing in `PHOTO` / `NFC` / `POSES`.

## How the code is organised

| What | Where |
|---|---|
| Copy, labels, asset paths per slide (verbatim from Figma) | `src/content/slides.ts` |
| Order, sections, owners, timing, **Figma node map**, draft / cover / mockup flags | `src/content/chapters.ts` |
| Slide layouts (Figma coordinates, 1920 × 1080) | `src/chapters/Introduction.tsx`, `Identity.tsx`, `Touchpoints.tsx`, `Walkthrough.tsx`, `Ending.tsx` |
| Shared layouts: blue cover, full-bleed mockup, map inset, swatch | `src/components/layouts.tsx` |
| Primitives: positioned box, text, image, header, placeholder | `src/components/primitives.tsx` |
| Esther's motion sequence | `src/sequence/` |
| Mobile website (screens, sheets, map) | `src/mobile/` + `src/styles/mobile.css` |
| Missing-mockup registry (currently nothing missing) | `src/content/mockups.ts` |
| Design Lab: canvas, prototype, motion, design system | `src/lab/` + `src/styles/lab.css` |
| Print views and PDF | `src/app/Print.tsx`, `scripts/pdf.mjs` |
| Colours and fonts | `src/styles/tokens.css` |
| Assets | `public/assets/…` |

## Syncing with Figma

When the team changes the deck, ask for a sync (or do it by hand):

1. Re-read page `524:3` row by row (YAYA / CAT / ESTHER). Don't assume anything is final.
2. Compare each frame against the `figma` ids in `src/content/chapters.ts`:
   - **Changed copy:** edit the slide's entry in `src/content/slides.ts`. Keep the team's wording verbatim.
   - **Moved or resized elements:** edit the `x`, `y`, `w`, `size` in that chapter's layout in `src/chapters/`.
   - **New or replaced artwork:** export the node from Figma into `public/assets/…` and point `slides.ts` at it. Strip the dark slide background that Figma bakes into SVG exports (`<rect … fill="#1E1E1E"/>`, `#121314`).
   - **New slide:** add a row in `chapters.ts` at its reading-order position, with its node id, owner and seconds; give it a component (reuse `SectionCover` or `EnvMockup` where they fit).
   - **Deleted slide:** remove its row.
   - **Unfinished slide:** add it with `draft: true` and a labelled placeholder. Never fill it with invented copy.
3. Keep the live total at or under 420 s (the overview shows the planned total).
4. Leave the styling, the sequence and the mobile demo alone unless the change is about them.

## Placeholders and drafts

These are clearly labelled and can't be mistaken for finished work:

| Chapter | What's missing | How to finish it |
|---|---|---|
| Future improvements | Figma 822:7860 is a note ("only if we have time") | Add the team's copy to `future` in `slides.ts`, lay it out in `Ending.tsx`, remove `draft: true` and give it seconds. Frame them as design opportunities, not an implementation plan |
| 07 Type system | Body sample is lorem ipsum in Figma | Kept verbatim; replace in Figma and re-sync if the team wants real copy |

## Fonts and licensing

The identity specifies PP Monument Wide Black, Field Gothic No.53 Medium Compact, Field Gothic No.52 Regular Compact and Geist Mono Light.

- **Not bundled:** the installed copies of PP Monument Wide and Field Gothic are desktop or trial ("TEST") licences, and neither permits web embedding. `tokens.css` loads them only through `local()`. On a machine with the fonts installed, such as the presentation laptop, they render exactly. Everywhere else the site falls back to **Geist** (SIL OFL, bundled through `@fontsource`).
- **Measure matching:** `size-adjust` keeps headline measures close between the brand fonts and Geist (74 % for Monument, 112 % for Field Gothic).
- **Shipping the real fonts:** buy webfont licences, put the `.woff2` files in `public/assets/fonts/`, and add a `url()` source to the matching `@font-face`.
- **Mobile website:** it uses Geist, as designed in Figma.

## Assets and limitations

All artwork, photography and mockups are the team's own, exported from the Figma file. None was redrawn, generated or replaced with stock.

- `photography/`: the Solution street photo, plus earlier waterfront photos used by the mobile site
- `moodboard/`: the five moodboard crops (2× JPG) and the lakeside-chairs photo
- `banners/deck-*.png`: the four banners from the deck (665 × 1400 originals)
- `murals/floor-mural-slim.svg`: the floor-mural band (Figma 1088:1631, vector)
- `signage/`: the large Explore Eastlake sign, the eight small signs (`signage/small/`, 2× PNG), and earlier sign art
- `mockups/`: banner pole mockups, floor-mural (bridge, Fairview, street V2), Lynn Street, P-Patch road, Fairview lead-up and Public Shore environmental mockups (the lead-up slide is Figma's own photo + sign composite, exported as one JPG)
- `maps/`: the route map (`route-v2.svg`, Figma 1012:767, inlined so the red route draws on), the three touchpoint route panels (`maps/touchpoints/`), the map insets (2×, 912 × 918), and the mobile map layers
- `illustrations/elements/`: Cat's visual elements (965:815, vector; the power plant is cropped from the slide export because it is loose shapes in Figma)
- `illustrations/touchpoints/`: the banner pole and wave-path drawings from the explainer slides
- `illustrations/` and `mobile/`: the fish, mascot, water motif and icons

Choices and deviations to review:
- **Dark slides rebuilt on white.** Problem space, Touchpoints, the three touchpoint explainers, Banners, Large sign, Small signs and the extras are dark in Figma. They use white with deep-blue type here, as the brief asks. Section covers stay deep blue.
- **Header labels.** Figma's corner labels are inconsistent (for example "FLOOR MURAL" on the sign slides). Every chapter here gets a running header from its own section instead.
- **Digital experience is "TOUCHPOINT 04".** Figma's cover says "TOUCHPOINT 03 / On THE GO????", but 03 is already street-level signage, and Cat's touchpoint overview lists the phone as "04_UP CLOSE, ON THE GO". Change `digital.label` in `slides.ts` if the team decides otherwise.
- **"LOOK UP, NOT DOWN."** stays as the sequence's headline, because Figma's cover title is still a draft.
- **Signs in place (822:7341)** keeps only the left map inset, over the Public Shore photo; Figma has a second one on the Explore Eastlake photo. Its label reads "FAIRVIEW PARK", as set in Figma.
- **The Type system body is lorem ipsum** in Figma and is kept verbatim. It's a type specimen, but the team may want real copy.
- **The translucent panel** on Figma 822:7503 holds no content yet, so it is left out.
- **Previous chapters removed:** the old 22-chapter deck (vision, goals, audiences, separate phone chapters 17–20, closing and the AI-use appendix) came from the old STATIC PITCH and is gone. Ask before bringing any of it back.

Other notes:
- **The maps are schematic.** Neither the route map nor the mobile map is a geographic or navigation service. There is no GPS, no live location and no third-party map.
- **Scene photo:** the Public Shore mockup is 1600 px wide and is enlarged to 2091 to match the Figma framing. A larger export would project more sharply; keep the framing or adjust `NFC` in `DigitalExperience.tsx`.
