// Playlist cover generator. 640 x 640, exported as JPEG.
//
// This is the one output in the set that does not get posted once and forgotten: it sits
// inside somebody's Spotify permanently and every friend who opens that playlist sees it.
// Two consequences drive every decision below.
//
// 1. It has to be a real cover, not a Noxus advert. The credit mark is deliberately small
//    (mono, 13px, one corner). Too prominent and people crop it or do not use the cover at
//    all, which kills the distribution that makes the idea worth building. That trade is
//    live and should be tested on Moses' own playlists before it ships.
// 2. Type and generated geometry only, no image model. Zero marginal cost per cover, which
//    is what lets it be a tool people come back to rather than a demo.
//
// Everything is seeded from the playlist name plus the vibe words, so the same input always
// returns the same cover. Typing the name again does not reroll the design, which matters
// the day someone loses the file and wants the same cover back.

import {
  drawLines,
  drawText,
  fitBlock,
  hashString,
  makeSurface,
  prng,
  rect,
  slab,
  type Surface,
} from './engine'
import { INK, PAPER, TRACK_DISPLAY, TRACK_MONO, display, mono } from './tokens'

export const COVER = 640
/** Spotify's upload path is fussy about file size. Stay well under. */
export const COVER_MAX_BYTES = 256_000

export type CoverTemplate = 'stack' | 'slab' | 'bars' | 'field'
export const COVER_TEMPLATES: CoverTemplate[] = ['stack', 'slab', 'bars', 'field']

export interface CoverData {
  name: string
  /** A couple of words about the vibe. Drives the palette and the geometry, and gets printed. */
  vibe: string
  template?: CoverTemplate | 'auto'
  /** Small mark, one corner. Empty string removes it. */
  credit?: string
}

/** Authored palettes, not generated colour. Each pairs a ground with the text colour it was
 *  contrast-checked against, the same rule the site's lane colours follow. Random HSL would
 *  produce covers that fail contrast about a third of the time, which is how a generator
 *  gets a reputation for ugly output. */
interface Palette {
  bg: string
  on: string
  accent: string
  onAccent: string
}

const PALETTES: Palette[] = [
  { bg: '#5b22e0', on: PAPER, accent: '#ffb020', onAccent: INK }, // music violet
  { bg: '#0a0a0a', on: PAPER, accent: '#ff3d81', onAccent: INK }, // ink / pink
  { bg: '#fff6ec', on: INK, accent: '#0047ff', onAccent: PAPER }, // paper / blue
  { bg: '#ff5a1f', on: INK, accent: '#0a0a0a', onAccent: PAPER }, // orange / ink
  { bg: '#00c2ff', on: INK, accent: '#5b22e0', onAccent: PAPER }, // cyan / violet
  { bg: '#0a0a0a', on: PAPER, accent: '#00a85a', onAccent: INK }, // ink / green
  { bg: '#ffb020', on: INK, accent: '#5b22e0', onAccent: PAPER }, // amber / violet
  { bg: '#fff6ec', on: INK, accent: '#ff3d81', onAccent: INK }, // paper / pink
]

export function drawPlaylistCover(data: CoverData): Surface {
  const s = makeSurface(COVER, COVER)
  const { c } = s
  const seed = hashString(`${data.name.trim().toLowerCase()}|${data.vibe.trim().toLowerCase()}`)
  const rand = prng(seed)
  const pal = PALETTES[seed % PALETTES.length]
  const template: CoverTemplate =
    !data.template || data.template === 'auto'
      ? COVER_TEMPLATES[Math.floor(rand() * COVER_TEMPLATES.length)]
      : data.template

  const name = data.name.trim() || 'Untitled'
  const vibe = data.vibe.trim()
  const credit = data.credit ?? 'noxus'

  rect(c, 0, 0, COVER, COVER, pal.bg)

  if (template === 'stack') stack(c, name, vibe, pal)
  else if (template === 'slab') slabCover(c, name, vibe, pal)
  else if (template === 'bars') bars(c, name, vibe, pal, rand, credit)
  else field(c, name, vibe, pal, rand)

  // The bar template puts its own mark inside the name band, because the corner it would
  // otherwise sit in is covered by bars and the mark disappears into them.
  if (credit && template !== 'bars') mark(c, credit, pal.on, COVER - 18, COVER - 16)

  return s
}

/* ------------------------------------------------------------- templates */

/** Type is the whole image. Name set as large as it will go, flush left, bottom aligned. */
function stack(c: CanvasRenderingContext2D, name: string, vibe: string, pal: Palette) {
  const m = 44
  const w = COVER - m * 2
  const fit = fitBlock(c, name.toUpperCase(), {
    maxWidth: w,
    maxLines: 4,
    max: 116,
    min: 34,
    font: display,
    trackingEm: TRACK_DISPLAY,
    lineHeightEm: 0.9,
    maxHeight: 400,
  })
  const lh = fit.size * 0.9
  const bottom = COVER - 96
  const top = bottom - (fit.lines.length - 1) * lh - fit.size * 0.76
  drawLines(c, fit.lines, m, bottom - (fit.lines.length - 1) * lh, {
    font: display(fit.size),
    color: pal.on,
    lineHeight: lh,
    tracking: fit.size * TRACK_DISPLAY,
  })
  rect(c, m, Math.max(96, top - 40), 120, 14, pal.accent)
  if (vibe) {
    drawText(c, vibe.toUpperCase(), m, 76, {
      font: mono(17),
      color: pal.accent,
      tracking: 17 * TRACK_MONO,
    })
  }
}

/** The Titan physical rule at cover scale: one hard-offset block on a flat ground. */
function slabCover(c: CanvasRenderingContext2D, name: string, vibe: string, pal: Palette) {
  rect(c, 0, 0, COVER, COVER, pal.accent)
  const w = 480
  const h = 340
  const x = (COVER - w) / 2 - 8
  const y = (COVER - h) / 2 - 8
  slab(c, { x, y, w, h, fill: pal.bg, radius: 14, lift: 16, border: 5, borderColor: INK })
  const fit = fitBlock(c, name.toUpperCase(), {
    maxWidth: w - 64,
    maxLines: 3,
    max: 156,
    min: 28,
    font: display,
    trackingEm: TRACK_DISPLAY,
    lineHeightEm: 0.94,
    maxHeight: 190,
  })
  const lh = fit.size * 0.94
  const blockH = fit.lines.length * lh
  const first = y + (h - blockH) / 2 + fit.size * 0.82
  drawLines(c, fit.lines, COVER / 2 - 8, first, {
    font: display(fit.size),
    color: pal.on,
    lineHeight: lh,
    tracking: fit.size * TRACK_DISPLAY,
    align: 'center',
  })
  if (vibe) {
    drawText(c, vibe.toUpperCase(), COVER / 2 - 8, y + h - 34, {
      font: mono(16),
      color: pal.on,
      tracking: 16 * TRACK_MONO,
      align: 'center',
    })
  }
}

/** A seeded bar field. Reads as a level meter without pretending to be one: it is not
 *  derived from audio, and nothing on the cover claims it is. */
function bars(
  c: CanvasRenderingContext2D,
  name: string,
  vibe: string,
  pal: Palette,
  rand: () => number,
  credit: string,
) {
  const bandY = 226
  const bandH = 188
  const cols = 22
  const gap = 4
  const bw = (COVER - gap * (cols - 1)) / cols
  // Bars hang from the top edge and rise from the bottom, stopping at the band. Drawing
  // them full-height and painting the band over them left stubs poking out of the top
  // that read as a rendering bug rather than a decision. Found by looking at the output.
  for (let i = 0; i < cols; i++) {
    const x = i * (bw + gap)
    const top = 30 + Math.floor(rand() * (bandY - 30))
    const bottom = 40 + Math.floor(rand() * (COVER - bandY - bandH - 40))
    c.fillStyle = i % 3 === 0 ? pal.accent : pal.on
    c.fillRect(x, 0, bw, top)
    c.fillRect(x, COVER - bottom, bw, bottom)
  }
  rect(c, 0, bandY, COVER, bandH, pal.bg)
  rect(c, 0, bandY, COVER, 5, INK)
  rect(c, 0, bandY + bandH - 5, COVER, 5, INK)
  const fit = fitBlock(c, name.toUpperCase(), {
    maxWidth: COVER - 72,
    maxLines: 2,
    max: 74,
    min: 26,
    font: display,
    trackingEm: TRACK_DISPLAY,
    lineHeightEm: 0.94,
    maxHeight: 118,
  })
  const lh = fit.size * 0.94
  const blockH = fit.lines.length * lh
  const first = bandY + (bandH - 26 - blockH) / 2 + fit.size * 0.84
  drawLines(c, fit.lines, COVER / 2, first, {
    font: display(fit.size),
    color: pal.on,
    lineHeight: lh,
    tracking: fit.size * TRACK_DISPLAY,
    align: 'center',
  })
  if (vibe) {
    drawText(c, vibe.toUpperCase(), 30, bandY + bandH - 24, {
      font: mono(15),
      color: pal.accent,
      tracking: 15 * TRACK_MONO,
    })
  }
  if (credit) mark(c, credit, pal.on, COVER - 24, bandY + bandH - 24)
}

