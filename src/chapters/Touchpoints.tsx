import { Box, ChapterHeader, Img, asset } from '../components/primitives';
import { EnvMockup, InsetMap, SectionCover } from '../components/layouts';
import { SLIDES } from '../content/slides';

/* TOUCHPOINTS 01–03 — Yaya + Cat. Figma ids are listed in content/slides.ts. */

const cover = (s: { label: string; title: string }) => () => <SectionCover kicker="EASTLAKE UNCOVERED" label={s.label} title={s.title} />;

/* ── 01 At a distance ─────────────────────────────────────────────────── */
export const Tp01Cover = cover(SLIDES.tp01);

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

export function PublicShore() {
  const c = SLIDES.publicShore;
  return (
    <>
      <Img src={asset(c.left.photo)} alt={c.left.alt} x={0} y={0} w={1005} h={1080} position={c.left.position} />
      <Img src={asset(c.right.photo)} alt={c.right.alt} x={1057} y={0} w={863} h={1080} position={c.right.position} delay={120} />
      {c.insets.map((inset, i) => (
        <InsetMap key={i} inset={inset} delay={350 + i * 120} />
      ))}
    </>
  );
}
