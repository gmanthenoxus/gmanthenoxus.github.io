// Posts are written directly in the site repo (they are Moses' words, not a project's
// facts), but every FACT inside one still traces to a CONTEXT.md. The five-attempts post
// below draws on Sporelo's, which Moses confirmed on 2026-08-30. The 2026 post comes from the
// draft doc of 11 December 2026.
//
// Copy drafted through the noxus-copywriter seat, not written ad hoc mid-build.

import type { LaneSlug } from './lanes'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'link'; text: string; href: string }

export interface Post {
  slug: string
  title: string
  /** standfirst, one line, sets up the piece without giving away the turn */
  dek: string
  date: string
  lane: LaneSlug
  blocks: Block[]
}

export const posts: Post[] = [
  {
    slug: 'what-i-built-in-2026',
    title: 'What I built in 2026',
    dek: "Everything I built this year started with something that annoyed me. Here's each one, and what it's for.",
    date: '2026-12-31',
    lane: 'tech',
    blocks: [
      { type: 'p', text: 'This year I finished my MSc, worked security shifts, and built things in the gaps. None of it started as a plan. Each one started with a problem I kept running into.' },
      { type: 'h2', text: 'The degree: what will a data centre need next?' },
      { type: 'p', text: 'I finished my MSc in IT at the University of the West of Scotland. For my final project I forecast how much capacity a data centre will need, using real usage data from Alibaba, Google and Azure. I put four forecasting models up against each other, from a classic statistical one to a neural network.' },
      { type: 'p', text: "No single model won everywhere. The neural network was best at predicting CPU and network load. Random Forest was best on memory, disk, and the Google and Azure data. So the right model depends on what you're measuring." },
      { type: 'h2', text: 'Evenweek: how many hours do I actually need?' },
      { type: 'p', text: "My rota changes every week, and so does my pay. I didn't need an app to tell me what I earn. I needed to know how many hours cover everything." },
      { type: 'p', text: 'Tell Evenweek what you earn an hour and what your month costs, and it tells you the hours, after tax. It works in nine countries.' },
      { type: 'p', text: 'The first version asked nine questions before it gave an answer. Version 2 asks two. That change taught me more about design than anything else this year: give people the answer first, then let them add detail.' },
      { type: 'link', text: 'Try it with your own rate', href: '#/builds/evenweek' },
      { type: 'h2', text: 'Sporelo: the game happened, so keep the record' },
      { type: 'p', text: 'I play a lot of pickup basketball. A great game ends, and 30 seconds later the only record of it is memory and argument.' },
      { type: 'p', text: "With Sporelo, one person scores the game on one phone, with no signal or account needed, and everyone gets a match report and a box score. It's the sports app I've been working towards for years, and this year it shipped. Next: records for the courts themselves." },
      { type: 'link', text: 'Score a game', href: '#/builds/sporelo' },
      { type: 'h2', text: 'Dead or Injured: my uni game, grown up' },
      { type: 'p', text: 'In 2023 I made a code-breaking game for my degree. You guess a hidden code, and it tells you how many numbers are dead (right number, right spot) and how many are injured (right number, wrong spot). It never tells you which.' },
      { type: 'p', text: "This year I rebuilt it for the web so people can actually play it. There's a Daily Case that's the same for everyone, duels with friends, and seven computer opponents that each use a different strategy to crack your code." },
      { type: 'link', text: 'Crack a small one here', href: '#/builds/dead-or-injured' },
      { type: 'h2', text: 'What an extra hour is really worth' },
      { type: 'p', text: "I wanted to know what picking up one more shift is really worth to a security guard, so I went through the government's own pay survey. If you're on Universal Credit, the answer is lower than you'd think. Have a guess before you look." },
      { type: 'link', text: 'Take a guess, then run your own numbers', href: '#/analysis/shift-pay' },
      { type: 'h2', text: 'How I build' },
      { type: 'p', text: "When you build around shifts, you can't lose a week to a bad idea. So every project goes through the same steps: research first, a scope I freeze before any code, a plan, testing that tries to break it, a proper look on screen, then a review of what went wrong." },
      { type: 'p', text: 'A small team of AI agents does the checking at each step. I make the calls.' },
      { type: 'p', text: "Working through the maths by hand caught a tax bug in Evenweek's Australia numbers that three earlier reviews had missed. Now every calculation gets checked by hand before it ships." },
      { type: 'link', text: 'See the steps', href: '#/about' },
      { type: 'h2', text: 'This site' },
      { type: 'p', text: "All of this needed one home, so I rebuilt this site from scratch. Every passion has its own page, with something to play with on it. You can build a player, find out who you'd be in an anime, or see what your trainers cost you per wear." },
      { type: 'link', text: 'Pick a passion', href: '#/lanes' },
      { type: 'h2', text: "What's next" },
      { type: 'p', text: 'Venue records for Sporelo, and more reports like the shift pay one.' },
      { type: 'p', text: "Your turn: what annoys you enough that you'd build a fix for it? Tell me at thisisnoxus@gmail.com. The good ones might become my next report." },
    ],
  },
  {
    slug: 'built-it-five-times',
    title: 'I built the same app five times before it worked',
    dek: 'Five attempts across two years, one idea, and the same mistake every single time.',
    date: '2026-08-30',
    lane: 'sports',
    blocks: [
      {
        type: 'p',
        text: 'Between 2024 and 2025 I built a sports app five times. V0, then four more, ending with something called Athlehub_ag. None of them shipped.',
      },
      {
        type: 'p',
        text: 'Here is the part that took me embarrassingly long to notice. Every one of those five attempts started in the same place: the match record. Score a game, keep what happened, make it survive the night. Five separate times, with months in between, I sat down and independently decided that was the first thing to build. And five separate times, it worked.',
      },
      {
        type: 'p',
        text: 'Then I killed it. Not on purpose. I killed it by adding.',
      },
      {
        type: 'p',
        text: 'Once the record worked I would think: it needs profiles. Then a feed, because what is the point of a record nobody sees. Then venues, then discovery, then messaging, because by that stage it was a platform and platforms need all of that. Every addition was reasonable on its own. Together they were a rewrite, the rewrite never finished, and the working record layer went in the bin along with everything I had bolted to it.',
      },
      {
        type: 'quote',
        text: 'Five times. The same instinct, right every time. The same failure, immediately after.',
      },
      { type: 'h2', text: 'What actually changed' },
      {
        type: 'p',
        text: 'Two things, and only one of them was my idea.',
      },
      {
        type: 'p',
        text: 'The first was forced on me. The name had to go. Athlee collided with two live businesses, a UK sports kit company and a Danish swim-tech firm, and AthleHub collided with a shipping iOS app doing nearly the thing I was doing. That is not a branding inconvenience, it is a legal problem with a deadline attached. So I ran the checks properly, and came out the other side as Sporelo.',
      },
      {
        type: 'p',
        text: 'The second was the actual fix. I wrote down what I was building, froze it, and made the scope something I was not allowed to edit mid-build. Good ideas that turned up during the work went into a parking file instead of into the app. Not rejected. Parked, dated, somewhere I could see them and not act on them.',
      },
      {
        type: 'p',
        text: 'That sounds like process theatre. It is the only reason version six exists.',
      },
      { type: 'h2', text: 'What Sporelo actually is' },
      { type: 'p', text: 'The match record. That is the whole thing.' },
      {
        type: 'p',
        text: 'One person scores a game on one phone. It keeps the score, who played and what happened, then hands back a report and a box score that survive the walk home. No signal, no account, no server, because a court is the worst place to assume you have any of the three.',
      },
      {
        type: 'p',
        text: 'The score is not a number I store. It is derived from an append-only log of everything that happened, replayed from the start. Counters drift and you cannot argue with them. A log you can.',
      },
      {
        type: 'p',
        text: 'Basketball only, for now. The engine knows nothing about basketball, so a second sport is one module file and no engine changes, which means the limit costs me nothing later.',
      },
      { type: 'h2', text: 'The thing I keep having to relearn' },
      {
        type: 'p',
        text: 'The idea was never the problem. The idea was right on the first try, and then I proved it four more times.',
      },
      {
        type: 'p',
        text: 'What I was actually bad at was stopping. Every version died at the exact point where the thing worked and I decided it was not enough yet.',
      },
      {
        type: 'p',
        text: 'If you are on your third rewrite of something, I would bet the core of it worked on attempt one, and I would bet you buried it under the rest. Go and look.',
      },
      {
        type: 'p',
        text: 'Sporelo is live and it does exactly one thing. If you keep score at a run, go and break it, then tell me what is missing: thisisnoxus@gmail.com',
      },
    ],
  },
]

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug)

/** Real word count, computed. Not an invented "5 min read". */
export const wordCount = (post: Post) =>
  post.blocks.reduce((n, b) => n + b.text.trim().split(/\s+/).length, 0)
