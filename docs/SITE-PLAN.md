# Noxus Site Plan

Date: 29 August 2026. Style: Titan (`DESIGN-TOKENS.md`). Hierarchy decision: **personality first, builds as receipts.**

This plan says what every page and every component is for, what it holds, and how it fails. Read it with `DESIGN-TOKENS.md` open: that file says how things look, this one says what they do.

---

## What the site is for

One outcome, stated in `ME.md`: grab attention and make people want to participate, and send them away with a takeaway. Everything below is judged against that, not against how a portfolio usually looks.

Three visitor types arrive, in this order of volume:

1. **Someone who found a passion first.** Came from a lane, an anime post, a court video. Wants to feel something and mess with something.
2. **Someone deciding whether you can build.** A client, a collaborator, someone from LinkedIn. Wants proof fast and will not scroll far for it.
3. **You.** The site is also your public build log, and if it is annoying to update it will go stale, which is the failure mode that killed the last one.

Personality leads. But visitor 2 must be able to reach proof in **one action from the top of the home page**, and that is the constraint that keeps "personality first" from becoming "proof buried."

---

## Sitemap

```
/                      Home
/lanes/<passion>       Seven passion pages (anime, music, sports, games, tech, fitness, sneakers)
/builds                Index of shipped and building software
/builds/<slug>         Case study (sporelo, evenweek)
/analysis              Index of data pieces
/analysis/<slug>       An analysis piece, chart-led
/writing               Posts
/writing/<slug>        A post
/about                 Who I am, how I work
/components            Living style guide
```

Nav carries five items and no more: **Lanes, Builds, Writing, About, Contact.** Analysis lives under Writing in the nav and gets its own index page; splitting it out in the nav before there are three pieces would advertise an empty room.

---

## Content types

Four, and keeping them distinct is what stops the site sprawling.

| Type | Source of truth | Looks like | Lives in |
|---|---|---|---|
| **Build** | `CONTEXT.md` in the project repo | Case study, live link, honest status | `/Users/noxus/Builds` |
| **Analysis** | The analysis repo's own README | Chart-led piece with a stated question and answer | `/Users/noxus/Analysis` |
| **Post** | Written directly in the site repo | Prose, quiet reading layout | site repo |
| **Lane** | Written directly in the site repo | Passion page with a signature interaction | site repo |

**The hard rule:** no build copy is written by hand on the site. It comes from that project's `CONTEXT.md`. If the site says something about Sporelo that `CONTEXT.md` does not, the site is wrong. That is the whole anti-hallucination mechanism and it only works if it is never bypassed "just this once."

---

## Home, section by section

Order matters more than any individual section. This order puts personality first while getting a proof link above the fold.

### 1. Nav

**Job:** get out of the way, and prove there is more here than one page.
**Holds:** wordmark, five links.
**Fails when:** it grows a sixth item. Five is the cap.

### 2. Ticker

**Job:** the first sign the site is alive rather than a static CV. Motion before any content is read.
**Holds:** short factual strings only. Current build, count of shipped things, where you are. Never marketing lines.
**States:** static text under `prefers-reduced-motion`.
**Fails when:** it carries a claim that goes stale. Every string in it must be true for months, not weeks.

### 3. Hero

**Job:** say who you are and what the site is in one sentence, in your voice.
**Holds:** one display headline, one lede paragraph, two CTAs, one "right now" card.
**The two CTAs are the whole hierarchy decision made concrete:** the primary is the participation one (play something, pick a lane) and the secondary goes straight to `/builds`. Visitor 2 gets their one action without personality being demoted.
**Fails when:** the headline describes a job title. It should describe a habit.

### 4. The Seven Lanes wall

**Job:** the personality core, and the site's main navigation in disguise.
**Holds:** seven tiles, one per passion, each with its colour, its icon, and a true one-line status ("2 builds", "daily habit", "twice a week, honestly").
**States:** resting, hover (shadow lift), and a "nothing built here yet" variant that says so plainly rather than hiding.
**Fails when:** all seven pretend to be equally developed. They are not, and pretending is the exact dishonesty the last site died of.

### 5. Now

**Job:** prove the site is current. This is the single highest-trust element on the page.
**Holds:** two or three sentences on what you are actually doing, plus a visible date stamp.
**Fails when:** the stamp goes older than about six weeks. At that point it is doing the opposite of its job, and the honest fix is to update it or remove the section.

### 6. Build log

