import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { asset } from '../components/primitives';
import { useDemo, type Place } from './store';
import { MobileMap } from './MobileMap';
import { BottomSheet } from './BottomSheet';

/**
 * Rebuild of the final Figma mobile website (section 576:226), authored at the
 * iPhone 16 Pro viewport of 402 × 874 CSS px. Positions follow the Figma frames.
 */

const at = (left: number, top: number, width?: number, extra?: CSSProperties): CSSProperties => ({
  position: 'absolute',
  left,
  top,
  width,
  ...extra,
});

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Brand({ top = 58 }: { top?: number }) {
  return (
    <p className="m-eyebrow" style={{ position: 'absolute', right: 22, top }}>
      EASTLAKE SHOREWALK
    </p>
  );
}

function NavButton({ children, onClick, label }: { children: ReactNode; onClick: () => void; label?: string }) {
  return (
    <button className="m-nav" style={at(22, 49)} onClick={onClick} aria-label={label}>
      {children}
    </button>
  );
}

function Footer({ children, left = 22, top = 824 }: { children: ReactNode; left?: number; top?: number }) {
  return (
    <p className="m-eyebrow m-footer" style={at(left, top, 358)}>
      {children}
    </p>
  );
}

/* 01–02 / Intro — prototype 576:241 → 576:242 → 576:243:
   after 0.1s the fish smart-animates from x 270 to x 135 (0.9s, ease in-out) while the
   motion track stretches; fish B holds 0.55s, then the homepage dissolves in (0.25s). */
export const INTRO_MS = 100 + 900 + 550;

function Intro() {
  const [state, store] = useDemo();
  const held = state.introHold;
  useEffect(() => {
    if (held) return;
    const t = window.setTimeout(() => store.go('home'), reduced() ? 1200 : INTRO_MS);
    return () => window.clearTimeout(t);
  }, [state.introRun, held, store]);

  return (
    <div className={`m-screen m-intro ${held ? 'is-held' : ''}`} onClick={() => !held && store.go('home')} key={state.introRun}>
      <button className="sr-only" onClick={() => store.go('home')}>
        Skip intro
      </button>
      <div className="m-intro-track" />
      <img className="m-intro-fish" src={asset('mobile/fish-intro.svg')} alt="" width={132} height={75.22} />
      <p className="m-eyebrow" style={at(28, 546, 358)}>
        A LITTLE MORE OUTSIDE.
      </p>
      <h1 className="m-display" style={at(22, 580, 358, { fontSize: 40, lineHeight: '48px' })}>
        A WALK WORTH
        <br />
        LOOKING UP FOR.
      </h1>
      <Footer>A NEIGHBORHOOD WALK / SEATTLE</Footer>
    </div>
  );
}

/* 03 / Home — invitation */
function Home() {
  const [, store] = useDemo();
  return (
    <div className="m-screen">
      <div style={at(0, 0, 402, { height: 603, background: 'var(--cream)' })} />
      <NavButton onClick={store.openMenu} label="Open menu">
        Menu&nbsp;&nbsp;≡
      </NavButton>
      <Brand />
      <p className="m-eyebrow" style={at(22, 118, 358)}>
        A SELF-GUIDED WATERFRONT WALK
      </p>
      <h1 className="m-display" style={at(22, 145, 358, { fontSize: 49, lineHeight: '50px' })}>
        TAKE A WALK
        <br />
        ON THE
        <br />
        LAKE SIDE.
      </h1>
      <img className="m-hero-fish" src={asset('mobile/fish-hero.svg')} alt="Walking fish" style={at(78, 367, 245, { height: 139.61 })} />
      <button className="m-cta m-cta-primary" style={at(22, 529, 358)} onClick={() => store.go('walk')}>
        Start your walk&nbsp;&nbsp;→
      </button>
      <p className="m-display" style={at(22, 643, 358, { fontSize: 33 })}>
        LOOK AROUND.
      </p>
      <p className="m-copy" style={at(22, 699, 358)}>
        Follow the signs, notice the details, and discover Eastlake at your own pace.
      </p>
      <Footer>EASTLAKE / LAKE UNION / SEATTLE</Footer>
    </div>
  );
}

