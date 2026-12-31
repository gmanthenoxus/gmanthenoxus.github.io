// Build-log content. Status, dates and copy are edited HERE and nowhere else, so
// "no stale status" is enforced by making this the only place a date or status lives.
//
// SOURCING RULE (docs/CONTEXT-STANDARD.md): every line about Sporelo and Evenweek is
// drawn from that project's CONTEXT.md. If this file and a CONTEXT.md disagree, the
// CONTEXT.md wins and this file is the one that gets fixed. Do not write project copy
// from memory, and do not source it from a project's SCOPE, ARCHITECTURE or HANDOVER:
// those are build documents carrying superseded decisions.

import type { LaneSlug } from './lanes'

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
  /** a phone screenshot of the live app, in public/shots */
  shot?: { src: string; alt: string }
  /** lane this build belongs to */
  lane: LaneSlug
  /** ISO date, rendered as a visible stamp */
  lastUpdated: string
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
    lane: 'sports',
    liveUrl: 'https://gmanthenoxus.github.io/sporelo-app/',
    shot: { src: './shots/sporelo.webp', alt: 'Sporelo scoring a game: Bibs 5, Shirts 3' },
    problem:
      'A game gets played, and thirty seconds later the only record of it is memory and argument.',
    body: [
      "At grassroots level, nobody writes down who scored or who played. It's paper, a WhatsApp message, or nothing.",
      'With Sporelo, one person keeps score on one phone, and at the end everyone gets a match report and a box score. It works with no signal and no sign-up.',
      "It's my sixth go at this idea. The first five died because I kept adding features before the basics were finished. This one does the basics and stops.",
    ],
    lastUpdated: '2026-12-08',
    summary: 'Score a grassroots game on one phone and get a match report everyone can keep.',
    facts: [
      { label: 'status', value: 'Live' },
      { label: 'automated tests', value: '194' },
      { label: 'works offline', value: 'Fully' },
      { label: 'sports', value: 'Basketball' },
    ],
    timeline: [
      {
        when: '2024 to 2025',
        title: 'Five attempts',
        detail:
          'Five versions. Each one got the core right, then died under the features I piled on after it.',
        done: true,
      },
      {
        when: 'July 2026',
        title: 'A forced rename',
        detail:
          'The old names, Athlee and AthleHub, clashed with existing businesses. I checked trademarks and company records and renamed it Sporelo.',
        done: true,
      },
      {
        when: 'August 2026',
        title: 'Version 1, live',
        detail: 'A clean restart that does one job: the match record. Live, offline, 194 automated tests.',
        done: true,
      },
      {
        when: 'Next',
        title: 'Venues',
        detail: 'Records for the places people play. Planned, not built.',
        done: false,
      },
    ],
    decisions: [
      {
        title: 'No server, no account',
        why: "It works with no signal. The trade-off: a game's record stays on the phone that scored it.",
      },
      {
        title: 'Record every play, work out the score',
        why: 'It stores each play and adds them up, so every point can be checked and corrected.',
      },
      {
        title: 'Basketball first',
        why: 'The core knows nothing about basketball. Adding a second sport is one new file.',
      },
      {
        title: 'Start again instead of reusing old code',
        why: 'The old code would have brought back the extra features that sank the first five versions.',
      },
    ],
    differently:
      "I shipped it with no version number on screen. When an update seemed not to arrive, I lost a day working out whether people had the latest build. They did: installed web apps only update once every copy is closed. A version number would have taken ten minutes and answered it straight away.",
  },
  {
    slug: 'evenweek',
    name: 'Evenweek',
    status: 'shipped',
    lane: 'life',
    liveUrl: 'https://gmanthenoxus.github.io/shift-planner',
    shot: { src: './shots/evenweek.webp', alt: 'Evenweek saying 25.2 hours a week covers a 1,500 pound month' },
    problem:
      "When you work shifts, the question isn't what you earn. It's how many hours you actually need this week.",
    body: [
      'Enter your hourly pay and monthly costs, and it works out the hours you need, after tax.',
      "The first version asked nine questions before giving an answer, and new users often landed on a confident '0.0 hours' that really meant 'not enough information'. Version 2 answers first and lets you add detail after.",
      'It covers tax in nine countries, and nothing you type leaves your browser.',
    ],
    lastUpdated: '2026-12-08',
    summary: 'Works out how many hours a week you need to work, after tax.',
    facts: [
      { label: 'status', value: 'Live' },
      { label: 'questions to an answer', value: '2' },
      { label: 'countries covered', value: '9' },
      { label: 'data sent anywhere', value: 'None' },
    ],
    timeline: [
      {
        when: 'Version 1',
        title: 'It worked, but it was hard to use',
        detail: 'Nine questions before any answer.',
        done: true,
      },
      {
        when: 'August 2026',
        title: 'Version 2, answer first',
        detail: 'Two questions give you the number. The rest is optional.',
        done: true,
      },
      {
        when: 'Next',
        title: 'Proper phone testing',
        detail: 'Testing on real phones.',
        done: false,
      },
    ],
    decisions: [
      {
        title: 'Answer first, detail later',
        why: 'Version 1 asked nine questions before giving any answer.',
      },
      {
        title: 'Guess the country, make it easy to change',
        why: 'It picks a tax model from your timezone and shows it on the first screen, where it can be changed.',
      },
      {
        title: 'No account, no tracking',
        why: 'Nothing you enter leaves your device.',
      },
      {
        title: 'It never tells you which bill to pay first',
        why: 'That would count as financial advice.',
      },
    ],
    differently:
      "I spent a whole version polishing the wrong things before realising the real problem was the order of the questions. I also haven't tested it properly on a phone yet.",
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
    shot: { src: './shots/dead-or-injured.webp', alt: 'The Play screen in Dead or Injured, with solo practice and duels' },
    problem:
      'A code-breaking game I first made for my undergrad degree in 2023, rebuilt and taken online.',
    body: [
      'You crack a hidden code. Every guess comes back marked Dead (right number, right spot) or Injured (right number, wrong spot), and the twist is that the marks tell you how many, not which.',
      'Play solo, take on the Daily Case (same code for everyone, with a leaderboard), or duel seven computer opponents. Each one plays with a different strategy.',
      'Challenge a friend by link or play live, no sign-up needed. It works offline and installs like an app.',
    ],
    lastUpdated: '2026-12-08',
    summary: 'A code-breaking game with a daily puzzle, seven computer opponents and live duels.',
    facts: [
      { label: 'status', value: 'Live' },
      { label: 'automated tests', value: '473' },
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
        detail: 'Rebuilt as a single file you can open and play. Nothing to install.',
        done: true,
      },
      {
        when: '2 Dec 2026',
        title: 'Online, and the line-up',
        detail:
          'A server and database for leaderboards and friend duels, plus seven computer opponents with their own strategies.',
        done: true,
      },
      {
        when: '5 Dec 2026',
        title: 'Version 2.2, live duels',
        detail: 'Real-time duels, sign-in with passkeys, cloud saves and custom avatars.',
        done: true,
      },
      {
        when: 'Next',
        title: 'Real players',
        detail: 'Getting people playing.',
        done: false,
      },
    ],
    decisions: [
      {
        title: 'The computer never cheats',
        why: 'Opponents only guess codes that fit the clues so far, and answer in under a tenth of a second.',
      },
      {
        title: 'Test the opponents, then label them',
        why: 'Testing showed the top five are almost equally strong, so their difficulty ratings show that.',
      },
      {
        title: 'Payments built, then switched off',
        why: 'A paid tier is built and tested, but switched off for now. Everything is free to play.',
      },
    ],
  },
  {
    slug: '49-project-quest',
    name: 'The 49 Project Quest',
    status: 'stalled',
    lane: 'tech',
    problem: 'A public challenge to build 49 projects across my seven passions.',
    body: [
      "The old version of this site: a public promise of 49 projects, with progress bars for work that hadn't started.",
    ],
    learned:
      "It fell apart. The numbers contradicted each other, nothing moved past zero, and the dates went stale in public. The first thing it counted as finished was the website itself. What I took from it: never publish a number I won't keep up to date.",
    lastUpdated: '2026-08-29',
  },
]

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
// The Now block shares the same authoring discipline as project entries.
// If this stamp goes older than about six weeks it is doing the opposite of its
// job, and the honest fix is to update it or pull the section.
export const now = {
  body: [
    'Building passion projects, and starting on data analysis: digging into things I find fun and writing up what I find.',
    'Dead or Injured, my code-breaking game, just went live. Come and try to beat it.',
  ],
  lastUpdated: '2026-12-08',
}

// Ticker strings. Short, factual, and true for months rather than weeks.
export const tickerItems = [
  'Sporelo',
  'Evenweek',
  'Dead or Injured',
  'Based in the UK',
  'Open to work',
]
