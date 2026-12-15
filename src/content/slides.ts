/**
 * PRESENTATION CONTENT — copy and asset paths, per slide.
 *
 * Source of truth: Figma "12/15 FINAL PRESENTATION!!!" (page 524:3), the slide rows
 * labelled YAYA / CAT / ESTHER, read left → right, top → bottom.
 * Copy is the team's own wording, verbatim. Edit text here; layouts live in
 * src/chapters/*, chapter order and timing in src/content/deck.ts.
 *
 * Asset paths are relative to public/assets/.
 */

/** Map insets on the environmental mockups: the team's route map, cropped to one stop. */
export type Inset = {
  /** Map crop (Figma "Mask group"), 456 × 459. */
  src: string;
  /** Position on the slide, Figma coordinates. */
  x: number;
  y: number;
  /** Stop name, as set on the inset (some insets have none). */
  label?: string;
  labelAt?: [number, number];
  /** The small walking fish placed over the inset (when it isn't part of the map art). */
  fishAt?: [number, number];
};

export const SLIDES = {
  /* ── INTRODUCTION — Yaya ─────────────────────────────────────────────── */
  cover: {
    figma: '554:909',
    kicker: 'EASTLAKE UNCOVERED',
    course: 'DES 467',
    team: 'CATHERINE, YAYA, ESTHER',
    title: ['EASTLAKE', 'SHOREWALK'],
  },
  problem: {
    figma: '555:937',
    label: 'CONCEPT',
    title: 'PROBLEM SPACE',
    question:
      'How might we guide walkers coming from the University District off the main road and along Eastlake’s waterfront at their own pace?',
  },
  solution: {
    figma: '786:244',
    label: 'CONCEPT',
    title: 'SOLUTION',
    body: 'The Eastlake Shorewalk is a mapped out walking route that takes people from Northern Eastlake to Southern Eastlake, highlighting scenic spots, local businesses, and communal spaces.',
    photo: 'photography/solution-shore-street.jpg',
    photoAlt: 'People walking along a tree-lined street by the Eastlake waterfront',
  },
  route: {
    figma: '555:927',
    label: 'ROUTE',
    /** The team's route map (Figma 1012:767, x 671, 578 × 1080): stops, stars and the red route line. */
    map: 'maps/route-v2.svg',
  },

  /* ── VISUAL IDENTITY — Cat ───────────────────────────────────────────── */
  moodboard: {
    figma: '825:276',
    label: 'MOODBOARD',
    title: 'MOODBOARD',
    keywords: 'MODULAR | GEOMETRIC | VIBRANT | PLAYFUL',
    swatches: ['blue', 'cyan', 'cream', 'orange'] as const,
    /** Five reference images, left → right, as cropped in Figma (x, width). */
    images: [
      { src: 'moodboard/mood-1.jpg', x: -1, w: 408 },
      { src: 'moodboard/mood-2.jpg', x: 406, w: 450 },
      { src: 'moodboard/mood-3.jpg', x: 854, w: 183 },
      { src: 'moodboard/mood-4.jpg', x: 1037, w: 428 },
      { src: 'moodboard/mood-5.jpg', x: 1466, w: 454 },
    ],
  },
  inspiration: {
    figma: '825:324',
    label: 'MOODBOARD',
    photo: 'moodboard/inspiration-lakeside-chairs.jpg',
    photoAlt: 'Red, teal and grey chairs on the Eastlake shoreline',
  },
  visualElements: {
    figma: '965:815',
    label: 'VISUAL ELEMENTS',
    /** Figma export boxes (x, y, w, h) and label centres (cx, ly). */
    items: [
      { src: 'illustrations/elements/circle-waves.svg', x: 100, y: 168, w: 204, h: 204, label: 'CIRCLE WAVES', cx: 201.5, ly: 400 },
      { src: 'illustrations/elements/boat-house.svg', x: 388, y: 168, w: 172, h: 204, label: '(BOAT) HOUSE', cx: 473.5, ly: 400 },
      { src: 'illustrations/elements/seaplane.svg', x: 646, y: 155, w: 217, h: 217, label: 'SEAPLANE', cx: 746.5, ly: 400 },
      { src: 'illustrations/elements/power-plant.svg', x: 944, y: 168, w: 284, h: 204, label: 'LAKE UNION POWER PLANT', cx: 1093.5, ly: 400 },
      { src: 'illustrations/elements/walking-fish.svg', x: 101, y: 519, w: 312, h: 178, label: 'WALKING FISH', cx: 257, ly: 699 },
      { src: 'illustrations/elements/seaplane-v2.svg', x: 493, y: 519, w: 380, h: 152, label: 'SEAPLANE V2', cx: 683, ly: 699 },
      { src: 'illustrations/elements/canoe.svg', x: 993, y: 519, w: 632, h: 145, label: 'CANOE', cx: 1309, ly: 699 },
      { src: 'illustrations/elements/large-wave.svg', x: 95.43, y: 816.5, w: 943, h: 81, label: 'LARGE WAVE PATTERN', cx: 567, ly: 961 },
      { src: 'illustrations/elements/small-wave.svg', x: 1172.39, y: 822.25, w: 406, h: 90, label: 'SMALL WAVE PATTERN', cx: 1375, ly: 961 },
    ],
  },
  type: {
    figma: '825:295',
    label: 'TYPE SYSTEM',
    rows: [
      { role: 'HEADLINE', sample: 'PP MONUMENT WIDE' },
      { role: 'SUBHEAD', sample: 'FIELD GOTHIC  MEDIUM COMPACT' },
      {
        role: 'BODY',
        sample:
          'Field Gothic regular compact is the body type in this typography system. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.',
      },
    ],
  },
  touchpoints: {
    figma: '858:341',
    label: 'TOUCHPOINTS',
    title: 'TOUCHPOINTS',
    items: ['01_FROM A DISTANCE', '02_AT THE FEET', '03_STREET LEVEL', '04_UP CLOSE, ON THE GO'],
  },

  /* ── TOUCHPOINT 01 — Yaya ─────────────────────────────────────────────── */
  /** New cover format (Figma 822:1868): meta top left, subtitle over the title. */
  tp01: { figma: '822:1868', label: 'TOUCHPOINT 01', subtitle: 'FROM A DISTANCE', title: 'STREET BANNERS' },
  tp01Intro: {
    figma: '963:110',
    label: 'TOUCHPOINT 01',
    title: '01_FROM A DISTANCE',
    /** Body text box width as it wraps in Figma. */
    bodyW: 720,
    body: 'Banners along University Bridge and on Eastlake’s main road, encouraging visitors to explore the walking route.',
    art: { src: 'illustrations/touchpoints/tp01-banner-pole.svg', x: 903, y: 100, w: 313, h: 980, alt: 'Street pole with two banners' },
    map: 'maps/touchpoints/tp01-map.svg',
  },
  banners: {
    figma: '822:1873',
    label: 'BANNERS',
    /** Two double-sided pairs, left → right, Figma positions (280 × 589 each). Originals 665 × 1400. */
    items: [
      { src: 'banners/deck-look-around.png', x: 217, y: 245, alt: 'Banner: Look around' },
      { src: 'banners/deck-follow-the-fish.png', x: 514, y: 245, alt: 'Banner: Follow the fish' },
      { src: 'banners/deck-eastlake-shore-walk.png', x: 1028, y: 245, alt: 'Banner: Eastlake Shore Walk' },
      { src: 'banners/deck-come-see-lake-union.png', x: 1325, y: 245, alt: 'Banner: Come see Lake Union' },
    ],
  },

  /** Banner mockups: photo 1562 × 1080 centred (Figma x 179). */
  bannerMockup: {
    figma: '822:2745',
    photo: 'mockups/banner-look-around-follow-fish.jpg',
    photoAlt: 'Look Around and Follow the Fish banners on a lamppost (concept visualization)',
  },
  bannerMockup2: {
    figma: '897:1032',
    photo: 'mockups/banner-shore-walk-lake-union.jpg',
    photoAlt: 'Eastlake Shore Walk and Come See Lake Union banners on a lamppost (concept visualization)',
  },

  /* ── TOUCHPOINT 02 — Cat ─────────────────────────────────────────────── */
  tp02: { figma: '822:3096', label: 'TOUCHPOINT 02', subtitle: 'AT THE FEET', title: 'FLOOR MURALS' },
  tp02Intro: {
    figma: '963:169',
    label: 'TOUCHPOINT 02',
    title: '02_AT THE FEET',
    /** Body text box width as it wraps in Figma. */
    bodyW: 900,
    body: 'Floor murals scattered along the shoreline walking path, guiding walkers throughout the route. They are also found on roads that lead down to the shoreline, encouraging walkers passing by to explore.',
    art: { src: 'illustrations/touchpoints/tp02-wave-road.svg', x: 0, y: 226, w: 1920, h: 854, alt: 'A path with the blue wave mural running along it' },
    map: 'maps/touchpoints/tp02-map.svg',
  },
  mural: {
    figma: '822:5910',
    label: 'FLOOR MURAL',
    art: 'murals/floor-mural-slim.svg',
  },
  muralBridge: {
    figma: '822:3101',
    label: 'FLOOR MURAL / UNIVERSITY BRIDGE',
    photo: 'mockups/floor-mural-university-bridge.jpg',
    photoAlt: 'Floor mural tiles along the University Bridge sidewalk (concept visualization)',
    position: '100% 100%',
    insets: [
      { src: 'maps/insets/university-bridge.png', x: 26, y: 35, label: 'UNIVERSITY BRIDGE', labelAt: [194, 124], fishAt: [338, 90] },
    ] as Inset[],
  },
  muralFairview: {
    figma: '822:3449',
    label: 'FLOOR MURAL / FAIRVIEW PARK',
    photo: 'mockups/floor-mural-fairview-leadup.jpg',
    photoAlt: 'Floor mural tiles on the path leading up to Fairview Park (concept visualization)',
    position: '100% 100%',
    insets: [{ src: 'maps/insets/fairview-park.png', x: 26, y: 35, label: 'FAIRVIEW PARK', labelAt: [52, 274], fishAt: [181, 265] }] as Inset[],
  },

  muralStreet: {
    figma: '897:1037',
    label: 'FLOOR MURAL',
    photo: 'mockups/floor-mural-street-v2.jpg',
    photoAlt: 'Floor mural tiles painted along a shoreline street (concept visualization)',
    position: '50% 50%',
    /* This inset has the fish drawn inside the map and no stop label. */
    insets: [{ src: 'maps/insets/fairview-v2.png', x: 26, y: 35 }] as Inset[],
  },

  /* ── TOUCHPOINT 03 — Yaya + Cat ──────────────────────────────────────── */
  tp03: { figma: '822:6442', label: 'TOUCHPOINT 03', subtitle: 'STREET LEVEL', title: 'SIGNAGE AT STOPS' },
  tp03Intro: {
    figma: '963:243',
    label: 'TOUCHPOINT 03',
    title: '03_STREET LEVEL',
    /** Body text box width as it wraps in Figma. */
    bodyW: 974,
    body: 'Signage posted at each stop of the walking route, with bigger signs telling the history of the location, and smaller signs marking unnamed stops.',
    map: 'maps/touchpoints/tp03-map.svg',
  },
  largeSign: {
    figma: '822:6447',
    label: 'SIGNAGE / LARGE',
    art: 'signage/large-sign-explore-eastlake.png',
    alt: 'Large sign: Explore Eastlake’s waterfront — a guided walking route, with QR code',
  },
  lynnSign: {
    figma: '822:6795',
    label: 'SIGNAGE / LYNN ST MINI PARK',
    photo: 'mockups/lynn-street-sign.jpg',
    photoAlt: 'Lynn Street Mini Park sign by the water (concept visualization)',
    position: '0% 24%',
    insets: [{ src: 'maps/insets/lynn-st.png', x: 1429, y: 35, label: 'LYNN ST MINI PARK', labelAt: [1429, 274], fishAt: [1564, 245] }] as Inset[],
  },
  smallSigns: {
    figma: '822:7104',
    label: 'SIGNAGE / SMALL',
    items: [
      { src: 'signage/small/see-the-lake.png', x: 197, y: 171, w: 347, h: 466, alt: 'Small sign: See the lake' },
      { src: 'signage/small/shore-walk.png', x: 594, y: 171, w: 347, h: 466, alt: 'Small sign: Shore walk' },
      { src: 'signage/small/explore-eastlake.png', x: 991, y: 171, w: 347, h: 466, alt: 'Small sign: Explore Eastlake, from Grand Central' },
      { src: 'signage/small/look-around.png', x: 1388, y: 171, w: 347, h: 466, alt: 'Small sign: Look around, Main St to FRAM' },
      { src: 'signage/small/visit-fairview-park.png', x: 197, y: 694, w: 347, h: 211, alt: 'Small sign: Visit Fairview Park' },
      { src: 'signage/small/visit-roanoke-st.png', x: 594, y: 694, w: 347, h: 211, alt: 'Small sign: Visit Roanoke St Mini Park' },
      { src: 'signage/small/visit-p-patch.png', x: 991, y: 694, w: 347, h: 211, alt: 'Small sign: Visit the P-Patch' },
      { src: 'signage/small/visit-lynn-st.png', x: 1388, y: 694, w: 347, h: 211, alt: 'Small sign: Visit Lynn St Mini Park' },
    ],
  },
  pPatchRoad: {
    figma: '951:2470',
    photo: 'mockups/p-patch-road-sign.jpg',
    photoAlt: 'Small sign by the lakeside road leading to the P-Patch (concept visualization)',
    position: '50% 100%',
  },
  signsInPlace: {
    figma: '822:7341',
    /* Figma composite: the Fairview Park lead-up photo with the sign mockup placed on it (exported as one image). */
    photo: 'mockups/fairview-leadup-p-patch-sign.jpg',
    photoAlt: 'Explore Eastlake / Visit the P-Patch sign on the path leading up to Fairview Park (concept visualization)',
    position: '50% 50%',
  },
  publicShore: {
    figma: '915:484',
    photo: 'mockups/public-shore-sign-info-panel.jpg',
    photoAlt: 'Public Shore sign with its info panel by the water (concept visualization)',
    position: '50% 67%',
    label: 'PUBLIC SHORE',
  },

  /* ── DIGITAL EXPERIENCE — Esther (see src/sequence) ──────────────────── */
  digital: {
    /** Cover, scene + tap, phone upright, flow — one animated chapter. */
    figma: ['822:7498', '822:7503', '822:7511', '822:7787'],
    label: 'TOUCHPOINT 04 / DIGITAL EXPERIENCE',
    title: ['LOOK UP,', 'NOT DOWN.'],
    /** Cover in the new touchpoint format (Figma "Slide 28_Touchpoint 04"). */
    cover: { meta: 'TOUCHPOINT 04', subtitle: 'UP CLOSE, ON THE GO', title: 'MOBILE SITE MAP' },
    line: 'The phone is a bridge to the neighborhood, not a replacement for it.',
    scene: 'mockups/small-signage-mockup.jpg',
  },

  /** Mobile-site walkthrough, Figma Slides 29–33 (copy verbatim). Phone screens
   *  are Figma frame exports (2×); everything else is live text. */
  walkthrough: {
    label: 'TOUCHPOINT 04',
    overview: {
      figma: '1056:755',
      step: '04 / RETURN TO THE WALK',
      title: ['A MAP FOR', 'DISCOVERY'],
      body: ['Discover the places, stories, and everyday life of Eastlake.', 'Tap a wayfinding sign to open a self-guided waterfront walk.'],
      cue: 'https://eastlake-shorewalk.vercel.app/#/demo',
      art: 'mobile/walkthrough/map-for-discovery.svg',
      artAlt: 'Dashed route from FRAM (local life) to Lynn Street Park (park, mosaic art), with the walking fish and a “Tap here for map” NFC sign',
    },
    steps: [
      {
        figma: '1056:24',
        step: '01 / INVITATION',
        title: ['A LITTLE MORE', 'OUTSIDE.'],
        body: 'The website welcomes walkers with our playful fish and a simple invitation to explore Eastlake.',
        cue: 'The fish leads into the homepage automatically.',
        via: 'AUTO',
        screens: [
          { src: 'mobile/walkthrough/open-the-website.png', caption: 'OPEN THE WEBSITE' },
          { src: 'mobile/walkthrough/start-your-walk.png', caption: 'START YOUR WALK' },
        ],
      },
      {
        figma: '1056:72',
        step: '02 / GET ORIENTED',
        title: ['WALK AT', 'YOUR OWN PACE.'],
        body: 'Simple prompts encourage visitors to follow the signs, notice the ground and look up. They can discover places or open the route map when they need it.',
        cue: 'Tap Discover places to preview local stories.',
        via: 'TAP',
        screens: [
          { src: 'mobile/walkthrough/the-walk.png', caption: 'THE WALK' },
          { src: 'mobile/walkthrough/discover-places.png', caption: 'DISCOVER PLACES' },
        ],
      },
      {
        figma: '1056:166',
        step: '03 / DISCOVER A PLACE',
        title: ['FROM A SPOT', 'TO A STORY.'],
        body: 'A full-screen map makes the route easy to understand. Tap FRAM to reveal its story in a fixed two-thirds-height panel.',
        cue: 'Scroll inside the panel. Tap the map to close.',
        via: 'TAP',
        screens: [
          { src: 'mobile/walkthrough/view-route-map.png', caption: 'VIEW ROUTE MAP' },
          { src: 'mobile/walkthrough/fram-local-life.png', caption: 'FRAM / LOCAL LIFE' },
        ],
      },
      {
        figma: '1056:290',
        step: '04 / RETURN TO THE WALK',
        title: ['LOOK UP,', 'NOT DOWN.'],
        body: 'Back on the map, tap Lynn Street Park to learn about its mosaic art and waterfront setting. Then put the phone away and experience the place in person.',
        cue: 'The phone supports the walk, rather than replacing it.',
        via: 'TAP',
        screens: [
          { src: 'mobile/walkthrough/return-to-the-map.png', caption: 'RETURN TO THE MAP' },
          { src: 'mobile/walkthrough/lynn-art-nature.png', caption: 'LYNN / ART & NATURE' },
        ],
      },
    ],
  },

  /* ── ENDING — Esther ─────────────────────────────────────────────────── */
  future: {
    figma: '822:7860',
    label: 'FUTURE IMPROVEMENTS',
    title: 'FUTURE IMPROVEMENTS',
  },
  thanks: { figma: '822:7795', label: 'EASTLAKE SHOREWALK', title: 'THANK YOU' },

  /* ── EXTRAS — after Thank you in Figma ───────────────────────────────── */
  contributions: {
    figma: '915:374',
    label: 'EXTRAS',
    title: 'TEAM CONTRIBUTIONS',
    rows: [
      { name: 'CATHERINE', text: 'Visual development, floor murals, big signage, street banners, mockups, photography' },
      { name: 'YAYA', text: 'Visual development, small signage, street banners, mockups' },
      { name: 'ESTHER', text: 'Visual development, mobile site prototype' },
    ],
  },
  aiUsage: {
    figma: '998:1035',
    label: 'EXTRAS',
    title: 'AI USAGE',
    body: 'AI was used to assist with creating certain mockup images, as well as vibe coding the mobile site prototype.',
  },
};

export type SlideKey = keyof typeof SLIDES;