/* 04 / Menu */
function Menu() {
  const [, store] = useDemo();
  const items: [string, string, () => void][] = [
    ['01', 'Home', () => store.go('home')],
    ['02', 'The walk', () => store.go('walk')],
    ['03', 'Discover places', () => store.go('discover')],
    ['04', 'Map / optional guide', () => store.go('map')],
  ];
  return (
    <div className="m-screen">
      <NavButton onClick={store.closeMenu} label="Close menu">
        Close&nbsp;&nbsp;×
      </NavButton>
      <Brand />
      <p className="m-display" style={at(22, 130, 358, { fontSize: 45 })}>
        WHERE TO?
      </p>
      <nav style={at(22, 223, 358)}>
        {items.map(([n, label, fn]) => (
          <button key={n} className="m-menu-item" onClick={fn}>
            <span className="m-eyebrow">{n}</span>
            <span className="m-menu-label">{label}</span>
            <span className="m-menu-arrow">↗</span>
          </button>
        ))}
      </nav>
      <img src={asset('mobile/fish-menu.svg')} alt="" style={at(106, 689, 200, { height: 113.96 })} />
      <p className="m-eyebrow" style={{ position: 'absolute', top: 823, left: 0, right: 0, textAlign: 'center' }}>
        THE BEST PART OF THE WALK IS OUTSIDE.
      </p>
    </div>
  );
}

/* 05 / The walk */
function Walk() {
  const [, store] = useDemo();
  const steps: [string, string, string, ReactNode][] = [
    ['01', 'Follow the signs', 'Look for banners and wayfinding along the route.', <img src={asset('mobile/icon-pin.svg')} alt="" style={at(21, 26, 40, { height: 52.8 })} />],
    [
      '02',
      'Notice the ground',
      'Follow scattered murals and playful prompts.',
      <span style={at(9, 23, 64, { height: 54 })}>
        <img src={asset('mobile/icon-pitched-building.svg')} alt="" style={at(9, 7, 25.4, { height: 40 })} />
        <img src={asset('mobile/icon-low-building.svg')} alt="" style={at(32, 28, 21, { height: 19 })} />
      </span>,
    ],
    ['03', 'Look up', 'Pause and observe the neighborhood.', <img src={asset('mobile/icon-fish-cue.svg')} alt="" style={at(9, 36, 66, { height: 37.6 })} />],
  ];
  return (
    <div className="m-screen">
      <NavButton onClick={() => store.go('home')}>← Home</NavButton>
      <Brand />
      <p className="m-eyebrow" style={at(22, 117, 358)}>
        01 / THE EXPERIENCE
      </p>
      <h1 className="m-display" style={at(22, 139, 358, { fontSize: 49 })}>
        THE WALK.
      </h1>
      <p className="m-copy" style={at(22, 205, 358)}>
        A self-guided route along Eastlake's waterfront. Join anywhere and explore at your own pace.
      </p>
      {steps.map(([n, title, copy, icon], i) => (
        <div key={n} className="m-step" style={at(22, 294 + i * 110, 358, { height: 100 })}>
          {icon}
          <p className="m-eyebrow" style={at(88, 11)}>
            {n}
          </p>
          <p className="m-step-title" style={at(88, 26, 250)}>
            {title}
          </p>
          <p className="m-step-copy" style={at(88, 54, 248)}>
            {copy}
          </p>
        </div>
      ))}
      <button className="m-cta m-cta-primary" style={at(22, 638, 358)} onClick={() => store.go('discover')}>
        Discover places&nbsp;&nbsp;→
      </button>
      <button className="m-cta m-cta-secondary" style={at(22, 696, 358)} onClick={() => store.go('map')}>
        View route map&nbsp;&nbsp;↗
      </button>
      <p className="m-copy m-medium" style={at(22, 770, 358, { fontSize: 14 })}>
        Put your phone away when you're ready.
      </p>
      <Footer>FOLLOW THE SIGNS / LOOK UP</Footer>
    </div>
  );
}

