import { useEffect, useRef, useState } from 'react';
import { asset } from '../components/primitives';
import type { Place } from './store';

/** Place stories — copy from Figma frames 693:365 (FRAM) and 693:575 (Lynn Street Park). */
const PLACES: Record<
  Place,
  { category: string; name: string; nameSize: number; subtitle: string; photo: string; alt: string; story: string; lookUp: string }
> = {
  fram: {
    category: 'LOCAL LIFE / 01',
    name: 'FRAM',
    nameSize: 51,
    subtitle: 'A gathering place by the lake',
    photo: 'photography/fram.jpg',
    alt: 'Inside FRAM: bottles on wooden shelves above a sticker-covered skateboard deck.',
    story: 'FRAM brings together coffee, beer and wine in a relaxed lakeside setting. It is a natural place to begin your Eastlake walk.',
    lookUp: 'Notice people arriving, meeting friends and heading toward the water.',
  },
  lynn: {
    category: 'PARKS & NATURE / 11',
    name: 'LYNN STREET PARK',
    nameSize: 31,
    subtitle: 'Stories set in tile',
    photo: 'photography/lynn-street-park.jpg',
    alt: 'Lynn Street Park: a mosaic-tiled bench beside the dock and houseboats on Lake Union.',
    story: 'This small waterfront park offers lake views and colorful ceramic artwork. Its details invite a closer look at the neighborhood.',
    lookUp: 'Find the decorated bench and individual tiles. What details do you notice?',
  },
};

/**
 * Place detail sheet. Opens directly at a fixed two-thirds of the viewport,
 * scrolls internally, closes by tapping the exposed map. No drag-to-expand.
 */
export function BottomSheet({ place, onClose, resetKey }: { place: Place | null; onClose: () => void; resetKey: number }) {
  const [shown, setShown] = useState<Place | null>(place);
  const [open, setOpen] = useState(place !== null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (place) {
      setShown(place);
      // next frame so the slide-up transition runs from the closed position
      const r = requestAnimationFrame(() => setOpen(true));
      return () => cancelAnimationFrame(r);
    }
    setOpen(false);
    const t = window.setTimeout(() => setShown(null), 320);
    return () => window.clearTimeout(t);
  }, [place]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [shown, resetKey]);

  if (!shown) return null;
  const p = PLACES[shown];

  return (
    <div className={`m-sheet-layer ${open ? 'is-open' : ''}`}>
      <button className="m-sheet-dim" onClick={onClose} aria-label="Close story and return to the map" />
      <section className="m-sheet" role="dialog" aria-modal="true" aria-label={`${p.name} story`}>
        <div className="m-sheet-scroll" ref={scroller}>
          <p className="m-eyebrow">{p.category}</p>
          <h2 className="m-display m-sheet-name" style={{ fontSize: p.nameSize }}>
            {p.name}
          </h2>
          <p className="m-copy m-sheet-subtitle">{p.subtitle}</p>
          <img className="m-sheet-photo" src={asset(p.photo)} alt={p.alt} />
          <h3 className="m-display m-sheet-h">THE STORY.</h3>
          <p className="m-copy m-sheet-copy">{p.story}</p>
          <div className="m-sheet-lookup">
            <div>
              <h3 className="m-display m-sheet-h">LOOK UP.</h3>
              <p className="m-copy m-sheet-prompt">{p.lookUp}</p>
            </div>
            <img src={asset('mobile/fish-sheet.svg')} alt="" width={100} height={57} />
          </div>
          <div className="m-sheet-end">
            <p className="m-copy m-medium">Put your phone away when you're ready.</p>
            <button className="m-cta m-cta-secondary" onClick={onClose}>
              Back to the map&nbsp;&nbsp;↙
            </button>
            <p className="m-eyebrow">FOLLOW THE SIGNS / LOOK UP</p>
          </div>
        </div>
      </section>
    </div>
  );
}
