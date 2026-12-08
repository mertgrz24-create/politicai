import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import { C, SERIF, progress, rise } from '../brand/theme'
import { Lockup } from '../components/Logo'
import { Paper } from '../components/Ui'

export const EndScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <Paper center>
      <Interactive.Div
        name="Logo"
        style={{
          opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0, 0, 1) }),
          scale: interpolate(frame, [0, 24], [0.96, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0, 0, 1) }),
        }}
      >
        <Lockup size={170} check={progress(frame, 8, 18)} />
      </Interactive.Div>
      <Interactive.Div
        name="Slogan"
        style={{
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: 150,
          lineHeight: 1.1,
          marginTop: 64,
          opacity: interpolate(frame, [20, 32], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0, 0, 1) }),
          translate: interpolate(frame, [20, 32], ['0px 32px', '0px 0px'], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0, 0, 1) }),
        }}
      >
        Hep <span style={{ color: '#9A4F35' }}>gündemde.</span>
      </Interactive.Div>
      <div style={{ ...rise(frame, 40), fontSize: 64, fontWeight: 600, color: C.muted, marginTop: 48, textAlign: 'center' }}>
        Son söz sizde. Pilot kullanım için iletişime geçin.
      </div>
    </Paper>
  )
}
