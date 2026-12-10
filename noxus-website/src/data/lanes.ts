// The seven passions. Copy is drawn from ME.md, which is the source of truth for
// anything about Moses himself. Project facts never live here: a lane references a
// build by slug and the build's copy comes from data/projects.ts, which in turn is
// sourced from each project's CONTEXT.md.

export type LaneSlug =
  | 'sports'
  | 'anime'
  | 'games'
  | 'music'
  | 'tech'
  | 'fitness'
  | 'sneakers'

/** A snapshot of where Moses is in a lane right now. Deliberately NOT goals with
    numbers attached: "watch 50 anime this year" with a bar under it is a scoreboard,
    and a scoreboard nobody updates is how the 49 Project Quest died. Present tense,
    concrete, dated. A lane with nothing true to say renders nothing. */
export interface LaneNow {
  updated: string
  items: { label: string; value: string }[]
}

export interface Lane {
  slug: LaneSlug
  name: string
  /** short true status shown on the tile. Never a claim that can go stale quietly. */
  status: string
  /** first-person statement of what this passion actually is, from ME.md */
  statement: string
  /** build slugs shipped in this lane */
  builds: string[]
  /** the lane's signature interaction, or null when nothing is built yet.
      null renders an honest empty state rather than hiding the section. */
  interaction: string | null
  /** wide tile on the home wall. Exactly one lane should be featured. */
  featured?: boolean
  now?: LaneNow
}

export const lanes: Lane[] = [
  {
    slug: 'sports',
    name: 'Sports',
    status: 'where Sporelo came from',
    statement:
      "I've played a bit of everything: football, badminton, table tennis, basketball, track and field. Basketball is the one that stuck, and it's where Sporelo came from.",
    builds: ['sporelo'],
    interaction: 'Multi-sport player builder',
    featured: true,
    now: {
      updated: '2026-09-06',
      items: [
        { label: 'Where I play', value: 'Arc Health and Fitness Centre' },
        { label: 'Days', value: 'Saturday, Monday or Wednesday' },
        { label: 'Working on', value: 'Shooting' },
      ],
    },
  },
  {
    slug: 'anime',
    name: 'Anime',
    status: 'daily habit',
    statement:
      "I've watched anime every day since high school. Isekai is my genre, and I've seen most of it.",
    builds: [],
    interaction: 'Anime character sheet',
    now: {
      updated: '2026-09-06',
      items: [
        { label: 'Now watching', value: 'Iron Wok Jan' },
        { label: 'Just finished', value: 'Mushoku Tensei: Jobless Reincarnation' },
        { label: 'Gave up on', value: 'Vinland Saga' },
      ],
    },
  },
  {
    slug: 'games',
    name: 'Games',
    status: 'where the name came from',
    statement:
      "Noxus started as my gamertag. Mondays are basketball, then games. I play for the competition and the people.",
    builds: [],
    interaction: 'Gamertag mangler',
    now: {
      updated: '2026-09-06',
      items: [
        { label: 'Daily play', value: 'NBA 2K27, EA FC 26' },
        // Hogwarts Legacy confirmed by Moses 2026-09-08.
        { label: 'Backlog', value: "Hogwarts Legacy, Assassin's Creed Shadows" },
      ],
    },
  },
  {
    slug: 'music',
    name: 'Music',
    status: 'how I learn',
    statement:
      "I'm always hunting for new sounds. I learn best by listening, so there's music or a podcast on most of the day.",
    builds: [],
    interaction: 'Playlist cover generator',
    now: {
      updated: '2026-09-06',
      // All three confirmed by Moses, 2026-09-06.
      items: [
        { label: 'On repeat', value: 'Money by Asake, Shabang by Drake' },
        { label: 'Podcasts', value: 'WHOT, Menism, Shxts and Gigs' },
      ],
    },
  },
  {
    slug: 'tech',
    name: 'Tech',
    status: 'the craft',
    statement:
      'The craft under everything else. I build web apps and tools, and I make a point of understanding every part of what I build.',
    builds: ['evenweek'],
    interaction: 'Scope freezer',
    // No `now` block: Moses left tech blank. It renders nothing rather than filler.
  },
  {
    slug: 'fitness',
    name: 'Fitness',
    status: 'twice a week',
    statement:
      'I train at the gym a couple of times a week.',
    builds: [],
    interaction: 'Olympic bodies data essay',
    now: {
      updated: '2026-09-06',
      items: [
        { label: 'Current split', value: 'German Volume Training' },
        { label: 'Chasing', value: 'Dunk a basketball, do a muscle up' },
      ],
    },
  },
  {
    slug: 'sneakers',
    name: 'Sneakers',
    status: 'function first',
    statement:
      "I like shoes that work, look good and go with an outfit. Not a hypebeast, and my budget has the final say.",
    builds: [],
    // Moses parked the sneakers interaction. Null renders the honest empty state.
    interaction: null,
    now: {
      updated: '2026-09-06',
      items: [
        { label: 'Beaters', value: 'Adidas Ozweego' },
        { label: 'Next purchase', value: 'Adidas AE 2' },
      ],
    },
  },
]

export const laneBySlug = (slug: string) => lanes.find((l) => l.slug === slug)
