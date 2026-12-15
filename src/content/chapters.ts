import type { ComponentType } from 'react';
import { Cover, Problem, Route, Solution } from '../chapters/Introduction';
import { Inspiration, Moodboard, Touchpoints, TypeSystem, VisualElements } from '../chapters/Identity';
import {
  BannerMockup,
  BannerMockup2,
  Banners,
  LargeSign,
  LynnSign,
  Mural,
  MuralBridge,
  MuralFairview,
  MuralStreet,
  PPatchRoad,
  PublicShore,
  SignsInPlace,
  SmallSigns,
  Tp01Cover,
  Tp01Intro,
  Tp02Cover,
  Tp02Intro,
  Tp03Cover,
  Tp03Intro,
} from '../chapters/Touchpoints';
import { AiUsage, Contributions, Future, Thanks } from '../chapters/Ending';
import { Tp04Cover, WalkthroughDiscover, WalkthroughInvitation, WalkthroughOriented, WalkthroughOverview, WalkthroughReturn } from '../chapters/Walkthrough';
import { DigitalExperienceSequence, SEQUENCE_STEPS } from '../sequence/DigitalExperience';
import type { DemoStore } from '../mobile/store';

/**
 * CHAPTER CONFIG — order, owners, timing and the Figma map.
 *
 * Source of truth: Figma page "12/15 FINAL PRESENTATION!!!" (524:3), file
 * VV4vJjD7kpDvE0xwpkQUzy. `figma` lists the slide frame(s) each chapter is
 * rebuilt from, so a sync can diff Figma against this table (see README).
 * Copy and asset paths live in content/slides.ts; layouts in src/chapters/.
 */

export type Section = 'INTRODUCTION' | 'VISUAL IDENTITY' | 'TOUCHPOINT 01' | 'TOUCHPOINT 02' | 'TOUCHPOINT 03' | 'DIGITAL EXPERIENCE' | 'ENDING' | 'EXTRAS';
export type Owner = 'Yaya' | 'Cat' | 'Esther';

export type Chapter = {
  num: number;
  section: Section;
  owner: Owner;
  /** Figma frame node id(s) this chapter mirrors. */
  figma: string[];
  /** Short title for the overview and the progress bar. */
  title: string;
  /** Speaking budget in seconds (whole talk ≤ 7:00). */
  seconds: number;
  Component: ComponentType;
  /** Deep-blue transition screen. */
  cover?: boolean;
  /** Full-bleed photography, no slide chrome. */
  mockup?: boolean;
  /** Contains the live phone demo. */
  demo?: boolean;
  /** Starting screen when the chapter has its own demo (Explore Mode). */
  start?: { screen: 'intro' | 'home' | 'walk' | 'discover' | 'map'; sheet?: 'fram' | 'lynn' };
  /** Advance the shared demo when the presenter moves forward into this chapter. */
  sync?: (store: DemoStore) => void;
  /** Builds inside the chapter: → advances these before moving on. */
  steps?: number;
  /** Unfinished in Figma: skipped in the live run, shown in the overview and Explore. */
  draft?: boolean;
};

type Row = Omit<Chapter, 'num'>;

