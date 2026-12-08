import { useCurrentFrame } from 'remotion'
import { C } from '../brand/theme'
import { AgendaClock, Ink, KineticLine } from '../components/Ui'

const DRAFT = 'Değerli hemşehrilerim, bugün açıklanan karar'

// 2.5–6.5 s: the clock runs away while the first sentence is typed and deleted.
export const BehindScene: React.FC = () => {
  const frame = useCurrentFrame()
  // Type for 40 frames, hold, delete for 20 frames, then the cursor blinks on an empty box.
  const typed = frame < 50 ? Math.floor((Math.min(frame, 40) / 40) * DRAFT.length) : Math.max(0, DRAFT.length - Math.floor(((frame - 56) / 20) * DRAFT.length))
  return (
    <Ink>
      <AgendaClock from={9 * 60 + 3} to={9 * 60 + 41} start={0} end={110} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 64 }}>
        <KineticLine text="Sen hâlâ ilk cümleyi arıyorsun." start={4} size={132} />
        <div
          style={{
            border: `3px solid rgba(247, 243, 236, 0.35)`,
            borderRadius: 20,
            padding: '36px 40px',
            fontSize: 52,
            minHeight: 80,
            color: C.paper,
            width: 1400,
          }}
        >
          {DRAFT.slice(0, Math.max(0, typed))}
          <span style={{ display: 'inline-block', width: 4, height: 56, marginLeft: 4, verticalAlign: 'middle', backgroundColor: C.paper, opacity: frame % 20 < 10 ? 1 : 0 }} />
        </div>
      </div>
    </Ink>
  )
}
