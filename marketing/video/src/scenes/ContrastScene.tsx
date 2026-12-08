import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import { C, SERIF, progress, rise } from '../brand/theme'
import { Paper } from '../components/Ui'

// 25.5–28.5 s: the payoff, the two clocks side by side.
export const ContrastScene: React.FC = () => {
  const frame = useCurrentFrame()
  const strike = progress(frame, 20, 10)
  return (
    <Paper center>
      <div style={{ ...rise(frame, 0), fontSize: 64, color: C.muted, fontWeight: 600 }}>İlk cümle</div>
      <div style={{ display: 'flex', gap: 72, alignItems: 'baseline', marginTop: 16, fontFamily: SERIF, fontWeight: 600, fontSize: 170, fontVariantNumeric: 'tabular-nums' }}>
        <span style={{ ...rise(frame, 4), position: 'relative', color: C.muted }}>
          09:41
          <span style={{ position: 'absolute', left: -8, right: -8, top: '52%', height: 10, borderRadius: 5, backgroundColor: C.danger, scale: `${strike} 1`, transformOrigin: 'left center' }} />
        </span>
        <Interactive.Div
          name="On time"
          style={{
            color: '#9A4F35',
            opacity: interpolate(frame, [32, 44], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0, 0, 1) }),
            translate: interpolate(frame, [32, 44], ['0px 32px', '0px 0px'], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0, 0, 1) }),
          }}
        >
          09:03
        </Interactive.Div>
      </div>
    </Paper>
  )
}
