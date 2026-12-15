import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import routeRaw from '../data/route-trace.svg?raw';
import { MOCKUPS, type MockupKey } from '../content/mockups';
import { Device, DemoControls } from '../mobile/Device';
import { useDemo } from '../mobile/store';
import { Box, Placeholder, asset } from './primitives';

/** Scales a fixed-size child (authored in px) to fit its parent's width. */
export function Scaled({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} style={{ position: 'relative', width: '100%', aspectRatio: `${w} / ${h}`, overflow: 'hidden' }}>
      <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: '0 0', visibility: k ? 'visible' : 'hidden' }}>
        {children}
      </div>
    </div>
  );
}

/**
 * The team's modular symbol (Figma 761:1232): eight round-topped bars,
 * alternating cyan / cream, clipped to a 220 × 220 square. Rebuilt in CSS from
 * the exact Figma geometry because the export came out unmasked.
 */
const BARS: [number, number, 'cyan' | 'cream'][] = [
  [0, 0, 'cyan'],
  [0, 57.59, 'cream'],
  [0, 114.72, 'cyan'],
  [0, 173.21, 'cream'],
  [109.775, 0, 'cyan'],
  [109.775, 57.59, 'cream'],
  [109.775, 114.72, 'cyan'],
  [109.775, 173.21, 'cream'],
];

export function ModularSymbol({ x, y, size, delay = 0, className = '' }: { x: number; y: number; size: number; delay?: number; className?: string }) {
  const k = size / 220;
  return (
    <Box x={x} y={y} w={size} h={size} delay={delay} className={`modular ${className}`}>
      {BARS.map(([l, t, c], i) => (
        <span
          key={i}
          className="modular-bar"
          style={
            {
              left: `${(l / 220) * 100}%`,
              top: `${(t / 220) * 100}%`,
              width: `${(109.775 / 220) * 100}%`,
              height: `${(154.315 / 220) * 100}%`,
              borderRadius: `calc(${89.98 * k} * var(--u)) calc(${89.98 * k} * var(--u)) 0 0`,
              background: `var(--${c})`,
              '--i': i,
            } as CSSProperties
          }
        />
      ))}
    </Box>
  );
}

/** Proposed route trace (Figma 761:… "Existing route trace"), drawn on as the chapter opens. */
const routeD = /\sd="([^"]+)"/.exec(routeRaw)?.[1] ?? '';

export function RouteTrace({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  // Figma frame 303.7 × 856 with stroke overflow inset −0.46% / −1.31%
  return (
    <Box x={x} y={y} w={w} h={h} className="hide-narrow" style={{ overflow: 'visible' }}>
      <svg
        viewBox="0 0 311.625 863.93"
        preserveAspectRatio="none"
        style={{ position: 'absolute', left: '-1.31%', top: '-0.46%', width: '102.62%', height: '100.92%', overflow: 'visible' }}
        aria-hidden
      >
        <path className="route-draw" d={routeD} pathLength={1} stroke="#ED5648" strokeWidth={7.93} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </Box>
  );
}

/**
 * A mockup slot: shows the final image once it is registered in
 * src/content/mockups.ts, otherwise a clearly labelled placeholder.
 */
export function MockupSlot({ id, x, y, w, h, title, alt }: { id: MockupKey; x: number; y: number; w: number; h: number; title: string; alt: string }) {
  const file = MOCKUPS[id].file;
  if (file) {
    return (
      <Box x={x} y={y} w={w} h={h} className="media reveal-fade">
        <img src={asset(`mockups/${file}`)} alt={alt} />
      </Box>
    );
  }
  return <Placeholder x={x} y={y} w={w} h={h} title={title} file={`mockups/${MOCKUPS[id].suggested}`} />;
}

/* ------------------------------------------------------------------------ */
/* Live phone for chapters 16–19                                             */
/* ------------------------------------------------------------------------ */

const JOURNEY = ['See a sign', 'Open the website', 'Discover a place', 'Look up again'];

export function PhoneStage({ flow, extra }: { flow: string; extra?: ReactNode }) {
  const [state] = useDemo();
  // 01 the sign is the physical entry point; the phone covers 02–04.
  const current = state.sheet === 'lynn' ? 3 : state.screen === 'discover' || state.screen === 'map' ? 2 : 1;
  return (
    <>
      <Box x={1150} y={124} w={429} h={900} className="demo-phone reveal-fade" delay={80}>
        <Device />
      </Box>
      <Box x={1640} y={124} w={200} className="journey reveal" delay={160} as="ol" aria-label="One continuous journey">
        <li className="journey-head">THE JOURNEY</li>
        {JOURNEY.map((label, i) => (
          <li key={label} className={i === current ? 'is-on' : i < current ? 'is-past' : ''}>
            <span>0{i + 1}</span>
            {label}
          </li>
        ))}
      </Box>
      {extra}
      <Box x={1640} y={836} w={200} className="demo-rail hide-narrow">
        <p className="demo-rail-label">PRESENTER / DEMO</p>
        <DemoControls />
      </Box>
      <Box x={80} y={990} w={1000} className="t mono hide-narrow" style={{ '--fs': 20 } as CSSProperties}>
        {flow}
      </Box>
    </>
  );
}
