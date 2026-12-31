// The shared card engine.
//
// Three interactions on this site end in a downloadable image: the Sporelo player card,
// the anime character sheet and the music playlist cover. LANE-INTERACTIONS.md calls that
// one piece of machinery rather than three, and this is the machinery. Each card module
// only describes what goes on the card; nothing below knows what a card is about.
//
// Canvas 2D, no dependencies. The two scope docs both specify canvas, and the reason to
// hold that line is mobile Safari: html-to-image and SVG-with-webfonts both have known
// font failures there, and a share card that renders wrong on the phone it is shared from
// is worthless. The cost is real and worth naming: layout here is arithmetic, not CSS.
//
// One honesty note on determinism. Both specs ask for "same answers, same card". What is
// actually deterministic is the CONTENT: the grid draw, the name, the palette, all seeded
// from the profile. Pixel output can differ by a hair between font rasterisers on
// different platforms. That is fine for the share mechanic (two people with the same
// profile compare labels, not pixels) but do not write an acceptance test that hashes a PNG.

import {
  BORDER,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  INK,
  LIFT,
  PAPER,
} from './tokens'

export interface Surface {
  canvas: HTMLCanvasElement
  c: CanvasRenderingContext2D
  w: number
  h: number
}

export function makeSurface(w: number, h: number): Surface {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')
  if (!c) throw new Error('2D canvas context unavailable')
  c.textBaseline = 'alphabetic'
  return { canvas, c, w, h }
}

/* ------------------------------------------------------------------ fonts */

// Canvas does not trigger a webfont download the way the DOM does: setting ctx.font to a
// face the browser has not loaded silently falls back and you get a card in Helvetica.
// Every card render awaits this first.
const FONT_SPECS = [
  `900 100px ${FONT_DISPLAY}`,
  `800 100px ${FONT_DISPLAY}`,
  `400 20px ${FONT_BODY}`,
  `500 20px ${FONT_BODY}`,
  `700 20px ${FONT_BODY}`,
  `500 20px ${FONT_MONO}`,
  `700 20px ${FONT_MONO}`,
]

let fontsReady: Promise<void> | null = null

export function ensureFonts(): Promise<void> {
  if (fontsReady) return fontsReady
  fontsReady = (async () => {
    if (typeof document === 'undefined' || !document.fonts) return
    await Promise.all(
      FONT_SPECS.map((spec) => document.fonts.load(spec).catch(() => undefined)),
    )
    await document.fonts.ready
  })()
  return fontsReady
}

/* ------------------------------------------------------------------ shapes */

export function roundRectPath(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2)
  c.beginPath()
  c.moveTo(x + rad, y)
  c.lineTo(x + w - rad, y)
  c.quadraticCurveTo(x + w, y, x + w, y + rad)
  c.lineTo(x + w, y + h - rad)
  c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h)
  c.lineTo(x + rad, y + h)
  c.quadraticCurveTo(x, y + h, x, y + h - rad)
  c.lineTo(x, y + rad)
  c.quadraticCurveTo(x, y, x + rad, y)
  c.closePath()
}

export interface SlabOptions {
  x: number
  y: number
  w: number
  h: number
  fill?: string
  radius?: number
  /** Hard offset shadow distance. 0 removes it. Never blurred: that is the system's one physical rule. */
  lift?: number
  border?: number
  borderColor?: string
  shadowColor?: string
}

/** A bordered block with a hard offset shadow. The single most repeated shape in Titan. */
export function slab(c: CanvasRenderingContext2D, o: SlabOptions) {
  const r = o.radius ?? 18
  const lift = o.lift ?? LIFT
  const bw = o.border ?? BORDER
  if (lift > 0) {
    c.fillStyle = o.shadowColor ?? INK
    roundRectPath(c, o.x + lift, o.y + lift, o.w, o.h, r)
    c.fill()
  }
  c.fillStyle = o.fill ?? PAPER
  roundRectPath(c, o.x, o.y, o.w, o.h, r)
  c.fill()
  if (bw > 0) {
    c.lineWidth = bw
    c.strokeStyle = o.borderColor ?? INK
    roundRectPath(c, o.x + bw / 2, o.y + bw / 2, o.w - bw, o.h - bw, r)
    c.stroke()
  }
}

