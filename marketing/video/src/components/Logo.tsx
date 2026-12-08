import logo from '../brand/logo.json'
import { C } from '../brand/theme'

type MarkProps = {
  size: number
  // 0 → 1 progress for each draft line and for the approval check.
  lines?: [number, number, number]
  check?: number
  tile?: string
  stroke?: string
}

// The brand mark: a terracotta card with three draft lines; the last one ends in an approval check.
export const Mark: React.FC<MarkProps> = ({ size, lines = [1, 1, 1], check = 1, tile = C.accent, stroke = C.surface }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: 'block', overflow: 'visible' }}>
    <rect width="64" height="64" rx={logo.mark.tile.radius} fill={tile} />
    <g fill="none" stroke={stroke} strokeWidth={logo.mark.stroke} strokeLinecap="round" strokeLinejoin="round">
      {logo.mark.lines.map((d, i) => (
        <path key={d} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lines[i]} opacity={lines[i] > 0 ? 1 : 0} />
      ))}
      <path d={logo.mark.check} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - check} opacity={check > 0 ? 1 : 0} />
    </g>
  </svg>
)

// The outlined wordmark (name from logo.json); height follows the font size used when it was built.
export const Wordmark: React.FC<{ height: number; color?: string }> = ({ height, color = C.ink }) => {
  const { d, width, size, baseline } = logo.wordmark
  const top = baseline - size
  const viewHeight = size + 14
  return (
    <svg height={height} width={(height * width) / viewHeight} viewBox={`0 ${top} ${width} ${viewHeight}`} style={{ display: 'block' }}>
      <path d={d} fill={color} />
    </svg>
  )
}

// Horizontal lockup, same geometry as marketing/brand/logo-lockup.svg (viewBox width × 80).
const GAP = 18
const PAD = 8
const LOCKUP_WIDTH = PAD + 64 + GAP + logo.wordmark.width + PAD

type LockupProps = MarkProps & {
  // Wordmark reveal: 0 → 1 fades it in while it slides 12 units toward the mark.
  word?: number
  color?: string
}

export const Lockup: React.FC<LockupProps> = ({ size, lines, check, word = 1, color = C.ink }) => (
  <svg height={size} width={(size * LOCKUP_WIDTH) / 80} viewBox={`0 0 ${LOCKUP_WIDTH} 80`} style={{ display: 'block', overflow: 'visible' }}>
    <g transform={`translate(${PAD} 8)`}>
      <Mark size={64} lines={lines} check={check} />
    </g>
    <path transform={`translate(${PAD + 64 + GAP + (1 - word) * 12} 8)`} d={logo.wordmark.d} fill={color} opacity={word} />
  </svg>
)
