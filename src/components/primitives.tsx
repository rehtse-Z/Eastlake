import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useChapterCount } from '../app/chapterContext';

/** Public asset URL that works with a relative Vite base. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

type Geo = { x: number; y: number; w: number; h?: number };

function geo({ x, y, w, h }: Geo, extra?: CSSProperties): CSSProperties {
  const s: Record<string, string | number> = { '--x': x, '--y': y, '--w': w };
  if (h !== undefined) {
    s['--h'] = h;
    s['--ar'] = `${w} / ${h}`;
  }
  return { ...(s as CSSProperties), ...extra };
}

type BoxProps = Geo & {
  className?: string;
  children?: ReactNode;
  delay?: number;
  style?: CSSProperties;
  as?: ElementType;
  right?: boolean;
};

/** Absolutely positioned element in Figma frame coordinates (1920 × 1080). */
export function Box({ className = '', children, delay, style, as: Tag = 'div', right, ...g }: BoxProps) {
  const s = geo(g, style);
  if (delay !== undefined) (s as Record<string, number>)['--d'] = delay;
  return (
    <Tag className={`abs ${right ? 'right' : ''} ${className}`} style={s}>
      {children}
    </Tag>
  );
}

type TextRole = 'display' | 'sub' | 'body' | 'mono';

type TProps = Geo & {
  role: TextRole;
  size: number;
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  right?: boolean;
  reveal?: boolean;
};

/** Text at a Figma position and size. Display headlines use 110% leading. */
export function T({ role, size, children, className = '', delay, as, right, reveal = true, ...g }: TProps) {
  const Tag = as ?? (role === 'display' ? 'h2' : 'p');
  return (
    <Box
      {...g}
      as={Tag}
      right={right}
      delay={delay}
      className={`t ${role} ${reveal ? 'reveal' : ''} ${className}`}
      style={{ '--fs': size } as CSSProperties}
    >
      {children}
    </Box>
  );
}

export function Rule({ x, y, w, delay = 0 }: { x: number; y: number; w: number; delay?: number }) {
  return <div className="rule reveal" style={{ ...geo({ x, y, w }), '--d': delay } as CSSProperties} />;
}

type ImgProps = Geo & {
  h: number;
  src: string;
  alt: string;
  className?: string;
  fit?: 'cover' | 'contain' | 'fill';
  position?: string;
  delay?: number;
};

export function Img({ src, alt, className = '', fit = 'cover', position, delay, ...g }: ImgProps) {
  const cls = fit === 'contain' ? 'media contain' : fit === 'fill' ? 'fit' : 'media';
  return (
    <Box {...g} delay={delay} className={`${cls} reveal-fade ${className}`}>
      <img src={src} alt={alt} style={position ? { objectPosition: position } : undefined} draggable={false} />
    </Box>
  );
}

/** Running header shared by every chapter: label, page number, thin blue rule. */
export function ChapterHeader({ label, light }: { label: string; light?: boolean }) {
  const count = useChapterCount();
  return (
    <>
      <T role="mono" size={20} x={100} y={54} w={1500} reveal={false} className={light ? 'on-image' : ''} as="p">
        EASTLAKE SHOREWALK / {label}
      </T>
      <T role="mono" size={20} x={1820} y={54} w={220} right reveal={false} className={`hide-narrow ${light ? 'on-image' : ''}`} as="p">
        {count}
      </T>
      <div className="rule" style={geo({ x: 100, y: 98, w: 1720 })} />
    </>
  );
}

/** A clearly labelled, replaceable placeholder. Never presented as final work. */
export function Placeholder({ x, y, w, h, title, file, children }: Geo & { h: number; title: string; file: string; children?: ReactNode }) {
  return (
    <Box x={x} y={y} w={w} h={h} className="placeholder reveal-fade">
      <div className="placeholder-tag">
        <span>PLACEHOLDER / MOCKUP NOT YET IN FIGMA</span>
        <span>{title}</span>
        <span className="placeholder-file">Replace: public/assets/{file}</span>
      </div>
      {children}
    </Box>
  );
}
