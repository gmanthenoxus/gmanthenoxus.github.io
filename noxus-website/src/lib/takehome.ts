// UK take-home maths for the analysis reports. Pure functions, no state, so the
// "What about you" calculator and the "Run the country" sandbox share one source of
// truth and can never disagree with each other.
//
// Scope, stated so nobody mistakes this for a payslip:
// - England, Wales and NI income tax bands (Scotland has its own).
// - Employee Class 1 NI.
// - Universal Credit taper only, for someone already earning above their work
//   allowance. Work allowance, housing and children are out of scope.
// - No pension, student loan or tax code adjustments.

export interface TaxRules {
  personalAllowance: number // GBP a year
  basicBand: number // GBP a year taxed at basicRate, above the allowance
  basicRate: number // 0.20
  higherRate: number // 0.40
  niThreshold: number // GBP a year
  niUpperLimit: number // GBP a year
  niMainRate: number // 0.08
  niUpperRate: number // 0.02
  ucTaper: number // 0.55
}

// 2026/27. Source: HMRC rates and thresholds for employers 2026 to 2027, and the
// Universal Credit earnings taper (55p per GBP 1, confirmed on gov.uk Dec 2026).
export const RULES_2026: TaxRules = {
  personalAllowance: 12570,
  basicBand: 37700,
  basicRate: 0.2,
  higherRate: 0.4,
  niThreshold: 12570,
  niUpperLimit: 50270,
  niMainRate: 0.08,
  niUpperRate: 0.02,
  ucTaper: 0.55,
}

export const NLW_2026 = 12.71

const clamp0 = (n: number) => Math.max(0, n)

export function incomeTax(annual: number, r: TaxRules): number {
  const taxable = clamp0(annual - r.personalAllowance)
  const basic = Math.min(taxable, r.basicBand)
  const higher = clamp0(taxable - r.basicBand)
  return basic * r.basicRate + higher * r.higherRate
}

export function nationalInsurance(annual: number, r: TaxRules): number {
  const main = clamp0(Math.min(annual, r.niUpperLimit) - r.niThreshold)
  const upper = clamp0(annual - r.niUpperLimit)
  return main * r.niMainRate + upper * r.niUpperRate
}

export function netAnnual(annual: number, r: TaxRules): number {
  return annual - incomeTax(annual, r) - nationalInsurance(annual, r)
}

/** Hours a week that cover `monthlyCost` after tax and NI, to one decimal like Evenweek
    shows it. Null when a whole week of hours wouldn't be enough, or the inputs make no
    sense. */
export function hoursNeeded(hourly: number, monthlyCost: number, r: TaxRules): number | null {
  if (!(hourly > 0) || !(monthlyCost >= 0) || !Number.isFinite(hourly) || !Number.isFinite(monthlyCost)) return null
  const monthly = (hours: number) => netAnnual(hourly * hours * 52, r) / 12
  let low = 0
  let high = 168
  if (monthly(high) < monthlyCost) return null
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2
    if (monthly(mid) < monthlyCost) low = mid
    else high = mid
  }
  return Math.round(high * 10) / 10
}

/** What one more hour at `hourly` is worth, for someone on `weeklyHours` a week. */
export function extraHourValue(
  hourly: number,
  weeklyHours: number,
  r: TaxRules,
  onUC: boolean,
): { gross: number; afterTaxNI: number; afterUC: number; kept: number } {
  const base = hourly * weeklyHours * 52
  const plus = hourly * (weeklyHours + 1) * 52
  const afterTaxNI = (netAnnual(plus, r) - netAnnual(base, r)) / 52
  const afterUC = afterTaxNI * (1 - r.ucTaper)
  const kept = onUC ? afterUC : afterTaxNI
  return { gross: hourly, afterTaxNI, afterUC, kept }
}

export const gbp = (n: number) =>
  n.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const gbp0 = (n: number) =>
  n.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })
