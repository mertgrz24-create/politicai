import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import logo from '../brand/logo.json'
import { C, SERIF, progress, rise } from '../brand/theme'
import { Card, Chip, PressButton, Paper, ToneBadge } from '../components/Ui'

// 21.5–25.5 s. The film's single "wow" moment: the approval check draws on after the editor presses Onayla.
// Human approval stays in the story: nothing is published automatically.
export const ApproveScene: React.FC = () => {
  const frame = useCurrentFrame()
  const strike = progress(frame, 14, 10)
  const edited = progress(frame, 26)
  const check = progress(frame, 56, 24)
  return (
    <Paper>
      <div style={{ ...rise(frame, 0), fontFamily: SERIF, fontWeight: 600, fontSize: 104, lineHeight: 1.1, marginBottom: 56 }}>Düzenle, onayla.</div>
      <div style={{ display: 'flex', gap: 64, alignItems: 'center' }}>
        <Interactive.Div name="Draft card" style={{ ...rise(frame, 12), flex: '0 0 1140px' }}>
          <Card style={{ padding: 52 }}>
            <ToneBadge tone="uzlasmaci" size={32} />
            <div style={{ fontSize: 46, lineHeight: 1.45, marginTop: 28 }}>
              Kararın üreticiye ve ev bütçesine etkisini birlikte izleyelim.{' '}
              <span
                style={{
                  color: C.muted,
                  textDecorationLine: strike > 0 ? 'line-through' : 'none',
                  textDecorationColor: C.danger,
                  textDecorationThickness: 4,
                  opacity: 1 - edited * 0.6,
                }}
              >
                Kalıcı istikrar için her öneriye açığız.
              </span>{' '}
              <span style={{ opacity: edited, backgroundColor: 'rgba(154, 79, 53, 0.12)', borderRadius: 8, padding: '0 6px' }}>
                Kalıcı istikrar ortak akılla gelir.
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 44, borderTop: `2px solid ${C.line}`, paddingTop: 28 }}>
              <span style={{ fontSize: 30, color: C.muted }}>Editör düzenledi</span>
              <PressButton pressAt={48} size={38}>
                Onayla
              </PressButton>
            </div>
          </Card>
        </Interactive.Div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 }}>
          <svg width={260} height={260} viewBox="0 0 64 64" style={{ overflow: 'visible' }}>
            <circle cx="32" cy="32" r="30" fill="none" stroke={C.success} strokeWidth="2.5" strokeLinecap="round" transform="rotate(-90 32 32)" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - progress(frame, 52, 24)} opacity={frame >= 52 ? 1 : 0} />
            <path
              d="M18 33L28 43L47 23"
              fill="none"
              stroke={C.success}
              strokeWidth={logo.mark.stroke}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - check}
              opacity={check > 0 ? 1 : 0}
            />
          </svg>
          <Interactive.Div
            name="Approved status"
            style={{
              opacity: interpolate(frame, [80, 92], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.2, 0, 0, 1),
              }),
              translate: interpolate(frame, [80, 92], ['0px 32px', '0px 0px'], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.2, 0, 0, 1),
              }),
              textAlign: 'center',
            }}
          >
            <Chip color={C.success} size={44}>
              Onaylandı
            </Chip>
            <div style={{ fontSize: 30, color: C.muted, marginTop: 12 }}>09:03 · editör · son söz sizde</div>
          </Interactive.Div>
        </div>
      </div>
    </Paper>
  )
}
