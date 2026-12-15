import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, LIVE, TOTAL_SECONDS, liveIndex } from '../content/chapters';
import { DemoContext, DemoStore } from '../mobile/store';
import { ChapterFrame } from './ChapterFrame';
import { replaceHash } from './route';
import { StepContext, type Steps } from './steps';
import { preloadSequenceAssets } from '../sequence/DigitalExperience';

const LAST_LIVE = LIVE[LIVE.length - 1].num;
const DEMO_START = CHAPTERS.find((c) => c.demo)!.num;
const clamp = (n: number) => Math.min(Math.max(n, 1), CHAPTERS.length);
const byNum = (n: number) => CHAPTERS.find((c) => c.num === n) ?? CHAPTERS[0];
const stepsOf = (n: number) => byNum(n).steps ?? 1;
/** Next chapter in the live run (drafts are skipped), or n itself at either end. */
const stepLive = (n: number, dir: 1 | -1) => {
  for (let k = n + dir; k >= 1 && k <= CHAPTERS.length; k += dir) if (!byNum(k).draft) return k;
  return n;
};

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Planned time at the end of chapter n. */
const plannedUntil = (n: number) => LIVE.filter((c) => c.num <= n).reduce((a, c) => a + c.seconds, 0);

function useTimer() {
  const [run, setRun] = useState<{ since: number | null; acc: number }>({ since: null, acc: 0 });
  const [, tick] = useState(0);
  useEffect(() => {
    if (run.since === null) return;
    const id = window.setInterval(() => tick((t) => t + 1), 500);
    return () => window.clearInterval(id);
  }, [run.since]);
  const elapsed = run.acc + (run.since !== null ? (Date.now() - run.since) / 1000 : 0);
  const start = useCallback(() => setRun((r) => (r.since === null ? { since: Date.now(), acc: r.acc } : r)), []);
  const toggle = useCallback(
    () => setRun((r) => (r.since === null ? { since: Date.now(), acc: r.acc } : { since: null, acc: r.acc + (Date.now() - r.since) / 1000 })),
    [],
  );
  const reset = useCallback(() => setRun({ since: null, acc: 0 }), []);
  return { elapsed, running: run.since !== null, start, toggle, reset };
}

function inDemo(el: Element | null) {
  return el instanceof Element && !!el.closest('[data-demo-scope]');
}