**Job:** the receipts. Every shipped and stalled thing, with real status.
**Holds:** rows for Sporelo, Evenweek, and the 49 Project Quest as a stalled entry with its lesson. Each row: status badge, name, date stamp, expandable body pulled from `CONTEXT.md`.
**States:** collapsed by default except the top entry; expanded; and a "stalled" variant that requires a "what I learned" block before it can render.
**Fails when:** a stalled thing quietly disappears. Deleting failures is how a build log becomes a brochure.

### 7. Featured build

**Job:** one deep proof point for the visitor who will not read four rows.
**Holds:** the dark slab, currently Sporelo: what it is, four real figures, link to the case study.
**Fails when:** the figures are unverified. Everything in it comes from the verified-facts table in `CONTEXT.md`, or it does not appear.

### 8. Participation block

**Job:** the takeaway. The thing people came for and the reason they might come back.
**Holds:** see the engagement section below, because this is where most of the recommendations land.
**Fails when:** it shows invented percentages. Covered at length below.

### 9. Writing teaser

**Job:** show there is thinking here, not just shipping.
**Holds:** two or three most recent posts or analysis pieces, title and one line each.
**Fails when:** it is empty at launch. If there are fewer than two pieces, cut the section rather than showing one lonely card.

### 10. Footer

**Job:** the ask, and the real links.
**Holds:** one direct line inviting contact, then email, GitHub, both Instagrams. Real links only, no placeholder hrefs.

---

## Passion page, section by section

Same skeleton for all seven, each inheriting its own lane colour. That is what keeps seven personalities inside one system.

1. **Lane banner.** Ticker in the lane colour, lane number, headline, and the honest personal statement of what this passion actually is to you.
2. **Meta chips.** Three or four real numbers about your relationship with this passion. If there is no true number, the chips do not appear on that lane.
3. **Built here.** Cards for anything shipped in this lane. Empty state reads "nothing built here yet, that is the point of the list" rather than being hidden.
4. **The signature interaction.** One per lane. This is what makes a passion page worth visiting instead of reading.
5. **Writing from this lane.** Filtered post list.
6. **Next lane.** A link onward, so people traverse rather than bounce.

**Do not build seven signature interactions before launch.** See the effort warning at the end.

---

## Build case study, section by section

1. **Banner.** Name, status badge, live link, four verified figures.
2. **The problem, in one paragraph.** In your voice, drawn from `CONTEXT.md`'s "why it exists".
3. **What it does.** Plain description, no feature list dumps.
4. **Where it actually is.** The timeline, with a visibly unfinished next step. Honesty here is the differentiator.
5. **Decisions and why.** Two to four cards. This is the section a potential client actually reads.
6. **What I would do differently.** One honest paragraph. Almost nobody writes this, and it is more persuasive than any feature list.

---

## Component inventory

Everything the site needs. Anything not on this list needs a reason to exist.

| Component | Job | States |
|---|---|---|
| `Nav` | Wayfinding | default, current page, mobile collapsed |
| `Ticker` | Signal of life | animated, static (reduced motion) |
| `Hero` | Identity in one sentence | one variant |
| `LaneTile` | Passion entry point | resting, hover, empty ("nothing here yet") |
| `NowBlock` | Currency proof | fresh, stale warning past 6 weeks |
| `LogRow` | Build log entry | collapsed, expanded, stalled (requires lesson block) |
| `StatusBadge` | Status vocabulary | shipped, building, stalled. Three only, ever |
| `Stamp` | Visible date | one variant, never optional |
| `Slab` | Featured proof | one per screen maximum |
| `Card` | General container | resting, hover, lane-coloured |
| `MetaChip` | A true number | one variant, omitted when no true number exists |
| `Button` | Action | primary, secondary, play |
| `Poll` | Participation | unanswered, answered, closed |
| `ShareCard` | The takeaway | generated, downloading |
| `TimelineStep` | Case study progress | done, current, next (dashed) |
| `PostCard` | Writing entry | default |
| `ReadingLayout` | Long-form wrapper | one variant, deliberately quiet |
| `EmptyState` | Honest absence | one variant, used everywhere |
| `Footer` | The ask | one variant |

Nineteen components. That is the whole site. The `/components` page renders every one of them in every state, imports what the site actually ships so it cannot drift, and is not linked from the nav.

---

## Recommendations: interaction, engagement, content

You asked for improvements. These are ordered by how much they would actually change the outcome.

### 1. Lead the About page with how you work, not what you like

This is the biggest opportunity on the site and it is currently invisible. You run frozen scopes, an architecture doc, an adversarial QA pass before deploy, a parking lot for good ideas, and a handover written at the end of every session. Almost nobody working solo does this, and it is the single most convincing evidence that you can be trusted with a real build. Right now it exists only inside your repos.

