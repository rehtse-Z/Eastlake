import { Fragment } from 'react';
import { ChapterHeader, Img, T, asset } from '../components/primitives';
import { Swatch } from '../components/layouts';
import { SLIDES } from '../content/slides';

/* VISUAL IDENTITY — Cat. Figma 825:276, 825:324, 965:815, 825:295, 858:341. */

export function Moodboard() {
  const c = SLIDES.moodboard;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="display" size={96} x={100} y={150} w={1200} as="h2">
        {c.title}
      </T>
      <T role="sub" size={36} x={100} y={276} w={1200} delay={100}>
        {c.keywords}
      </T>
      {c.swatches.map((col, i) => (
        <Swatch key={col} color={col} x={1351 + i * 117.25} y={168} delay={150 + i * 60} />
      ))}
      {c.images.map((im, i) => (
        <Img key={im.src} src={asset(im.src)} alt={`Moodboard reference ${i + 1}`} x={im.x} y={437} w={im.w} h={643} fit="fill" delay={200 + i * 70} />
      ))}
    </>
  );
}

export function Inspiration() {
  const c = SLIDES.inspiration;
  return (
    <>
      <ChapterHeader label={c.label} />
      <Img src={asset(c.photo)} alt={c.photoAlt} x={373} y={100} w={1174} h={881} />
    </>
  );
}

/** Visual elements (965:815): Cat's illustration set on deep blue, each with its name. */
export function VisualElements() {
  const c = SLIDES.visualElements;
  return (
    <div className="ve">
      <ChapterHeader label={c.label} light />
      {c.items.map((it, i) => (
        <Fragment key={it.src}>
          <Img src={asset(it.src)} alt={it.label} x={it.x} y={it.y} w={it.w} h={it.h} fit="fill" delay={80 + i * 60} className="ve-art" />
          <T role="mono" size={22} x={it.cx - 200} y={it.ly} w={400} delay={160 + i * 60} className="ve-label">
            {it.label}
          </T>
        </Fragment>
      ))}
    </div>
  );
}

export function TypeSystem() {
  const c = SLIDES.type;
  const [h, s, b] = c.rows;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="mono" size={22} x={100} y={330} w={240}>
        {h.role}
      </T>
      <T role="display" size={110} x={371} y={290} w={1460} delay={60} as="p">
        {h.sample}
      </T>
      <T role="mono" size={22} x={100} y={486} w={240} delay={120}>
        {s.role}
      </T>
      <T role="sub" size={60} x={371} y={470} w={1460} delay={140}>
        {s.sample}
      </T>
      <T role="mono" size={22} x={100} y={606} w={240} delay={180}>
        {b.role}
      </T>
      <T role="body" size={40} x={371} y={592} w={800} delay={200}>
        {b.sample}
      </T>
    </>
  );
}

export function Touchpoints() {
  const c = SLIDES.touchpoints;
  return (
    <>
      <ChapterHeader label={c.label} />
      <T role="display" size={80} x={100} y={168} w={1200} as="h2">
        {c.title}
      </T>
      {c.items.map((it, i) => (
        <T key={it} role="sub" size={56} x={100} y={300 + i * 100} w={1200} delay={120 + i * 90}>
          {it}
        </T>
      ))}
    </>
  );
}