/* 06 / Discover places */
function Discover() {
  const [, store] = useDemo();
  const card = (place: Place, top: number, eyebrow: string, name: ReactNode, teaser: string, teaserTop: number, img: string) => (
    <button className="m-place" style={at(22, top, 358, { height: 180 })} onClick={() => store.openPlace(place)}>
      <img src={asset(img)} alt="" style={at(-1, -1, 144, { height: 180, objectFit: 'cover' })} />
      <span className="m-eyebrow" style={at(157, 17, 185)}>
        {eyebrow}
      </span>
      <span className="m-place-name" style={at(157, 41, 185)}>
        {name}
      </span>
      <span className="m-place-teaser" style={at(157, teaserTop, 194)}>
        {teaser}
      </span>
      <span className="m-place-link" style={at(157, 144, 185)}>
        Read story&nbsp;&nbsp;↗
      </span>
    </button>
  );
  return (
    <div className="m-screen">
      <NavButton onClick={() => store.go('home')}>← Home</NavButton>
      <Brand />
      <p className="m-eyebrow" style={at(22, 117, 358)}>
        02 / PLACES &amp; STORIES
      </p>
      <h1 className="m-display" style={at(22, 157, 358, { fontSize: 39, lineHeight: '44px' })}>
        SMALL PLACES.
        <br />
        LOCAL STORIES.
      </h1>
      <p className="m-copy" style={at(22, 250, 358)}>
        Meet the neighborhood, one stop at a time.
      </p>
      {card('fram', 301, 'LOCAL LIFE', 'FRAM', 'A gathering place by the lake.', 77, 'photography/fram.jpg')}
      {card('lynn', 493, 'PARKS & NATURE', <>Lynn Street Park</>, 'Stories set in tile.', 103, 'photography/lynn-street-park.jpg')}
      <button className="m-cta m-cta-primary" style={at(22, 715, 358)} onClick={() => store.go('map')}>
        See the full route&nbsp;&nbsp;↗
      </button>
      <Footer>MORE PLACES TO DISCOVER / TWO DEMO STORIES</Footer>
    </div>
  );
}

/* 07–09 / Map + place sheets */
function MapScreen() {
  const [state, store] = useDemo();
  return (
    <div className="m-screen m-map-screen">
      <MobileMap
        active={state.sheet}
        onPlace={(p) => store.openPlace(p)}
        onMenu={store.openMenu}
        inert={state.sheet !== null}
      />
      <BottomSheet place={state.sheet} onClose={store.closeSheet} resetKey={state.jump} />
    </div>
  );
}

const SCREENS = {
  intro: Intro,
  home: Home,
  menu: Menu,
  walk: Walk,
  discover: Discover,
  map: MapScreen,
};

/**
 * The mobile website. `fill` makes it use the real device viewport (standalone
 * on a phone); otherwise it renders at exactly 402 × 874 and is scaled by its frame.
 */
export function MobileApp({ fill = false }: { fill?: boolean }) {
  const [state] = useDemo();
  const Screen = SCREENS[state.screen];
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [state.screen]);

  return (
    <div className={`m-app ${fill ? 'm-fill' : ''}`} data-screen={state.screen}>
      <div className="m-scroll" ref={scroller}>
        <div className="m-canvas" key={state.screen === 'map' ? 'map' : state.screen}>
          <Screen />
        </div>
      </div>
    </div>
  );
}

/** Scales the 402 × 874 app to fit its parent box exactly. */
export function ScaledApp() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 402));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="m-scaler">
      <div style={{ width: 402, height: 874, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
        <MobileApp />
      </div>
    </div>
  );
}
