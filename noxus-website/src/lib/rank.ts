// Rank correlation, the same measure the black tax analysis uses. It runs in the page
// because the reader picks which countries count, so the answer can't be stored.

function ranks(v: number[]): number[] {
  const sorted = [...v].sort((a, b) => a - b)
  // Ties share the middle of the places they cover, which matches pandas' default.
  return v.map((x) => (sorted.indexOf(x) + sorted.lastIndexOf(x)) / 2)
}

/** -1 to 1. Null when there is nothing to compare: under two points, or no variation. */
export function rankCorrelation(a: number[], b: number[]): number | null {
  if (a.length < 2 || a.length !== b.length) return null
  const ra = ranks(a)
  const rb = ranks(b)
  const mean = (a.length - 1) / 2
  let top = 0
  let da = 0
  let db = 0
  ra.forEach((x, i) => {
    top += (x - mean) * (rb[i] - mean)
    da += (x - mean) ** 2
    db += (rb[i] - mean) ** 2
  })
  return da === 0 || db === 0 ? null : top / Math.sqrt(da * db)
}
