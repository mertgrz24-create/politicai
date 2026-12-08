import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import { SERIF, progress } from '../brand/theme'
import { Lockup } from '../components/Logo'
import { Paper } from '../components/Ui'

// Logo reveal: the three draft lines write in, then the approval check draws — a calm echo of the step 3 moment.
export const SolutionScene: React.FC = () => {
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
        <Lockup
          size={200}
          lines={[progress(frame, 8), progress(frame, 11), progress(frame, 14, 6)]}
          check={progress(frame, 22, 18)}
          word={progress(frame, 30)}
        />
      </Interactive.Div>
      <Interactive.Div
        name="Tagline"
        style={{
          fontFamily: SERIF,
          fontWeight: 500,
          fontSize: 84,
          lineHeight: 1.2,
          maxWidth: 1300,
          textAlign: 'center',
          marginTop: 80,
          opacity: interpolate(frame, [54, 66], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
          translate: interpolate(frame, [54, 66], ['0px 32px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
        }}
      >
        Haberi okur, sizin dilinizle üç taslak yazar.
      </Interactive.Div>
    </Paper>
  )
}