export function rect(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
) {
  c.fillStyle = fill
  c.fillRect(x, y, w, h)
}

/* -------------------------------------------------------------------- text */

/** Manual letter spacing. ctx.letterSpacing exists but only landed in Safari 17.4, and
 *  these cards have to render on older phones, so tracking is drawn by hand. */
export function measureTracked(
  c: CanvasRenderingContext2D,
  text: string,
  tracking: number,
): number {
  if (tracking === 0) return c.measureText(text).width
  let w = 0
  for (const ch of text) w += c.measureText(ch).width + tracking
  return w - tracking
}

export type Align = 'left' | 'center' | 'right'

export function drawText(
  c: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  opts: { font: string; color: string; tracking?: number; align?: Align } ,
) {
  c.font = opts.font
  c.fillStyle = opts.color
  const tracking = opts.tracking ?? 0
  const width = measureTracked(c, text, tracking)
  let startX = x
  if (opts.align === 'center') startX = x - width / 2
  if (opts.align === 'right') startX = x - width
  if (tracking === 0) {
    c.fillText(text, startX, y)
    return width
  }
  let cx = startX
  for (const ch of text) {
    c.fillText(ch, cx, y)
    cx += c.measureText(ch).width + tracking
  }
  return width
}

function cut(c: CanvasRenderingContext2D, word: string, maxWidth: number, tracking: number): string[] {
  const parts = ['']
  for (const ch of word) {
    const last = parts.length - 1
    if (parts[last] && measureTracked(c, parts[last] + ch, tracking) > maxWidth) parts.push(ch)
    else parts[last] += ch
  }
  return parts
}

export function wrap(
  c: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  font: string,
  tracking = 0,
  hard = false,
): string[] {
  c.font = font
  let words = text.split(/\s+/).filter(Boolean)
  // A word wider than the card has nowhere to break, so with `hard` it is cut to fit.
  if (hard) words = words.flatMap((w) => cut(c, w, maxWidth, tracking))
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (measureTracked(c, next, tracking) <= maxWidth || !line) {
      line = next
    } else {
      lines.push(line)
      line = word
    }
  }
  if (line) lines.push(line)
  return lines
}

export interface FitResult {
  size: number
  lines: string[]
}

/** Shrink a size until the text wraps into at most `maxLines` inside `maxWidth`.
 *  Used everywhere a user-supplied string lands on a card: a 4-word playstyle name and a
 *  1-word one must both look deliberate, and neither may ever overflow the block. */
export function fitBlock(
  c: CanvasRenderingContext2D,
  text: string,
  opts: {
    maxWidth: number
    maxLines: number
    max: number
    min: number
    font: (size: number) => string
    trackingEm?: number
    /** Used with lineHeightEm to also cap the block's total height, so a three-line name
     *  cannot quietly push the block below it off the card. */
    maxHeight?: number
    lineHeightEm?: number
  },
): FitResult {
  const step = Math.max(1, Math.round((opts.max - opts.min) / 60))
  const lhEm = opts.lineHeightEm ?? 1
  for (let size = opts.max; size >= opts.min; size -= step) {
    const tracking = (opts.trackingEm ?? 0) * size
    const lines = wrap(c, text, opts.maxWidth, opts.font(size), tracking)
    const tall = opts.maxHeight != null && lines.length * size * lhEm > opts.maxHeight
    // wrap() can only break on spaces, so a single long word ("CHERRY-PICKING") comes back
    // as one over-wide line and silently runs off the card. Measure every line, not just
    // the line count. Found by rendering the card and looking at it.
    const wide = lines.some((l) => measureTracked(c, l, tracking) > opts.maxWidth)
    if (lines.length <= opts.maxLines && !tall && !wide) return { size, lines }
  }
  const tracking = (opts.trackingEm ?? 0) * opts.min
  const lines = wrap(c, text, opts.maxWidth, opts.font(opts.min), tracking, true).slice(
    0,
    opts.maxLines,
  )
  return { size: opts.min, lines }
}

