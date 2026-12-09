import { useCurrentFrame } from 'remotion'
import { C, rise } from '../brand/theme'
import { AgendaClock, KineticLine } from '../components/Ui'
import { VFrame } from './Frame'

// The news lands. Sharp, fast, light tint ground.
export const VHookScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <VFrame tone="tension">
      <AgendaClock from={9 * 60 + 2} to={9 * 60 + 2} start={0} end={1} size={48} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div
          style={{
            ...rise(frame, 4, 6),
            alignSelf: 'flex-start',
            display: 'flex',
            gap: 20,
            alignItems: 'center',
            backgroundColor: C.surface,
            border: `2px solid ${C.line}`,
            borderRadius: 18,
            padding: '20px 30px',
            fontSize: 40,
            marginBottom: 56,
          }}
        >
          <span style={{ fontWeight: 700, color: C.danger }}>Son dakika</span>
          <span style={{ fontWeight: 600 }}>Faiz kararı açıklandı</span>
        </div>
        <KineticLine text="Gündem 09:02'de değişti." start={14} size={150} accentWords={["09:02'de"]} />
      </div>
    </VFrame>
  )
}
