import { interpolate, useCurrentFrame } from 'remotion'
import { Ink, KineticLine } from '../components/Ui'

// 10–12 s: the punchline, then a held, empty pause before the release.
export const BeatScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <Ink center>
      <div style={{ opacity: interpolate(frame, [38, 44], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <KineticLine text="Gündem seni beklemez." start={2} size={170} accentWords={['beklemez.']} />
      </div>
    </Ink>
  )
}
