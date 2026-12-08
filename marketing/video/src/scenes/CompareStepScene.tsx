import { useCurrentFrame } from 'remotion'
import { C, rise } from '../brand/theme'
import { Card, Chip, Paper, StepHeader, ToneBadge, type Tone } from '../components/Ui'

// Fictional sample drafts for the fictional metro news — no party, person or slogan.
const DRAFTS: { tone: Tone; text: string; chars: number; flag?: string }[] = [
  {
    tone: 'sert',
    text: 'Yıllardır ertelenen hat sonunda açılıyor. Bu bir lütuf değil, vatandaşın hakkıydı. Takipçisi olacağız.',
    chars: 104,
  },
  {
    tone: 'uzlasmaci',
    text: 'Yeni hatta emeği geçen herkese teşekkürler. Ulaşım sorunu ortak akılla çözülür; destek vermeye hazırız.',
    chars: 104,
  },
  {
    tone: 'espriyle',
    text: 'Durakta kitap bitiren hemşehrilerimize kötü haber: yeni hatla okuma süreniz kısalıyor. Hayırlı olsun!',
    chars: 102,
    flag: '1 bayrak · gözden geçir',
  },
]

export const CompareStepScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <Paper>
      <StepHeader step={2} title="Üç taslağı karşılaştır" />
      <div style={{ display: 'flex', gap: 40, flex: 1, paddingBottom: 20 }}>
        {DRAFTS.map((draft, i) => (
          <Card key={draft.tone} style={{ ...rise(frame, 14 + i * 3), flex: 1, display: 'flex', flexDirection: 'column' }}>
            <ToneBadge tone={draft.tone} />
            <div style={{ fontSize: 40, lineHeight: 1.4, marginTop: 28, flex: 1 }}>{draft.text}</div>
            <div style={{ borderTop: `2px solid ${C.line}`, paddingTop: 20, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 28, color: C.muted, fontVariantNumeric: 'tabular-nums' }}>{draft.chars}/280</span>
              {draft.flag ? <Chip color={C.tone.espriyle}>{draft.flag}</Chip> : <Chip color={C.success}>Temiz</Chip>}
            </div>
          </Card>
        ))}
      </div>
    </Paper>
  )
}
