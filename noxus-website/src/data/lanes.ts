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
    status: '1 build, 1 brand',
    statement:
      "Not just basketball. I've played a wide range over my life and competed across several athletics events: football, badminton, table tennis, basketball, track and field, and more. This is the passion that grew into Sporelo.",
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
      "Deep and long-running, since high school. I watch daily. Isekai is my lane, I've seen something like 85% of the genre. This is not a casual interest, it's a daily habit.",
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
      'Lifelong. It is where the Noxus name came from. Mondays are for basketball and gaming. I care about play, competition, and the social side of games.',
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
      "Big part of my life. I'm always seeking out new sounds. I think it's tied to how I learn, I take things in well through audio.",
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
    status: 'the engine',
    statement:
      'The craft I am actively leveling up. Building with AI, learning each part as I go. This is the engine under everything else.',
    builds: ['evenweek'],
    interaction: 'Scope freezer',
    // No `now` block: Moses left tech blank. It renders nothing rather than filler.
  },
  {
    slug: 'fitness',
    name: 'Fitness',
    status: 'twice a week, honestly',
    statement:
      'Real and ongoing. I train at the gym a couple of times a week. Ties into the performance and tracking project ideas.',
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
    status: 'functional, not hype',
    statement:
      "A genuine like rather than an obsession. I love shoes that are functional, look good, and pair with an outfit. I'm not a hypebeast and I'm honest that money sets the limit on what I buy.",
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
