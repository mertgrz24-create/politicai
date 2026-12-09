import { Composition, Folder } from 'remotion'
import './brand/fonts'
import { GundemdeTanitim } from './GundemdeTanitim'
import { GundemdeDikey, V_DURATION, V_SCENES } from './vertical/GundemdeDikey'
import { ApproveScene } from './scenes/ApproveScene'
import { BeatScene } from './scenes/BeatScene'
import { BehindScene } from './scenes/BehindScene'
import { ContrastScene } from './scenes/ContrastScene'
import { EndScene } from './scenes/EndScene'
import { HookScene } from './scenes/HookScene'
import { OthersScene } from './scenes/OthersScene'
import { RevealScene } from './scenes/RevealScene'
import { SpeedScene } from './scenes/SpeedScene'

const size = { width: 1920, height: 1080, fps: 30 }
const vertical = { width: 1080, height: 1920, fps: 30 }

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Sahneler">
      <Composition id="Hook" component={HookScene} {...size} durationInFrames={75} />
      <Composition id="Behind" component={BehindScene} {...size} durationInFrames={120} />
      <Composition id="Others" component={OthersScene} {...size} durationInFrames={105} />
      <Composition id="Beat" component={BeatScene} {...size} durationInFrames={75} />
      <Composition id="Reveal" component={RevealScene} {...size} durationInFrames={120} />
      <Composition id="Speed" component={SpeedScene} {...size} durationInFrames={165} />
      <Composition id="Approve" component={ApproveScene} {...size} durationInFrames={120} />
      <Composition id="Contrast" component={ContrastScene} {...size} durationInFrames={90} />
      <Composition id="End" component={EndScene} {...size} durationInFrames={120} />
    </Folder>
    <Folder name="Dikey-sahneler">
      {V_SCENES.map(({ id, component, duration }) => (
        <Composition key={id} id={id} component={component} {...vertical} durationInFrames={duration} />
      ))}
    </Folder>
    <Composition id="GundemdeTanitim" component={GundemdeTanitim} {...size} durationInFrames={930} />
    <Composition id="GundemdeDikey" component={GundemdeDikey} {...vertical} durationInFrames={V_DURATION} />
  </>
)
