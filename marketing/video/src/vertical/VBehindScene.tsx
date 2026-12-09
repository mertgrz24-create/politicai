import { useCurrentFrame } from 'remotion'
import { C } from '../brand/theme'
import { AgendaClock, KineticLine } from '../components/Ui'
import { VFrame } from './Frame'

const DRAFT = 'Değerli hemşehrilerim, bugün açıklanan karar'

// The clock runs away while the first sentence is typed and deleted.
export const VBehindScene: React.FC = () => {
  const frame = useCurrentFrame()
  const typed = frame < 50 ? Math.floor((Math.min(frame, 40) / 40) * DRAFT.length) : Math.max(0, DRAFT.length - Math.floor(((frame - 56) / 20) * DRAFT.length))
  return (
    <VFrame tone="tension">
      <AgendaClock from={9 * 60 + 3} to={9 * 60 + 41} start={0} end={110} size={48} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 72 }}>
        <KineticLine text="Sen hâlâ ilk cümleyi arıyorsun." start={4} size={128} />
        <div
          style={{
            backgroundColor: C.surface,
            border: `3px solid ${C.line}`,
            borderRadius: 20,
            padding: '36px 40px',
            fontSize: 52,
            lineHeight: 1.35,
            minHeight: 210,
          }}
        >
          {DRAFT.slice(0, Math.max(0, typed))}
          <span style={{ display: 'inline-block', width: 4, height: 58, marginLeft: 4, verticalAlign: 'middle', backgroundColor: C.ink, opacity: frame % 20 < 10 ? 1 : 0 }} />
        </div>
      </div>
    </VFrame>
  )
}
