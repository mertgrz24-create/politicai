import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import { C, SERIF } from '../brand/theme'
import { Paper } from '../components/Ui'

export const StakesScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <Paper center>
      <Interactive.Div
        name="Setup"
        style={{
          fontFamily: SERIF,
          fontWeight: 500,
          fontSize: 96,
          color: '#6E6256',
          textAlign: 'center',
          opacity: interpolate(frame, [6, 18], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
          translate: interpolate(frame, [6, 18], ['0px 32px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
        }}
      >
        Her haber bir yorum bekliyor.
      </Interactive.Div>
      <Interactive.Div
        name="Stake"
        style={{
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: 150,
          marginTop: 40,
          textAlign: 'center',
          opacity: interpolate(frame, [36, 48], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
          translate: interpolate(frame, [36, 48], ['0px 32px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.2, 0, 0, 1),
          }),
        }}
      >
        Her yorum bir <span style={{ color: C.danger }}>risk.</span>
      </Interactive.Div>
    </Paper>
  )
}
