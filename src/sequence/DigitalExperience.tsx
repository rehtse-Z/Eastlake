import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { asset } from '../components/primitives';
import { TouchpointCover } from '../components/layouts';
import { SLIDES } from '../content/slides';
import { useSteps } from '../app/steps';
import { ScaledApp, INTRO_MS } from '../mobile/MobileApp';
import { DemoControls } from '../mobile/Device';
import { useDemoStore } from '../mobile/store';

/**
 * Digital experience (Esther) — one continuous physical-to-digital move.
 * Figma: 822:7498 cover, 822:7503 scene + tap, 822:7511 phone upright over blue, 822:7787 flow.
 *
 *   step 0  COVER
 *   step 1  SCENE → PHONE_ENTER → NFC_TAP → LOADING_REVEAL   (plays by itself, then holds)
 *   step 2  PHONE_ZOOM → FISH_ANIMATION → LIVE_DEMO          (fish starts only after the zoom)
 *
 * The phone is ONE persistent element for the whole chapter. Every pose is a CSS
 * transform of the same box, so the loading screen inside it never remounts and
 * its proportions never change. NFC is simulated; there is no hardware integration.
 */

export type Phase =
  | 'COVER'
  | 'SCENE'
  | 'PHONE_ENTER'
  | 'NFC_TAP'
  | 'LOADING_REVEAL'
  | 'PHONE_ZOOM'
  | 'FISH_ANIMATION'
  | 'LIVE_DEMO';

export const SEQUENCE_STEPS = 3;

/* Timing (ms). Animated total ≈ 4.7 s, excluding the presenter's pauses.
   Mutable on purpose: the Motion Lab (#/lab/motion) tunes these live. The values
   here are the ones the presentation uses. */
export const SEQUENCE_TIMING = {
  observe: 1100, // audience looks at the place before the phone appears
  enter: 700,
  tapMove: 320,
  tapHold: 330, // pulse plays while the phone pauses on the sign
  reveal: 650, // phone settles upright; screen lights in 250 ms; overlay 500 ms
  zoom: 950,
  home: 250,
};
const T = SEQUENCE_TIMING;

/** Lab-only slow motion (1 = real time). Never changed by the presentation. */
export const SEQUENCE_TUNING = { slowMo: 1 };
const d = (ms: number) => ms * SEQUENCE_TUNING.slowMo;

export const PHASES: Phase[] = ['COVER', 'SCENE', 'PHONE_ENTER', 'NFC_TAP', 'LOADING_REVEAL', 'PHONE_ZOOM', 'FISH_ANIMATION', 'LIVE_DEMO'];

/* --- Geometry, in 1920 × 1080 slide units ------------------------------------- */

/** Public Shore mockup (1600 × 1129), framed as in Figma 822:7503: 2091 wide at (−140, −279). */
const K = 2091 / 1600;
const PHOTO = { w: 2091, h: 1129 * K, left: -140, top: -279 };
/** Centre of the sign's own NFC mark (map tiles between wave brackets): image px (1150, 800). */
const NFC = { x: 1150 * K + PHOTO.left, y: 800 * K + PHOTO.top };

/** The phone box at its final (live) size; every other pose is a transform of it. */
const PHONE_H = 940;
const PHONE_W = (PHONE_H * 430) / 902;
const BOX = { x: 960 - PHONE_W / 2, y: 540 - PHONE_H / 2 };

type Pose = { cx: number; cy: number; h: number; r: number };

/** Pose whose top edge (where the phone's NFC antenna sits) touches point p. */
function touching(p: { x: number; y: number }, h: number, r: number, gap = 0): Pose {
  const a = (r * Math.PI) / 180;
  const half = h / 2 + gap;
  // CSS rotation is clockwise: the top edge sits at (cx + half·sin r, cy − half·cos r).
  return { cx: p.x - half * Math.sin(a), cy: p.y + half * Math.cos(a), h, r };
}

const CONTACT = touching({ x: NFC.x, y: NFC.y + 14 }, 620, -16);
const POSES: Record<'off' | 'approach' | 'contact' | 'upright' | 'live', Pose> = {
  off: { cx: CONTACT.cx + 210, cy: CONTACT.cy + 760, h: 620, r: -4 },
  approach: touching({ x: NFC.x, y: NFC.y + 14 }, 620, -12, 70),
  contact: CONTACT,
  upright: { cx: 531, cy: 645, h: 870, r: -3 }, // Figma 822:7511: phone large, left, over blue
  live: { cx: 960, cy: 540, h: PHONE_H, r: 0 },
};

