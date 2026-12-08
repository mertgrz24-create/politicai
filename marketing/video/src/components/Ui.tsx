import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion'
import { C, EASE_IN, EASE_SHARP, SANS, SERIF, rise } from '../brand/theme'

// Paper background shared by every scene; the safe area is 140 px left/right, 100 px top/bottom.
export const Paper: React.FC<{ children: React.ReactNode; center?: boolean }> = ({ children, center }) => (
  <AbsoluteFill
    style={{
      backgroundColor: C.paper,
      color: C.ink,
      fontFamily: SANS,
      padding: '100px 140px',
      justifyContent: center ? 'center' : 'flex-start',
      alignItems: center ? 'center' : 'stretch',
    }}
  >
    {children}
  </AbsoluteFill>
)

// "1 / 3" label + step title; the UI below it is the hero of step scenes.
export const StepHeader: React.FC<{ step: number; title: string }> = ({ step, title }) => {
  const frame = useCurrentFrame()
  return (
    <div style={{ marginBottom: 56 }}>
      <div style={{ ...rise(frame, 0), fontSize: 44, fontWeight: 600, color: C.accent, letterSpacing: 2 }}>
        {step} / 3
      </div>
      <div style={{ ...rise(frame, 3), fontFamily: SERIF, fontWeight: 600, fontSize: 112, lineHeight: 1.1, marginTop: 8 }}>
        {title}
      </div>
    </div>
  )
}

export type Tone = 'sert' | 'uzlasmaci' | 'espriyle'
const TONE_LABEL: Record<Tone, string> = { sert: 'Sert', uzlasmaci: 'Uzlaşmacı', espriyle: 'Espriyle' }

export const ToneBadge: React.FC<{ tone: Tone; size?: number }> = ({ tone, size = 30 }) => (
  <span
    style={{
      display: 'inline-block',
      alignSelf: 'flex-start',
      backgroundColor: C.tone[tone],
      color: C.surface,
      fontWeight: 700,
      fontSize: size,
      padding: `${size * 0.2}px ${size * 0.6}px`,
      borderRadius: 999,
    }}
  >
    {TONE_LABEL[tone]}
  </span>
)

// Moderation chip: a calm text + dot, never colour alone.
export const Chip: React.FC<{ color: string; children: React.ReactNode; size?: number }> = ({ color, children, size = 28 }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: size, fontWeight: 600, color }}>
    <span style={{ width: size * 0.4, height: size * 0.4, borderRadius: 999, backgroundColor: color }} />
    {children}
  </span>
)

export const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      backgroundColor: C.surface,
      border: `2px solid ${C.line}`,
      borderRadius: 24,
      padding: 40,
      boxShadow: '0 2px 0 rgba(53, 46, 40, 0.04)',
      ...style,
    }}
  >
    {children}
  </div>
)

// A button that is pressed at `pressAt`: it darkens and settles from 0.96 back to 1 — no overshoot.
export const PressButton: React.FC<{ pressAt: number; children: React.ReactNode; size?: number }> = ({ pressAt, children, size = 36 }) => {
  const frame = useCurrentFrame()
  const pressed = frame >= pressAt
  return (
    <span
      style={{
        display: 'inline-block',
        backgroundColor: pressed ? '#7E3F2A' : C.accent,
        color: C.surface,
        fontWeight: 700,
        fontSize: size,
        padding: `${size * 0.45}px ${size * 1.1}px`,
        borderRadius: 14,
        scale: interpolate(frame, [pressAt - 4, pressAt, pressAt + 8], [1, 0.96, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_IN,
        }),
      }}
    >
      {children}
    </span>
  )
}

// Ink background for the tension section; same safe area as Paper.
export const Ink: React.FC<{ children: React.ReactNode; center?: boolean }> = ({ children, center }) => (
  <AbsoluteFill
    style={{
      backgroundColor: C.ink,
      color: C.paper,
      fontFamily: SANS,
      padding: '100px 140px',
      justifyContent: center ? 'center' : 'flex-start',
      alignItems: center ? 'center' : 'stretch',
    }}
  >
    {children}
  </AbsoluteFill>
)

// Kinetic headline: each word rises out of a mask (kinetic-typography "mask reveal"), 2 frames apart.
// The container keeps the full sentence as its accessible label.
export const KineticLine: React.FC<{ text: string; start: number; size: number; color?: string; accentWords?: string[]; accent?: string }> = ({
  text,
  start,
  size,
  color,
  accentWords = [],
  accent = C.danger,
}) => {
  const frame = useCurrentFrame()
  return (
    <div aria-label={text} style={{ fontFamily: SERIF, fontWeight: 600, fontSize: size, lineHeight: 1.08, letterSpacing: '-0.02em', color }}>
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: size * 0.12, marginRight: size * 0.25 }}>
          <span
            style={{
              display: 'inline-block',
              color: accentWords.includes(word) ? accent : undefined,
              translate: interpolate(frame, [start + i * 2, start + i * 2 + 8], ['0px 110%', '0px 0%'], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: EASE_SHARP,
              }),
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </div>
  )
}

// Clock that shows the agenda time; minutes advance with the scene to make the delay visible.
export const AgendaClock: React.FC<{ from: number; to: number; start: number; end: number; color?: string; size?: number }> = ({
  from,
  to,
  start,
  end,
  color = C.danger,
  size = 44,
}) => {
  const frame = useCurrentFrame()
  // Accelerating: slow first, then the minutes run away (ease-in on purpose).
  const minute = Math.round(interpolate(frame, [start, end], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic) }))
  const hh = String(Math.floor(minute / 60)).padStart(2, '0')
  const mm = String(minute % 60).padStart(2, '0')
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, fontSize: size, fontWeight: 700, color, fontVariantNumeric: 'tabular-nums' }}>
      <span style={{ width: size * 0.32, height: size * 0.32, borderRadius: 999, backgroundColor: color, opacity: frame % 30 < 15 ? 1 : 0.35 }} />
      {hh}:{mm}
    </div>
  )
}
