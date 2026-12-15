import { useEffect, useMemo } from 'react';
import { CHAPTERS, LIVE, liveIndex, type Chapter } from '../content/chapters';
import { DemoContext, DemoStore } from '../mobile/store';
import { ChapterFrame } from './ChapterFrame';
import { StepContext } from './steps';

/**
 * #/print (16:9, one slide per page) and #/print/tabloid (11 × 17 in landscape,
 * slide centred at its own proportions, never stretched).
 * Every slide is shown in its final state: no entrance motion, the digital
 * chapter on its live homepage. Drafts and lab UI are left out.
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

/** Team contributions come straight from the Figma row labels (chapters.ts owners). */
function Appendix({ format }: { format: 'slides' | 'tabloid' }) {
  const owners = ['Yaya', 'Cat', 'Esther'] as const;
  return (
    <>
      <section className="print-page">
        <div className="print-slide print-appendix">
          <p className="mono">EASTLAKE SHOREWALK / APPENDIX</p>
          <h2 className="display">TEAM CONTRIBUTIONS</h2>
          <div className="print-cols">
            {owners.map((o) => (
              <div key={o}>
                <h3 className="sub">{o.toUpperCase()}</h3>
                <ul className="body">
                  {LIVE.filter((c) => c.owner === o).map((c) => (
                    <li key={c.num}>
                      {String(liveIndex(c.num)).padStart(2, '0')} {c.section.toLowerCase()} — {c.title}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mono print-note">Slide ownership as labelled in the team's Figma presentation (rows YAYA / CAT / ESTHER).</p>
        </div>
        {format === 'tabloid' && <p className="print-caption"><span>APPENDIX A</span><span>TEAM CONTRIBUTIONS</span></p>}
      </section>
      <section className="print-page">
        <div className="print-slide print-appendix">
          <p className="mono">EASTLAKE SHOREWALK / APPENDIX</p>
          <h2 className="display">AI DISCLOSURE</h2>
          <p className="body print-ai">
            The interactive presentation website was built with Claude Code (Anthropic), an AI coding assistant, working from the
            team's Figma files. Copy, artwork, photography and mockups come from the team's Figma presentation.
          </p>
          <p className="mono print-draft">DRAFT — the team must review this statement and add its own AI-use details before submission. Edit src/app/Print.tsx.</p>
        </div>
        {format === 'tabloid' && <p className="print-caption"><span>APPENDIX B</span><span>AI DISCLOSURE</span></p>}
      </section>
    </>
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
      <Appendix format={format} />
    </div>
  );
}