const POSE_OF: Record<Phase, keyof typeof POSES> = {
  COVER: 'off',
  SCENE: 'off',
  PHONE_ENTER: 'approach',
  NFC_TAP: 'contact',
  LOADING_REVEAL: 'upright',
  PHONE_ZOOM: 'live',
  FISH_ANIMATION: 'live',
  LIVE_DEMO: 'live',
};

const EASE = {
  out: 'cubic-bezier(0.22, 0.8, 0.3, 1)',
  inOut: 'cubic-bezier(0.45, 0, 0.25, 1)',
  camera: 'cubic-bezier(0.65, 0, 0.3, 1)',
};

const move = (p: Phase): string | undefined => {
  const m: Partial<Record<Phase, string>> = {
    PHONE_ENTER: `${d(T.enter)}ms ${EASE.out}`,
    NFC_TAP: `${d(T.tapMove)}ms ${EASE.inOut}`,
    LOADING_REVEAL: `${d(T.reveal)}ms ${EASE.inOut}`,
    PHONE_ZOOM: `${d(T.zoom)}ms ${EASE.camera}`,
  };
  return m[p];
};

const u = (n: number) => `calc(${n.toFixed(2)} * var(--u))`;

function transformOf(p: Pose) {
  return `translate(${u(p.cx - 960)}, ${u(p.cy - 540)}) rotate(${p.r}deg) scale(${(p.h / PHONE_H).toFixed(4)})`;
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const after = (phase: Phase, ...list: Phase[]) => list.includes(phase);

/** Decode the scene and the fish before they are needed, so nothing flickers live. */
export function preloadSequenceAssets() {
  for (const p of [SLIDES.digital.scene, 'illustrations/walking-fish.svg', 'mobile/fish-intro.svg', 'mobile/fish-hero.svg']) {
    const img = new Image();
    img.src = asset(p);
    img.decode?.().catch(() => {});
  }
}

/* --- Pieces --------------------------------------------------------------------- */

function ChapterCover() {
  return (
    <div className="dx-cover">
      <TouchpointCover meta={SLIDES.digital.cover.meta} subtitle={SLIDES.digital.cover.subtitle} title={SLIDES.digital.cover.title} />
    </div>
  );
}

function EnvironmentalScene({ phase }: { phase: Phase }) {
  return (
    <>
      <div className="dx-scene" aria-hidden={phase === 'COVER'}>
        <img
          className="dx-photo"
          src={asset(SLIDES.digital.scene)}
          style={{ left: u(PHOTO.left), top: u(PHOTO.top), width: u(PHOTO.w), height: u(PHOTO.h) }}
          alt="The Public Shore sign with its Tap here for map panel, by the water in Eastlake (concept visualization)"
          draggable={false}
        />
      </div>
      <div className="dx-overlay" />
    </>
  );
}

/** Simulated NFC: two soft cyan rings around the sign's own NFC mark. */
function NFCInteraction({ active }: { active: boolean }) {
  return (
    <div className={`dx-pulse ${active ? 'is-on' : ''}`} style={{ left: u(NFC.x), top: u(NFC.y) }} aria-hidden>
      <i />
      <i />
    </div>
  );
}

function PersistentPhone({ phase, instant }: { phase: Phase; instant: boolean }) {
  const interactive = after(phase, 'FISH_ANIMATION', 'LIVE_DEMO');
  const style: CSSProperties = {
    left: u(BOX.x),
    top: u(BOX.y),
    width: u(PHONE_W),
    height: u(PHONE_H),
    transform: transformOf(POSES[POSE_OF[phase]]),
    transition: instant || !move(phase) ? 'none' : `transform ${move(phase)}`,
  };
  const screenOff = after(phase, 'COVER', 'SCENE', 'PHONE_ENTER', 'NFC_TAP');
  return (
    <div className={`dx-phone ${interactive ? 'is-live' : ''}`} style={style} {...(interactive ? { 'data-demo-scope': '' } : { inert: true })}>
      <div className="device" role="region" aria-label="Live mobile website demo">
        <div className="device-screen">
          <ScaledApp />
          <div className={`dx-screen-off ${screenOff ? '' : 'is-lit'} ${instant ? 'is-instant' : ''}`} />
          <div className="device-island" aria-hidden />
        </div>
      </div>
    </div>
  );
}

/* --- Sequence ------------------------------------------------------------------- */

type SequenceProps = {
  /** Lab: called on every phase change. */
  onPhase?: (p: Phase) => void;
  /** Lab: stop scheduling once this phase is reached (freeze frame). */
  holdAt?: Phase | null;
};

export function DigitalExperienceSequence({ onPhase, holdAt = null }: SequenceProps = {}) {
  const ctx = useSteps();
  const store = useDemoStore();
  const [localStep, setLocalStep] = useState(0);
  const step = ctx ? ctx.step : localStep;
  const setStep = ctx ? ctx.setStep : setLocalStep;
  const via = ctx ? ctx.via : 'forward';

  const [phase, setPhaseState] = useState<Phase>(step === 2 ? 'LIVE_DEMO' : step === 1 ? 'LOADING_REVEAL' : 'SCENE');
  const [instant, setInstant] = useState(true);
  const [run, setRun] = useState(0);
  const phaseRef = useRef(phase);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const lab = useRef({ onPhase, holdAt });
  lab.current = { onPhase, holdAt };
  const set = useCallback((p: Phase, jump = false) => {
    phaseRef.current = p;
    setInstant(jump);
    setPhaseState(p);
    lab.current.onPhase?.(p);
  }, []);
  const held = () => lab.current.holdAt !== null && phaseRef.current === lab.current.holdAt;
  /** Schedule the next phase; a lab freeze (holdAt) stops the chain where it is. */
  const at = (ms: number, fn: () => void) =>
    timers.current.push(
      window.setTimeout(() => {
        if (!held()) fn();
      }, ms),
    );

  const goLive = useCallback(() => {
    if (store.get().screen === 'intro') store.go('home');
    set('LIVE_DEMO', true);
  }, [store, set]);

  useEffect(() => {
    clear();
    const reduce = reducedMotion();
    const prev = phaseRef.current;

    if (step === 0) {
      // The TP04 cover is its own slide now (before the walkthrough), so the
      // sequence opens on the still scene. COVER stays for the Motion Lab.
      set('SCENE', true);
    } else if (step === 1) {
      store.holdIntro();
      if (via === 'back' || reduce) {
        set('LOADING_REVEAL', true);
      } else {
        // State 02 → 04, unattended; holds on the loading screen.
        set('SCENE', true);
        let t = d(T.observe);
        at(t, () => set('PHONE_ENTER'));
        at((t += d(T.enter)), () => set('NFC_TAP'));
        at((t += d(T.tapMove + T.tapHold)), () => set('LOADING_REVEAL'));
      }
    } else if (step === 2) {
      const fromScene = after(prev, 'SCENE', 'PHONE_ENTER', 'NFC_TAP', 'LOADING_REVEAL');
      if (via === 'forward' && fromScene && !reduce) {
        // State 05 → 07: camera push into the same phone, then the fish walks.
        if (store.get().screen !== 'intro') store.holdIntro();
        set('PHONE_ZOOM');
        at(d(T.zoom), () => {
          set('FISH_ANIMATION');
          store.releaseIntro();
        });
        at(d(T.zoom) + INTRO_MS + T.home, () => set('LIVE_DEMO'));
      } else if (via === 'forward' && fromScene) {
        store.releaseIntro();
        set('LIVE_DEMO', true);
      } else {
        goLive();
      }
    }
    return clear;
    // `run` restarts the same step (Replay).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, run]);

  const replay = () => {
    if (step === 1) setRun((r) => r + 1);
    else {
      phaseRef.current = 'COVER';
      setStep(1);
    }
  };
  const skip = () => {
    clear();
    if (step === 2) goLive();
    else {
      phaseRef.current = 'LIVE_DEMO'; // makes step 2 land without the zoom
      goLive();
      setStep(2);
    }
  };

  const tapOn = phase === 'NFC_TAP';
  const btn = (label: string, fn: () => void, title?: string): ReactNode => (
    <button
      title={title}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        e.currentTarget.blur(); // keep → / Space for the slides
        fn();
      }}
    >
      {label}
    </button>
  );

  return (
    <div className="dx" data-phase={phase} data-step={step} style={{ '--dx-zoom': `${d(T.zoom)}ms` } as CSSProperties}>
      <EnvironmentalScene phase={phase} />
      <PersistentPhone phase={phase} instant={instant} />
      <NFCInteraction active={tapOn} />
      <ChapterCover />

      <p className="dx-live-label mono">{SLIDES.digital.label}</p>
      <p className="dx-live-line sub">{SLIDES.digital.line}</p>
      <p className="dx-live-note mono">LIVE WEBSITE / TAP TO EXPLORE · ESC RETURNS TO SLIDES</p>
      <div className="dx-demo-controls">
        <DemoControls />
      </div>

      <div className="dx-controls" aria-label="Sequence controls (presenter)">
        {!ctx && step < 2 && btn(step === 0 ? 'Play sequence ›' : 'Zoom into the phone ›', () => setStep(step + 1))}
        {step > 0 && btn('Replay ↺', replay, 'Replay the tap from the start')}
        {phase !== 'LIVE_DEMO' && btn('Skip to live demo ⇥', skip)}
      </div>
    </div>
  );
}
