import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import logo from '../brand/logo.json'
import { C, progress, rise } from '../brand/theme'
import { Card, Chip, PressButton, Paper, StepHeader, ToneBadge } from '../components/Ui'

// The film's single "wow" moment: the approval check draws on after the editor presses Onayla.
export const ApproveStepScene: React.FC = () => {
  const frame = useCurrentFrame()
  const strike = progress(frame, 24, 12)
  const edited = progress(frame, 40)
  const check = progress(frame, 78, 24)
  return (
    <Paper>
      <StepHeader step={3} title="Düzenle ve onayla" />
      <div style={{ display: 'flex', gap: 64, alignItems: 'center' }}>
        <Interactive.Div name="Draft card" style={{ ...rise(frame, 12), flex: '0 0 1140px' }}>
          <Card style={{ padding: 52 }}>
            <ToneBadge tone="uzlasmaci" size={32} />
            <div style={{ fontSize: 46, lineHeight: 1.45, marginTop: 28 }}>
              Yeni hatta emeği geçen herkese teşekkürler. Ulaşım sorunu ortak akılla çözülür;{' '}
              <span
                style={{
                  color: C.muted,
                  textDecorationLine: strike > 0 ? 'line-through' : 'none',
                  textDecorationColor: C.danger,
                  textDecorationThickness: 4,
                  opacity: 1 - edited * 0.6,
                }}
              >
                destek vermeye hazırız.
              </span>{' '}
              <span style={{ opacity: edited, backgroundColor: 'rgba(154, 79, 53, 0.12)', borderRadius: 8, padding: '0 6px' }}>
                her adımda yanınızdayız.
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 44, borderTop: `2px solid ${C.line}`, paddingTop: 28 }}>
              <span style={{ fontSize: 30, color: C.muted }}>Editör düzenledi</span>
              <PressButton pressAt={70} size={38}>
                Onayla
              </PressButton>
            </div>
          </Card>
        </Interactive.Div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 }}>
          <svg width={260} height={260} viewBox="0 0 64 64" style={{ overflow: 'visible' }}>
            <circle cx="32" cy="32" r="30" fill="none" stroke={C.success} strokeWidth="2.5" strokeLinecap="round" transform="rotate(-90 32 32)" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - progress(frame, 74, 24)} opacity={frame >= 74 ? 1 : 0} />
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
              opacity: interpolate(frame, [100, 112], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.2, 0, 0, 1),
              }),
              translate: interpolate(frame, [100, 112], ['0px 32px', '0px 0px'], {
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
            <div style={{ fontSize: 30, color: C.muted, marginTop: 12 }}>09:14 · editör · kayda geçti</div>
          </Interactive.Div>
        </div>
      </div>
    </Paper>
  )
}
