import { Box, ChapterHeader, T } from '../components/primitives';
import { SectionCover } from '../components/layouts';
import { SLIDES } from '../content/slides';

/* ENDING — Esther. Figma 822:7860 (draft), 822:7795. EXTRAS: 915:374, 998:1035 (team copy, verbatim). */

/**
 * Future improvements. The Figma slide is still a note ("only if we have time"),
 * so this stays a labelled draft: skipped in the live run, visible in the
 * overview and Explore. Fill it from the team's copy once it exists — framed as
 * design opportunities, not an implementation plan.
 */
export function Future() {
  const c = SLIDES.future;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="display" size={80} x={100} y={168} w={1500} as="h2">
        {c.title}
      </T>
      <Box x={100} y={330} w={1720} h={650} className="placeholder reveal-fade">
        <div className="placeholder-tag">
          <span>DRAFT / NOT IN THE LIVE RUN</span>
          <span>Waiting for the team’s copy in Figma (822:7860)</span>
          <span className="placeholder-file">Edit: src/content/slides.ts → future, then remove `draft` in src/content/chapters.ts</span>
        </div>
      </Box>
    </>
  );
}

export function Thanks() {
  const c = SLIDES.thanks;
  return <SectionCover kicker="EASTLAKE UNCOVERED" label={c.label} title={c.title} />;
}

/** Extras (915:374): who did what, as the team wrote it. */
export function Contributions() {
  const c = SLIDES.contributions;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="display" size={80} x={100} y={168} w={1500} as="h2">
        {c.title}
      </T>
      {c.rows.map((r, i) => (
        <div key={r.name}>
          <T role="sub" size={44} x={100} y={340 + i * 190} w={1500} delay={120 + i * 90}>
            {r.name}
          </T>
          <T role="body" size={36} x={100} y={404 + i * 190} w={1500} delay={160 + i * 90}>
            {r.text}
          </T>
        </div>
      ))}
    </>
  );
}

/** Extras (998:1035): the team's AI usage statement. */
export function AiUsage() {
  const c = SLIDES.aiUsage;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="display" size={80} x={100} y={168} w={1500} as="h2">
        {c.title}
      </T>
      <T role="body" size={44} x={100} y={330} w={1200} delay={120}>
        {c.body}
      </T>
    </>
  );
}
