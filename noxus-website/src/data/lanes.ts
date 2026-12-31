// The seven passions, plus Real life for work and money. Copy is drawn from ME.md, which is the source of truth for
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
  | 'life'

/** A snapshot of where Moses is in a lane right now. Deliberately NOT goals with
    numbers attached: "watch 50 anime this year" with a bar under it is a scoreboard,
    and a scoreboard nobody updates is how the 49 Project Quest died. Present tense,
    concrete, dated. A lane with nothing true to say renders nothing. */
export interface LaneNow {
  updated: string
  items: { label: string; value: string }[]
}

export interface Toy {
  id: string
  title: string
  line: string
}

export interface Lane {
  slug: LaneSlug
  name: string
  /** short true status shown on the tile. Never a claim that can go stale quietly. */
  status: string
  /** first-person statement of what this passion actually is, from ME.md */
  statement: string
  /** how it started. True stories only, from ME.md or the old site's passion pages. */
  start?: string
  /** things to do on the lane's own page: what each is called and what it promises on the
      wall. The id is its address, #/lanes/<slug>/<id>. */
  toys?: Toy[]
  now?: LaneNow
}

export const lanes: Lane[] = [
  {
    slug: 'sports',
    name: 'Sports',
    status: 'where Sporelo came from',
    statement:
      "I've played a bit of everything: football, badminton, table tennis, basketball, track and field. Basketball is the one that stuck, and it's where Sporelo came from.",
    start:
      "I was a military kid, so I changed schools a lot, and a game was how I settled in. Then we moved into a house right beside a basketball court. The first shot I ever took went in.",
    toys: [{ id: 'card', title: 'Player card', line: 'Spend the points. Get named for what you skipped' }],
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
    slug: 'games',
    name: 'Games',
    status: 'where the name came from',
    statement:
      "Noxus started as my gamertag. Mondays are basketball, then games. I play for the competition and the people.",
    start:
      "Before any console it was Ludo and chess with my family, and tag outside. Then my dad got me a Nintendo 64, and suddenly everything was 3D.",
    toys: [{ id: 'handle', title: 'Gamertag maker', line: 'Turn a word into a handle' }],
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
    slug: 'anime',
    name: 'Anime',
    status: 'daily habit',
    statement:
      "I've watched anime every day since high school. Isekai is my genre, and I've seen most of it.",
    start:
      "My roommates in junior secondary school wouldn't stop talking about Bleach, so I gave it a go. Then Ichigo used his Bankai and I got it. Overlord is the one that pulled me into isekai.",
    toys: [
      { id: 'sheet', title: 'Your character sheet', line: "Ten questions. You might not be the hero" },
      { id: 'isekai', title: 'Isekai check', line: 'How much have you seen?' },
    ],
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
    slug: 'music',
    name: 'Music',
    status: 'how I learn',
    statement:
      "I'm always hunting for new sounds. I learn best by listening, so there's music or a podcast on most of the day.",
    start:
      "I grew up playing saxophone, piano, guitar and clarinet. At home it was Fela one minute and Westlife the next.",
    toys: [{ id: 'cover', title: 'Playlist cover maker', line: 'Make one and keep it' }],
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
    start:
      "The first computer I ever touched was in a cyber cafe. I started with static web pages, then Python, C and C++.",
    toys: [{ id: 'freeze', title: 'Scope freezer', line: 'Cut your idea down to one thing' }],
    // No `now` block: Moses left tech blank. It renders nothing rather than filler.
  },
  {
    slug: 'fitness',
    name: 'Fitness',
    status: 'twice a week',
    statement:
      'I train at the gym a couple of times a week.',
    start:
      "Seniors at school used to make us work out as punishment. Then I noticed I was faster on the court and stronger on the pitch, and it stopped feeling like punishment.",
    toys: [{ id: 'gvt', title: 'Ten by ten', line: 'Your weight, your plates, your rest' }],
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
    start:
      "I'm a size 44, and no two brands agree on what that means. I've got good at it though: I can look at your feet and guess your size.",
    toys: [{ id: 'wear', title: 'Cost per wear', line: 'Is your priciest pair your cheapest?' }],
    now: {
      updated: '2026-09-06',
      items: [
        { label: 'Beaters', value: 'Adidas Ozweego' },
        { label: 'Next purchase', value: 'Adidas AE 2' },
      ],
    },
  },
  {
    slug: 'life',
    name: 'Real life',
    status: 'work and money',
    statement: 'I work security shifts, so I look into what the hours are really worth.',
  },
]

export const laneBySlug = (slug: string) => lanes.find((l) => l.slug === slug)
