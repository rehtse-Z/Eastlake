import type { CSSProperties } from 'react';
import { asset } from '../components/primitives';
import type { Place } from './store';

/**
 * Eastlake / simplified 7-block map (Figma 693:256), assembled from the
 * original exported vector layers at their original positions.
 * Schematic only: no GPS, no live location, no third-party map service.
 */

type Layer = { src: string; x: number; y: number; w: number; h: number; inset?: [number, number, number, number] };

// inset = [top, right, bottom, left] in % (Figma stroke overflow), applied around the box
const LAYERS: Layer[] = [
  { src: 'land-outline', x: 18, y: 97, w: 562, h: 846 },
  { src: 'block-01', x: 129, y: 113, w: 176, h: 290 },
  { src: 'block-02', x: 169, y: 236, w: 90, h: 167 },
  { src: 'block-03', x: 90, y: 410, w: 151, h: 107 },
  { src: 'block-04', x: 54, y: 524, w: 184, h: 129 },
  { src: 'block-05', x: 55, y: 665, w: 183, h: 81 },
  { src: 'block-06', x: 56, y: 754, w: 182, h: 59 },
  { src: 'block-07', x: 54, y: 822, w: 181, h: 94 },
  { src: 'main-road', x: 246, y: -8, w: 50, h: 957, inset: [0, -15, -0.12, -14.81] },
  { src: 'route', x: 52, y: 74, w: 328, h: 814, inset: [-0.26, -0.16, 0, -0.66] },
];

// Route stops (cream circles) — FRAM is drawn separately as the orange active stop.
const STOPS: { src: string; x: number; y: number; s: number; inset: number }[] = [
  { src: 'stop-27', x: 157, y: 879, s: 27, inset: -4.47 },
  { src: 'stop-27', x: 39, y: 547, s: 27, inset: -4.47 },
  { src: 'stop-28', x: 60, y: 493, s: 28, inset: -4.31 },
  { src: 'stop-27', x: 108, y: 372, s: 27, inset: -4.47 },
  { src: 'stop-28', x: 169, y: 293, s: 28, inset: -4.31 },
  { src: 'stop-29', x: 189, y: 279, s: 29, inset: -4.16 },
  { src: 'stop-27', x: 233, y: 146, s: 27, inset: -4.47 },
  { src: 'stop-27x28', x: 284, y: 79, s: 27, inset: -4.4 },
  { src: 'stop-28', x: 365, y: 57, s: 28, inset: -4.31 },
];

const box = (x: number, y: number, w: number, h: number): CSSProperties => ({ position: 'absolute', left: x, top: y, width: w, height: h });

function Vector({ src, x, y, w, h, inset }: Layer) {
  const imgStyle: CSSProperties = inset
    ? {
        position: 'absolute',
        top: `${inset[0]}%`,
        left: `${inset[3]}%`,
        width: `${100 - inset[1] - inset[3]}%`,
        height: `${100 - inset[0] - inset[2]}%`,
      }
    : { width: '100%', height: '100%' };
  return (
    <div style={box(x, y, w, h)} aria-hidden>
      <img src={asset(`maps/mobile/${src}.svg`)} alt="" style={imgStyle} draggable={false} />
    </div>
  );
}

export function MobileMap({
  active,
  onPlace,
  onMenu,
  inert,
}: {
  active: Place | null;
  onPlace: (p: Place) => void;
  onMenu: () => void;
  inert?: boolean;
}) {
  return (
    <div className="m-map" aria-label="Schematic route map of the Eastlake Shorewalk" role="group" {...(inert ? { inert: true } : {})}>
      {LAYERS.map((l) => (
        <Vector key={l.src} {...l} />
      ))}
      {STOPS.map((s, i) => (
        <Vector key={i} src={s.src} x={s.x} y={s.y} w={s.s} h={s.s} inset={[s.inset, s.inset, s.inset, s.inset]} />
      ))}

      {/* Lynn Street Park — parks & nature marker */}
      <button
        className={`m-map-lynn-marker ${active === 'lynn' ? 'is-active' : ''}`}
        style={box(39, 652, 27, 28)}
        onClick={() => onPlace('lynn')}
        aria-label="Lynn Street Park marker"
      />
      {/* FRAM — active orange stop */}
      <button
        className={`m-map-fram-marker ${active === 'fram' ? 'is-active' : ''}`}
        style={box(195, 220, 26, 26)}
        onClick={() => onPlace('fram')}
        aria-label="FRAM marker"
      >
        <img src={asset('maps/mobile/stop-fram.svg')} alt="" style={{ position: 'absolute', left: '-5.56%', top: '-5.56%', width: '111.12%', height: '111.12%' }} />
      </button>

      <button className="m-map-label" style={box(237, 196, 104, 46)} onClick={() => onPlace('fram')}>
        <span className="m-map-label-name">FRAM</span>
        <span className="m-map-label-arrow" style={{ left: 55 }}>
          ↗
        </span>
        <span className="m-map-label-intro">Coffee &amp; local life</span>
      </button>
      <button className="m-map-label" style={box(76, 625, 146, 46)} onClick={() => onPlace('lynn')}>
        <span className="m-map-label-name">Lynn Street Park</span>
        <span className="m-map-label-arrow" style={{ left: 128 }}>
          ↗
        </span>
        <span className="m-map-label-intro">Waterfront &amp; mosaic art</span>
      </button>

      <button className="m-map-menu" style={box(10, 12, 52, 48)} onClick={onMenu} aria-label="Open menu">
        <img src={asset('maps/mobile/menu-icon.svg')} alt="" style={{ position: 'absolute', left: 14, top: 13, width: 23, height: 17 }} />
      </button>
    </div>
  );
}
