import { interpolate, useCurrentFrame } from 'remotion'
import { C, EASE_IN, SERIF, progress, rise } from '../brand/theme'
import { Lockup } from '../components/Logo'
import { VFrame } from './Frame'

export const VEndScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <VFrame tone="release" center>
      <div
        style={{
          opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN }),
          scale: interpolate(frame, [0, 24], [0.96, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN }),
        }}
      >
        <Lockup size={140} check={progress(frame, 8, 18)} />
      </div>
      <div style={{ ...rise(frame, 20), fontFamily: SERIF, fontWeight: 600, fontSize: 150, lineHeight: 1.05, marginTop: 80, textAlign: 'center' }}>
        Hep <span style={{ color: C.accent }}>gündemde.</span>
      </div>
      <div style={{ ...rise(frame, 40), fontSize: 56, lineHeight: 1.3, fontWeight: 600, color: C.muted, marginTop: 56, textAlign: 'center' }}>
        Son söz sizde.
        <br />
        Pilot kullanım için iletişime geçin.
      </div>
    </VFrame>
  )
}
