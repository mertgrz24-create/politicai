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
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
          scale: interpolate(frame, [0, 24], [0.96, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
        }}
      >
        <Lockup size={150} check={progress(frame, 8, 18)} />
      </Interactive.Div>
      <Interactive.Div
        name="Slogan"
        style={{
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: 120,
          lineHeight: 1.1,
          textAlign: 'center',
          marginTop: 72,
          opacity: interpolate(frame, [24, 36], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
          translate: interpolate(frame, [24, 36], ['0px 32px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
        }}
      >
        Haberden taslağa.
        <br />
        Son söz <span style={{ color: C.accent }}>sizde.</span>
      </Interactive.Div>
      <div style={{ ...rise(frame, 48), fontSize: 78, fontWeight: 600, color: C.muted, marginTop: 56 }}>
        Pilot kullanım için iletişime geçin.
      </div>
    </Paper>
  )
}
