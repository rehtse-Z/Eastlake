# Eastlake Shorewalk — design system

The Eastlake identity leads. The website adds Apple-like restraint and a Swiss grid (in the spirit of Nothing / SDL), never a generic startup look. Live values: `src/styles/tokens.css`. Playground: `#/lab/system`.

## Colour
| Token | Hex | Use |
|---|---|---|
| `--white` | #FFFFFF | Slide background (default) |
| `--blue` | #103A93 | Type, dividers, section covers, cinematic background |
| `--cyan` | #4BD3E6 | Cover labels, NFC pulse, water |
| `--orange` | #F05439 | The fish, accents, draft flags |
| `--cream` | #FFFAED | Type on blue, light panels |

White slides with deep-blue type are the rule. Exceptions: deep-blue section covers, full-bleed environmental photography, the cinematic sequence. No gradients, no heavy shadows, no rounded cards.

## Typography
| Role | Face | Fallback | Notes |
|---|---|---|---|
| Display | PP Monument Wide Black | Geist 900 (`size-adjust` 74 %) | Headlines, **line-height 110 %** |
| Sub | Field Gothic No.53 Medium Compact | Geist 500 | 120 % |
| Body | Field Gothic No.52 Regular Compact | Geist 400 | 122 % |
| Label | Geist Mono Light | — | Uppercase, +1 % tracking, ≥ 10 px |

Brand faces load via `local()` only (desktop/trial licences, not web-embeddable). No serifs.
Typical sizes (Figma px on 1920): display 80–124, sub 36–60, body 40, labels 18–22.

## Grid and spacing
- Frame 1920 × 1080; everything is positioned in Figma px through `--u = 100cqw / 1920` (`.abs` + `--x --y --w --h`).
- Margins: 100 left/right (content 100 → 1820). Running header: label at y 54, **no divider line** (team decision, 2026-12-15).
- Titles at y 168; body starts at y ~318.
- 12-column overlay in the lab: 100 margins, 24 gutters, column ≈ 121.3.
- Spacing steps (px on 1920): 8 · 16 · 24 · 40 · 64 · 100 · 160.
- Compose per content: a statement, a type specimen, a mockup and a demo each get their own layout; share the system, not a template.

## Components (`src/components/`)
- `Box / T / Img / Rule` (primitives): positioned elements in Figma px. `T role` = display | sub | body | mono.
- `ChapterHeader`: "EASTLAKE SHOREWALK / LABEL" + live count (no divider line).
- `SectionCover`: deep-blue cover, cyan label, white display title, walking fish bottom right.
- `EnvMockup` + `InsetMap`: full-bleed photo with the route-map inset (456 × 459 at 26, 35), stop label, small fish.
- `Placeholder`: dashed, labelled, never mistaken for final work.
- Buttons (lab, presenter controls): mono uppercase, 1 px blue outline, no radius.

## Motion
- UI and entrances 200–500 ms (`--t-fast 200`, `--t-med 320`, `--t-slow 500`), easing `--ease-out cubic-bezier(.2,.7,.2,1)`; stagger 60–120 ms.
- Sequence timings live in `SEQUENCE_TIMING` (`src/sequence/DigitalExperience.tsx`): observe 1100, enter 700, tap 320 + 330, reveal 650, zoom 950, home 250 ms. The fish walk follows the Figma prototype (100 ms delay, 900 ms ease-in-out, 550 ms hold).
- Shared-element continuity: the phone is one element; poses are transforms. Minimal overshoot, no flicker, no auto-advance. `prefers-reduced-motion` collapses everything to instant states.

## Figma asset references
| Asset | Node(s) |
|---|---|
| Route map / route layer | 746:1673 / 786:118 |
| Map insets | 822:7556 (University Bridge), 822:7569 (Fairview), 822:7627 (Lynn), 822:7683 (Public Shore), 897:1041 (street mural) |
| Banners | 822:1873 (four images 897:1028–1031) |
| Floor mural system | 822:5911 (SVG) |
| Large sign | 822:7251 · Small signs 822:7383, 822:7344 |
| Moodboard crops | 825:286–290 · inspiration photo 825:339 |
| Walking fish | `illustrations/walking-fish.svg`, small fish 822:7558 |
| Mobile prototype | 576:226 (intro 576:241 → 243) |
