import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import { C, SERIF, rise } from '../brand/theme'
import { Paper } from '../components/Ui'

const LOG = [
  ['09:14', 'Onaylandı', 'Uzlaşmacı taslak', 'editör'],
  ['09:13', 'Düzenlendi', 'Uzlaşmacı taslak', 'editör'],
  ['09:12', 'Reddedildi', 'Sert taslak', 'editör'],
]

export const TrustScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <Paper>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
        <Interactive.Div
          name="Promise"
          style={{
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: 150,
            lineHeight: 1.05,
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
          Otomatik yayın yok.
        </Interactive.Div>
        <div style={{ ...rise(frame, 30), fontSize: 78, fontWeight: 600, marginTop: 40 }}>
          Her paylaşım insan onayından geçer.
        </div>
        <div style={{ ...rise(frame, 54), fontSize: 78, color: C.muted, marginTop: 12 }}>
          Kim neyi onayladı, kayıt altında.
        </div>
        <div style={{ marginTop: 64, borderTop: `2px solid ${C.line}`, width: 1200 }}>
          {LOG.map(([time, action, target, who], i) => (
            <div
              key={time}
              style={{ ...rise(frame, 72 + i * 3), display: 'flex', gap: 40, fontSize: 32, padding: '16px 0', borderBottom: `2px solid ${C.line}`, color: C.muted }}
            >
              <span style={{ fontVariantNumeric: 'tabular-nums', color: C.ink, fontWeight: 600 }}>{time}</span>
              <span style={{ width: 220, color: C.ink }}>{action}</span>
              <span style={{ flex: 1 }}>{target}</span>
              <span>{who}</span>
            </div>
          ))}
        </div>
      </div>
    </Paper>
  )
}
