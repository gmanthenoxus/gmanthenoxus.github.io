// Handle transforms, derived from Moses' two real name origins (ME.md):
//
//   "noxious" was too long and carried a bad meaning, so it got cut down to NOXUS.
//   "Gana" (surname) plus a school nickname gave GMAN.
//
// Every rule below is one of those two moves generalised, or a close cousin. They are
// DETERMINISTIC on purpose: the same word always returns the same list, so a handle
// someone likes is still there when they come back, and two people comparing the same
// word see the same thing. Randomising would make it a slot machine instead of a tool.

export interface Mangled {
  /** the candidate handle */
  handle: string
  /** the rule that produced it, shown to the user so each result teaches the move */
  rule: string
}

const VOWELS = 'aeiou'

const clean = (raw: string) =>
  raw
    .toLowerCase()
    .replace(/[^a-z]/g, '')
    .slice(0, 20)

const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s)

/** The stem: up to the first vowel-then-consonant boundary, which is roughly where
    "noxious" breaks into "nox". Falls back to the first three letters. */
function stem(w: string): string {
  for (let i = 1; i < w.length - 1; i++) {
    const isVowel = VOWELS.includes(w[i])
    const nextIsConsonant = !VOWELS.includes(w[i + 1])
    if (isVowel && nextIsConsonant) return w.slice(0, i + 2)
  }
  return w.slice(0, Math.min(3, w.length))
}

/** Strip vowels after the first letter. "noxious" becomes "nxs". */
function devowel(w: string): string {
  return w[0] + w.slice(1).replace(/[aeiou]/g, '')
}

export function mangle(raw: string): Mangled[] {
  const w = clean(raw)
  if (w.length < 2) return []

  const s = stem(w)
  const out: Mangled[] = []
  const push = (handle: string, rule: string) => {
    const h = cap(handle)
    // Skip anything that came back as the original word or a duplicate: showing
    // someone their own input back is not a result.
    if (h.toLowerCase() === w || out.some((o) => o.handle === h)) return
    if (h.length < 3) return
    out.push({ handle: h, rule })
  }

  push(s + 'us', 'Cut it short, close it off. This is the actual Noxus rule.')
  // Skipped for words starting with m, where the rule produces a stutter ("Mman").
  if (w[0] !== 'm') {
    push(w[0] + 'man', 'First letter plus man. This is how Gana became Gman.')
  }
  push(s + 'o', 'Cut it short, leave it open.')
  push(s + 'yx', 'Cut it short, sharpen the end.')
  push(devowel(w), 'Pull the vowels out and see what survives.')
  push(s + s[s.length - 1] + 'a', 'Double the last letter, soften it.')
  push(w.split('').reverse().join(''), 'Backwards. Sometimes it just works.')
  push(s + 'ix', 'Short stem, hard finish.')
  push(w.slice(0, 2) + w.slice(-2), 'Front two, back two, drop the middle.')

  return out
}
