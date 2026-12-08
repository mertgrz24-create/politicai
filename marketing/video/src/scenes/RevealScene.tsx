import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import { SERIF, progress } from '../brand/theme'
import { Lockup } from '../components/Logo'
import { Paper } from '../components/Ui'

// 12–16 s: release. Back to paper and the calm brand motion; the mark writes its three draft lines.
export const RevealScene: React.FC = () => {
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
        <Lockup size={190} lines={[progress(frame, 8), progress(frame, 11), progress(frame, 14, 6)]} check={progress(frame, 22, 18)} word={progress(frame, 30)} />
      </Interactive.Div>
      <Interactive.Div
        name="Promise"
        style={{
          fontFamily: SERIF,
          fontWeight: 500,
          fontSize: 88,
          lineHeight: 1.15,
          textAlign: 'center',
          marginTop: 80,
          opacity: interpolate(frame, [48, 60], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
          translate: interpolate(frame, [48, 60], ['0px 32px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
        }}
      >
        Haber düştüğü an, üç taslak hazır.
      </Interactive.Div>
    </Paper>
  )
}
