import { interpolate, useCurrentFrame } from 'remotion'
import { C, EASE_OUT, EASE_SHARP, SERIF } from '../brand/theme'
import { VFrame } from './Frame'

const SIZE = 132
const LINE = SIZE * 1.12
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

// One masked line slot: the old word leaves upward, the new word rises from below (kinetic "mask reveal").
const Slot: React.FC<{ from?: string; to?: string; inAt: number; outAt?: number; enterAt?: number; color?: string; fromColor?: string }> = ({ from, to, inAt, outAt, enterAt, color = C.danger, fromColor }) => {
  const frame = useCurrentFrame()
  const enterOld = interpolate(frame, [inAt, inAt + 8], [110, 0], { ...clamp, easing: EASE_SHARP })
  const leaveOld = outAt === undefined ? 0 : interpolate(frame, [outAt, outAt + 6], [0, -110], { ...clamp, easing: EASE_OUT })
  const enterNew = enterAt === undefined ? 110 : interpolate(frame, [enterAt, enterAt + 8], [110, 0], { ...clamp, easing: EASE_SHARP })
  return (
    <div aria-hidden style={{ position: 'relative', height: LINE, overflow: 'hidden' }}>
      {from && <div style={{ position: 'absolute', translate: `0px ${enterOld + leaveOld}%`, color: fromColor }}>{from}</div>}
      {to && <div style={{ position: 'absolute', translate: `0px ${enterNew}%`, color }}>{to}</div>}
    </div>
  )
}

// "Gündem seni beklemez." → "seni beklemez." leaves → "Gündemden geri kalma!" lands.
// The suffix "den" keeps the final line grammatical. Then a held, empty pause before the release.
export const VBeatScene: React.FC = () => {
  const frame = useCurrentFrame()
  const OUT = 40
  const IN = 48
  const suffix = interpolate(frame, [IN - 2, IN + 6], [110, 0], { ...clamp, easing: EASE_SHARP })
  return (
    <VFrame tone="tension" center>
      <div
        aria-label={frame < IN ? 'Gündem seni beklemez.' : 'Gündemden geri kalma!'}
        style={{
          width: '100%',
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: SIZE,
          lineHeight: 1.12,
          letterSpacing: '-0.02em',
          opacity: interpolate(frame, [84, 90], [1, 0], clamp),
        }}
      >
        <div aria-hidden style={{ display: 'flex', height: LINE, overflow: 'hidden' }}>
          <span style={{ translate: `0px ${interpolate(frame, [2, 10], [110, 0], { ...clamp, easing: EASE_SHARP })}%` }}>Gündem</span>
          <span style={{ translate: `0px ${suffix}%` }}>den</span>
        </div>
        <Slot from="seni" to="geri" inAt={4} outAt={OUT} enterAt={IN} color={C.ink} />
        <Slot from="beklemez." fromColor={C.danger} to="kalma!" inAt={6} outAt={OUT + 2} enterAt={IN + 2} />
      </div>
    </VFrame>
  )
}
