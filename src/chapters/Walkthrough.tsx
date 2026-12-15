import type { ReactNode } from 'react';
import { Box, ChapterHeader, Img, T, asset } from '../components/primitives';
import { TouchpointCover } from '../components/layouts';
import { SLIDES } from '../content/slides';

/* TOUCHPOINT 04 — Esther. Cover (Figma "Slide 28") and the mobile-site
   walkthrough (Slides 29–33, 1056:755 … 1056:290), before the NFC → phone animation.
   Positions are Figma px on the 1920 × 1080 frame. */

const W = SLIDES.walkthrough;

export function Tp04Cover() {
  const c = SLIDES.digital.cover;
  return <TouchpointCover meta={c.meta} subtitle={c.subtitle} title={c.title} />;
}

/** Shared left column: step eyebrow, two-line headline, body, cue rule + cue. */
function Column({ step, title, body, cue }: { step: string; title: readonly string[]; body: ReactNode; cue: string }) {
  return (
    <>
      <ChapterHeader label={W.label} />
      <T role="mono" size={24} x={80} y={156} w={680} as="p">
        {step}
      </T>
      <T role="sub" size={52} x={80} y={220} w={690} delay={60} className="wt-title" as="h2">
        {title[0]}
        <br />
        {title[1]}
      </T>
      <T role="body" size={38} x={80} y={446} w={660} delay={120} as="div">
        {body}
      </T>
      <Box x={80} y={810} w={660} h={2} className="wt-rule reveal-fade" delay={180} />
      <T role="body" size={31} x={80} y={842} w={718} delay={200} className="wt-cue" as="p">
        {cue}
      </T>
    </>
  );
}

/** Slide 29: overview of the mobile site. */
export function WalkthroughOverview() {
  const c = W.overview;
  return (
    <div className="wt">
      <Column
        step={c.step}
        title={c.title}
        cue={c.cue}
        body={c.body.map((line) => (
          <p key={line}>{line}</p>
        ))}
      />
      <Img src={asset(c.art)} alt={c.artAlt} x={770} y={290} w={1150} h={680} fit="fill" delay={240} />
    </div>
  );
}

type Step = (typeof W.steps)[number];

/** Slides 30–33: two phone screens with the interaction between them. */
function WalkthroughStep({ s }: { s: Step }) {
  const [a, b] = s.screens;
  return (
    <div className="wt">
      <Column step={s.step} title={s.title} body={s.body} cue={s.cue} />
      <Img src={asset(a.src)} alt={`Mobile site screen: ${a.caption}`} x={855} y={142} w={350} h={761} fit="fill" delay={200} className="wt-screen" />
      <Img src={asset(b.src)} alt={`Mobile site screen: ${b.caption}`} x={1420} y={142} w={350} h={761} fit="fill" delay={360} className="wt-screen" />
      <T role="mono" size={22} x={855} y={930} w={350} delay={220} className="wt-center hide-narrow" as="p">
        {a.caption}
      </T>
      <T role="mono" size={22} x={1420} y={930} w={350} delay={380} className="wt-center hide-narrow" as="p">
        {b.caption}
      </T>
      <T role="body" size={54} x={1205} y={485} w={215} delay={300} className="wt-center hide-narrow" as="p">
        →
      </T>
      <T role="mono" size={20} x={1205} y={560} w={215} delay={300} className="wt-center hide-narrow" as="p">
        {s.via}
      </T>
    </div>
  );
}

export const WalkthroughInvitation = () => <WalkthroughStep s={W.steps[0]} />;
export const WalkthroughOriented = () => <WalkthroughStep s={W.steps[1]} />;
export const WalkthroughDiscover = () => <WalkthroughStep s={W.steps[2]} />;
export const WalkthroughReturn = () => <WalkthroughStep s={W.steps[3]} />;
