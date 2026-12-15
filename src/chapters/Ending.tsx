import { Box, ChapterHeader, T } from '../components/primitives';
import { SectionCover } from '../components/layouts';
import { SLIDES } from '../content/slides';

/* ENDING — Esther. Figma 822:7860 (draft), 822:7795. */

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
