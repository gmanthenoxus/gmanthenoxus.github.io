// Sporelo player card. 1080 x 1350, per SCOPE-hooper.md §13.
//
// WHAT IS ON THE CARD AND WHAT IS NOT.
//
// The card carries the artefact: the name, the eight numbers, and the one figure a person
// cannot work out for themselves. Everything that explains, qualifies or comments on the
// build lives on the results page instead, where there is room to read it. §13 lists the
// tell, the bag and the overall explainer as card contents; that list was written before
// anyone had seen the card at full size, and at full size the prose crowds the thing people
// actually share. Those three are now page content. `SporeloResult` below is the shape the
// results page gets; `SporeloCardData` is the subset the card draws.
//
// The percentile line stays on the card on purpose. It is one line, it is a fact rather
// than a comment, and it is the only figure on the card that a reader cannot reconstruct
// from the bars, which is what makes the card worth posting twice.
//
// Layout is identical across every sport. Only labels and the accent change, which is
// what makes a new sport a JSON file rather than a build.

import {
  drawLines,
  drawText,
  fitBlock,
  hatch,
  makeSurface,
  rect,
  slab,
  type Surface,
} from './engine'
import {
  BORDER,
  INK,
  INK_SOFT,
  LANES,
  OFF,
  PAPER,
  PAPER_2,
  TRACK_DISPLAY,
  TRACK_MONO,
  display,
  mono,
  type LaneName,
} from './tokens'

export interface SporeloSlot {
  /** Sport-specific label, e.g. "Finishing". Comes from the sport pack, never hardcoded. */
  label: string
  /** 25 to 99. The floor is 25 and the card's bars are drawn against that floor, not zero. */
  value: number
}

/** What the card draws. Nothing here is optional and nothing here is commentary. */
export interface SporeloCardData {
  sport: string
  frame: string
  name: string
  overall: number
  slots: SporeloSlot[]
  percentile: string
  /** Where the card points. Must be a page that exists before this ships. */
  url: string
  lane?: LaneName
}

/** What the results page gets. The card takes this too, structurally: the extra fields are
 *  simply not drawn. Keep the writing for these three, they are the best copy in the build.
 *  They just belong under the card rather than on it. */
export interface SporeloResult extends SporeloCardData {
  /** Carries the "a 99 is arithmetically impossible" argument. Page, under the overall. */
  overallNote: string
  /** What opponents will do to this build. Page, and it is the sting. */
  tell: string
  /** Three lines on what the build genuinely does well. Page. */
  bag: string[]
}

export const SPORELO_W = 1080
export const SPORELO_H = 1350

const M = 56 // page margin
const INNER = SPORELO_W - M * 2 // 968

/** Indices of the two lowest and two highest slots. Ties break on order, which matches the
 *  engine's name assembler: both read the same sorted list, so the card can never mark a
 *  different pair than the one the name was built from. */
function ranked(slots: SporeloSlot[]) {
  const order = slots
    .map((s, i) => ({ i, v: s.value }))
    .sort((a, b) => a.v - b.v || a.i - b.i)
  return {
    starved: new Set(order.slice(0, 2).map((o) => o.i)),
    strongest: new Set(order.slice(-2).map((o) => o.i)),
  }
}

