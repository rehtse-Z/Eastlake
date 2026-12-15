import { useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, SECTIONS, type Chapter } from '../content/chapters';
import { DemoContext, DemoStore } from '../mobile/store';
import { ChapterFrame } from './ChapterFrame';

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, '-');
const ownersOf = (sec: string) => [...new Set(CHAPTERS.filter((c) => c.section === sec).map((c) => c.owner))].join(' + ');

/** In Explore Mode every demo chapter keeps its own phone, starting where that chapter begins. */
function ExploreChapter({ chapter }: { chapter: Chapter }) {
  const store = useMemo(() => new DemoStore(chapter.start?.screen ?? 'home', chapter.start?.sheet ?? null), [chapter]);
  // Entrance motion plays when a chapter scrolls into view, not all at once on load.
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <DemoContext.Provider value={store}>
      <div id={`ch-${chapter.num}`} ref={ref} className={`explore-ch ${seen ? 'is-visible' : ''}`}>
        <ChapterFrame chapter={chapter} />
      </div>
    </DemoContext.Provider>
  );
}

export function Explore({ anchor }: { anchor?: string }) {
  useEffect(() => {
    document.title = 'Eastlake Shorewalk — Explore';
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [anchor]);

  return (
    <div className="explore">
      <header className="explore-bar">
        <a href="#/explore" className="explore-brand" onClick={() => window.scrollTo({ top: 0 })}>
          EASTLAKE SHOREWALK
        </a>
        <nav>
          {SECTIONS.map((a) => (
            <a key={a} href={`#/explore/sec-${slug(a)}`}>
              {a}
            </a>
          ))}
          <a href="#/demo">Phone demo</a>
          <a href="#/present/1" className="explore-present">
            Present ▶
          </a>
        </nav>
      </header>
      <main>
        {SECTIONS.map((sec, ai) => (
          <section key={sec} id={`sec-${slug(sec)}`} className="explore-act" aria-label={sec}>
            <div className="explore-act-head">
              <span>0{ai + 1}</span>
              <h2>{sec}</h2>
              <p>{ownersOf(sec)}</p>
            </div>
            {CHAPTERS.filter((c) => c.section === sec).map((c) => (
              <ExploreChapter key={c.num} chapter={c} />
            ))}
          </section>
        ))}
      </main>
      <footer className="explore-foot">
        <p>CAT / YAYA / ESTHER · DES 467 · EASTLAKE UNCOVERED · UNIVERSITY OF WASHINGTON</p>
        <p>A proposal. The map is schematic and the website a prototype; neither is a live navigation service.</p>
      </footer>
    </div>
  );
}