const ROWS: Row[] = [
  // INTRODUCTION — Yaya
  { section: 'INTRODUCTION', owner: 'Yaya', figma: ['554:909'], title: 'Eastlake Shorewalk', seconds: 10, Component: Cover, cover: true },
  { section: 'INTRODUCTION', owner: 'Yaya', figma: ['555:937'], title: 'Problem space', seconds: 20, Component: Problem },
  { section: 'INTRODUCTION', owner: 'Yaya', figma: ['786:244'], title: 'Solution', seconds: 20, Component: Solution },
  { section: 'INTRODUCTION', owner: 'Yaya', figma: ['555:927'], title: 'Route', seconds: 20, Component: Route },
  // VISUAL IDENTITY — Cat
  { section: 'VISUAL IDENTITY', owner: 'Cat', figma: ['825:276'], title: 'Moodboard', seconds: 18, Component: Moodboard },
  { section: 'VISUAL IDENTITY', owner: 'Cat', figma: ['825:324'], title: 'Visual inspiration', seconds: 8, Component: Inspiration },
  { section: 'VISUAL IDENTITY', owner: 'Cat', figma: ['965:815'], title: 'Visual elements', seconds: 18, Component: VisualElements, cover: true },
  { section: 'VISUAL IDENTITY', owner: 'Cat', figma: ['825:295'], title: 'Type system', seconds: 15, Component: TypeSystem },
  { section: 'VISUAL IDENTITY', owner: 'Cat', figma: ['858:341'], title: 'Touchpoints', seconds: 10, Component: Touchpoints },
  // TOUCHPOINT 01 — Yaya
  { section: 'TOUCHPOINT 01', owner: 'Yaya', figma: ['822:1868'], title: 'Street banners', seconds: 4, Component: Tp01Cover, cover: true },
  { section: 'TOUCHPOINT 01', owner: 'Yaya', figma: ['963:110'], title: 'From a distance', seconds: 10, Component: Tp01Intro },
  { section: 'TOUCHPOINT 01', owner: 'Yaya', figma: ['822:1873'], title: 'Banners', seconds: 18, Component: Banners },
  { section: 'TOUCHPOINT 01', owner: 'Yaya', figma: ['822:2745'], title: 'Banners in place: Look Around', seconds: 6, Component: BannerMockup, mockup: true },
  { section: 'TOUCHPOINT 01', owner: 'Yaya', figma: ['897:1032'], title: 'Banners in place: Shore Walk', seconds: 6, Component: BannerMockup2, mockup: true },
  // TOUCHPOINT 02 — Cat
  { section: 'TOUCHPOINT 02', owner: 'Cat', figma: ['822:3096'], title: 'Floor murals', seconds: 4, Component: Tp02Cover, cover: true },
  { section: 'TOUCHPOINT 02', owner: 'Cat', figma: ['963:169'], title: 'At the feet', seconds: 10, Component: Tp02Intro },
  { section: 'TOUCHPOINT 02', owner: 'Cat', figma: ['822:5910'], title: 'Floor mural', seconds: 18, Component: Mural },
  { section: 'TOUCHPOINT 02', owner: 'Cat', figma: ['822:3101'], title: 'Mural: University Bridge', seconds: 7, Component: MuralBridge, mockup: true },
  { section: 'TOUCHPOINT 02', owner: 'Cat', figma: ['897:1037'], title: 'Mural: on the street', seconds: 6, Component: MuralStreet, mockup: true },
  { section: 'TOUCHPOINT 02', owner: 'Cat', figma: ['822:3449'], title: 'Mural: Fairview Park', seconds: 7, Component: MuralFairview, mockup: true },
  // TOUCHPOINT 03 — Yaya + Cat (owners as labelled in the Figma rows)
  { section: 'TOUCHPOINT 03', owner: 'Yaya', figma: ['822:6442'], title: 'Signage at stops', seconds: 4, Component: Tp03Cover, cover: true },
  { section: 'TOUCHPOINT 03', owner: 'Yaya', figma: ['963:243'], title: 'Street level', seconds: 10, Component: Tp03Intro },
  { section: 'TOUCHPOINT 03', owner: 'Yaya', figma: ['822:6447'], title: 'Large sign', seconds: 18, Component: LargeSign },
  { section: 'TOUCHPOINT 03', owner: 'Yaya', figma: ['822:6795'], title: 'Sign: Lynn St Mini Park', seconds: 7, Component: LynnSign, mockup: true },
  { section: 'TOUCHPOINT 03', owner: 'Cat', figma: ['822:7104'], title: 'Small signs', seconds: 18, Component: SmallSigns },
  { section: 'TOUCHPOINT 03', owner: 'Cat', figma: ['951:2470'], title: 'Sign: P-Patch road', seconds: 6, Component: PPatchRoad, mockup: true },
  { section: 'TOUCHPOINT 03', owner: 'Cat', figma: ['822:7341'], title: 'Sign: Fairview Park lead-up', seconds: 6, Component: SignsInPlace, mockup: true },
  { section: 'TOUCHPOINT 03', owner: 'Cat', figma: ['915:484'], title: 'Sign: Public Shore', seconds: 6, Component: PublicShore, mockup: true },
  // DIGITAL EXPERIENCE — Esther: cover (Slide 28) → walkthrough (Slides 29–33) → scene + NFC tap → phone upright → zoom → live demo
  { section: 'DIGITAL EXPERIENCE', owner: 'Esther', figma: ['822:7498'], title: 'Mobile site map', seconds: 4, Component: Tp04Cover, cover: true },
  { section: 'DIGITAL EXPERIENCE', owner: 'Esther', figma: ['1056:755'], title: 'A map for discovery', seconds: 8, Component: WalkthroughOverview },
  { section: 'DIGITAL EXPERIENCE', owner: 'Esther', figma: ['1056:24'], title: 'Walkthrough 01: Invitation', seconds: 8, Component: WalkthroughInvitation },
  { section: 'DIGITAL EXPERIENCE', owner: 'Esther', figma: ['1056:72'], title: 'Walkthrough 02: Get oriented', seconds: 8, Component: WalkthroughOriented },
  { section: 'DIGITAL EXPERIENCE', owner: 'Esther', figma: ['1056:166'], title: 'Walkthrough 03: Discover a place', seconds: 8, Component: WalkthroughDiscover },
  { section: 'DIGITAL EXPERIENCE', owner: 'Esther', figma: ['1056:290'], title: 'Walkthrough 04: Return to the walk', seconds: 8, Component: WalkthroughReturn },
  {
    section: 'DIGITAL EXPERIENCE',
    owner: 'Esther',
    figma: ['822:7503', '822:7511', '822:7787'],
    title: 'NFC tap → live demo',
    seconds: 50,
    Component: DigitalExperienceSequence,
    demo: true,
    steps: SEQUENCE_STEPS,
    start: { screen: 'intro' },
  },
  // ENDING — Esther
  { section: 'ENDING', owner: 'Esther', figma: ['822:7860'], title: 'Future improvements', seconds: 0, Component: Future, draft: true },
  { section: 'ENDING', owner: 'Esther', figma: ['822:7795'], title: 'Thank you', seconds: 8, Component: Thanks, cover: true },
  // EXTRAS — after Thank you in Figma (for Q&A / the PDF)
  { section: 'EXTRAS', owner: 'Esther', figma: ['915:374'], title: 'Team contributions', seconds: 0, Component: Contributions },
  { section: 'EXTRAS', owner: 'Esther', figma: ['998:1035'], title: 'AI usage', seconds: 0, Component: AiUsage },
];

export const CHAPTERS: Chapter[] = ROWS.map((r, i) => ({ ...r, num: i + 1 }));

export const LIVE = CHAPTERS.filter((c) => !c.draft);
export const TOTAL_SECONDS = LIVE.reduce((a, c) => a + c.seconds, 0);
export const SECTIONS: Section[] = [...new Set(CHAPTERS.map((c) => c.section))];
/** Position in the live run (1-based), or 0 for drafts. */
export const liveIndex = (num: number) => LIVE.findIndex((c) => c.num === num) + 1;
