import { useCurrentFrame } from 'remotion'
import logo from '../brand/logo.json'
import { C, SERIF, progress, rise } from '../brand/theme'
import { Card, Chip, PressButton, ToneBadge } from '../components/Ui'
import { VFrame } from './Frame'

// The single "wow" moment: the approval check draws on after the editor presses Onayla.
// Human approval stays in the story: nothing is published automatically.
export const VApproveScene: React.FC = () => {
  const frame = useCurrentFrame()
  const strike = progress(frame, 14, 10)
  const edited = progress(frame, 26)
  const check = progress(frame, 56, 24)
  return (
    <VFrame tone="release">
      <div style={{ ...rise(frame, 0), fontFamily: SERIF, fontWeight: 600, fontSize: 112, lineHeight: 1.08, marginBottom: 48 }}>Düzenle, onayla.</div>
      <Card style={{ ...rise(frame, 12), padding: 44 }}>
        <ToneBadge tone="uzlasmaci" size={32} />
        <div style={{ fontSize: 46, lineHeight: 1.42, marginTop: 24 }}>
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
          <span style={{ opacity: edited, backgroundColor: 'rgba(154, 79, 53, 0.12)', borderRadius: 8, padding: '0 6px' }}>Kalıcı istikrar ortak akılla gelir.</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 36, borderTop: `2px solid ${C.line}`, paddingTop: 28 }}>
          <span style={{ fontSize: 32, color: C.muted }}>Editör düzenledi</span>
          <PressButton pressAt={48} size={40}>
            Onayla
          </PressButton>
        </div>
      </Card>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
        <svg width={220} height={220} viewBox="0 0 64 64" style={{ overflow: 'visible' }}>
          <circle cx="32" cy="32" r="30" fill="none" stroke={C.success} strokeWidth="2.5" strokeLinecap="round" transform="rotate(-90 32 32)" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - progress(frame, 52, 24)} opacity={frame >= 52 ? 1 : 0} />
          <path d="M18 33L28 43L47 23" fill="none" stroke={C.success} strokeWidth={logo.mark.stroke} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - check} opacity={check > 0 ? 1 : 0} />
        </svg>
        <div style={{ ...rise(frame, 80), textAlign: 'center' }}>
          <Chip color={C.success} size={46}>
            Onaylandı
          </Chip>
          <div style={{ fontSize: 34, color: C.muted, marginTop: 12 }}>09:03 · editör · son söz sizde</div>
        </div>
      </div>
    </VFrame>
  )
}
