// Scope card. 1080 x 1350. The one feature you kept, big, and everything you gave up for it
// underneath with the date.

import { cross, drawLines, drawText, fitBlock, makeSurface, rect, slab, type Surface } from './engine'
import { BORDER, INK, INK_SOFT, LANES, PAPER, PAPER_2, TRACK_DISPLAY, TRACK_MONO, body, display, mono } from './tokens'

export interface ScopeCardData {
  project: string
  kept: string
  /** up to 11 */
  parked: string[]
  date: string
  url: string
}

const W = 1080
const H = 1350
const M = 56
const FOOT = 104

export function drawScopeCard(data: ScopeCardData): Surface {
  const s = makeSurface(W, H)
  const { c } = s
  const lane = LANES.tech
  const label = (text: string, x: number, y: number) =>
    drawText(c, text, x, y, { font: mono(32), color: INK_SOFT, tracking: 32 * TRACK_MONO })

  rect(c, 0, 0, W, H, PAPER)
  rect(c, 0, 0, W, 120, lane.fill)
  rect(c, 0, 120 - BORDER, W, BORDER, INK)
  drawText(c, `FROZEN ${data.date.toUpperCase()}`, M, 76, { font: mono(36), color: lane.on, tracking: 36 * TRACK_MONO })
  drawText(c, 'NOXUS', W - M, 78, {
    font: display(34),
    color: lane.on,
    tracking: 34 * TRACK_DISPLAY,
    align: 'right',
  })

  label('BUILDING', M, 182)
  const name = fitBlock(c, data.project.toUpperCase(), {
    maxWidth: W - M * 2,
    maxLines: 2,
    max: 150,
    min: 40,
    font: display,
    trackingEm: TRACK_DISPLAY,
    lineHeightEm: 0.96,
    maxHeight: 190,
  })
  const nameLH = name.size * 0.96
  drawLines(c, name.lines, M, 378 - (name.lines.length - 1) * nameLH, {
    font: display(name.size),
    color: INK,
    lineHeight: nameLH,
    tracking: name.size * TRACK_DISPLAY,
  })

  slab(c, { x: M, y: 424, w: W - M * 2, h: 236, fill: lane.fill, radius: 16, lift: 12 })
  drawText(c, 'THE ONLY THING IT DOES', M + 34, 474, {
    font: mono(32),
    color: lane.on,
    tracking: 32 * TRACK_MONO,
  })
  const kept = fitBlock(c, data.kept, {
    maxWidth: W - M * 2 - 68,
    maxLines: 2,
    max: 64,
    min: 34,
    font: (n) => body(n, 700),
    maxHeight: 150,
    lineHeightEm: 1.12,
  })
  const keptLH = kept.size * 1.12
  drawLines(c, kept.lines, M + 34, 582 - ((kept.lines.length - 1) * keptLH) / 2 + kept.size * 0.2, {
    font: body(kept.size, 700),
    color: lane.on,
    lineHeight: keptLH,
  })

  label('PARKED FOR LATER', M, 726)
  const top = 762
  // Eleven rows is the most there can be. Fewer get more room each, up to a point.
  const row = Math.min(66, (H - FOOT - 24 - top) / Math.max(1, data.parked.length))
  data.parked.forEach((text, i) => {
    const y = top + i * row
    const size = Math.min(34, row * 0.62)
    cross(c, M + 4, y + row / 2 - size * 0.3, size * 0.6, INK, 5)
    const fit = fitBlock(c, text, { maxWidth: W - M * 2 - 60, maxLines: 1, max: size, min: 18, font: (n) => body(n, 500) })
    drawText(c, fit.lines[0] ?? '', M + 54, y + row / 2 + fit.size * 0.35, { font: body(fit.size, 500), color: INK })
  })

  const footY = H - FOOT
  rect(c, 0, footY, W, FOOT, PAPER_2)
  rect(c, 0, footY, W, BORDER, INK)
  drawText(c, data.url.toUpperCase(), M, footY + 64, { font: mono(32), color: INK, tracking: 32 * TRACK_MONO })
  return s
}
