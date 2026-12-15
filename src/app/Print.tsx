import { useEffect, useMemo } from 'react';
import { CHAPTERS, LIVE, liveIndex, type Chapter } from '../content/chapters';
import { DemoContext, DemoStore } from '../mobile/store';
import { ChapterFrame } from './ChapterFrame';
import { StepContext } from './steps';

/**
 * #/print (16:9, one slide per page) and #/print/tabloid (11 × 17 in landscape,
 * slide centred at its own proportions, never stretched).
 * Every slide is shown in its final state: no entrance motion, the digital
 * chapter on its live homepage. Drafts and lab UI are left out. Team contributions
 * and AI usage are the team's own EXTRAS slides (915:374, 998:1035), printed last.
 * `npm run pdf` prints both with headless Chrome.
 */

const NOOP_STEPS = (c: Chapter) => ({ step: (c.steps ?? 1) - 1, setStep: () => {}, via: 'jump' as const });

function PrintSlide({ chapter, format }: { chapter: Chapter; format: 'slides' | 'tabloid' }) {
  // Each page gets its own phone, already on the homepage.
  const store = useMemo(() => new DemoStore('home'), []);
  return (
    <section className="print-page">
      <div className="print-slide">
        <DemoContext.Provider value={store}>
          <StepContext.Provider value={NOOP_STEPS(chapter)}>
            <ChapterFrame chapter={chapter} inert />
          </StepContext.Provider>
        </DemoContext.Provider>
      </div>
      {format === 'tabloid' && (
        <p className="print-caption">
          <span>EASTLAKE SHOREWALK · DES 467 · CAT, YAYA, ESTHER</span>
          <span>
            {String(liveIndex(chapter.num)).padStart(2, '0')} / {LIVE.length} · {chapter.section} · {chapter.title}
          </span>
        </p>
      )}
    </section>
  );
}

export function Print({ format }: { format: 'slides' | 'tabloid' }) {
  useEffect(() => {
    document.title = `Eastlake Shorewalk — ${format === 'tabloid' ? '11x17 submission' : '16x9 slides'}`;
    document.documentElement.dataset.print = format;
    return () => {
      delete document.documentElement.dataset.print;
    };
  }, [format]);
  return (
    <div className={`print print-${format}`}>
      <style>{format === 'tabloid' ? '@page { size: 17in 11in; margin: 0; }' : '@page { size: 1920px 1080px; margin: 0; }'}</style>
      {CHAPTERS.filter((c) => !c.draft).map((c) => (
        <PrintSlide key={c.num} chapter={c} format={format} />
      ))}
    </div>
  );
}
