// How everything on the site connects. A thing is anything a visitor can open: an app, a
// report, a post, or something to play with on a passion page.
//
// Each thing belongs to one passion, and that link works both ways: the passion lists the
// thing and the thing points back to it. `pairs` holds the extra connections, for things
// that answer the same question from two sides. Write a pair once and both pages show it.

import { analyses } from './analyses'
import { laneBySlug, lanes, type LaneSlug } from './lanes'
import { posts } from './posts'
import { projects } from './projects'

export type ThingKind = 'Play' | 'Report' | 'Read' | 'Make' | 'See'

export interface Thing {
  href: string
  kind: ThingKind
  title: string
  line: string
  lane: LaneSlug
}

const apps: Thing[] = projects
  .filter((p) => p.status !== 'stalled')
  .map((p) => ({ href: `#/builds/${p.slug}`, kind: 'Play', title: p.name, line: p.summary ?? p.problem, lane: p.lane }))

const reports: Thing[] = analyses.map((a) => ({
  href: `#/analysis/${a.slug}`,
  kind: 'Report',
  title: a.title,
  line: a.dek,
  lane: a.home ?? a.lane,
}))

const reads: Thing[] = posts.map((p) => ({
  href: `#/writing/${p.slug}`,
  kind: 'Read',
  title: p.title,
  line: p.dek,
  lane: p.lane,
}))

const toys: Thing[] = lanes.flatMap((l) =>
  (l.toys ?? []).map((t) => ({ href: `#/lanes/${l.slug}/${t.id}`, kind: 'Make' as const, title: t.title, line: t.line, lane: l.slug })),
)

const pages: Thing[] = [
  { href: '#/about', kind: 'See', title: 'How I work', line: 'From an idea to something live', lane: 'tech' },
  { href: '#/builds', kind: 'See', title: "Everything I've built", line: 'Including the one that stalled', lane: 'tech' },
]

export const things: Thing[] = [...apps, ...reports, ...toys, ...reads, ...pages]

export const pairs: [string, string][] = [
  ['#/builds/evenweek', '#/analysis/shift-pay'],
  ['#/analysis/isekai-seasons', '#/lanes/anime/isekai'],
  ['#/analysis/black-tax', '#/analysis/shift-pay'],
  ['#/analysis/driving-test-centres', '#/analysis/shift-pay'],
  ['#/builds/sporelo', '#/writing/built-it-five-times'],
  ['#/builds/dead-or-injured', '#/lanes/games/handle'],
  ['#/writing/built-it-five-times', '#/lanes/tech/freeze'],
]

export const thingsIn = (lane: LaneSlug) => things.filter((t) => t.lane === lane)

/** What to open next from a page: its pairs, then the passion it belongs to. */
export function goesWith(href: string): Thing[] {
  const paired = pairs
    .filter((p) => p.includes(href))
    .map(([a, b]) => (a === href ? b : a))
    .flatMap((h) => things.filter((t) => t.href === h))
  const lane = laneBySlug(things.find((t) => t.href === href)?.lane ?? '')
  if (!lane) return paired
  return [
    ...paired,
    { href: `#/lanes/${lane.slug}`, kind: 'See', title: lane.name, line: lane.statement, lane: lane.slug },
  ]
}
