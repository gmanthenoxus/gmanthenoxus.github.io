import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { prng } from '../src/cards/engine'
import { CEILING, describe, FLOOR, FRAMES, left, randomBuild, setSlot, SLOTS, startValues } from '../src/lib/builder'
import { add, drop, MAX_FEATURES } from '../src/lib/freeze'
import { QUESTIONS, sheet, TROPES } from '../src/lib/sheet'
import { clock, load } from '../src/lib/tenbyten'
import { costPerWear, problem, ranked, unworn, wears } from '../src/lib/wear'
import { median } from '../src/components/report/CountryCharts'
import { analyses, blackTax } from '../src/data/analyses'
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

/* ---- the toys ---- */

test('player card: the budget holds whatever you try to spend', () => {
  const rand = prng(7)
  for (const frame of FRAMES) {
    for (let i = 0; i < 300; i++) {
      let values = startValues()
      for (let n = 0; n < 30; n++) values = setSlot(values, Math.floor(rand() * 8), rand() * 140 - 20, frame)
      expect(left(values, frame)).toBeGreaterThanOrEqual(0)
      for (const v of values) expect(v >= FLOOR && v <= CEILING).toBe(true)
    }
    for (let i = 0; i < 300; i++) {
      const values = randomBuild(rand, frame)
      expect(left(values, frame)).toBe(0)
      expect(describe(values, frame).overall).toBeLessThanOrEqual(80)
    }
  }
  expect(setSlot(startValues(), 0, NaN, FRAMES[0])[0]).toBe(FLOOR)
})

test('player card: the name comes from what you skipped', () => {
  const wing = FRAMES[1]
  const values = [92, 66, 61, 27, 80, 60, 26, 63]
  const build = describe(values, wing)
  expect(build.name).toContain('Cherry-Picking Inside Threat')
  expect(describe(values, wing)).toEqual(build)
  expect(describe(values.map(() => 58), wing).name).toBe('Painfully Average All-Rounder')
  // Every pair of strengths and every pair of gaps has words.
  for (let a = 0; a < 8; a++)
    for (let b = a + 1; b < 8; b++) {
      const high = SLOTS.map((_, i) => (i === a || i === b ? 90 : 40))
      const low = SLOTS.map((_, i) => (i === a || i === b ? 25 : 70))
      for (const v of [high, low]) expect(describe(v, wing).name).not.toContain('undefined')
    }
})

test('character sheet: every role turns up, none takes over, the hero stays rare', () => {
  const rand = prng(1)
  const roles: Record<string, number> = {}
  const names = new Set<string>()
  const N = 10_000
  for (let i = 0; i < N; i++) {
    const s = sheet(QUESTIONS.map((q) => Math.floor(rand() * q.options.length)))
    roles[s.role] = (roles[s.role] ?? 0) + 1
    names.add(s.name)
    if (i > 500) continue
    expect(s.cells).toHaveLength(25)
    expect(new Set(s.cells.map((c) => c.label)).size).toBe(25)
    expect(s.cells[12].free).toBe(true)
  }
  expect(Object.keys(roles)).toHaveLength(6)
  expect(names.size).toBe(16)
  for (const n of Object.values(roles)) expect(n / N).toBeLessThan(0.3)
  expect(roles.Protagonist / N).toBeGreaterThan(0.1)
  expect(roles.Protagonist / N).toBeLessThan(0.2)
})

test('character sheet: the last question only changes the disagreement', () => {
  const start = [0, 0, 0, 0, 0, 0, 0, 0, 0]
  const [a, b] = [sheet([...start, 0]), sheet([...start, 3])]
  expect(a.cells).toEqual(b.cells)
  expect(a.role).toBe(b.role)
  expect(a.contradiction).not.toBe(b.contradiction)
  for (const [label] of TROPES) expect(label.length).toBeLessThanOrEqual(22)
})

