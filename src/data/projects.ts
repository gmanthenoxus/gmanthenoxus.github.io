// Single source of truth for build-log content. Status, dates, and copy are
// edited HERE, never hardcoded in JSX: "no stale status" (SCOPE feature 3) is
// enforced by making this the only place a date or status lives.

export type Status = 'building' | 'stalled' | 'shipped'

export interface Project {
  slug: string
  name: string
  status: Status
  /** the real problem, in Moses' own story, one line */
  problem: string
  /** honest current state, first person */
  body: string[]
  /** required for stalled/abandoned entries (SCOPE feature 3) */
  learned?: string
  /** ISO date, rendered as a visible stamp on the entry */
  lastUpdated: string
  featured?: boolean
}

// Athlee stays first: ARCHITECTURE says BuildLog renders it featured/first.
export const projects: Project[] = [
  {
    slug: 'athlee',
    name: 'Athlee / AthleHub',
    status: 'building',
    featured: true,
    problem:
      "Pickup sport runs on rumors: courts sit empty while players look for a game, runs get heard about after they happened, and nobody's stats survive the night.",
    body: [
      'I grew up moving between places as a military kid, and the basketball court was how I found people. The same problems followed me to every court: showing up to empty courts, hearing about games too late, and losing every stat the moment the run ended.',
      'Athlee is my answer, a sports ecosystem for grassroots and community sport that connects athletes, venues, clubs, and teams. I have been building the brand on the ground: going court to court shooting runs, rating and reviewing courts, cutting player mixtapes, and introducing people to the vision. One video hit 5.6k views with no ads.',
      'AthleHub is the product side. It has reached a live test at a real game with a semi-functional MVP. Early, but real, and it is where my building time goes right now.',
    ],
    lastUpdated: '2026-07-02',
  },
  {
    slug: '49-project-quest',
    name: 'The 49 Project Quest',
    status: 'stalled',
    problem:
      'A public quest to ship 49 projects across my seven passions, tracked with phases, timelines, and a live scoreboard.',
    body: [
      'This was the old version of this site: a scoreboard promising dozens of projects, with phase bars and target dates published before any of the work existed.',
    ],
    learned:
      'The scoreboard collapsed under its own weight. The counts contradicted each other from page to page, the phases never left zero, and the target dates went stale in public while the page kept calling them current. The first thing it counted as a completed project was the portfolio itself, which told me I was building meta-work about building instead of building. I stopped, and the rule I took away is on this page: never publish a number you will not keep true, and lead with the work, not the scoreboard.',
    lastUpdated: '2026-07-02',
  },
]

// The "Now" block shares the same authoring discipline as project entries.
export const now = {
  body: [
    'Building AthleHub: getting from the semi-functional MVP that survived a live test at a real game to something a whole run can actually use.',
    'And replacing my old site, the one with the fake progress bars, with this page. What you are reading is that replacement.',
  ],
  lastUpdated: '2026-07-02',
}
