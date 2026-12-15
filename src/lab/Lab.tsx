import { useEffect } from 'react';
import type { LabTab } from '../app/route';
import { Canvas } from './Canvas';
import { MotionLab } from './MotionLab';
import { PrototypeLab } from './PrototypeLab';
import { SystemLab } from './SystemLab';

/**
 * DESIGN LAB — #/lab/{canvas|prototype|motion|system}.
 * Development environment only: nothing here is reachable from Presentation mode
 * or printed. Every view renders the real chapter / sequence / mobile components.
 */
const TABS: { id: LabTab; label: string }[] = [
  { id: 'canvas', label: 'Slide canvas' },
  { id: 'prototype', label: 'Prototype' },
  { id: 'motion', label: 'Motion' },
  { id: 'system', label: 'Design system' },
];

export function Lab({ tab }: { tab: LabTab }) {
  useEffect(() => {
    document.title = `Lab · ${TABS.find((t) => t.id === tab)?.label} — Eastlake Shorewalk`;
  }, [tab]);
  return (
    <div className="lab">
      <header className="lab-bar">
        <span className="lab-brand">EASTLAKE SHOREWALK / DESIGN LAB</span>
        <nav>
          {TABS.map((t) => (
            <a key={t.id} href={`#/lab/${t.id}`} className={t.id === tab ? 'is-current' : ''}>
              {t.label}
            </a>
          ))}
        </nav>
        <nav className="lab-out">
          <a href="#/present/1">Present ▶</a>
          <a href="#/explore">Explore</a>
          <a href="#/print" target="_blank" rel="noreferrer">
            Print 16:9
          </a>
          <a href="#/print/tabloid" target="_blank" rel="noreferrer">
            Print 11×17
          </a>
        </nav>
      </header>
      <main className={`lab-main lab-${tab}`}>
        {tab === 'canvas' && <Canvas />}
        {tab === 'prototype' && <PrototypeLab />}
        {tab === 'motion' && <MotionLab />}
        {tab === 'system' && <SystemLab />}
      </main>
    </div>
  );
}
