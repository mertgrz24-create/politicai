import { Easing, interpolate } from 'remotion'

// Brand tokens from .agents/brand.md (same values as the app's application.css).
export const C = {
  paper: '#F7F3EC',
  surface: '#FFFDF9',
  ink: '#352E28',
  muted: '#6E6256',
  line: '#DED5C8',
  accent: '#9A4F35',
  success: '#596044',
  danger: '#963F34',
  // Light tint from the app (--pa-tint); the vertical cut's tension ground.
  tint: '#F0E7DB',
  tone: { sert: '#963F34', uzlasmaci: '#596044', espriyle: '#705719' },
} as const

export const SERIF_FAMILY = 'Source Serif 4'
export const SANS_FAMILY = 'Source Sans 3'
// Quoted for CSS: an unquoted family name ending in a number is invalid and silently falls back.
export const SERIF = `"${SERIF_FAMILY}", Georgia, serif`
export const SANS = `"${SANS_FAMILY}", Arial, sans-serif`

// Motion language: calm-sharp, no overshoot. 12 frames = 0.4 s base duration at 30 fps.
export const EASE_IN = Easing.bezier(0.2, 0, 0, 1)
// Tension section (falling behind): kinetic-sharp, ease-out-expo, 6-frame entrances, 2-frame word stagger.
export const EASE_SHARP = Easing.bezier(0.16, 1, 0.3, 1)
// Exits: brand exit curve, used when words leave the frame.
export const EASE_OUT = Easing.bezier(0.4, 0, 1, 1)
export const BASE = 12
export const STAGGER = 3

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

// Crossfade + 32 px rise, used for supporting and repeated elements.
export const rise = (frame: number, start: number, duration = BASE) => ({
  opacity: interpolate(frame, [start, start + duration], [0, 1], { ...clamp, easing: EASE_IN }),
  translate: interpolate(frame, [start, start + duration], ['0px 32px', '0px 0px'], { ...clamp, easing: EASE_IN }),
})

// 0 → 1 progress for stroke draw-ons and other single-value tweens.
export const progress = (frame: number, start: number, duration = BASE) =>
  interpolate(frame, [start, start + duration], [0, 1], { ...clamp, easing: EASE_IN })
