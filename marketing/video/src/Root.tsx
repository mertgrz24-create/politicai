import { Composition, Folder } from 'remotion'
import './brand/fonts'
import { PoliticAITanitim } from './PoliticAITanitim'
import { ApproveStepScene } from './scenes/ApproveStepScene'
import { CompareStepScene } from './scenes/CompareStepScene'
import { EndScene } from './scenes/EndScene'
import { ProblemScene } from './scenes/ProblemScene'
import { SelectStepScene } from './scenes/SelectStepScene'
import { SolutionScene } from './scenes/SolutionScene'
import { StakesScene } from './scenes/StakesScene'
import { TrustScene } from './scenes/TrustScene'

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Sahneler">
      <Composition id="Problem" component={ProblemScene} width={1920} height={1080} fps={30} durationInFrames={150} />
      <Composition id="Stakes" component={StakesScene} width={1920} height={1080} fps={30} durationInFrames={120} />
      <Composition id="Solution" component={SolutionScene} width={1920} height={1080} fps={30} durationInFrames={150} />
      <Composition id="Step1Select" component={SelectStepScene} width={1920} height={1080} fps={30} durationInFrames={120} />
      <Composition id="Step2Compare" component={CompareStepScene} width={1920} height={1080} fps={30} durationInFrames={180} />
      <Composition id="Step3Approve" component={ApproveStepScene} width={1920} height={1080} fps={30} durationInFrames={150} />
      <Composition id="Trust" component={TrustScene} width={1920} height={1080} fps={30} durationInFrames={150} />
      <Composition id="End" component={EndScene} width={1920} height={1080} fps={30} durationInFrames={150} />
    </Folder>
    <Composition id="PoliticAITanitim" component={PoliticAITanitim} width={1920} height={1080} fps={30} durationInFrames={1086} />
  </>
)
