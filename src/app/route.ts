import { useEffect, useState } from 'react';

export type LabTab = 'canvas' | 'prototype' | 'motion' | 'system';
export type Route =
  | { mode: 'present'; num: number }
  | { mode: 'explore'; anchor?: string }
  | { mode: 'demo' }
  | { mode: 'lab'; tab: LabTab }
  | { mode: 'print'; format: 'slides' | 'tabloid' };

const TABS: LabTab[] = ['canvas', 'prototype', 'motion', 'system'];

export function parseHash(hash = window.location.hash): Route {
  const h = hash.replace(/^#\/?/, '');
  if (h.startsWith('explore')) return { mode: 'explore', anchor: h.split('/')[1] };
  if (h.startsWith('demo')) return { mode: 'demo' };
  if (h.startsWith('lab')) {
    const t = h.split('/')[1] as LabTab;
    return { mode: 'lab', tab: TABS.includes(t) ? t : 'canvas' };
  }
  if (h.startsWith('print')) return { mode: 'print', format: h.split('/')[1] === 'tabloid' ? 'tabloid' : 'slides' };
  const n = parseInt(h.split('/')[1] ?? '', 10);
  return { mode: 'present', num: Number.isFinite(n) ? n : 1 };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const on = () => setRoute(parseHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

/** Update the chapter in the URL without piling up history entries. */
export function replaceHash(hash: string) {
  if (window.location.hash !== hash) history.replaceState(null, '', hash);
}
