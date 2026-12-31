// The rules of the small Dead or Injured on its own page. Same marking as the real game,
// one digit shorter.

export const CODE_LENGTH = 3
export const TRIES = 6

/** Dead: right number, right spot. Injured: right number, wrong spot. */
export function markGuess(guess: string, code: string): { dead: number; injured: number } {
  const dead = [...guess].filter((d, i) => d === code[i]).length
  const right = [...guess].filter((d) => code.includes(d)).length
  return { dead, injured: right - dead }
}

/** No digit appears twice. `random` is passed in so tests can fix it. */
export function makeCode(random: () => number = Math.random): string {
  const digits = [...'0123456789']
  let code = ''
  while (code.length < CODE_LENGTH) code += digits.splice(Math.floor(random() * digits.length), 1)[0]
  return code
}
