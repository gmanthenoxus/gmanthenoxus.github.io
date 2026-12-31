import { expect, test } from '@playwright/test'
import { analyses } from '../src/data/analyses'
import { lanes } from '../src/data/lanes'
import { goesWith, pairs, things, thingsIn } from '../src/data/links'
import { CODE_LENGTH, makeCode, markGuess } from '../src/lib/codebreak'
import { isStale, nowLabel } from '../src/lib/fresh'
import { total, winner, type Play } from '../src/lib/score'
import { countries } from '../src/data/blackTaxCountries'
import { rankCorrelation } from '../src/lib/rank'
import { extraHourValue, hoursNeeded, netAnnual, RULES_2026 } from '../src/lib/takehome'

test('Dead or Injured marks a guess', () => {
  expect(markGuess('123', '123')).toEqual({ dead: 3, injured: 0 })
  expect(markGuess('312', '123')).toEqual({ dead: 0, injured: 3 })
  expect(markGuess('132', '123')).toEqual({ dead: 1, injured: 2 })
  expect(markGuess('456', '123')).toEqual({ dead: 0, injured: 0 })
})

test('a code never repeats a digit', () => {
  for (let i = 0; i < 500; i++) {
    const code = makeCode()
    expect(code).toMatch(/^\d{3}$/)
    expect(new Set(code).size).toBe(CODE_LENGTH)
  }
  expect(makeCode(() => 0.9999)).toBe('987')
})

test('hours needed agrees with the live Evenweek app', () => {
  // The app shows 25.2 hours for 15.32 an hour and a 1,500 month (checked 29 Dec 2026).
  expect(hoursNeeded(15.32, 1500, RULES_2026)).toBe(25.2)
})

test('hours needed covers the month and no more', () => {
  for (const [rate, cost] of [
    [12.71, 900],
    [15.32, 1600],
    [30, 4000],
    [80, 9000],
  ]) {
    const hours = hoursNeeded(rate, cost, RULES_2026)!
    const month = (h: number) => netAnnual(rate * h * 52, RULES_2026) / 12
    expect(month(hours + 0.06)).toBeGreaterThanOrEqual(cost)
    expect(month(hours - 0.06)).toBeLessThan(cost)
  }
})

test('hours needed refuses what makes no sense', () => {
  expect(hoursNeeded(0, 1500, RULES_2026)).toBeNull()
  expect(hoursNeeded(-5, 1500, RULES_2026)).toBeNull()
  expect(hoursNeeded(NaN, 1500, RULES_2026)).toBeNull()
  expect(hoursNeeded(15, 1e9, RULES_2026)).toBeNull()
  expect(hoursNeeded(15, 0, RULES_2026)).toBe(0)
})

test('the extra hour matches the report', () => {
  const v = extraHourValue(15.32, 41.3, RULES_2026, true)
  expect(v.afterTaxNI).toBeCloseTo(11.03, 2)
  expect(v.afterUC).toBeCloseTo(4.96, 2)
})

test('Sporelo is first to 7, win by 2', () => {
  const game = (a: number, b: number): Play[] => [
    ...Array.from({ length: a }, () => ({ team: 0, points: 1 }) as Play),
    ...Array.from({ length: b }, () => ({ team: 1, points: 1 }) as Play),
  ]
  expect(winner(game(6, 0))).toBeNull()
  expect(winner(game(7, 5))).toBe(0)
  expect(winner(game(7, 6))).toBeNull()
  expect(winner(game(6, 8))).toBe(1)
  expect(
    total(
      [
        { team: 1, points: 2 },
        { team: 0, points: 1 },
      ],
      1,
    ),
  ).toBe(2)
})

test('"Right now" stops being now after six weeks', () => {
  const at = (d: string) => new Date(d).getTime()
  expect(nowLabel('2026-12-08', at('2026-12-29'))).toBe('Right now')
  expect(isStale('2026-09-06', at('2026-12-29'))).toBe(true)
  expect(nowLabel('2026-09-06', at('2026-12-29'))).toBe('In September 2026')
})

test('every connection works from both ends', () => {
  const hrefs = things.map((t) => t.href)
  expect(new Set(hrefs).size).toBe(hrefs.length)
  for (const [a, b] of pairs) {
    expect(hrefs).toContain(a)
    expect(hrefs).toContain(b)
    expect(goesWith(a).map((t) => t.href)).toContain(b)
    expect(goesWith(b).map((t) => t.href)).toContain(a)
  }
  for (const t of things) {
    expect(thingsIn(t.lane)).toContainEqual(t)
    expect(goesWith(t.href).map((g) => g.href)).toContain(`#/lanes/${t.lane}`)
  }
})

test('every report is listed under a real passion', () => {
  for (const a of analyses) expect(lanes.map((l) => l.slug)).toContain(a.home ?? a.lane)
})

test('the link in the page matches the black tax analysis', () => {
  // output/link-by-region.csv and 04-check.py in the black-tax-analysis repo
  const link = (region?: string) => {
    const rows = countries.filter((c) => !region || c.region === region)
    return rankCorrelation(
      rows.map((c) => c.pension),
      rows.map((c) => c.sent),
    )
  }
  expect(countries).toHaveLength(104)
  expect(link()).toBeCloseTo(-0.12, 2)
  expect(link('europe')).toBeCloseTo(0.48, 2)
  expect(link('africa')).toBeCloseTo(0.25, 2)
  expect(rankCorrelation([1], [1])).toBeNull()
  expect(rankCorrelation([1, 1], [2, 3])).toBeNull()
})
