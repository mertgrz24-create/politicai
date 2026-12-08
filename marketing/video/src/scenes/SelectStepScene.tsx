import { Interactive, useCurrentFrame } from 'remotion'
import { C, SERIF, rise } from '../brand/theme'
import { Card, PressButton, Paper, StepHeader } from '../components/Ui'

export const SelectStepScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <Paper>
      <StepHeader step={1} title="Haberi seç" />
      <Interactive.Div name="News card" style={{ ...rise(frame, 12) }}>
        <Card style={{ padding: 56 }}>
          <div style={{ fontSize: 32, color: C.muted, display: 'flex', gap: 24 }}>
            <span style={{ color: C.accent, fontWeight: 600 }}>Ulaşım</span>
            <span>Yerel kaynak</span>
            <span>09:07</span>
          </div>
          <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 72, lineHeight: 1.15, marginTop: 20 }}>
            Yeni metro hattı yarın açılıyor
          </div>
          <div style={{ fontSize: 40, lineHeight: 1.4, color: C.muted, marginTop: 20, maxWidth: 1300 }}>
            Hat, şehir merkezini sanayi bölgesine 24 dakikada bağlayacak. Günlük 120 bin yolcu bekleniyor.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 48 }}>
            <span style={{ fontSize: 36, fontWeight: 600, color: C.accent, textDecoration: 'underline', textUnderlineOffset: 8 }}>
              Kaynağı aç ↗
            </span>
            <PressButton pressAt={66} size={40}>
              Taslak üret
            </PressButton>
          </div>
        </Card>
      </Interactive.Div>
    </Paper>
  )
}
