// Anime character card, 1080 x 1350. The person you turned out to be, what they're called, and
// three things that happen to them. It gets read about 310px wide on a phone, so nothing on it
// is smaller than 34px here. The 25-square grid it used to carry could not be read at that size.

import { FIGURES, speedLines, type Tone } from './figures'
import { drawLines, drawText, fitBlock, makeSurface, rect, slab, type Surface } from './engine'
import { BORDER, INK, LANES, PAPER, PAPER_2, TRACK_DISPLAY, TRACK_MONO, body, display, mono } from './tokens'
import type { Role } from '../lib/sheet'

export interface CharacterSheetData {
  archetype: string
  role: Role
  beats: string[]
  url: string
}

export const SHEET_W = 1080
export const SHEET_H = 1350

const M = 54
const PIC = 760

export function drawCharacterSheet(data: CharacterSheetData): Surface {
  const s = makeSurface(SHEET_W, SHEET_H)
  const { c } = s
  const lane = LANES.anime
  const tone: Record<Tone, string> = { ink: INK, paper: PAPER, lane: lane.fill }

  /* ---- the picture ---- */
  rect(c, 0, 0, SHEET_W, PIC, PAPER_2)
  c.save()
  c.beginPath()
  c.rect(0, 0, SHEET_W, PIC)
  c.clip()
  c.fillStyle = lane.fill
  c.fill(new Path2D(speedLines(SHEET_W / 2, 400, 390, 1000)))
  const k = PIC / 400
  c.translate((SHEET_W - PIC) / 2, 0)
  c.scale(k, k)
  c.lineJoin = 'round'
  for (const shape of FIGURES[data.role]) {
    const path = new Path2D(shape.d)
    c.fillStyle = tone[shape.fill]
    c.fill(path)
    if (!shape.line) continue
    c.strokeStyle = INK
    c.lineWidth = 7
    c.stroke(path)
  }
  c.restore()

  /* ---- role, stamped low on the picture so it stays clear of hair, horns and buns ---- */
  const roleText = data.role.toUpperCase()
  const roleY = PIC - 116
  c.font = display(50)
  const roleW = Math.round(c.measureText(roleText).width) + 56
  slab(c, { x: M, y: roleY, w: roleW, h: 84, fill: PAPER, radius: 10, lift: 9 })
  drawText(c, roleText, M + roleW / 2, roleY + 60, {
    font: display(50),
    color: INK,
    tracking: 50 * TRACK_DISPLAY,
    align: 'center',
  })

  /* ---- name ---- */
  rect(c, 0, PIC, SHEET_W, SHEET_H - PIC, INK)
  const name = fitBlock(c, data.archetype.toUpperCase(), {
    maxWidth: SHEET_W - M * 2,
    maxLines: 2,
    max: 128,
    min: 70,
    font: display,
    trackingEm: TRACK_DISPLAY,
    lineHeightEm: 0.94,
    maxHeight: 226,
  })
  const lh = name.size * 0.94
  // Sits in the middle of its band, whether it takes one line or two.
  const top = PIC + 32 + (226 - lh * name.lines.length) / 2
  drawLines(c, name.lines, M, top + name.size * 0.82, {
    font: display(name.size),
    color: PAPER,
    lineHeight: lh,
    tracking: name.size * TRACK_DISPLAY,
  })

  /* ---- three beats ---- */
  const gap = 20
  const w = (SHEET_W - M * 2 - gap * 2) / 3
  const y = PIC + 284
  const h = 184
  data.beats.forEach((beat, i) => {
    const x = M + i * (w + gap)
    slab(c, { x, y, w, h, fill: lane.fill, radius: 14, lift: 0, border: BORDER })
    const fit = fitBlock(c, beat, {
      maxWidth: w - 22,
      maxLines: 3,
      max: 44,
      min: 34,
      font: (n) => body(n, 700),
      trackingEm: 0,
    })
    const line = fit.size * 1.14
    drawLines(c, fit.lines, x + w / 2, y + (h - line * fit.lines.length) / 2 + fit.size * 0.86, {
      font: body(fit.size, 700),
      color: lane.on,
      lineHeight: line,
      align: 'center',
    })
  })

  drawText(c, data.url.toUpperCase(), M, SHEET_H - 50, { font: mono(34), color: PAPER, tracking: 34 * TRACK_MONO })
  drawText(c, 'NOXUS', SHEET_W - M, SHEET_H - 48, {
    font: display(42),
    color: PAPER,
    tracking: 42 * TRACK_DISPLAY,
    align: 'right',
  })
  return s
}
