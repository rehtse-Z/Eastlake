import { useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from '../content/chapters';
import { ChapterFrame } from '../app/ChapterFrame';
import { DemoContext, DemoStore } from '../mobile/store';
import { asset } from '../components/primitives';

/**
 * DESIGN SYSTEM LAB — live tokens. Edits set CSS variables on <html> for this
 * tab only and are cleared when you leave the lab, so the presentation always
 * uses src/styles/tokens.css. "Copy CSS" gives the values to paste there.
 * (DialKit is not installed; this is the lightweight panel the brief allows.)
 */
type Tok = { name: string; label: string; kind: 'color' | 'number'; def: string; min?: number; max?: number; step?: number; unit?: string };

const TOKENS: Tok[] = [
  { name: '--blue', label: 'Deep blue', kind: 'color', def: '#103a93' },
  { name: '--cyan', label: 'Cyan', kind: 'color', def: '#4bd3e6' },
  { name: '--orange', label: 'Orange', kind: 'color', def: '#f05439' },
  { name: '--cream', label: 'Cream', kind: 'color', def: '#fffaed' },
  { name: '--white', label: 'White', kind: 'color', def: '#ffffff' },
  { name: '--lh-display', label: 'Headline line height', kind: 'number', def: '1.1', min: 0.9, max: 1.4, step: 0.01 },
  { name: '--rule', label: 'Divider weight', kind: 'number', def: '1', min: 0.5, max: 4, step: 0.5, unit: 'px' },
  { name: '--t-fast', label: 'Motion fast', kind: 'number', def: '200', min: 0, max: 1000, step: 10, unit: 'ms' },
  { name: '--t-med', label: 'Motion medium', kind: 'number', def: '320', min: 0, max: 1000, step: 10, unit: 'ms' },
  { name: '--t-slow', label: 'Motion slow', kind: 'number', def: '500', min: 0, max: 1500, step: 10, unit: 'ms' },
];

const SPACING = [8, 16, 24, 40, 64, 100, 160];
const ART = ['walking-fish.svg', 'fish-small.svg', 'fish-closing.svg', 'mascot-identity.svg', 'modular-mask.svg', 'water-motif.svg', 'wave.svg'];

export function SystemLab() {
  const [vals, setVals] = useState<Record<string, string>>(() => Object.fromEntries(TOKENS.map((t) => [t.name, t.def])));
  const [grid, setGrid] = useState(true);
  const [slideNum, setSlideNum] = useState(3);
  const store = useMemo(() => new DemoStore('home'), []);
  const chapter = CHAPTERS.find((c) => c.num === slideNum) ?? CHAPTERS[0];

  useEffect(() => {
    const root = document.documentElement.style;
    TOKENS.forEach((t) => root.setProperty(t.name, vals[t.name] + (t.unit ?? '')));
  }, [vals]);
  // Leaving the lab restores the shipped tokens.
  useEffect(() => () => TOKENS.forEach((t) => document.documentElement.style.removeProperty(t.name)), []);

  const changed = TOKENS.filter((t) => vals[t.name] !== t.def);
  const css = changed.length ? `:root {\n${changed.map((t) => `  ${t.name}: ${vals[t.name]}${t.unit ?? ''};`).join('\n')}\n}` : '/* no changes from tokens.css */';

  return (
    <div className="sys">
      <aside className="lab-panel sys-panel">
        <h3>Tokens (live)</h3>
        {TOKENS.map((t) => (
          <label key={t.name} className="lab-range">
            <span>{t.label}</span>
            {t.kind === 'color' ? (
              <input type="color" value={vals[t.name]} onChange={(e) => setVals({ ...vals, [t.name]: e.target.value })} />
            ) : (
              <input type="range" min={t.min} max={t.max} step={t.step} value={vals[t.name]} onChange={(e) => setVals({ ...vals, [t.name]: e.target.value })} />
            )}
            <output>
              {vals[t.name]}
              {t.unit}
            </output>
          </label>
        ))}
        <div className="lab-buttons">
          <button onClick={() => setVals(Object.fromEntries(TOKENS.map((t) => [t.name, t.def])))}>Reset</button>
          <button onClick={() => navigator.clipboard?.writeText(css)}>Copy CSS</button>
        </div>
        <pre className="lab-code">{css}</pre>
        <p className="lab-note">Tab-only preview. Paste into src/styles/tokens.css to keep.</p>
      </aside>

      <div className="sys-body">
        <section>
          <h4>Colour</h4>
          <div className="sys-swatches">
            {TOKENS.filter((t) => t.kind === 'color').map((t) => (
              <figure key={t.name}>
                <i style={{ background: `var(${t.name})` }} />
                <figcaption>
                  {t.label}
                  <br />
                  {vals[t.name].toUpperCase()}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <h4>Type</h4>
          <div className="sys-type">
            <p className="display" style={{ fontSize: 72 }}>
              LOOK UP,
              <br />
              NOT DOWN.
            </p>
            <span>Display · PP Monument Wide Black → Geist 900 · line height var(--lh-display)</span>
            <p className="sub" style={{ fontSize: 32 }}>
              Modular | Geometric | Vibrant | Playful
            </p>
            <span>Sub · Field Gothic No.53 Medium → Geist 500 · 120%</span>
            <p className="body" style={{ fontSize: 22 }}>
              Body copy is set in Field Gothic No.52 Compact, with Geist as the documented fallback.
            </p>
            <span>Body · Field Gothic No.52 → Geist 400 · 122%</span>
            <p className="mono" style={{ fontSize: 14 }}>
              EASTLAKE SHOREWALK / LABEL
            </p>
            <span>Label · Geist Mono Light · uppercase</span>
          </div>
        </section>

        <section>
          <h4>
            Grid on a real slide{' '}
            <select value={slideNum} onChange={(e) => setSlideNum(+e.target.value)}>
              {CHAPTERS.map((c) => (
                <option key={c.num} value={c.num}>
                  {c.num} · {c.title}
                </option>
              ))}
            </select>{' '}
            <label>
              <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} /> 12-col overlay
            </label>
          </h4>
          <div className={`sys-slide ${grid ? 'has-grid' : ''}`}>
            <DemoContext.Provider value={store}>
              <ChapterFrame chapter={chapter} inert />
            </DemoContext.Provider>
            {grid && (
              <div className="sys-grid" aria-hidden>
                {Array.from({ length: 12 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            )}
          </div>
          <p className="lab-note">Margins 100 · gutters 24 · header rule at y 98 · titles at y 168 (Figma px on 1920).</p>
        </section>

        <section>
          <h4>Spacing (px on 1920)</h4>
          <div className="sys-spacing">
            {SPACING.map((s) => (
              <figure key={s}>
                <i style={{ width: s / 2, height: s / 2 }} />
                <figcaption>{s}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <h4>Fish, modular shapes and motifs (team artwork, public/assets/illustrations)</h4>
          <div className="sys-art">
            {ART.map((a) => (
              <figure key={a}>
                <img src={asset(`illustrations/${a}`)} alt={a} />
                <figcaption>{a}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <h4>Buttons and controls</h4>
          <div className="lab-buttons">
            <button>Default</button>
            <button className="is-current">Current</button>
            <button disabled>Disabled</button>
          </div>
        </section>
      </div>
    </div>
  );
}
