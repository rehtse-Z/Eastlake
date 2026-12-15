import { ScaledApp } from './MobileApp';
import { useDemo } from './store';

/**
 * iPhone 16 Pro sized viewport (402 × 874 pt). The bezel is a thin neutral
 * frame so the phone reads as a device without competing with the UI.
 * Keyboard events inside it never reach the presentation (see usePresenterKeys).
 */
export function Device({ label = 'Live mobile website demo' }: { label?: string }) {
  return (
    <div className="device" data-demo-scope aria-label={label} role="region">
      <div className="device-screen">
        <ScaledApp />
        <div className="device-island" aria-hidden />
      </div>
    </div>
  );
}

/** Presenter-only jumps. Sit outside the phone UI; discreet until hovered. */
export function DemoControls() {
  const [state, store] = useDemo();
  const btn = (label: string, fn: () => void, current = false) => (
    <button className={current ? 'is-current' : ''} onClick={fn}>
      {label}
    </button>
  );
  return (
    <div className="demo-controls" data-demo-scope aria-label="Demo controls (presenter)">
      {btn('Reset', store.reset)}
      {btn('Replay intro', store.replayIntro, state.screen === 'intro')}
      {btn('The walk', () => store.showScreen('walk'), state.screen === 'walk')}
      {btn('Open map', store.showMap, state.screen === 'map' && !state.sheet)}
      {btn('Show FRAM', () => store.showPlace('fram'), state.sheet === 'fram')}
      {btn('Show Lynn', () => store.showPlace('lynn'), state.sheet === 'lynn')}
    </div>
  );
}
