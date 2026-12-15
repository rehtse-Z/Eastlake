import { createContext, useContext } from 'react';

/**
 * Builds inside one chapter (e.g. the physical-to-digital sequence).
 * The presentation owns the step so → / Space advance a build before the next chapter.
 * Outside the presentation (Explore, overview thumbnails) there is no provider and
 * the chapter manages its own step.
 */
export type Steps = {
  step: number;
  setStep: (n: number) => void;
  /** How the current step was reached: by moving forward, back, or a direct jump. */
  via: 'forward' | 'back' | 'jump';
};

export const StepContext = createContext<Steps | null>(null);

export const useSteps = () => useContext(StepContext);
