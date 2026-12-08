// Build-log content. Status, dates and copy are edited HERE and nowhere else, so
// "no stale status" is enforced by making this the only place a date or status lives.
//
// SOURCING RULE (docs/CONTEXT-STANDARD.md): every line about Sporelo and Evenweek is
// drawn from that project's CONTEXT.md. If this file and a CONTEXT.md disagree, the
// CONTEXT.md wins and this file is the one that gets fixed. Do not write project copy
// from memory, and do not source it from a project's SCOPE, ARCHITECTURE or HANDOVER:
// those are build documents carrying superseded decisions.

export type Status = 'shipped' | 'building' | 'stalled'

export interface TimelineStep {
  when: string
  title: string
  detail: string
  /** false marks the step as not yet done. A case study with no unfinished step is
      selling, not reporting. */
  done: boolean
}

export interface Decision {
  title: string
  why: string
}

export interface Project {
  slug: string
  name: string
  status: Status
  /** the real problem, in Moses' own story, one line */
  problem: string
  /** honest current state, first person */
  body: string[]
  /** REQUIRED for stalled entries. A stalled thing without a lesson is just a gap. */
  learned?: string
  liveUrl?: string
  /** lane this build belongs to */
  lane: string
  /** ISO date, rendered as a visible stamp */
  lastUpdated: string
  featured?: boolean
  /** verified figures only, straight from CONTEXT.md's verified-facts table */
  facts?: { label: string; value: string }[]
  /** one-line summary for the /builds index */
  summary?: string
  timeline?: TimelineStep[]
  decisions?: Decision[]
  /** The section almost nobody writes, and the one a client actually reads.
      Must be a real regret, not a humblebrag. */
  differently?: string
}

