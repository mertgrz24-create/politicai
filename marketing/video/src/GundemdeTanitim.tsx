import { TransitionSeries, linearTiming } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { ApproveScene } from './scenes/ApproveScene'
import { BeatScene } from './scenes/BeatScene'
import { BehindScene } from './scenes/BehindScene'
import { ContrastScene } from './scenes/ContrastScene'
import { EndScene } from './scenes/EndScene'
import { HookScene } from './scenes/HookScene'
import { OthersScene } from './scenes/OthersScene'
import { RevealScene } from './scenes/RevealScene'
import { SpeedScene } from './scenes/SpeedScene'

// Two speeds (see .agents/brand.md): the tension section cuts hard with no transitions,
// the release crossfades in the calm brand motion. 990 frames − 5 × 12 fade overlap = 930 frames (31 s).
export const FADE = 12

export const GundemdeTanitim: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Hook" durationInFrames={75}>
      <HookScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Behind" durationInFrames={120}>
      <BehindScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Others" durationInFrames={105}>
      <OthersScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Beat" durationInFrames={75}>
      <BeatScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: FADE })} />
    <TransitionSeries.Sequence name="Reveal" durationInFrames={120}>
      <RevealScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: FADE })} />
    <TransitionSeries.Sequence name="Speed" durationInFrames={165}>
      <SpeedScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: FADE })} />
    <TransitionSeries.Sequence name="Approve" durationInFrames={120}>
      <ApproveScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: FADE })} />
    <TransitionSeries.Sequence name="Contrast" durationInFrames={90}>
      <ContrastScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: FADE })} />
    <TransitionSeries.Sequence name="End" durationInFrames={120}>
      <EndScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
)
