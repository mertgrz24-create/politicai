import { interpolate, useCurrentFrame } from 'remotion'
import { C, SERIF, rise } from '../brand/theme'
import { AgendaClock, Card, Paper, ToneBadge, type Tone } from '../components/Ui'

// Fictional sample drafts for a fictional rate decision; no party, person or claim beyond the headline.
const DRAFTS: { tone: Tone; text: string }[] = [
  { tone: 'sert', text: 'Faiz kararı doğrudan vatandaşın cebine dokunuyor. Esnafın krediye erişimi takipçisi olacağımız ilk konu.' },
  { tone: 'uzlasmaci', text: 'Kararın üreticiye ve ev bütçesine etkisini birlikte izleyelim. Kalıcı istikrar için her öneriye açığız.' },
  { tone: 'espriyle', text: 'Faiz haberini okuyan herkes aynı anda hesap makinesini açtı. Sonuçları birlikte konuşalım.' },
]
const READY_AT = 66

// 16–21.5 s: the same 09:02 news, three tones in seconds. The minute does not move.
export const SpeedScene: React.FC = () => {
  const frame = useCurrentFrame()
  const seconds = Math.min(5, Math.floor(interpolate(frame, [18, READY_AT], [0, 5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })))
  return (
    <Paper>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...rise(frame, 0) }}>
        <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 104, lineHeight: 1.1 }}>Aynı dakika, üç ton.</div>
        <AgendaClock from={9 * 60 + 2} to={9 * 60 + 2} start={0} end={1} color={C.success} size={52} />
      </div>
      <div style={{ ...rise(frame, 6), display: 'flex', gap: 24, alignItems: 'baseline', fontSize: 40, marginTop: 28, color: C.muted }}>
        <span style={{ color: C.accent, fontWeight: 700 }}>Faiz kararı açıklandı</span>
        <span>· Taslaklar {frame < READY_AT ? 'hazırlanıyor' : 'hazır'}</span>
        <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, color: C.ink }}>0:0{seconds}</span>
      </div>
      <div style={{ display: 'flex', gap: 40, flex: 1, marginTop: 48, paddingBottom: 20 }}>
        {DRAFTS.map((draft, i) => (
          <Card key={draft.tone} style={{ ...rise(frame, READY_AT + i * 3), flex: 1, display: 'flex', flexDirection: 'column' }}>
            <ToneBadge tone={draft.tone} />
            <div style={{ fontSize: 42, lineHeight: 1.4, marginTop: 28 }}>{draft.text}</div>
          </Card>
        ))}
      </div>
    </Paper>
  )
}