/** Modular geometry: a seeded 4x4 field of quarter circles, discs and splits, then the
 *  name in a solid band so the type never sits on top of the pattern. */
function field(
  c: CanvasRenderingContext2D,
  name: string,
  vibe: string,
  pal: Palette,
  rand: () => number,
) {
  const n = 4
  const tile = COVER / n
  for (let i = 0; i < n * n; i++) {
    const x = (i % n) * tile
    const y = Math.floor(i / n) * tile
    const fill = rand() < 0.45 ? pal.accent : pal.on
    const kind = Math.floor(rand() * 4)
    c.save()
    c.beginPath()
    c.rect(x, y, tile, tile)
    c.clip()
    c.fillStyle = fill
    if (kind === 0) {
      const corner = Math.floor(rand() * 4)
      const cx = corner === 0 || corner === 3 ? x : x + tile
      const cy = corner < 2 ? y : y + tile
      c.beginPath()
      c.moveTo(cx, cy)
      c.arc(cx, cy, tile, 0, Math.PI * 2)
      c.fill()
    } else if (kind === 1) {
      c.beginPath()
      c.arc(x + tile / 2, y + tile / 2, tile * 0.34, 0, Math.PI * 2)
      c.fill()
    } else if (kind === 2) {
      c.beginPath()
      c.moveTo(x, y + tile)
      c.lineTo(x + tile, y + tile)
      c.lineTo(x + tile, y)
      c.closePath()
      c.fill()
    } else {
      c.fillRect(x, y + tile * 0.5, tile, tile * 0.5)
    }
    c.restore()
  }

  const bandH = 200
  const bandY = COVER - bandH
  rect(c, 0, bandY, COVER, bandH, pal.bg)
  rect(c, 0, bandY, COVER, 5, INK)
  const fit = fitBlock(c, name.toUpperCase(), {
    maxWidth: COVER - 88,
    maxLines: 2,
    max: 72,
    min: 26,
    font: display,
    trackingEm: TRACK_DISPLAY,
    lineHeightEm: 0.94,
    maxHeight: 120,
  })
  const lh = fit.size * 0.94
  drawLines(c, fit.lines, 44, bandY + 74 - (fit.lines.length - 1) * lh * 0.5, {
    font: display(fit.size),
    color: pal.on,
    lineHeight: lh,
    tracking: fit.size * TRACK_DISPLAY,
  })
  if (vibe) {
    drawText(c, vibe.toUpperCase(), 44, COVER - 44, {
      font: mono(15),
      color: pal.accent,
      tracking: 15 * TRACK_MONO,
    })
  }
}

/** The credit. Small on purpose, see the note at the top of this file. */
function mark(
  c: CanvasRenderingContext2D,
  credit: string,
  color: string,
  x: number,
  y: number,
) {
  c.save()
  c.globalAlpha = 0.7
  drawText(c, credit.toLowerCase(), x, y, {
    font: mono(13, 500),
    color,
    tracking: 13 * TRACK_MONO,
    align: 'right',
  })
  c.restore()
}

/** Preview strip helper: the same name rendered in all four templates. Used by the card
 *  lab so the templates get judged against each other rather than one at a time. */
export function allTemplates(data: CoverData): { template: CoverTemplate; surface: Surface }[] {
  return COVER_TEMPLATES.map((template) => ({
    template,
    surface: drawPlaylistCover({ ...data, template }),
  }))
}