export function Presentation({ initial }: { initial: number }) {
  const store = useMemo(() => new DemoStore('intro'), []);
  const [num, setNum] = useState(clamp(initial));
  const [step, setStepState] = useState(0);
  const [via, setVia] = useState<Steps['via']>('jump');
  const [dir, setDir] = useState<1 | -1>(1);
  const [overview, setOverview] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [showTimer, setShowTimer] = useState(true);
  const [demoFocus, setDemoFocus] = useState(false);
  /** The presenter last touched the phone: keys stay with the demo until Esc or a click outside. */
  const engaged = useRef(false);
  const [fs, setFs] = useState(false);
  const timer = useTimer();
  const startTimer = timer.start;
  const hideT = useRef<number>(0);
  const numRef = useRef(num);
  numRef.current = num;
  const stepRef = useRef(step);
  stepRef.current = step;

  const chapter = byNum(num);

  /** `land`: which build of a multi-step chapter to arrive on. */
  const go = useCallback(
    (target: number, land: 'first' | 'last' | number = 'first', how: Steps['via'] = 'jump') => {
      const from = numRef.current;
      const to = clamp(target);
      const s = land === 'first' ? 0 : land === 'last' ? stepsOf(to) - 1 : land;
      setOverview(false);
      if (to === from) {
        if (s !== stepRef.current) {
          setVia('jump');
          setStepState(s);
        }
        return;
      }
      setDir(to > from ? 1 : -1);
      // The shared phone follows the story only when moving forward,
      // so stepping back never undoes what the presenter just showed.
      if (to > from) byNum(to).sync?.(store);
      if (to > 1) startTimer();
      setVia(how);
      setStepState(s);
      setNum(to);
    },
    [store, startTimer],
  );

  const steps = useMemo<Steps>(
    () => ({
      step,
      via,
      setStep: (n: number) => {
        setVia('jump');
        setStepState(Math.min(Math.max(n, 0), stepsOf(numRef.current) - 1));
      },
    }),
    [step, via],
  );

  // External hash edits (#/present/N typed in the address bar).
  const lastInitial = useRef(initial);
  useEffect(() => {
    if (initial === lastInitial.current) return;
    lastInitial.current = initial;
    go(initial);
  }, [initial, go]);

  // Arriving directly on a demo chapter: put the phone where that chapter begins.
  useEffect(() => {
    byNum(numRef.current).sync?.(store);
  }, [store]);

  useEffect(() => {
    replaceHash(`#/present/${num}`);
    document.title = `${String(num).padStart(2, '0')} ${chapter.title} — Eastlake Shorewalk`;
  }, [num, chapter.title]);

  // → / ← walk through a chapter's builds first, then move between chapters.
  const next = useCallback(() => {
    if (stepRef.current < stepsOf(numRef.current) - 1) {
      startTimer();
      setVia('forward');
      setStepState(stepRef.current + 1);
      return;
    }
    if (numRef.current >= LAST_LIVE) return;
    go(stepLive(numRef.current, 1), 'first', 'forward');
  }, [go, startTimer]);
  const prev = useCallback(() => {
    if (stepRef.current > 0) {
      setVia('back');
      setStepState(stepRef.current - 1);
      return;
    }
    if (stepLive(numRef.current, -1) === numRef.current) return;
    go(stepLive(numRef.current, -1), 'last', 'back');
  }, [go]);

  useEffect(() => {
    preloadSequenceAssets();
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const on = () => setFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  // Keyboard. Nothing here runs while the phone (or its presenter controls) has focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (inDemo(t) || engaged.current) {
        if (e.key === 'Escape') {
          (document.activeElement as HTMLElement | null)?.blur();
          engaged.current = false;
          setDemoFocus(false);
          e.preventDefault();
          return;
        }
        // A presentation clicker (PageDown / PageUp) always drives the slides.
        if (e.key !== 'PageDown' && e.key !== 'PageUp') return;
        engaged.current = false;
        setDemoFocus(false);
        (document.activeElement as HTMLElement | null)?.blur();
      }
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      // Let focused buttons/links handle their own activation keys.
      if (t && /^(BUTTON|A)$/.test(t.tagName) && (e.key === ' ' || e.key === 'Enter')) return;

      if (overview) {
        if (e.key === 'Escape' || e.key === 'o' || e.key === 'O') {
          setOverview(false);
          e.preventDefault();
        }
        return;
      }
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
          next();
          break;
        case ' ':
          if (e.shiftKey) prev();
          else next();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          prev();
          break;
        case 'Home':
          go(1);
          break;
        case 'End':
          go(LAST_LIVE);
          break;
        case 'o':
        case 'O':
          setOverview(true);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 't':
        case 'T':
          setShowTimer((v) => !v);
          break;
        case 'd':
        case 'D':
          go(DEMO_START, 'last');
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [overview, next, prev, go, toggleFullscreen]);

  // Track whether the demo has the presenter's attention (focus or last pointer-down).
  // Pointer-down matters: tapping a phone button often unmounts it (the screen changes),
  // which drops focus back to <body>.
  useEffect(() => {
    const sync = () => setDemoFocus(engaged.current || inDemo(document.activeElement));
    const down = (e: PointerEvent) => {
      engaged.current = inDemo(e.target as Element);
      sync();
    };
    const off = () => window.setTimeout(sync, 0);
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('focusin', sync);
    document.addEventListener('focusout', off);
    return () => {
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('focusin', sync);
      document.removeEventListener('focusout', off);
    };
  }, []);

  // Leaving a chapter releases the phone.
  useEffect(() => {
    engaged.current = false;
    setDemoFocus(false);
  }, [num]);

  // Chrome fades out after 2.5s without pointer movement.
  const wake = useCallback(() => {
    setChrome(true);
    window.clearTimeout(hideT.current);
    hideT.current = window.setTimeout(() => setChrome(false), 2500);
  }, []);
  useEffect(() => {
    wake();
    return () => window.clearTimeout(hideT.current);
  }, [wake]);

  const live = LIVE.length;
  const over = timer.elapsed > TOTAL_SECONDS;
  const drift = timer.elapsed - plannedUntil(num);

  return (
    <DemoContext.Provider value={store}>
      <div className={`present ${chrome ? '' : 'is-idle'}`} onMouseMove={wake} onPointerDown={wake}>
        <main className="stage-wrap">
          <div className="stage">
            <div className="stage-ch" key={num} data-dir={dir}>
              <StepContext.Provider value={steps}>
                <ChapterFrame chapter={chapter} />
              </StepContext.Provider>
            </div>
            <div className="stage-progress" aria-hidden>
              <span style={{ width: `${(Math.min(num, live) / live) * 100}%` }} />
            </div>
          </div>
        </main>

        <nav className={`chrome ${chrome || overview ? 'is-shown' : ''}`} aria-label="Presentation controls">
          <button onClick={prev} disabled={num === 1 && step === 0} aria-label="Previous">
            ←
          </button>
          <span className="chrome-count" aria-live="polite">
            {chapter.draft ? 'DRAFT' : `${String(liveIndex(num)).padStart(2, '0')} / ${live}`}
            {stepsOf(num) > 1 && <small className="chrome-step"> · {step + 1}/{stepsOf(num)}</small>}
          </span>
          <button onClick={next} disabled={num >= LAST_LIVE && step >= stepsOf(num) - 1} aria-label="Next">
            →
          </button>
          <span className="chrome-title">
            {chapter.section} · {chapter.owner} · {chapter.title}
          </span>
          <span className="chrome-spacer" />
          {showTimer && (
            <span className={`chrome-timer ${over ? 'is-over' : ''}`} title="Elapsed / target. Click to start or pause, T to hide.">
              <button onClick={timer.toggle} aria-label={timer.running ? 'Pause timer' : 'Start timer'}>
                {timer.running ? '❚❚' : '▶'} {fmt(timer.elapsed)} / {fmt(TOTAL_SECONDS)}
              </button>
              {timer.elapsed > 0 && !chapter.draft && (
                <span className={`chrome-drift ${drift > 0 ? 'is-behind' : ''}`}>
                  {drift > 0 ? '+' : '−'}
                  {fmt(Math.abs(drift))}
                </span>
              )}
              <button onClick={timer.reset} aria-label="Reset timer">
                ↺
              </button>
            </span>
          )}
          <button onClick={() => go(DEMO_START, 'last')} title="Jump to the live phone demo (D)">
            Demo
          </button>
          <button onClick={() => setOverview(true)} title="Overview (O)">
            Overview
          </button>
          <button onClick={toggleFullscreen} title="Fullscreen (F)">
            {fs ? 'Exit full' : 'Fullscreen'}
          </button>
          <a href="#/explore">Explore</a>
        </nav>

        {demoFocus && <p className="demo-hint">Phone has focus · keys stay in the demo · Esc or click outside to return to slides · PageDown still advances</p>}

        {overview && (
          <div className="overview" role="dialog" aria-modal="true" aria-label="All chapters">
            <div className="overview-head">
              <p>EASTLAKE SHOREWALK / OVERVIEW · {fmt(TOTAL_SECONDS)} PLANNED</p>
              <button onClick={() => setOverview(false)} autoFocus>
                Close ×
              </button>
            </div>
            <ol className="overview-grid">
              {CHAPTERS.map((c) => (
                <li key={c.num} className={c.num === num ? 'is-current' : ''}>
                  <div className="overview-thumb" aria-hidden>
                    <ChapterFrame chapter={c} inert />
                  </div>
                  <span className="overview-label">
                    <b>{String(c.num).padStart(2, '0')}</b> {c.title}
                    <i>{c.draft ? 'draft · skipped' : `${c.seconds}s`}</i>
                  </span>
                  {/* Sibling, not parent: the thumbnails contain buttons of their own. */}
                  <button className="overview-hit" onClick={() => go(c.num)} aria-label={`Go to ${c.num}: ${c.title}`} />
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </DemoContext.Provider>
  );
}