export const projects: Project[] = [
  {
    slug: 'sporelo',
    name: 'Sporelo',
    status: 'shipped',
    featured: true,
    lane: 'sports',
    liveUrl: 'https://gmanthenoxus.github.io/sporelo-app/',
    problem:
      'A game gets played, and thirty seconds later the only record of it is memory and argument.',
    body: [
      'Nobody wrote down who scored, who was there, or that it happened at all. Scorekeepers use paper, WhatsApp, or nothing, and there is no artefact at the end that anyone wants to share, so nothing ever accumulates. Sporelo calls that enemy the vanishing game.',
      'One person scores a match on one phone. It keeps the score, the players and what happened, then hands back a match report and a box score that survive the walk home. No signal, no account, no server, because a court is the worst place to assume you have any of the three.',
      'I tried this same idea five times before it worked. Every attempt independently decided the match record was the first thing to build, and every attempt then died from what I bolted on after it. Sporelo is the version that builds only that first thing and then stops.',
    ],
    lastUpdated: '2026-08-29',
    summary: 'The permanent record for grassroots sport. Offline, no account, no server.',
    facts: [
      { label: 'status', value: 'Live' },
      { label: 'tests', value: '194' },
      { label: 'works offline', value: 'Fully' },
      { label: 'sports', value: 'Basketball' },
    ],
    timeline: [
      {
        when: '2024 to 2025',
        title: 'Five attempts',
        detail:
          'V0 through Athlehub_ag. Every one of them independently decided the match record was the first thing to build, and every one then died from what I bolted on after it.',
        done: true,
      },
      {
        when: 'July 2026',
        title: 'Forced rename',
        detail:
          'Athlee collided with two live businesses and AthleHub collided with a shipping iOS app of near-identical concept. Renamed to Sporelo after trademark, Companies House and app store checks came back clean.',
        done: true,
      },
      {
        when: '2026',
        title: 'R1, the record tool',
        detail:
          'Clean restart that builds only the first thing and then stops. Live, 194 tests, offline, event-sourced.',
        done: true,
      },
      {
        when: 'Next',
        title: 'R2, venue records',
        detail:
          'The next layer on top of the match record. In planning, not built.',
        done: false,
      },
    ],
    decisions: [
      {
        title: 'No server, no account, no sync',
        why: 'A court is the worst place to assume you have signal. The cost is real and I am not hiding it: records live on the one phone that scored the match.',
      },
      {
        title: 'Event log, not counters',
        why: 'Score and box score are derived from an append-only log of what happened, never stored as independent numbers. Counters drift and cannot be audited. A log can be replayed.',
      },
      {
        title: 'Basketball only, on purpose',
        why: 'The engine knows nothing about basketball. A second sport is one module file and zero engine changes, so the constraint costs nothing later.',
      },
      {
        title: 'Restart rather than salvage',
        why: 'Five previous attempts had working code I could have reused. Reusing it would have reimported the exact bolt-ons that killed each one.',
      },
    ],
    differently:
      'I shipped it with no version stamp anywhere in the app. When a deploy looked stale, answering "is this actually the current build?" turned into a forensic investigation across the bundle, the service worker and the cache, and the real answer was that installed PWAs only take a new worker once every instance is closed. The build was fine the whole time. A version string would have cost ten minutes and saved a day.',
  },
  {
    slug: 'evenweek',
    name: 'Evenweek',
    status: 'shipped',
    lane: 'tech',
    liveUrl: 'https://gmanthenoxus.github.io/shift-planner',
    problem:
      'When you work shifts, the question that matters is not what you earn. It is how many hours you actually need this week.',
    body: [
      'Tell it what you earn an hour and what your month costs. It works out the hours, after tax. Two questions, about a minute, and every refinement after that is optional rather than a prerequisite.',
      'Version one worked and was hard to use. It asked nine questions before it answered one, and a first-time user landed on a confident 0.0 hours a week with a green tick, which read as success and actually meant "I have nothing to work with". Version two answers first and refines later. That inversion is the whole design.',
      'Nine countries of tax models. Nothing leaves your browser: no account, no server, no analytics, not a single network request.',
    ],
    lastUpdated: '2026-08-29',
    summary: 'How many hours a week you actually need, after tax. Two questions, about a minute.',
    facts: [
      { label: 'status', value: 'Live' },
      { label: 'questions to a number', value: '2' },
      { label: 'tax models', value: '9' },
      { label: 'data sent anywhere', value: 'None' },
    ],
    timeline: [
      {
        when: 'v1',
        title: 'It worked and it was hard to use',
        detail:
          'Nine questions before it answered one. A first-time user landed on a confident 0.0 hours a week with a green tick, which read as success and actually meant "I have nothing to work with".',
        done: true,
      },
      {
        when: 'August 2026',
        title: '2.0, answer first',
        detail:
          'Two questions produce the number. Everything else became a refinement you add when you have a reason to, rather than a prerequisite.',
        done: true,
      },
      {
        when: 'Now',
        title: 'Live, and unmeasured on a phone',
        detail:
          'Shipped and working. The mobile layout is still reasoned from CSS and screenshots rather than observed on a real device.',
        done: false,
      },
    ],
    decisions: [
      {
        title: 'Answer first, refine later',
        why: 'The v1 failure was order, not looks. Every competitor gives you value in one action. Asking for nine inputs before producing anything is asking someone to do homework for a tool they have not decided to trust yet.',
      },
      {
        title: 'Country inferred, never asked',
        why: 'Timezone maps to a country more reliably than a language tag does. But inference can be wrong and a wrong country means a wrong tax model, so it shows as a changeable line on the first screen where money appears, not buried in settings.',
      },
      {
        title: 'No account, no server, no analytics',
        why: 'Not a feature, the whole trust proposition. It makes no network requests at all, which is also why it can never claim a user number.',
      },
      {
        title: 'It never ranks what you owe',
        why: 'The app does not reorder, rank or evaluate one obligation against another. That is a regulatory boundary, not a style choice, and it binds the colours as much as the words.',
      },
    ],
    differently:
      'I built the whole first version before finding out the problem was the order of the questions rather than any of the things I spent my time on. Five sessions in, it still had not been opened on a real phone, which for a tool aimed at people checking their rota on a break is the one device that actually matters.',
  },
  {
    // Sourced from /Users/noxus/Builds/DOI-Remake/CONTEXT.md (draft 2026-12-08, needs
    // Moses' read). 'differently' is left out on purpose: it must be his real regret,
    // not one written for him.
    slug: 'dead-or-injured',
    name: 'Dead or Injured',
    status: 'shipped',
    lane: 'games',
    liveUrl: 'https://dead-or-injured.dead-or-injured.workers.dev/',
    problem:
      'I built a code-breaking game for my undergrad in 2023. In 2026 I wanted to find out how far I could take it.',
    body: [
      'You crack a hidden code. Every guess comes back marked Dead (right number, right spot) or Injured (right number, wrong spot), and the twist is that the marks tell you how many, not which.',
      'Play solo, take on the Daily Case (same code for everyone that day, with a ranked leaderboard), or duel seven computer opponents. Each one is a real algorithm, from randomised guessing to branch and bound minimax, and their strength is measured by a benchmark rather than claimed.',
      'Friends can duel by link or live, with no sign-up. It works offline and installs like an app. A paid Supporter tier is built and tested, and switched off.',
    ],
    lastUpdated: '2026-12-08',
    summary: 'A code-breaking deduction game. Seven algorithm opponents, daily case, live duels.',
    facts: [
      { label: 'status', value: 'Live' },
      { label: 'automated checks', value: '473' },
      { label: 'opponents', value: '7' },
      { label: 'payments', value: 'Off' },
    ],
    timeline: [
      {
        when: '2023',
        title: 'Undergrad project',
        detail: 'The original, built in Godot.',
        done: true,
      },
      {
        when: '26 Nov 2026',
        title: 'v1.0, one HTML file',
        detail: 'Rebuilt as a single file that runs by double-clicking it. No install, no build step.',
        done: true,
      },
      {
        when: '2 Dec 2026',
        title: 'Online, and the line-up',
        detail:
          'A Cloudflare Worker and D1 database for no-sign-up players, a ranked Daily Case and friend duels. Seven opponents, each a different algorithm, benchmarked.',
        done: true,
      },
      {
        when: '5 Dec 2026',
        title: 'v2.2.3, live duels and passkeys',
        detail: 'Live duels over WebSockets, passkey sign-in, cloud save, Detective ID avatars.',
        done: true,
      },
      {
        when: 'Next',
        title: 'Real players',
        detail: 'It is live. Now it needs people playing it, and nothing is measured yet.',
        done: false,
      },
    ],
    decisions: [
      {
        title: 'The computer never contradicts a clue',
        why: 'Opponents only guess from codes that could still be right. Minimax is limited to that set and sampled, so it stays under 100 ms even at five digits.',
      },
      {
        title: 'Measure the opponents, do not label them',
        why: 'The benchmark showed every full-memory algorithm lands within half a guess of optimal. So the strength pips say that honestly: the top five differ in style more than strength.',
      },
      {
        title: 'Payments built, then switched off',
        why: 'The Supporter tier is written and tested, and nothing can be bought until I switch it on. Joining a duel is always free either way.',
      },
    ],
  },
  {
    slug: '49-project-quest',
    name: 'The 49 Project Quest',
    status: 'stalled',
    lane: 'tech',
    problem:
      'A public quest to ship 49 projects across seven passions, with phase bars and target dates published before any of the work existed.',
    body: [
      'This was the old version of this site: a scoreboard promising dozens of projects, with progress bars and target dates for work that had not started.',
    ],
    learned:
      'The scoreboard collapsed under its own weight. The counts contradicted each other from page to page, the phases never left zero, and the target dates went stale in public while the page kept calling them current. The first thing it counted as a completed project was the portfolio itself, which told me I was building meta-work about building instead of building. The rule I took away is the one this site runs on: never publish a number you will not keep true.',
    lastUpdated: '2026-08-29',
  },
]

export const featured = () => projects.find((p) => p.featured)
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
export const buildsInLane = (lane: string) =>
  projects.filter((p) => p.lane === lane && p.status !== 'stalled')

// The Now block shares the same authoring discipline as project entries.
// If this stamp goes older than about six weeks it is doing the opposite of its
// job, and the honest fix is to update it or pull the section.
export const now = {
  body: [
    'Building passion projects, and starting something new alongside them: analysis. I pick apart things I find fun with real data and write up what falls out.',
    'Dead or Injured, a code-breaking game rebuilt from my 2023 undergrad project, just went live. Come and beat my opponents.',
  ],
  lastUpdated: '2026-12-08',
}

// Ticker strings. Short, factual, and true for months rather than weeks.
export const tickerItems = [
  'Three things live',
  'Sporelo R2 in planning',
  'Seven passions',
  'Based in the UK',
  'Building in the open',
]
