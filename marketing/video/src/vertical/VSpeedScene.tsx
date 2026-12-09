import { interpolate, useCurrentFrame } from 'remotion'
import { C, SERIF, rise } from '../brand/theme'
import { AgendaClock, Card, ToneBadge, type Tone } from '../components/Ui'
import { VFrame } from './Frame'

// Fictional sample drafts for a fictional rate decision; no party, person or claim beyond the headline.
const DRAFTS: { tone: Tone; text: string }[] = [
  { tone: 'sert', text: 'Faiz kararı doğrudan vatandaşın cebine dokunuyor. Esnafın krediye erişimi takipçisi olacağımız ilk konu.' },
  { tone: 'uzlasmaci', text: 'Kararın üreticiye ve ev bütçesine etkisini birlikte izleyelim. Kalıcı istikrar için her öneriye açığız.' },
  { tone: 'espriyle', text: 'Faiz haberini okuyan herkes aynı anda hesap makinesini açtı. Sonuçları birlikte konuşalım.' },
]
const READY_AT = 66

// The same 09:02 news, three tones in seconds. The minute does not move.
export const VSpeedScene: React.FC = () => {
  const frame = useCurrentFrame()
  const seconds = Math.min(5, Math.floor(interpolate(frame, [18, READY_AT], [0, 5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })))
  return (
    <VFrame tone="release">
      <div style={{ ...rise(frame, 0), display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <AgendaClock from={9 * 60 + 2} to={9 * 60 + 2} start={0} end={1} color={C.success} size={48} />
        <span style={{ fontSize: 40, color: C.muted }}>
          Taslaklar {frame < READY_AT ? 'hazırlanıyor' : 'hazır'}{' '}
          <b style={{ fontVariantNumeric: 'tabular-nums', color: C.ink }}>0:0{seconds}</b>
        </span>
      </div>
      <div style={{ ...rise(frame, 3), fontFamily: SERIF, fontWeight: 600, fontSize: 112, lineHeight: 1.08, marginTop: 36 }}>
        Aynı dakika,
        <br />
        üç ton.
      </div>
      <div style={{ ...rise(frame, 6), fontSize: 40, fontWeight: 700, color: C.accent, marginTop: 20 }}>Faiz kararı açıklandı</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 40 }}>
        {DRAFTS.map((draft, i) => (
          <Card key={draft.tone} style={{ ...rise(frame, READY_AT + i * 3), padding: 34 }}>
            <ToneBadge tone={draft.tone} size={30} />
            <div style={{ fontSize: 38, lineHeight: 1.36, marginTop: 18 }}>{draft.text}</div>
          </Card>
        ))}
      </div>
    </VFrame>
  )
}
