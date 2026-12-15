import routeRaw from '../../public/assets/maps/route-line.svg?raw';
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

/* Route: the team's map (746:1673) with the route and stops (786:118) drawn on top.
   Figma places the route group +107.98 / −2.24 from the map; both scaled to fit. */
const K = 962 / 1078;
const MAP = { x: 1059 - (542 * K) / 2, y: 118 }; // Figma centres the map at x 1059
const routeSvg = routeRaw.replace('<path id="Vector 1"', '<path id="Vector 1" pathLength="1" class="route-draw"');

export function Route() {
  const c = SLIDES.route;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="display" size={80} x={100} y={168} w={600} as="h2">
        {c.label}
      </T>
      <Img src={asset(c.base)} alt="The Shorewalk route through Eastlake (schematic map)" x={MAP.x} y={MAP.y} w={542 * K} h={1078 * K} fit="fill" />
      <Box x={MAP.x + 107.98 * K} y={MAP.y - 2.24 * K} w={413 * K} h={1077 * K} className="route-layer">
        <div aria-hidden dangerouslySetInnerHTML={{ __html: routeSvg }} />
      </Box>
    </>
  );
}
