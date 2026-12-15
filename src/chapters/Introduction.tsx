import routeSvg from '../../public/assets/maps/route-v2.svg?raw';
import { Box, ChapterHeader, Img, T, asset } from '../components/primitives';
import { SectionCover } from '../components/layouts';
import { SLIDES } from '../content/slides';

/* INTRODUCTION — Yaya. Figma 554:909, 555:937, 786:244, 555:927. */

export function Cover() {
  const c = SLIDES.cover;
  return <SectionCover kicker={c.kicker} course={c.course} label={c.team} title={c.title} />;
}

export function Problem() {
  const c = SLIDES.problem;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="display" size={80} x={100} y={168} w={1500} as="h2">
        {c.title}
      </T>
      <T role="sub" size={52} x={100} y={318} w={1240} delay={140}>
        {c.question}
      </T>
    </>
  );
}

export function Solution() {
  const c = SLIDES.solution;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="display" size={80} x={100} y={168} w={960} as="h2">
        {c.title}
      </T>
      <T role="sub" size={48} x={100} y={318} w={940} delay={140}>
        {c.body}
      </T>
      <Img src={asset(c.photo)} alt={c.photoAlt} x={1142} y={0} w={778} h={1080} delay={200} />
    </>
  );
}

/* Route: the team's map (Figma 1012:767 at x 671, 578 × 1080), inlined so the
   red route line (pathLength 1, .route-draw) draws on when the slide opens. */
export function Route() {
  const c = SLIDES.route;
  return (
    <>
      <ChapterHeader label={c.label} />
      <Box x={671} y={0} w={578} h={1080} className="route-layer">
        <div role="img" aria-label="The Shorewalk route through Eastlake, from University Bridge to Grand Central Bakery, with its stops (schematic map, not to scale)" dangerouslySetInnerHTML={{ __html: routeSvg }} />
      </Box>
    </>
  );
}
