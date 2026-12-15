import { createContext, useContext, useSyncExternalStore } from 'react';

/**
 * State of the rebuilt Eastlake Shorewalk mobile website.
 * Flow mirrors the Figma prototype (section 576:226):
 *   intro → home → (menu) → walk → discover → map → FRAM / Lynn sheet
 */
export type Screen = 'intro' | 'home' | 'menu' | 'walk' | 'discover' | 'map';
export type Place = 'fram' | 'lynn';

export type DemoState = {
  screen: Screen;
  /** Screen to return to when the menu is closed ("Close ×" = go back). */
  back: Screen;
  sheet: Place | null;
  /** Bumped to restart the intro animation. */
  introRun: number;
  /** Intro frozen on its first frame (fish A) — used by the physical-to-digital sequence. */
  introHold: boolean;
  /** Bumped whenever the presenter jumps, so scroll positions reset. */
  jump: number;
};

/** Order along the walkthrough — used to sync the demo to chapters. */
export const progress = (s: DemoState): number => {
  if (s.screen === 'intro') return 0;
  if (s.screen === 'home' || s.screen === 'menu') return 1;
  if (s.screen === 'walk' || s.screen === 'discover') return 2;
  if (s.sheet === 'lynn') return 4;
  return 3;
};

const initial = (screen: Screen = 'intro'): DemoState => ({
  screen,
  back: 'home',
  sheet: null,
  introRun: 0,
  introHold: false,
  jump: 0,
});

export class DemoStore {
  private state: DemoState;
  private listeners = new Set<() => void>();

  constructor(start: Screen = 'intro', sheet: Place | null = null) {
    this.state = { ...initial(start), sheet };
  }

  get = () => this.state;

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  private set(patch: Partial<DemoState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l());
  }

  /* In-app navigation (what a visitor can do) */
  go = (screen: Screen) => this.set({ screen, sheet: null, introHold: false });
  openMenu = () => this.set({ back: this.state.screen, screen: 'menu', sheet: null });
  closeMenu = () => this.set({ screen: this.state.back, sheet: null });
  openPlace = (place: Place) => this.set({ screen: 'map', sheet: place });
  closeSheet = () => this.set({ sheet: null });

  /* Presenter jumps (outside the phone UI) */
  reset = () => this.set({ ...initial('home'), introRun: this.state.introRun, jump: this.state.jump + 1 });
  replayIntro = () =>
    this.set({ screen: 'intro', sheet: null, introHold: false, introRun: this.state.introRun + 1, jump: this.state.jump + 1 });
  /** Show the loading screen frozen on its first frame (the phone has just tapped the sign). */
  holdIntro = () =>
    this.set({ screen: 'intro', sheet: null, introHold: true, introRun: this.state.introRun + 1, jump: this.state.jump + 1 });
  /** Let the held loading screen play: fish walks, then the homepage opens. */
  releaseIntro = () => {
    if (this.state.screen === 'intro' && this.state.introHold) this.set({ introHold: false });
  };
  showMap = () => this.set({ screen: 'map', sheet: null, introHold: false, jump: this.state.jump + 1 });
  showPlace = (place: Place) => this.set({ screen: 'map', sheet: place, introHold: false, jump: this.state.jump + 1 });
  showScreen = (screen: Screen) => this.set({ screen, sheet: null, introHold: false, jump: this.state.jump + 1 });
}

export const DemoContext = createContext<DemoStore | null>(null);

export function useDemoStore(): DemoStore {
  const store = useContext(DemoContext);
  if (!store) throw new Error('DemoContext missing');
  return store;
}

export function useDemo(): [DemoState, DemoStore] {
  const store = useDemoStore();
  const state = useSyncExternalStore(store.subscribe, store.get, store.get);
  return [state, store];
}
