// German Volume Training: ten sets of ten at about 60% of the most you can lift once, with
// 60 to 90 seconds between sets. Figures checked 31 December 2026.

export type Unit = 'kg' | 'lb'

const KIT = {
  kg: { bar: 20, plates: [25, 20, 15, 10, 5, 2.5, 1.25], max: 500 },
  lb: { bar: 45, plates: [45, 35, 25, 10, 5, 2.5], max: 1100 },
}

export interface Load {
  weight: number
  bar: number
  /** plates for one side of the bar, heaviest first */
  side: number[]
}

/** The weight for every set, rounded to what fits on a bar. Null when the number can't be right. */
export function load(best: number, unit: Unit): Load | null {
  const { bar, plates, max } = KIT[unit]
  if (!(best > 0 && best <= max)) return null
  const step = plates[plates.length - 1] * 2
  const weight = Math.round((best * 0.6) / step) * step
  const side: number[] = []
  let left = (weight - bar) / 2
  for (const p of plates) {
    while (left >= p) {
      side.push(p)
      left -= p
    }
  }
  return { weight, bar, side }
}

/** Seconds as 1:05. */
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
