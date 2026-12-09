import { AbsoluteFill } from 'remotion'
import { C, SANS } from '../brand/theme'

// 1080×1920 frame. Safe area keeps clear of social app chrome: 200 px top, 320 px bottom, 120 px sides (clear of the right-hand action icons).
export const V_PAD = { top: 200, bottom: 320, side: 120 }
export const V_WIDTH = 1080 - V_PAD.side * 2

// Light grounds only: tension on the app's tint, release on the brightest surface.
export const VFrame: React.FC<{ children: React.ReactNode; tone: 'tension' | 'release'; center?: boolean }> = ({ children, tone, center }) => (
  <AbsoluteFill
    style={{
      backgroundColor: tone === 'tension' ? C.tint : C.surface,
      color: C.ink,
      fontFamily: SANS,
      padding: `${V_PAD.top}px ${V_PAD.side}px ${V_PAD.bottom}px`,
      justifyContent: center ? 'center' : 'flex-start',
      alignItems: center ? 'center' : 'stretch',
    }}
  >
    {children}
  </AbsoluteFill>
)
