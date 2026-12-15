import type { ReactNode } from 'react';
import { Box, ChapterHeader, Img, T, asset } from '../components/primitives';
import { EnvMockup, InsetMap, SectionCover, TouchpointCover } from '../components/layouts';
import { SLIDES } from '../content/slides';

/* TOUCHPOINTS 01–03 — Yaya + Cat. Figma ids are listed in content/slides.ts. */

const cover = (s: { label: string; title: string }) => () => <SectionCover kicker="EASTLAKE UNCOVERED" label={s.label} title={s.title} />;

type Intro = { label: string; title: string; body: string; bodyW: number; map: string };

/** Touchpoint explainer (963:110 / 963:169 / 963:243): title, one line of copy,
 *  the touchpoint drawn in the brand shapes, and the mobile route-map panel on the right. */
function TouchpointIntro({ c, children }: { c: Intro; children?: ReactNode }) {
  return (
    <>
      <ChapterHeader label={c.label} />
      {children}
      <T role="sub" size={52} x={98} y={168} w={922} as="h2">
        {c.title}
      </T>
      <T role="body" size={42} x={98} y={277} w={c.bodyW} delay={120} className="tp-intro-body">
        {c.body}
      </T>
      <Img src={asset(c.map)} alt="Route map panel from the mobile site, with this touchpoint's stretch of the walk highlighted" x={1379} y={0} w={541} h={1080} fit="fill" delay={200} className="tp-intro-map" />
    </>
  );
}

const introArt = (a: { src: string; x: number; y: number; w: number; h: number; alt: string }) => (
  <Img src={asset(a.src)} alt={a.alt} x={a.x} y={a.y} w={a.w} h={a.h} fit="fill" delay={160} />
);

/* ── 01 At a distance ─────────────────────────────────────────────────── */
export function Tp01Cover() {
  const c = SLIDES.tp01;
  return <TouchpointCover meta={c.label} subtitle={c.subtitle} title={c.title} />;
}

export function Tp01Intro() {
  const c = SLIDES.tp01Intro;
  return <TouchpointIntro c={c}>{introArt(c.art)}</TouchpointIntro>;
}

export function Banners() {
  const c = SLIDES.banners;
  return (
    <>
      <ChapterHeader label={c.label} />
      {c.items.map((b, i) => (
        <Img key={b.src} src={asset(b.src)} alt={b.alt} x={b.x} y={b.y} w={280} h={589} fit="fill" className="banner-sway" delay={i * 90} />
      ))}
    </>
  );
}

/** Banner mockups: the photo centred at Figma x 179, 1562 × 1080, white either side. */
function BannerPhoto({ photo, alt }: { photo: string; alt: string }) {
  return <Img src={asset(photo)} alt={alt} x={179} y={0} w={1562} h={1080} />;
}

export function BannerMockup() {
  const c = SLIDES.bannerMockup;
  return <BannerPhoto photo={c.photo} alt={c.photoAlt} />;
}

export function BannerMockup2() {
  const c = SLIDES.bannerMockup2;
  return <BannerPhoto photo={c.photo} alt={c.photoAlt} />;
}

/* ── 02 At walking speed ──────────────────────────────────────────────── */
export const Tp02Cover = cover(SLIDES.tp02);

export function Tp02Intro() {
  const c = SLIDES.tp02Intro;
  return <TouchpointIntro c={c}>{introArt(c.art)}</TouchpointIntro>;
}

export function Mural() {
  const c = SLIDES.mural;
  return (
    <>
      <ChapterHeader label={c.label} />
      <Box x={0} y={61} w={1920} h={1019} className="fit mural-reveal">
        <img src={asset(c.art)} alt="The floor mural system: modular tiles with waves, fish and the route line" draggable={false} />
      </Box>
    </>
  );
}

export function MuralBridge() {
  const c = SLIDES.muralBridge;
  return <EnvMockup photo={c.photo} alt={c.photoAlt} position={c.position} insets={c.insets} />;
}

export function MuralFairview() {
  const c = SLIDES.muralFairview;
  return <EnvMockup photo={c.photo} alt={c.photoAlt} position={c.position} insets={c.insets} />;
}

export function MuralStreet() {
  const c = SLIDES.muralStreet;
  return <EnvMockup photo={c.photo} alt={c.photoAlt} position={c.position} insets={c.insets} />;
}

/* ── 03 At street level ───────────────────────────────────────────────── */
export const Tp03Cover = cover(SLIDES.tp03);

/** 963:243 draws the two signs from plain shapes: grey posts, blue panels (Figma px). */
const TP03_SHAPES: { x: number; y: number; w: number; h: number; c: 'post' | 'panel'; r?: number }[] = [
  { x: 115, y: 652, w: 30, h: 428, c: 'post' },
  { x: 585, y: 652, w: 30, h: 428, c: 'post' },
  { x: 786, y: 509, w: 19, h: 571, c: 'post' },
  { x: 145, y: 652, w: 440, h: 225, c: 'panel' },
  { x: 720, y: 509, w: 152, h: 195, c: 'panel', r: 10 },
  { x: 720, y: 716, w: 152, h: 98, c: 'panel', r: 10 },
];

export function Tp03Intro() {
  const c = SLIDES.tp03Intro;
  return (
    <TouchpointIntro c={c}>
      {TP03_SHAPES.map((sh, i) => (
        <Box key={i} x={sh.x} y={sh.y} w={sh.w} h={sh.h} delay={160 + i * 40} className={`tp03-${sh.c} reveal-fade`} style={sh.r ? { borderRadius: `calc(${sh.r} * var(--u))` } : undefined} />
      ))}
    </TouchpointIntro>
  );
}

export function LargeSign() {
  const c = SLIDES.largeSign;
  return (
    <>
      <ChapterHeader label={c.label} />
      <Img src={asset(c.art)} alt={c.alt} x={370} y={250} w={1079} h={579} fit="fill" />
    </>
  );
}

export function LynnSign() {
  const c = SLIDES.lynnSign;
  return <EnvMockup photo={c.photo} alt={c.photoAlt} position={c.position} insets={c.insets} />;
}

export function SmallSigns() {
  const c = SLIDES.smallSigns;
  return (
    <>
      <ChapterHeader label={c.label} />
      {c.items.map((s, i) => (
        <Img key={s.src} src={asset(s.src)} alt={s.alt} x={s.x} y={s.y} w={s.w} h={s.h} fit="fill" delay={i * 120} />
      ))}
    </>
  );
}

export function PPatchRoad() {
  const c = SLIDES.pPatchRoad;
  return <EnvMockup photo={c.photo} alt={c.photoAlt} position={c.position} />;
}

export function SignsInPlace() {
  const c = SLIDES.signsInPlace;
  return <EnvMockup photo={c.photo} alt={c.photoAlt} position={c.position} />;
}

/** 915:484: the Public Shore sign photo with the stop name and the small fish (no map). */
export function PublicShore() {
  const c = SLIDES.publicShore;
  return (
    <>
      <EnvMockup photo={c.photo} alt={c.photoAlt} position={c.position} />
      <T role="mono" size={18} x={52} y={274} w={130} delay={300} className="on-image">
        {c.label}
      </T>
      <Img src={asset('illustrations/fish-small.svg')} alt="" x={181.25} y={265} w={96.08} h={58.6} fit="fill" delay={360} className="hide-narrow" />
    </>
  );
}
