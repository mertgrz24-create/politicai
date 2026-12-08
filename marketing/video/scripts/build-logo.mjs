// Builds the Gündemde logo files from the brand geometry and the local Source Serif 4 font.
// Output: ../brand/*.svg (outlined, no font dependency) and src/brand/logo.json (for the video).
// Run: node scripts/build-logo.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import opentype from 'opentype.js'

const NAME = 'Gündemde'
const C = { paper: '#F7F3EC', surface: '#FFFDF9', ink: '#352E28', accent: '#9A4F35' }
const font = opentype.parse(readFileSync(new URL('../public/fonts/source-serif-4-600.ttf', import.meta.url)).buffer)

// Mark on a 64-unit grid: a terracotta card holding three draft lines; the last one ends in an approval check.
const MARK = {
  tile: { size: 64, radius: 14 },
  stroke: 6,
  lines: ['M16 20H48', 'M16 32H40', 'M16 44H24'],
  check: 'M31 43.5L36.5 49L48 37.5',
}
const markGroup = (x, y, scale, tile = C.accent, line = C.surface) => `
  <g transform="translate(${x} ${y}) scale(${scale})">
    <rect width="64" height="64" rx="${MARK.tile.radius}" fill="${tile}"/>
    <g fill="none" stroke="${line}" stroke-width="${MARK.stroke}" stroke-linecap="round" stroke-linejoin="round">
      ${[...MARK.lines, MARK.check].map(d => `<path d="${d}"/>`).join('\n      ')}
    </g>
  </g>`

// Wordmark outlined from the font: 52 units, baseline aligned with the bottom draft line of the mark.
const SIZE = 52, BASELINE = 47
const word = font.getPath(NAME, 0, BASELINE, SIZE)
const box = word.getBoundingBox()
const wordWidth = Math.ceil(box.x2)
// Serialise the commands ourselves: opentype.js 2.0 toPathData(2) emitted a NaN in the "t" glyph,
// and browsers stop drawing a path at the first invalid number.
const n = v => +v.toFixed(2)
const wordPath = word.commands.map(c => {
  if (c.type === 'M' || c.type === 'L') return `${c.type}${n(c.x)} ${n(c.y)}`
  if (c.type === 'Q') return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`
  if (c.type === 'C') return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`
  return 'Z'
}).join('')
if (/NaN/.test(wordPath)) throw new Error('Wordmark path contains NaN')
const GAP = 18, PAD = 8
const lockupWidth = PAD + 64 + GAP + wordWidth + PAD
const lockup = (bg, ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lockupWidth} 80" width="${lockupWidth * 3}" height="240" role="img" aria-label="${NAME}">
  ${bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ''}${markGroup(PAD, 8, 1)}
  <path transform="translate(${PAD + 64 + GAP} 8)" d="${wordPath}" fill="${ink}"/>
</svg>
`
const files = {
  'logo-mark.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256" role="img" aria-label="${NAME}">${markGroup(0, 0, 1)}
</svg>
`,
  'logo-mark-ink.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256" role="img" aria-label="${NAME}">${markGroup(0, 0, 1, C.ink, C.paper)}
</svg>
`,
  'logo-lockup.svg': lockup(null, C.ink),
  'logo-lockup-on-paper.svg': lockup(C.paper, C.ink),
  'logo-lockup-on-ink.svg': lockup(C.ink, C.paper),
  'wordmark.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${BASELINE - SIZE} ${wordWidth} ${SIZE + 14}" role="img" aria-label="${NAME}"><path d="${wordPath}" fill="${C.ink}"/></svg>
`,
}
for (const [name, svg] of Object.entries(files)) writeFileSync(new URL(`../../brand/${name}`, import.meta.url), svg)
writeFileSync(new URL('../src/brand/logo.json', import.meta.url), JSON.stringify({
  name: NAME, mark: MARK, wordmark: { d: wordPath, width: wordWidth, size: SIZE, baseline: BASELINE }, colors: C,
}, null, 2) + '\n')
console.log(`Wrote ${Object.keys(files).length} SVG files; wordmark width ${wordWidth}`)
