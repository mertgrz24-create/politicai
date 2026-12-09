import { TransitionSeries, linearTiming } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { VApproveScene } from './VApproveScene'
import { VBeatScene } from './VBeatScene'
import { VBehindScene } from './VBehindScene'
import { VContrastScene } from './VContrastScene'
import { VEndScene } from './VEndScene'
import { VHookScene } from './VHookScene'
import { VOthersScene } from './VOthersScene'
import { VRevealScene } from './VRevealScene'
import { VSpeedScene } from './VSpeedScene'

// 9:16 light cut. Same two speeds as the landscape film: hard cuts in the tension section,
// 12-frame crossfades in the release. Scene lengths sum to 1035; minus 5 × 12 overlap = 975 frames (32.5 s).
export const V_SCENES = [
  { id: 'VHook', component: VHookScene, duration: 75 },
  { id: 'VBehind', component: VBehindScene, duration: 120 },
  { id: 'VOthers', component: VOthersScene, duration: 105 },
  { id: 'VBeat', component: VBeatScene, duration: 120 },
  { id: 'VReveal', component: VRevealScene, duration: 120 },
  { id: 'VSpeed', component: VSpeedScene, duration: 165 },
  { id: 'VApprove', component: VApproveScene, duration: 120 },
  { id: 'VContrast', component: VContrastScene, duration: 90 },
  { id: 'VEnd', component: VEndScene, duration: 120 },
] as const
const FADE = 12
const FIRST_FADE = 4 // index of VReveal: crossfades start here
export const V_DURATION = V_SCENES.reduce((sum, s) => sum + s.duration, 0) - (V_SCENES.length - FIRST_FADE) * FADE

export const GundemdeDikey: React.FC = () => (
  <TransitionSeries>
    {V_SCENES.flatMap(({ id, component: Scene, duration }, i) => [
      ...(i >= FIRST_FADE ? [<TransitionSeries.Transition key={`${id}-fade`} presentation={fade()} timing={linearTiming({ durationInFrames: FADE })} />] : []),
      <TransitionSeries.Sequence key={id} name={id} durationInFrames={duration}>
        <Scene />
      </TransitionSeries.Sequence>,
    ])}
  </TransitionSeries>
)
