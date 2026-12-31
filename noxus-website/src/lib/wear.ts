// Cost per wear. Nobody knows how often they have worn a pair, so it is never asked for: it
// is estimated the same way for every pair from things anyone can see. The order is the
// answer. The numbers behind it are a guess, and the page says so.

export const USES = [
  { id: 'daily', label: 'Most days', perWeek: 4 },
  { id: 'sport', label: 'Gym or sport', perWeek: 2 },
  { id: 'out', label: 'Going out', perWeek: 1 },
  { id: 'special', label: 'Special occasions', perWeek: 0.25 },
] as const

// Condition keeps the estimate honest at both ends: a clean pair can't have 300 wears, and a
// wrecked one can't have 10.
export const CONDITIONS = [
  { id: 'new', label: 'Like new', min: 1, max: 10 },
  { id: 'creased', label: 'Creased', min: 10, max: 100 },
  { id: 'worn', label: 'Worn in', min: 60, max: 300 },
  { id: 'dying', label: 'Falling apart', min: 200, max: Infinity },
] as const

export const CURRENCIES = { GBP: '£', USD: '$', NGN: '₦' } as const
export type Currency = keyof typeof CURRENCIES

export interface Pair {
  id: number
  name: string
  price: number
  months: number
  use: (typeof USES)[number]['id']
  condition: (typeof CONDITIONS)[number]['id']
}

/** A sentence about what is wrong with the numbers, or null when they are fine. */
export function problem(price: number, months: number): string | null {
  if (!(price > 0 && price <= 10_000_000)) return 'Add what you paid.'
  if (!(months >= 1 && months <= 600)) return 'Add how many months you have had them.'
  return null
}

export function wears(p: Pick<Pair, 'months' | 'use' | 'condition'>): number {
  const days = p.months * 30.4
  const use = USES.find((u) => u.id === p.use)!
  const condition = CONDITIONS.find((c) => c.id === p.condition)!
  const guess = Math.max(condition.min, Math.min(condition.max, (days / 7) * use.perWeek))
  return Math.max(1, Math.round(Math.min(guess, days)))
}

export const costPerWear = (p: Pair) => p.price / wears(p)

/** Best value first. */
export const ranked = (pairs: Pair[]) => [...pairs].sort((a, b) => costPerWear(a) - costPerWear(b) || a.id - b.id)

/** What the like-new pairs cost altogether. */
export const unworn = (pairs: Pair[]) => pairs.filter((p) => p.condition === 'new').reduce((n, p) => n + p.price, 0)

export const money = (n: number, currency: Currency) =>
  CURRENCIES[currency] +
  n.toLocaleString('en-GB', n < 100 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 })
