// Posts are written directly in the site repo (they are Moses' words, not a project's
// facts), but every FACT inside one still traces to a CONTEXT.md. The five-attempts post
// below draws on Sporelo's, which Moses confirmed on 2026-08-30.
//
// Copy drafted through the noxus-copywriter seat, not written ad hoc mid-build.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }

export interface Post {
  slug: string
  title: string
  /** standfirst, one line, sets up the piece without giving away the turn */
  dek: string
  date: string
  lane: string
  blocks: Block[]
}

export const posts: Post[] = [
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
export const postsInLane = (lane: string) => posts.filter((p) => p.lane === lane)

/** Real word count, computed. Not an invented "5 min read". */
export const wordCount = (post: Post) =>
  post.blocks.reduce((n, b) => n + b.text.trim().split(/\s+/).length, 0)
