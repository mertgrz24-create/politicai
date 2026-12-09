import { useCurrentFrame } from 'remotion'
import { C, SERIF, progress, rise } from '../brand/theme'
import { VFrame } from './Frame'

// The payoff: the late first sentence is struck out, the on-time one lands below it.
export const VContrastScene: React.FC = () => {
  const frame = useCurrentFrame()
  const strike = progress(frame, 20, 10)
  return (
    <VFrame tone="release" center>
      <div style={{ ...rise(frame, 0), fontSize: 64, color: C.muted, fontWeight: 600 }}>İlk cümle</div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginTop: 24, fontFamily: SERIF, fontWeight: 600, fontSize: 220, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums' }}>
        <span style={{ ...rise(frame, 4), position: 'relative', color: C.muted }}>
          09:41
          <span style={{ position: 'absolute', left: -8, right: -8, top: '52%', height: 12, borderRadius: 6, backgroundColor: C.danger, scale: `${strike} 1`, transformOrigin: 'left center' }} />
        </span>
        <span style={{ ...rise(frame, 32), color: C.accent }}>09:03</span>
      </div>
    </VFrame>
  )
}
