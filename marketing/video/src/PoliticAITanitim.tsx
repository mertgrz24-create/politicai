import { TransitionSeries, linearTiming } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { ApproveStepScene } from './scenes/ApproveStepScene'
import { CompareStepScene } from './scenes/CompareStepScene'
import { EndScene } from './scenes/EndScene'
import { ProblemScene } from './scenes/ProblemScene'
import { SelectStepScene } from './scenes/SelectStepScene'
import { SolutionScene } from './scenes/SolutionScene'
import { StakesScene } from './scenes/StakesScene'
import { TrustScene } from './scenes/TrustScene'

// Brand transition family: crossfade only, 12 frames (0.4 s). 8 scenes, 7 transitions → 1170 − 84 = 1086 frames.
export const TRANSITION = 12

export const PoliticAITanitim: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Problem" durationInFrames={150}>
      <ProblemScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
    <TransitionSeries.Sequence name="Stakes" durationInFrames={120}>
      <StakesScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
    <TransitionSeries.Sequence name="Solution" durationInFrames={150}>
      <SolutionScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
    <TransitionSeries.Sequence name="Step 1 Select" durationInFrames={120}>
      <SelectStepScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
    <TransitionSeries.Sequence name="Step 2 Compare" durationInFrames={180}>
      <CompareStepScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
    <TransitionSeries.Sequence name="Step 3 Approve" durationInFrames={150}>
      <ApproveStepScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
    <TransitionSeries.Sequence name="Trust" durationInFrames={150}>
      <TrustScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
    <TransitionSeries.Sequence name="End" durationInFrames={150}>
      <EndScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
)
