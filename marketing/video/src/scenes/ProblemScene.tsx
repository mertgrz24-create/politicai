import { Easing, Interactive, interpolate, useCurrentFrame } from 'remotion'
import { C, SERIF, rise } from '../brand/theme'
import { Paper } from '../components/Ui'

// Fictional, party-neutral headlines: texture that shows the agenda never stops.
const FEED = [
  ['09:02', 'Aylık enflasyon verisi açıklandı'],
  ['09:05', 'Belediye meclisi bütçeyi görüşüyor'],
  ['09:07', 'Yeni metro hattı yarın açılıyor'],
  ['09:11', 'Ara tatil takvimi belli oldu'],
  ['09:14', 'Aile hekimliğinde yeni düzenleme'],
  ['09:18', 'Kıyı düzenlemesi için ihale açıldı'],
]

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <Paper>
      <div style={{ display: 'flex', height: '100%', alignItems: 'center', gap: 80 }}>
        <Interactive.Div
          name="Headline"
          style={{
            flex: '0 0 880px',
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
          Gündem hiç durmuyor.
        </Interactive.Div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {FEED.map(([time, title], i) => (
            <div
              key={time}
              style={{
                ...rise(frame, 24 + i * 9),
                display: 'flex',
                gap: 24,
                alignItems: 'baseline',
                padding: '20px 28px',
                whiteSpace: 'nowrap',
                backgroundColor: C.surface,
                border: `2px solid ${C.line}`,
                borderRadius: 18,
              }}
            >
              <span style={{ fontSize: 30, fontWeight: 600, color: C.accent, fontVariantNumeric: 'tabular-nums' }}>{time}</span>
              <span style={{ fontSize: 34, fontWeight: 600 }}>{title}</span>
            </div>
          ))}
        </div>
      </div>
    </Paper>
  )
}
