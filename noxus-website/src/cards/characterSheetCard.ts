// Anime character sheet card. 1080 x 1920, per SCOPE-character-sheet.md §11.
//
// WHAT IS ON THE CARD AND WHAT IS NOT.
//
// The card carries the result: archetype, role, the line where the sheet disagrees with
// you, and the grid. The sting and the prescription are now results-page content. §11 lists
// them as card contents, and they are good writing, but stacked under the grid they turned
// the card into a page. Cutting them bought 300px, which went into the grid: it sits lower,
// with room around it, and its labels are set larger. Label legibility at story dimensions
// on a phone is the single biggest risk on this card (§17.3), so that is where the space
// from the cut went.
//
// `CharacterSheetResult` is the shape the results page gets. `CharacterSheetData` is the
// subset the card draws.
//
// Marked and unmarked cells are separated by TWO signals, fill and a drawn mark, never by
// colour alone. §10 says the unmarked cells carry as much meaning as the marked ones, so
// they keep full-contrast ink labels; they are not greyed out.

import {
  drawLines,
  drawText,
  fitBlock,
  makeSurface,
  rect,
  roundRectPath,
  slab,
  tick,
  wrap,
  type Surface,
} from './engine'
import {
  BORDER,
  INK,
  INK_SOFT,
  LANES,
  PAPER,
  PAPER_2,
  TRACK_DISPLAY,
  TRACK_MONO,
  body,
  display,
  mono,
} from './tokens'

export interface TropeCell {
  label: string
  marked: boolean
  /** The centre square. Always marked, always the same universal trope. */
  free?: boolean
}

/** What the card draws. */
export interface CharacterSheetData {
  archetype: string
  role: string
  /** "You'd have said protagonist. The sheet says rival." Headline feature, not an edge case. */
  contradiction: string
  /** Exactly 25, in draw order, index 12 is the free square. */
  tropes: TropeCell[]
  url: string
}

/** What the results page gets. The Read, the Sting and the prescription are the reward for
 *  taking the quiz and they are read once, sitting down. The card is the thing that travels. */
export interface CharacterSheetResult extends CharacterSheetData {
  /** Two sentences describing the shape of this person. Page. */
  read?: string
  /** One sentence naming the flaw. Page, and it is the sting. */
  sting: string
  /** One real title chosen to break the pattern rather than confirm it. Page. */
  prescription: { title: string; line: string }
}

export const SHEET_W = 1080
export const SHEET_H = 1920

const M = 60

