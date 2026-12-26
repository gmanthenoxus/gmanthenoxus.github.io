// Price-to-work maths for the GTA 6 report. Pure functions, shared by the reader's own
// numbers and the sandbox so the two can't disagree. Same method as the analysis repo:
// a month of work is 40 hours x 52 / 12.

export const MONTH_HOURS = (40 * 52) / 12

/** What a PS5 and GTA 6 cost in Nigeria: shop console, plus the US game price in naira. */
export const nigeriaTotal = (consoleNaira: number, gameUsd: number, nairaPerUsd: number) =>
  consoleNaira + gameUsd * nairaPerUsd

export const naira = (n: number) => `₦${Math.round(n).toLocaleString('en-GB')}`

export const usd = (n: number, dp = 2) =>
  `$${n.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp })}`

/** One decimal place, no trailing ".0", with the right singular. */
export const count = (n: number, unit: string) => {
  const text = n.toLocaleString('en-GB', { maximumFractionDigits: n < 100 ? 1 : 0 })
  return `${text} ${unit}${text === '1' ? '' : 's'}`
}
