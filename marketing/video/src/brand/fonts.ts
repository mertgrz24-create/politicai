import { loadFont } from '@remotion/fonts'
import { staticFile } from 'remotion'
import { SANS_FAMILY, SERIF_FAMILY } from './theme'

// Local SIL OFL fonts in public/fonts; loadFont delays rendering until they are ready.
const faces: [string, string, string][] = [
  [SERIF_FAMILY, '500', 'source-serif-4-500.ttf'],
  [SERIF_FAMILY, '600', 'source-serif-4-600.ttf'],
  [SANS_FAMILY, '400', 'source-sans-3-400.ttf'],
  [SANS_FAMILY, '600', 'source-sans-3-600.ttf'],
  [SANS_FAMILY, '700', 'source-sans-3-700.ttf'],
]

export const fontsReady = Promise.all(
  faces.map(([family, weight, file]) => loadFont({ family, weight, url: staticFile(`fonts/${file}`) })),
)