export function drawSporeloCard(data: SporeloCardData): Surface {
  const s = makeSurface(SPORELO_W, SPORELO_H)
  const { c } = s
  const lane = LANES[data.lane ?? 'sports']

  rect(c, 0, 0, SPORELO_W, SPORELO_H, PAPER)

  /* ---- header band ---- */
  rect(c, 0, 0, SPORELO_W, 120, lane.fill)
  rect(c, 0, 120 - BORDER, SPORELO_W, BORDER, INK)
  drawText(c, 'SPORELO', M, 76, {
    font: mono(34),
    color: lane.on,
    tracking: 34 * TRACK_MONO,
  })
  drawText(c, 'PLAYER CARD', SPORELO_W - M, 76, {
    font: mono(24),
    color: lane.on,
    tracking: 24 * TRACK_MONO,
    align: 'right',
  })

  /* ---- playstyle name ----
     Bottom-aligned in a fixed box so a one-line name and a three-line name both sit on the
     same baseline. Top-aligning them makes short names look like a mistake. */
  drawText(c, 'PLAYSTYLE', M, 178, {
    font: mono(22),
    color: INK_SOFT,
    tracking: 22 * TRACK_MONO,
  })
  const nameBottom = 424
  const fit = fitBlock(c, data.name.toUpperCase(), {
    maxWidth: INNER,
    maxLines: 3,
    max: 132,
    min: 58,
    font: display,
    trackingEm: TRACK_DISPLAY,
    lineHeightEm: 0.94,
    maxHeight: 232,
  })
  const nameLH = fit.size * 0.94
  drawLines(c, fit.lines, M, nameBottom - (fit.lines.length - 1) * nameLH, {
    font: display(fit.size),
    color: INK,
    lineHeight: nameLH,
    tracking: fit.size * TRACK_DISPLAY,
  })

  /* ---- the strip: sport, frame, overall ----
     Three facts, equal weight, one row. Replaces both the old header repeat of the sport
     and the standalone overall badge that used to need a paragraph beside it. */
  const stripY = 460
  const stripH = 116
  const gap = 16
  const cellW = (INNER - gap * 2) / 3
  const cells: { label: string; value: string }[] = [
    { label: 'SPORT', value: data.sport },
    { label: 'FRAME', value: data.frame },
    { label: 'OVERALL', value: String(data.overall) },
  ]
  cells.forEach((cell, i) => {
    const x = M + i * (cellW + gap)
    const isOverall = i === 2
    slab(c, {
      x,
      y: stripY,
      w: cellW,
      h: stripH,
      fill: isOverall ? lane.fill : PAPER_2,
      radius: 14,
      lift: 9,
    })
    drawText(c, cell.label, x + cellW / 2, stripY + 38, {
      font: mono(18),
      color: isOverall ? lane.on : INK_SOFT,
      tracking: 18 * TRACK_MONO,
      align: 'center',
    })
    const v = fitBlock(c, cell.value.toUpperCase(), {
      maxWidth: cellW - 32,
      maxLines: 1,
      max: 54,
      min: 24,
      font: display,
      trackingEm: TRACK_DISPLAY,
    })
    drawText(c, v.lines[0] ?? '', x + cellW / 2, stripY + 92, {
      font: display(v.size),
      color: isOverall ? lane.on : INK,
      tracking: v.size * TRACK_DISPLAY,
      align: 'center',
    })
  })

  /* ---- attribute bars ----
     These get the room the prose used to take. Bars are drawn against the 25-point floor,
     not zero: at zero-based scale every build looks two-thirds full and the starved slots
     stop reading as starved. The real number is printed beside every bar, so the scale
     flatters nobody. */
  const { starved, strongest } = ranked(data.slots)
  const barTop = 650
  const rowH = 66
  const trackX = 356
  const trackW = 404
  const barH = 32
  const tagW = 138
  const tagX = SPORELO_W - M - tagW

  data.slots.forEach((slot, i) => {
    const y = barTop + i * rowH
    const isStarved = starved.has(i)
    const isStrong = strongest.has(i)

    drawText(c, slot.label.toUpperCase(), M, y + 25, {
      font: mono(24),
      color: isStarved ? INK_SOFT : INK,
      tracking: 24 * TRACK_MONO,
    })

    c.fillStyle = OFF
    c.fillRect(trackX, y, trackW, barH)
    const pct = Math.max(0, Math.min(1, (slot.value - 25) / 74))
    const fillW = Math.max(8, Math.round(trackW * pct))
    c.fillStyle = isStrong ? lane.fill : INK
    c.fillRect(trackX, y, fillW, barH)
    // A starved slot's bar is nearly empty, and nearly-empty reads as "unfinished" rather
    // than "chosen". Hatching the empty remainder makes the sacrifice look deliberate,
    // and it survives greyscale and colourblind viewing, which colour alone would not.
    if (isStarved) {
      hatch(c, trackX + fillW, y, trackW - fillW, barH, INK_SOFT, 14, 3)
    }
    c.lineWidth = 3
    c.strokeStyle = INK
    c.strokeRect(trackX + 1.5, y + 1.5, trackW - 3, barH - 3)

    drawText(c, String(slot.value), trackX + trackW + 68, y + 29, {
      font: display(36),
      color: INK,
      tracking: 36 * TRACK_DISPLAY,
      align: 'right',
    })

    if (isStarved || isStrong) {
      slab(c, {
        x: tagX,
        y: y + 2,
        w: tagW,
        h: 28,
        fill: isStrong ? lane.fill : PAPER,
        radius: 6,
        lift: 0,
        border: 3,
      })
      drawText(c, isStrong ? 'STRENGTH' : 'STARVED', tagX + tagW / 2, y + 22, {
        font: mono(16),
        color: INK,
        tracking: 16 * TRACK_MONO,
        align: 'center',
      })
    }
  })

  /* ---- footer: percentile, mark, url ---- */
  const footH = 132
  const footY = SPORELO_H - footH
  rect(c, 0, footY, SPORELO_W, footH, PAPER_2)
  rect(c, 0, footY, SPORELO_W, BORDER, INK)
  const pctLines = fitBlock(c, data.percentile.toUpperCase(), {
    maxWidth: INNER - 200,
    maxLines: 2,
    max: 22,
    min: 16,
    font: (n) => mono(n),
    trackingEm: TRACK_MONO,
  })
  drawLines(c, pctLines.lines, M, footY + 48, {
    font: mono(pctLines.size),
    color: INK,
    lineHeight: 28,
    tracking: pctLines.size * TRACK_MONO,
  })
  drawText(c, data.url.toUpperCase(), M, footY + 106, {
    font: mono(19),
    color: INK_SOFT,
    tracking: 19 * TRACK_MONO,
  })
  drawText(c, 'SPORELO', SPORELO_W - M, footY + 106, {
    font: display(34),
    color: INK,
    tracking: 34 * TRACK_DISPLAY,
    align: 'right',
  })

  return s
}
