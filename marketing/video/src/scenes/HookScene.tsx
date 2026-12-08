import { useCurrentFrame } from 'remotion'
import { C, rise } from '../brand/theme'
import { AgendaClock, Ink, KineticLine } from '../components/Ui'

// 0–2.5 s: the news lands. Hard, fast, ink background.
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <Ink>
      <AgendaClock from={9 * 60 + 2} to={9 * 60 + 2} start={0} end={1} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div
          style={{
            ...rise(frame, 4, 6),
            alignSelf: 'flex-start',
            display: 'flex',
            gap: 24,
            alignItems: 'center',
            backgroundColor: C.paper,
            color: C.ink,
            borderRadius: 18,
            padding: '22px 32px',
            fontSize: 40,
            marginBottom: 56,
          }}
        >
          <span style={{ fontWeight: 700, color: C.danger }}>Son dakika</span>
          <span style={{ fontWeight: 600 }}>Faiz kararı açıklandı</span>
        </div>
        <KineticLine text="Gündem 09:02'de değişti." start={14} size={150} accentWords={["09:02'de"]} />
      </div>
    </Ink>
  )
}