/** Draw wrapped lines. `y` is the baseline of the first line. Returns the next free y. */
export function drawLines(
  c: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  y: number,
  opts: {
    font: string
    color: string
    lineHeight: number
    tracking?: number
    align?: Align
  },
): number {
  let cy = y
  for (const line of lines) {
    drawText(c, line, x, cy, {
      font: opts.font,
      color: opts.color,
      tracking: opts.tracking,
      align: opts.align,
    })
    cy += opts.lineHeight
  }
  return cy - opts.lineHeight
}

/* -------------------------------------------------------------------- marks */

/** A drawn tick. The system forbids emoji as icons, and pulling lucide into a canvas
 *  render means parsing SVG paths at runtime, so the handful of marks a card needs are
 *  drawn with the same stroke weight the icon set uses. */
export function tick(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  weight = 5,
) {
  c.strokeStyle = color
  c.lineWidth = weight
  c.lineCap = 'square'
  c.lineJoin = 'miter'
  c.beginPath()
  c.moveTo(x, y + size * 0.52)
  c.lineTo(x + size * 0.36, y + size * 0.86)
  c.lineTo(x + size, y + size * 0.14)
  c.stroke()
}

export function cross(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  weight = 5,
) {
  c.strokeStyle = color
  c.lineWidth = weight
  c.lineCap = 'square'
  c.beginPath()
  c.moveTo(x, y)
  c.lineTo(x + size, y + size)
  c.moveTo(x + size, y)
  c.lineTo(x, y + size)
  c.stroke()
}

/** Diagonal hatching, clipped to the current path's box. Marks a bar as starved without
 *  relying on colour alone, which matters because the two starved slots are the argument
 *  the Sporelo card exists to make. */
export function hatch(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  gap = 14,
  weight = 4,
) {
  c.save()
  c.beginPath()
  c.rect(x, y, w, h)
  c.clip()
  c.strokeStyle = color
  c.lineWidth = weight
  for (let i = -h; i < w + h; i += gap) {
    c.beginPath()
    c.moveTo(x + i, y + h)
    c.lineTo(x + i + h, y)
    c.stroke()
  }
  c.restore()
}

/* --------------------------------------------------------------- randomness */

/** FNV-1a. Same string in, same number out, in every browser and forever. */
export function hashString(s: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** mulberry32. Seeded, tiny, good enough for choosing 24 tropes and a palette. */
export function prng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function shuffle<T>(items: T[], rand: () => number): T[] {
  const out = items.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = out[i]
    out[i] = out[j]
    out[j] = tmp
  }
  return out
}

/* ------------------------------------------------------------------ export */

export function toBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('canvas.toBlob returned null'))),
      type,
      quality,
    )
  })
}

/** JPEG under a byte ceiling. Spotify's upload path is fussy about file size and the
 *  cover generator's whole value is that the file actually uploads, so the quality search
 *  is part of the product, not an optimisation. */
export async function toJpegUnder(
  canvas: HTMLCanvasElement,
  maxBytes: number,
): Promise<Blob> {
  let last: Blob | null = null
  for (const q of [0.92, 0.86, 0.8, 0.72, 0.64, 0.55]) {
    const blob = await toBlob(canvas, 'image/jpeg', q)
    last = blob
    if (blob.size <= maxBytes) return blob
  }
  if (!last) throw new Error('JPEG encode failed')
  return last
}

export function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  // Revoked on the next frame rather than immediately: iOS Safari can abandon the
  // download if the object URL disappears in the same tick as the click.
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

/** Filename-safe slug for downloads. */
export function slug(s: string, fallback: string): string {
  const out = s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  return out || fallback
}
