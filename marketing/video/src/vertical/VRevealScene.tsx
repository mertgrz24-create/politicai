import { interpolate, useCurrentFrame } from 'remotion'
import { EASE_IN, SERIF, progress, rise } from '../brand/theme'
import { Lockup } from '../components/Logo'
import { VFrame } from './Frame'

// Release: the brightest ground and the calm brand motion; the mark writes its three draft lines.
export const VRevealScene: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <VFrame tone="release" center>
      <div
        style={{
          opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN }),
          scale: interpolate(frame, [0, 24], [0.96, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN }),
        }}
      >
        <Lockup size={150} lines={[progress(frame, 8), progress(frame, 11), progress(frame, 14, 6)]} check={progress(frame, 22, 18)} word={progress(frame, 30)} />
      </div>
      <div style={{ ...rise(frame, 48), fontFamily: SERIF, fontWeight: 500, fontSize: 92, lineHeight: 1.15, textAlign: 'center', marginTop: 96 }}>
        Haber düştüğü an, üç taslak hazır.
      </div>
    </VFrame>
  )
}
