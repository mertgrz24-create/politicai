import { interpolate, useCurrentFrame } from 'remotion'
import { C, EASE_SHARP } from '../brand/theme'
import { AgendaClock, KineticLine } from '../components/Ui'
import { VFrame } from './Frame'

// Anonymous roles and skeleton text only: no real people, no party, no invented quotes.
const POSTS = [
  ['M', 'Bir milletvekili', '37 dk önce', [0.92, 0.7]],
  ['G', 'Bir gazeteci', '31 dk önce', [0.85, 0.55]],
  ['B', 'Bir belediye başkanı', '24 dk önce', [0.95, 0.62]],
  ['K', 'Bir kanaat önderi', '12 dk önce', [0.8, 0.4]],
] as const

// Everyone else has already spoken.
export const VOthersScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <VFrame tone="tension">
      <AgendaClock from={9 * 60 + 41} to={9 * 60 + 44} start={0} end={100} size={48} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 64 }}>
        <KineticLine text="Gündem çoktan konuştu." start={4} size={140} accentWords={['çoktan']} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {POSTS.map(([initial, role, ago, bars], i) => (
            <div
              key={role}
              style={{
                display: 'flex',
                gap: 24,
                alignItems: 'flex-start',
                backgroundColor: C.surface,
                border: `2px solid ${C.line}`,
                borderRadius: 18,
                padding: '24px 28px',
                opacity: interpolate(frame, [12 + i * 4, 18 + i * 4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                translate: interpolate(frame, [12 + i * 4, 18 + i * 4], ['64px 0px', '0px 0px'], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: EASE_SHARP,
                }),
              }}
            >
              <span style={{ flex: '0 0 68px', height: 68, borderRadius: 999, backgroundColor: C.tint, display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 700, color: C.muted }}>
                {initial}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 34, display: 'flex', gap: 16 }}>
                  <span style={{ fontWeight: 700 }}>{role}</span>
                  <span style={{ color: C.danger, fontWeight: 600 }}>{ago}</span>
                </div>
                {bars.map((width, j) => (
                  <div key={j} style={{ height: 14, borderRadius: 7, backgroundColor: C.line, width: `${width * 100}%`, marginTop: 14 }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </VFrame>
  )
}
