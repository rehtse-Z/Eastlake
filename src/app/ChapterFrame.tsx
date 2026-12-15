import { LIVE, liveIndex, type Chapter } from '../content/chapters';
import { ChapterCount } from './chapterContext';

/** One 16:9 chapter, authored in 1920 × 1080 Figma units (see base.css). */
export function ChapterFrame({ chapter, inert }: { chapter: Chapter; inert?: boolean }) {
  const { Component } = chapter;
  const n = liveIndex(chapter.num);
  const count = n ? `${String(n).padStart(2, '0')} / ${LIVE.length}` : 'DRAFT';
  const cls = ['ch', chapter.mockup && 'is-mockup', chapter.demo && 'is-demo', chapter.cover && 'is-cover', chapter.draft && 'is-draft'].filter(Boolean).join(' ');
  return (
    <div className="shell">
      <section
        className={cls}
        data-num={chapter.num}
        data-figma={chapter.figma.join(' ')}
        aria-label={`${chapter.section}: ${chapter.title}`}
        {...(inert ? { inert: true } : {})}
      >
        <ChapterCount.Provider value={count}>
          <Component />
        </ChapterCount.Provider>
      </section>
    </div>
  );
}
