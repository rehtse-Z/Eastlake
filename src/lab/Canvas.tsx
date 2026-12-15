import { useEffect, useMemo, useRef, useState, type PointerEvent, type WheelEvent } from 'react';
import { CHAPTERS, LIVE, SECTIONS, TOTAL_SECONDS, liveIndex, type Chapter } from '../content/chapters';
import { ChapterFrame } from '../app/ChapterFrame';
import { DemoContext, DemoStore } from '../mobile/store';

const FIGMA = 'https://www.figma.com/design/VV4vJjD7kpDvE0xwpkQUzy/Eastlake-Designs?node-id=';
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

type Status = { placeholder: boolean; missing: string[] };

/** One thumbnail. Reports placeholders and images that failed to load. */
function Card({ chapter, onOpen, onStatus }: { chapter: Chapter; onOpen: () => void; onStatus: (s: Status) => void }) {
  const store = useMemo(() => new DemoStore(chapter.start?.screen ?? 'home'), [chapter]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const missing = [...el.querySelectorAll('img')]
        .filter((i) => i.complete && i.naturalWidth === 0)
        .map((i) => i.getAttribute('src') ?? '');
      onStatus({ placeholder: !!el.querySelector('.placeholder'), missing });
    };
    const t = window.setTimeout(check, 1500);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const n = liveIndex(chapter.num);
  return (
    <div
      className="canvas-card"
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen()}
      title={`Preview ${chapter.title}`}
    >
      <div className="canvas-thumb overview-thumb" ref={ref}>
        <DemoContext.Provider value={store}>
          <ChapterFrame chapter={chapter} inert />
        </DemoContext.Provider>
      </div>
      <span className="canvas-label">
        <b>{n ? String(n).padStart(2, '0') : '—'}</b> {chapter.title}
        <i>{chapter.owner}</i>
      </span>
    </div>
  );
}

function Preview({ chapter, onClose, onStep }: { chapter: Chapter; onClose: () => void; onStep: (d: 1 | -1) => void }) {
  const store = useMemo(() => new DemoStore(chapter.start?.screen ?? 'home'), [chapter]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose, onStep]);
  return (
    <div className="canvas-preview" role="dialog" aria-label={`Preview: ${chapter.title}`} onClick={onClose}>
      <div className="canvas-preview-inner" onClick={(e) => e.stopPropagation()}>
        <div className="canvas-preview-bar">
          <span>
            {liveIndex(chapter.num) ? `${String(liveIndex(chapter.num)).padStart(2, '0')} / ${LIVE.length}` : 'DRAFT'} · {chapter.section} ·{' '}
            {chapter.owner} · {chapter.title} · {chapter.seconds}s
          </span>
          <span className="canvas-preview-actions">
            <button onClick={() => onStep(-1)}>← Prev</button>
            <button onClick={() => onStep(1)}>Next →</button>
            <a href={`#/present/${chapter.num}`}>Present from here</a>
            {chapter.figma.map((id) => (
              <a key={id} href={FIGMA + id.replace(':', '-')} target="_blank" rel="noreferrer">
                Figma {id}
              </a>
            ))}
            <button onClick={onClose}>Close ✕</button>
          </span>
        </div>
        <DemoContext.Provider value={store} key={chapter.num}>
          <ChapterFrame chapter={chapter} />
        </DemoContext.Provider>
      </div>
    </div>
  );
}

/**
 * SLIDE CANVAS — every slide on one zoomable, pannable board, grouped by section.
 * Wheel / trackpad scroll pans; ⌘/Ctrl + wheel (or pinch) zooms; drag the background to pan.
 * Order and grouping come from src/content/chapters.ts (reorder there).
 */
