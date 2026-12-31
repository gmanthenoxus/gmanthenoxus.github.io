// The scope freezer's rules: list what you want to build, then give features up one at a
// time until one is left.

export const MAX_FEATURES = 12
export const MAX_NAME = 32
export const MAX_FEATURE = 44

export interface Feature {
  id: number
  text: string
}

export const tidy = (text: string) => text.replace(/\s+/g, ' ').trim()

/** Adds a feature, or gives back the same list when it is empty, a repeat or one too many. */
export function add(list: Feature[], text: string): Feature[] {
  const clean = tidy(text).slice(0, MAX_FEATURE)
  if (!clean || list.length >= MAX_FEATURES) return list
  if (list.some((f) => f.text.toLowerCase() === clean.toLowerCase())) return list
  return [...list, { id: Math.max(0, ...list.map((f) => f.id)) + 1, text: clean }]
}

/** The last one can't be given up. */
export const drop = (list: Feature[], id: number) => (list.length > 1 ? list.filter((f) => f.id !== id) : list)
