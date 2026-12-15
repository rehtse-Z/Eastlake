import { useMemo, useState } from 'react';
import { CHAPTERS } from '../content/chapters';
import { ChapterCount } from '../app/chapterContext';
import { StepContext } from '../app/steps';
import { DemoContext, DemoStore } from '../mobile/store';
import { DigitalExperienceSequence, PHASES, SEQUENCE_TIMING, SEQUENCE_TUNING, type Phase } from '../sequence/DigitalExperience';

/**
 * MOTION LAB — the real physical-to-digital sequence (the exact component in the
 * deck), with step control, replay, freeze-at-phase, slow motion and live timings.
 * Timing edits change SEQUENCE_TIMING in memory for this tab only; copy the
 * printed values into DigitalExperience.tsx to keep them.
 */
const STEP_NAMES = ['0 · Cover', '1 · Scene → tap → loading (hold)', '2 · Zoom → fish → live demo'];
const KEYS = Object.keys(SEQUENCE_TIMING) as (keyof typeof SEQUENCE_TIMING)[];

export function MotionLab() {
  const chapter = CHAPTERS.find((c) => c.Component === DigitalExperienceSequence)!;
  const store = useMemo(() => new DemoStore('intro'), []);
  const [step, setStepState] = useState(0);
  const [via, setVia] = useState<'forward' | 'back' | 'jump'>('jump');
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState<Phase>('COVER');
  const [log, setLog] = useState<{ p: Phase; t: number }[]>([]);
  const [holdAt, setHoldAt] = useState<Phase | ''>('');
  const [slow, setSlow] = useState(SEQUENCE_TUNING.slowMo);
  const [timing, setTiming] = useState({ ...SEQUENCE_TIMING });

  const setStep = (n: number, how: 'forward' | 'back' | 'jump' = n > step ? 'forward' : 'back') => {
    setVia(how);
    setStepState(Math.max(0, Math.min(2, n)));
  };
  const onPhase = (p: Phase) => {
    setPhase(p);
    setLog((l) => [...l.slice(-11), { p, t: Math.round(performance.now()) }]);
  };
  /** Play the full sequence from the start: remount, step 0 → 1, then 1 → 2 manually. */
  const replay = () => {
    setLog([]);
    setRun((r) => r + 1);
    setVia('jump');
    setStepState(0);
    window.setTimeout(() => setStep(1, 'forward'), 60);
  };
  const tune = (k: keyof typeof SEQUENCE_TIMING, v: number) => {
    SEQUENCE_TIMING[k] = v;
    setTiming({ ...SEQUENCE_TIMING });
  };
  const setSlowMo = (v: number) => {
    SEQUENCE_TUNING.slowMo = v;
    setSlow(v);
  };
  const t0 = log[0]?.t ?? 0;

  return (
    <div className="motion">
      <div className="motion-stage">
        <DemoContext.Provider value={store}>
          <StepContext.Provider value={{ step, setStep: (n) => setStep(n), via }}>
            <div className="shell">
              <section className="ch is-demo" data-figma={chapter.figma.join(' ')} aria-label="Motion lab stage">
                <ChapterCount.Provider value="LAB">
                  <DigitalExperienceSequence key={run} onPhase={onPhase} holdAt={holdAt || null} />
                </ChapterCount.Provider>
              </section>
            </div>
          </StepContext.Provider>
        </DemoContext.Provider>
      </div>
      <aside className="lab-panel motion-panel">
        <h3>
          Phase <b className="motion-phase">{phase}</b>
        </h3>
        <ol className="motion-phases">
          {PHASES.map((p) => (
            <li key={p} className={p === phase ? 'is-current' : ''}>
              {p}
            </li>
          ))}
        </ol>
        <h4>Presenter step</h4>
        <div className="lab-buttons">
          {STEP_NAMES.map((n, i) => (
            <button key={n} className={i === step ? 'is-current' : ''} onClick={() => setStep(i)}>
              {n}
            </button>
          ))}
        </div>
        <div className="lab-buttons">
          <button onClick={() => setStep(step - 1)}>← Step back</button>
          <button onClick={() => setStep(step + 1)}>Step → </button>
          <button onClick={replay}>Replay from cover</button>
        </div>
        <h4>Freeze at phase</h4>
        <select value={holdAt} onChange={(e) => setHoldAt(e.target.value as Phase | '')}>
          <option value="">— run normally —</option>
          {PHASES.filter((p) => p !== 'COVER').map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <p className="lab-note">Freeze stops the scheduler when that phase begins (its own move still completes). Replay to apply.</p>
        <h4>Slow motion × {slow.toFixed(1)}</h4>
        <input type="range" min={0.5} max={5} step={0.5} value={slow} onChange={(e) => setSlowMo(+e.target.value)} />
        <h4>Timings (ms)</h4>
        {KEYS.map((k) => (
          <label key={k} className="lab-range">
            <span>{k}</span>
            <input type="range" min={0} max={2500} step={10} value={timing[k]} onChange={(e) => tune(k, +e.target.value)} />
            <output>{timing[k]}</output>
          </label>
        ))}
        <pre className="lab-code">{`export const SEQUENCE_TIMING = ${JSON.stringify(timing, null, 2)};`}</pre>
        <h4>Phase log</h4>
        <ol className="motion-log">
          {log.map((e, i) => (
            <li key={i}>
              +{e.t - t0} ms {e.p}
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