export function Canvas() {
  const [view, setView] = useState({ x: 40, y: 40, k: 0.75 });
  const [open, setOpen] = useState<number | null>(null);
  const [status, setStatus] = useState<Record<number, Status>>({});
  const drag = useRef<{ x: number; y: number } | null>(null);

  const onWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      setView((v) => {
        const k = Math.min(2.5, Math.max(0.15, v.k * Math.exp(-e.deltaY * 0.002)));
        return { k, x: px - ((px - v.x) * k) / v.k, y: py - ((py - v.y) * k) / v.k };
      });
    } else {
      setView((v) => ({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY }));
    }
  };
  // Stop the page from zooming while the canvas handles ⌘ + wheel.
  const board = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const stop = (e: globalThis.WheelEvent) => e.preventDefault();
    el.addEventListener('wheel', stop, { passive: false });
    return () => el.removeEventListener('wheel', stop);
  }, []);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.canvas-card')) return;
    drag.current = { x: e.clientX - view.x, y: e.clientY - view.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) setView((v) => ({ ...v, x: e.clientX - drag.current!.x, y: e.clientY - drag.current!.y }));
  };

  const zoom = (f: number) => setView((v) => ({ ...v, k: Math.min(2.5, Math.max(0.15, v.k * f)) }));
  const step = (d: 1 | -1) => setOpen((n) => (n === null ? n : Math.min(CHAPTERS.length, Math.max(1, n + d))));
  const openChapter = CHAPTERS.find((c) => c.num === open);

  const issues = CHAPTERS.filter((c) => c.draft || status[c.num]?.placeholder || status[c.num]?.missing.length);

  return (
    <div className="canvas">
      <div className="canvas-tools">
        <span>
          {LIVE.length} live slides · {fmt(TOTAL_SECONDS)} planned · {CHAPTERS.length - LIVE.length} draft
        </span>
        <button onClick={() => zoom(1 / 1.25)}>−</button>
        <span>{Math.round(view.k * 100)}%</span>
        <button onClick={() => zoom(1.25)}>+</button>
        <button onClick={() => setView({ x: 40, y: 40, k: 0.75 })}>Reset view</button>
        <span className="canvas-hint">Scroll to pan · ⌘/Ctrl + scroll to zoom · drag background · click a slide</span>
      </div>
      <div className="canvas-issues">
        <b>Needs attention:</b>{' '}
        {issues.length === 0
          ? 'nothing flagged'
          : issues.map((c) => (
              <button key={c.num} onClick={() => setOpen(c.num)}>
                {c.title}: {c.draft ? 'draft' : ''} {status[c.num]?.placeholder ? 'placeholder' : ''}{' '}
                {status[c.num]?.missing.length ? `missing ${status[c.num].missing.join(', ')}` : ''}
              </button>
            ))}
      </div>
      <div
        className="canvas-board"
        ref={board}
        onWheel={onWheel}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (drag.current = null)}
      >
        <div className="canvas-world" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})` }}>
          {SECTIONS.map((sec) => {
            const items = CHAPTERS.filter((c) => c.section === sec);
            return (
              <section key={sec} className="canvas-row">
                <h2>
                  {sec}
                  <span>
                    {[...new Set(items.map((c) => c.owner))].join(' + ')} · {fmt(items.filter((c) => !c.draft).reduce((a, c) => a + c.seconds, 0))}
                  </span>
                </h2>
                <div className="canvas-cards">
                  {items.map((c) => (
                    <div key={c.num} className={`canvas-slot ${c.draft ? 'is-draft' : ''} ${status[c.num]?.placeholder ? 'is-placeholder' : ''} ${status[c.num]?.missing.length ? 'is-missing' : ''}`}>
                      <Card chapter={c} onOpen={() => setOpen(c.num)} onStatus={(s) => setStatus((m) => ({ ...m, [c.num]: s }))} />
                      {c.draft && <span className="canvas-flag">DRAFT · not in live run</span>}
                      {status[c.num]?.placeholder && <span className="canvas-flag">PLACEHOLDER</span>}
                      {!!status[c.num]?.missing.length && <span className="canvas-flag">MISSING ASSET</span>}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
      {openChapter && <Preview chapter={openChapter} onClose={() => setOpen(null)} onStep={step} />}
    </div>
  );
}