export function drawCharacterSheet(data: CharacterSheetData): Surface {
  const s = makeSurface(SHEET_W, SHEET_H)
  const { c } = s
  const lane = LANES.anime

  rect(c, 0, 0, SHEET_W, SHEET_H, PAPER)

  /* ---- header ---- */
  rect(c, 0, 0, SHEET_W, 112, lane.fill)
  rect(c, 0, 112 - BORDER, SHEET_W, BORDER, INK)
  drawText(c, 'CHARACTER SHEET', M, 72, {
    font: mono(30),
    color: lane.on,
    tracking: 30 * TRACK_MONO,
  })
  drawText(c, 'NOXUS', SHEET_W - M, 72, {
    font: display(32),
    color: lane.on,
    tracking: 32 * TRACK_DISPLAY,
    align: 'right',
  })

  /* ---- archetype ---- */
  drawText(c, 'ARCHETYPE', M, 172, {
    font: mono(21),
    color: INK_SOFT,
    tracking: 21 * TRACK_MONO,
  })
  const fit = fitBlock(c, data.archetype.toUpperCase(), {
    maxWidth: SHEET_W - M * 2,
    maxLines: 3,
    max: 124,
    min: 54,
    font: display,
    trackingEm: TRACK_DISPLAY,
    lineHeightEm: 0.94,
    maxHeight: 214,
  })
  const lh = fit.size * 0.94
  drawLines(c, fit.lines, M, 402 - (fit.lines.length - 1) * lh, {
    font: display(fit.size),
    color: INK,
    lineHeight: lh,
    tracking: fit.size * TRACK_DISPLAY,
  })

  /* ---- narrative role ---- */
  const roleY = 434
  c.font = display(40)
  const roleW = Math.round(c.measureText(data.role.toUpperCase()).width) + 60
  slab(c, { x: M, y: roleY, w: roleW, h: 66, fill: lane.fill, radius: 10, lift: 8 })
  drawText(c, data.role.toUpperCase(), M + roleW / 2, roleY + 48, {
    font: display(40),
    color: lane.on,
    tracking: 40 * TRACK_DISPLAY,
    align: 'center',
  })
  drawText(c, 'NARRATIVE ROLE', M + roleW + 28, roleY + 44, {
    font: mono(20),
    color: INK_SOFT,
    tracking: 20 * TRACK_MONO,
  })

  /* ---- contradiction ----
     §8: if the derived role disagrees with what they said they'd be, say so loudly. This is
     the one piece of prose that earns its place on the card, because it is the result
     itself rather than a comment on it. */
  const conY = 544
  const conH = 134
  slab(c, {
    x: M,
    y: conY,
    w: SHEET_W - M * 2,
    h: conH,
    fill: INK,
    radius: 16,
    lift: 10,
    border: 0,
  })
  const conLines = wrap(c, data.contradiction, SHEET_W - M * 2 - 64, body(33, 700)).slice(0, 2)
  const conStart = conLines.length === 1 ? conY + 84 : conY + 60
  drawLines(c, conLines, M + 32, conStart, {
    font: body(33, 700),
    color: PAPER,
    lineHeight: 42,
  })

  /* ---- grid legend ---- */
  drawText(c, 'THE 25 BEATS', M, 738, {
    font: mono(21),
    color: INK_SOFT,
    tracking: 21 * TRACK_MONO,
  })
  legendChip(c, SHEET_W - M - 300, 718, lane.fill, true, 'HITS')
  legendChip(c, SHEET_W - M - 150, 718, PAPER, false, 'AVOIDS')

  /* ---- the grid ----
     Held to the same margin as everything else. An earlier version ran it 20px wider each
     side to buy cell width, and on a card people screenshot, a block that does not line up
     with the blocks above it reads as a bug rather than a decision. The legibility came
     from the label size instead, which the cut prose paid for. */
  const gw = SHEET_W - M * 2
  const gx = M
  const gy = 786
  const cell = gw / 5 // 192

  data.tropes.slice(0, 25).forEach((t, i) => {
    const col = i % 5
    const row = Math.floor(i / 5)
    drawCell(c, gx + col * cell, gy + row * cell, cell, t, lane.fill)
  })

  // One heavy outline around the whole block, drawn last so it sits over the cell borders.
  c.lineWidth = BORDER
  c.strokeStyle = INK
  roundRectPath(c, gx + BORDER / 2, gy + BORDER / 2, gw - BORDER, gw - BORDER, 4)
  c.stroke()

  /* ---- footer ---- */
  const footH = 104
  const footY = SHEET_H - footH
  rect(c, 0, footY, SHEET_W, footH, PAPER_2)
  rect(c, 0, footY, SHEET_W, BORDER, INK)
  drawText(c, data.url.toUpperCase(), M, footY + 64, {
    font: mono(21),
    color: INK,
    tracking: 21 * TRACK_MONO,
  })
  drawText(c, 'NOXUS', SHEET_W - M, footY + 68, {
    font: display(34),
    color: INK,
    tracking: 34 * TRACK_DISPLAY,
    align: 'right',
  })

  return s
}

function legendChip(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  fill: string,
  marked: boolean,
  label: string,
) {
  slab(c, { x, y, w: 28, h: 28, fill, radius: 5, lift: 0, border: 3 })
  if (marked) tick(c, x + 6, y + 5, 17, INK, 4)
  drawText(c, label, x + 40, y + 22, {
    font: mono(18),
    color: INK,
    tracking: 18 * TRACK_MONO,
  })
}

function drawCell(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  t: TropeCell,
  accent: string,
) {
  c.fillStyle = t.marked ? accent : PAPER
  c.fillRect(x, y, size, size)
  c.lineWidth = 3
  c.strokeStyle = INK
  c.strokeRect(x + 1.5, y + 1.5, size - 3, size - 3)

  if (t.marked) tick(c, x + 15, y + 14, 23, INK, 5)
  if (t.free) {
    drawText(c, 'FREE', x + size - 15, y + 34, {
      font: mono(15),
      color: INK,
      tracking: 15 * TRACK_MONO,
      align: 'right',
    })
  }

  // Labels are centred in the space under the mark row.
  const pad = 14
  const fit = fitBlock(c, t.label.toUpperCase(), {
    maxWidth: size - pad * 2,
    maxLines: 3,
    max: 21,
    min: 13,
    font: (n) => body(n, 700),
    trackingEm: 0.01,
  })
  const lineH = fit.size * 1.22
  const blockH = fit.lines.length * lineH
  const startY = y + 54 + (size - 54 - blockH) / 2 + fit.size
  drawLines(c, fit.lines, x + size / 2, startY, {
    font: body(fit.size, 700),
    color: INK,
    lineHeight: lineH,
    align: 'center',
    tracking: fit.size * 0.01,
  })
}