Make it a section: the process, one line each, with a real artifact shown. A screenshot of a parking lot entry that says "good idea, not this build" is worth more than any list of technologies.

### 2. Make the takeaway a share card, and reuse what you have already built

`ME.md` says you want people to leave with something. Most sites give nothing. You already build share cards in Sporelo, so the pattern and the aesthetic exist.

The mechanic: a visitor answers three or four quick questions ("which lane are you", a hot take, a pick) and gets a Titan-styled card they can save or post. It costs one component, it produces something with your wordmark on it that travels to other people's feeds, and it turns a passive visit into an artifact. This is the highest-leverage engagement idea here because it is the only one that leaves the site.

### 3. Solve the poll-percentage problem honestly, before you build the poll

Your own rule is never publish a number you will not keep true. A localStorage-only poll cannot know what other people voted, so any percentage it shows is invented, and inventing engagement numbers on the site whose founding lesson was about invented numbers would be the worst possible own goal.

Three honest options: show no percentages and simply reflect the choice back ("you said X, I said Y, here is why"); wire it to something real and cheap; or make it a one-question quiz with a correct answer rather than an opinion poll. Pick one deliberately. Do not ship placeholder percentages and plan to fix them later.

### 4. Ship three lanes properly, stub four honestly

Seven signature interactions is a fantasy at your real capacity, which is already committed at three to five content hours a week to Sporelo. Build sports, anime and games properly. The other four get a real page with the personal statement and an empty state that says nothing is built there yet. Honest incompleteness is on-brand; seven half-built toys is the 49-project failure wearing a new coat.

Suggested first three, all cheap: the anime isekai coverage checker (free Jikan data, genuinely yours), the court rating layer for sports (content you already have), and a Monday-night decider for games (trivial, and true to your actual Monday).

### 5. Write the five-attempts story, and make it the anchor post

The strongest piece of content you own is not a feature list, it is this: five attempts at the same idea across 2024 and 2025, every one of which independently chose the match record as the first thing to build, every one of which died from what got bolted on after. Then a rename forced by trademark collisions, then a clean restart that builds only the first thing.

That is a real story with a real lesson, and it makes both the 49-project post-mortem and the Sporelo case study land harder. Nobody else can write it.

### 6. Write build-log entries at LinkedIn-post length

LinkedIn is already your professional build-in-public surface and you post there. If every build-log entry is drafted at the length and shape of a LinkedIn post, publishing becomes copy, paste, done, and the site stops being extra work on top of content you were already making. That directly attacks the reason the last site went stale.

### 7. Give the reading layout its own quiet treatment

Titan is loud, and long prose in a loud frame does not get finished. The writing pages keep the loud chrome (nav, ticker, footer) and go quiet inside: paper background, ink body at 17px, maximum 74-character measure, colour restricted to the header block and pull quotes. This is already in the tokens; it needs to be treated as a real design job, not an afterthought.

### 8. Two things to deliberately not build

**No live scoreboard, counter, or progress bar, anywhere.** That is the thing that killed the last site, and the temptation will return dressed as something innocent.

**No comment system.** It is moderation work you do not have hours for, and an empty comment thread reads worse than no comments.

---

## Build order

1. Tokens into `tokens.css`, then the `/components` page. Titan is prototype-first and density only reads when it is real.
2. Home, fully built at real density.
3. `/builds` and both case studies, sourced from `CONTEXT.md`.
4. The share-card takeaway.
5. Three lane pages properly, four stubbed.
6. Writing layout and the five-attempts anchor post.
7. `/about` with the how-I-work section.
8. `/analysis` when the first analysis piece exists, and not before.

---

## The honest warning

This is a big site for someone with a night job and an existing content commitment. The plan above is deliberately staged so that stopping after step 3 still leaves you with something real and shippable: a home page, a components page, and two honest case studies. That is already better than what is live.

The failure mode to watch for is the one you already survived once. If you find yourself building a system for tracking the site's progress, or a page about the pages, stop. The site is not the work. It is where the work is shown.

## What are we most likely wrong about

That personality-first is the right hierarchy for what you actually need right now. Your stated priority is money, and visitor 2 is the one who pays. If the next three months are about winning freelance work rather than building an audience, the correct site puts proof first and the lanes second, and this plan is optimising for the wrong visitor. The mitigation is in the hero: two CTAs, one of which goes straight to the receipts. If you find yourself sending the link to potential clients more often than to friends, flip the order of sections 4 and 6 and the plan still holds.
