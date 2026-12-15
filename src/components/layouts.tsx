import type { CSSProperties } from 'react';
import { Box, Img, T, asset } from './primitives';
import type { Inset } from '../content/slides';

/**
 * LAYOUT COMPONENTS shared by the team's chapters. Positions are Figma
 * coordinates on a 1920 × 1080 frame; copy and assets come from content/slides.ts.
 */

/** Deep-blue section cover: small label over a big title, walking fish bottom right. */
export function SectionCover({
  kicker,
  course = 'DES 467',
  label,
  title,
}: {
  kicker: string;
  course?: string;
  label: string;
  title: string | string[];
}) {
  const lines = Array.isArray(title) ? title : [title];
  const top = 980 - lines.length * 128; // bottom of the title block sits at y 980 (Figma)
  return (
    <div className="cover">
      <T role="mono" size={20} x={100} y={54} w={900} reveal={false} className="cover-meta">
        {kicker}
      </T>
      <T role="mono" size={20} x={1820} y={54} w={300} right reveal={false} className="cover-meta hide-narrow">
        {course}
      </T>
      <T role="sub" size={36} x={100} y={top - 66} w={1200} className="cover-label">
        {label}
      </T>
      <T role="display" size={124} x={100} y={top} w={1500} delay={80} className="cover-title" as="h1">
        {lines.map((l, i) => (
          <span key={i}>
            {l}
            {i < lines.length - 1 && <br />}
          </span>
        ))}
      </T>
      <Img src={asset('illustrations/walking-fish.svg')} alt="" x={1620} y={879} w={200.06} h={114} fit="fill" className="fish-walk-in" delay={250} />
    </div>
  );
}

/**
 * Touchpoint cover, new Figma format (822:1868): section label top left,
 * "EASTLAKE UNCOVERED" top right, a light subtitle over one big title. No fish.
 */
export function TouchpointCover({ meta, subtitle, title }: { meta: string; subtitle: string; title: string }) {
  return (
    <div className="cover">
      <T role="mono" size={18} x={56} y={49} w={600} reveal={false} className="cover-meta">
        {meta}
      </T>
      <T role="mono" size={18} x={1866} y={49} w={400} right reveal={false} className="cover-meta hide-narrow">
        EASTLAKE UNCOVERED
      </T>
      <T role="sub" size={48} x={100} y={790} w={1500} className="cover-subtitle">
        {subtitle}
      </T>
      <T role="display" size={128} x={100} y={870} w={1700} delay={80} className="cover-title" as="h1">
        {title}
      </T>
    </div>
  );
}

/** One map inset from the team's route map, with its stop name and the small fish. */
export function InsetMap({ inset, delay = 300 }: { inset: Inset; delay?: number }) {
  return (
    <>
      <Img src={asset(inset.src)} alt={`Route map inset${inset.label ? `: ${inset.label}` : ''}`} x={inset.x} y={inset.y} w={456} h={459} fit="fill" delay={delay} className="inset" />
      {inset.label && inset.labelAt && (
        <T role="mono" size={18} x={inset.labelAt[0]} y={inset.labelAt[1]} w={154} delay={delay + 120} className="inset-label">
          {inset.label}
        </T>
      )}
      {inset.fishAt && (
        <Img src={asset('illustrations/fish-small.svg')} alt="" x={inset.fishAt[0]} y={inset.fishAt[1]} w={96.08} h={58.6} fit="fill" delay={delay + 160} className="hide-narrow" />
      )}
    </>
  );
}

/** Full-bleed environmental mockup (no slide chrome), with optional map insets. */
export function EnvMockup({ photo, alt, position, insets = [] }: { photo: string; alt: string; position?: string; insets?: Inset[] }) {
  return (
    <>
      <Img src={asset(photo)} alt={alt} x={0} y={0} w={1920} h={1080} position={position} className="full-bleed" />
      {insets.map((inset, i) => (
        <InsetMap key={i} inset={inset} delay={350 + i * 120} />
      ))}
    </>
  );
}

/** Brand colour square. */
export function Swatch({ color, x, y, size = 109.75, delay = 0 }: { color: string; x: number; y: number; size?: number; delay?: number }) {
  return <Box x={x} y={y} w={size} h={size} delay={delay} className={`swatch-fill reveal-fade ${color === 'cream' ? 'swatch-light' : ''}`} style={{ background: `var(--${color})` } as CSSProperties} />;
}
