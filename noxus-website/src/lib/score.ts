// The rules of the small Sporelo on its own page. The plays are the record and the score
// is worked out from them, the same way round as the app.

export type Team = 0 | 1

export interface Play {
  team: Team
  points: 1 | 2
}

export const FIRST_TO = 7
const WIN_BY = 2

export const total = (plays: Play[], team: Team) =>
  plays.reduce((sum, p) => (p.team === team ? sum + p.points : sum), 0)

/** First to 7, win by 2. Null while the game is still on. */
export function winner(plays: Play[]): Team | null {
  const a = total(plays, 0)
  const b = total(plays, 1)
  if (Math.max(a, b) < FIRST_TO || Math.abs(a - b) < WIN_BY) return null
  return a > b ? 0 : 1
}

export const baskets = (plays: Play[], team: Team, points: 1 | 2) =>
  plays.filter((p) => p.team === team && p.points === points).length