test('cost per wear: same pair, more use, costs less each time', () => {
  const pair = { id: 1, name: 'A', price: 100, months: 12, use: 'daily', condition: 'worn' } as const
  expect(wears(pair)).toBe(208)
  expect(costPerWear(pair)).toBeLessThan(costPerWear({ ...pair, use: 'out' }))
  // Never more wears than days, never none.
  expect(wears({ months: 1, use: 'daily', condition: 'dying' })).toBe(30)
  expect(wears({ months: 600, use: 'daily', condition: 'new' })).toBe(10)
  expect(ranked([{ ...pair, id: 2, use: 'out' }, pair]).map((p) => p.id)).toEqual([1, 2])
  expect(unworn([pair, { ...pair, condition: 'new', price: 60 }])).toBe(60)
  for (const [price, months] of [[0, 5], [-1, 5], [NaN, 5], [1e9, 5], [50, 0], [50, 1e6], [50, NaN]])
    expect(problem(price, months)).not.toBeNull()
  expect(problem(50, 5)).toBeNull()
})

test('ten by ten: 60% rounded to plates that add up', () => {
  expect(load(100, 'kg')).toEqual({ weight: 60, bar: 20, side: [20] })
  expect(load(225, 'lb')!.weight).toBe(135)
  for (const unit of ['kg', 'lb'] as const)
    for (let best = 60; best <= 500; best += 7) {
      const { weight, bar, side } = load(best, unit)!
      if (weight >= bar) expect(bar + 2 * side.reduce((a, b) => a + b, 0)).toBeCloseTo(weight, 5)
      expect(Math.abs(weight - best * 0.6)).toBeLessThanOrEqual(2.5)
    }
  for (const bad of [0, -5, NaN, 1e9]) expect(load(bad, 'kg')).toBeNull()
  expect(clock(65)).toBe('1:05')
})

test('scope freezer: no blanks, no repeats, twelve at most, one always left', () => {
  let list = add([], '  Map   of courts ')
  expect(list[0].text).toBe('Map of courts')
  expect(add(list, 'MAP OF COURTS')).toBe(list)
  expect(add(list, '  ')).toBe(list)
  for (let i = 0; i < 20; i++) list = add(list, `Feature ${i} ${'x'.repeat(80)}`)
  expect(list).toHaveLength(MAX_FEATURES)
  for (const f of list) expect(f.text.length).toBeLessThanOrEqual(44)
  for (const f of [...list]) list = drop(list, f.id)
  expect(list).toHaveLength(1)
})

test('every toy has a page and a name, and only real toys are listed', () => {
  const page = readFileSync(new URL('../src/pages/LanePage.tsx', import.meta.url), 'utf8')
  const built = [...page.split('const toys')[1].split('}\n')[0].matchAll(/^ {2}(\w+): [A-Z]/gm)].map((m) => m[1])
  const listed = lanes.flatMap((l) => (l.toys ?? []).map((t) => t.id))
  expect(built.sort()).toEqual(listed.sort())
})

test('the isekai list has no repeats and real years', () => {
  const source = readFileSync(new URL('../src/components/IsekaiCheck.tsx', import.meta.url), 'utf8')
  const found = [...source.matchAll(/name: (['"])(.+?)\1, year: (\d{4})/g)]
  expect(found).toHaveLength(60)
  expect(new Set(found.map((m) => m[2])).size).toBe(60)
  for (const m of found) expect(Number(m[3]) >= 1980 && Number(m[3]) <= 2026).toBe(true)
})

test('the income boxes in the black tax report match their own dots', () => {
  blackTax.linkByIncome.forEach((link, i) => {
    const g = countries.filter((c) => c.third === i + 1)
    expect(g.length).toBeGreaterThan(30)
    expect(rankCorrelation(g.map((c) => c.pension), g.map((c) => c.sent))).toBeCloseTo(link, 1)
  })
  const few = countries.filter((c) => c.pension < 25).map((c) => c.sent)
  const most = countries.filter((c) => c.pension >= 75).map((c) => c.sent)
  expect(median(few)).toBeCloseTo(blackTax.sentFewPensions, 1)
  expect(Math.abs(median(most) - blackTax.sentMostPensions)).toBeLessThan(0.11)
})

test('the passions never say where or which days Moses plays', () => {
  const said = JSON.stringify(lanes)
  expect(said).not.toMatch(/(mon|tues|wednes|thurs|fri|satur|sun)days?\b/i)
  expect(said).not.toMatch(/where i play|centre/i)
})
