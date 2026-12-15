import { useMemo } from 'react';
import { Device, DemoControls } from '../mobile/Device';
import { DemoContext, DemoStore, useDemo, type Place, type Screen } from '../mobile/store';

/**
 * PROTOTYPE LAB — the real mobile website (src/mobile) in an iPhone 16 Pro
 * viewport (402 × 874 pt), with direct access to every screen and the sheets.
 * The same component runs in chapter 23 and in #/demo.
 */
const SCREENS: { id: Screen; label: string; sheet?: Place }[] = [
  { id: 'intro', label: 'Loading' },
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'walk', label: 'The walk' },
  { id: 'discover', label: 'Discover' },
  { id: 'map', label: 'Map' },
  { id: 'map', label: 'FRAM', sheet: 'fram' },
  { id: 'map', label: 'Lynn St', sheet: 'lynn' },
];

function State() {
  const [s] = useDemo();
  return (
    <dl className="lab-state">
      <dt>screen</dt>
      <dd>{s.screen}</dd>
      <dt>sheet</dt>
      <dd>{s.sheet ?? '—'}</dd>
      <dt>intro</dt>
      <dd>{s.introHold ? 'held on first frame' : `run ${s.introRun}`}</dd>
    </dl>
  );
}

function Jumps() {
  const [s, store] = useDemo();
  return (
    <div className="lab-buttons">
      {SCREENS.map((x) => {
        const on = s.screen === x.id && (s.sheet ?? undefined) === x.sheet;
        const go = () => (x.sheet ? store.showPlace(x.sheet) : x.id === 'intro' ? store.replayIntro() : store.showScreen(x.id));
        return (
          <button key={x.label} className={on ? 'is-current' : ''} onClick={go}>
            {x.label}
          </button>
        );
      })}
      <button onClick={store.holdIntro}>Hold loading frame</button>
      <button onClick={store.releaseIntro}>Release</button>
    </div>
  );
}

/** A small, independent phone parked on one screen. */
function Thumb({ screen, sheet, label }: { screen: Screen; sheet?: Place; label: string }) {
  const store = useMemo(() => new DemoStore(screen, sheet ?? null), [screen, sheet]);
  return (
    <figure className="proto-thumb">
      <DemoContext.Provider value={store}>
        <Device label={`${label} (lab thumbnail)`} />
      </DemoContext.Provider>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export function PrototypeLab() {
  const store = useMemo(() => new DemoStore('home'), []);
  return (
    <div className="proto">
      <DemoContext.Provider value={store}>
        <div className="proto-main">
          <div className="proto-device">
            <Device />
          </div>
          <aside className="lab-panel">
            <h3>iPhone 16 Pro · 402 × 874</h3>
            <State />
            <h4>Jump to</h4>
            <Jumps />
            <h4>Presenter controls (as used in the deck)</h4>
            <DemoControls />
            <p className="lab-note">
              Interact with the phone directly: menu, map pins, FRAM and Lynn sheets (2/3 height, scroll inside, tap outside to close).
            </p>
          </aside>
        </div>
      </DemoContext.Provider>
      <h4 className="proto-all">All screens</h4>
      <div className="proto-grid">
        {SCREENS.filter((x) => x.id !== 'intro').map((x) => (
          <Thumb key={x.label} screen={x.id} sheet={x.sheet} label={x.label} />
        ))}
      </div>
    </div>
  );
}
