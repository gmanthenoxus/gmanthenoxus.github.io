// Titan tokens, mirrored for canvas.
//
// The CSS in src/styles/tokens.css cannot be read from a canvas context, so the values
// live here too. That is a duplication and duplications drift, so the rule is: the source
// of truth is docs/DESIGN-TOKENS.md, tokens.css is the DOM copy, this is the canvas copy,
// and a colour change edits all three in one go. Nothing here may be hand-picked.

export const INK = '#0a0a0a'
export const PAPER = '#fff6ec'
export const PAPER_2 = '#ffeedd'

/** Passion colours. Each one is paired with the text colour it is contrast-checked against. */
export const LANES = {
  sports: { fill: '#00a85a', on: INK },
  anime: { fill: '#ff3d81', on: INK },
  games: { fill: '#00c2ff', on: INK },
  music: { fill: '#5b22e0', on: PAPER },
  tech: { fill: '#ffb020', on: INK },
  fitness: { fill: '#ff5a1f', on: INK },
  sneakers: { fill: '#0047ff', on: PAPER },
} as const

export type LaneName = keyof typeof LANES

/** Muted ink for the second rank of information. Never used for anything under 14px on card. */
export const INK_SOFT = '#5b544c'
/** The unmarked-cell fill. Reads as off, still holds ink text at 12.9:1. */
export const OFF = '#e7ded3'

export const FONT_DISPLAY = 'Archivo'
export const FONT_BODY = 'Inter'
export const FONT_MONO = 'JetBrainsMono'

/** Display face is 900 and uppercase only, per the token doc. */
export const display = (size: number) => `900 ${size}px ${FONT_DISPLAY}, system-ui, sans-serif`
export const displayMid = (size: number) => `800 ${size}px ${FONT_DISPLAY}, system-ui, sans-serif`
export const body = (size: number, weight: 400 | 500 | 700 = 500) =>
  `${weight} ${size}px ${FONT_BODY}, system-ui, sans-serif`
export const mono = (size: number, weight: 500 | 700 = 700) =>
  `${weight} ${size}px ${FONT_MONO}, ui-monospace, monospace`

/** The physical rule: hard offset, never blurred. Scaled up for card dimensions. */
export const BORDER = 6
export const LIFT = 12
export const RADIUS_CARD = 22
export const RADIUS_BTN = 10
export const RADIUS_BADGE = 8

/** Mono labels are tracked +0.1em. At card sizes that is done by hand, see engine.tracked(). */
export const TRACK_MONO = 0.1
/** Display is tracked -0.04em. */
export const TRACK_DISPLAY = -0.04
