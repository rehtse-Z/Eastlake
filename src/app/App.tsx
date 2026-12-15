import { useMemo } from 'react';
import { CHAPTERS } from '../content/chapters';
import { DemoContext, DemoStore } from '../mobile/store';
import { ScaledApp } from '../mobile/MobileApp';
import { Explore } from './Explore';
import { Presentation } from './Presentation';
import { useRoute } from './route';
import { Lab } from '../lab/Lab';
import { Print } from './Print';

/** #/demo — the mobile website on its own, for a real phone or a browser tab. */
function Standalone() {
  const store = useMemo(() => new DemoStore('intro'), []);
  return (
    <DemoContext.Provider value={store}>
      <div className="standalone">
        <a className="standalone-back" href={`#/present/${CHAPTERS.find((c) => c.demo)!.num}`}>
          ← Presentation
        </a>
        <div className="standalone-screen" data-demo-scope>
          <ScaledApp />
        </div>
      </div>
    </DemoContext.Provider>
  );
}

export function App() {
  const route = useRoute();
  if (route.mode === 'explore') return <Explore anchor={route.anchor} />;
  if (route.mode === 'demo') return <Standalone />;
  if (route.mode === 'lab') return <Lab tab={route.tab} />;
  if (route.mode === 'print') return <Print format={route.format} />;
  return <Presentation initial={route.num} />;
}
