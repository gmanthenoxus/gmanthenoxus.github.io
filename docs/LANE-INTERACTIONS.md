# "Have a go": the seven interactions

Updated 6 September 2026. These are Moses' concepts, replacing my earlier options list.
They are better, and consistently so for one reason: **his produce an artifact that
leaves the site.** Mine mostly produced a feeling and a percentage.

The other correction that came with them: a "Have a go" does not have to be a build. An
interactive data piece counts, as long as there is something to interact with and
something that comes back out.

---

## Status

**31 December 2026: every passion has one.** Player card, character sheet, isekai check (60 titles), gamertag maker, playlist cover, scope freezer, ten by ten, cost per wear. Code in `noxus-website/src/components/toys/`, rules in `src/lib/`, what was decided in `FINISH.md`. The list below is the history.

- **Games, gamertag mangler: BUILT** (8 Sep 2026). Live on `#/lanes/games`.
- **Anime, isekai coverage check: BUILT**, still needs Moses' curated title list. Stays
  up until the character sheet replaces it.
- **Music, playlist cover generator: BUILT and seen** (3 Dec 2026). All five geometry
  variants rendered and reviewed in a browser. Two fixes came out of looking:
  - **`grid` was the weak one**, as predicted. Random filled cells read as arbitrary
    while every other variant had an obvious organising rule. Reworked into columns of
    varying height off the top edge, which reads as deliberate and, by accident, like
    an equalizer.
  - **Accent colours are now luminance-separated from the background.** Green geometry
    on cyan was turning to mud. The palette is walked until the pairing actually
    separates, falling back to paper.
  - Variant distribution was checked rather than assumed: even at 20% each across 4,000
    seeds, so two eclipses in a row early on was coincidence, not bias.
  - Strongest variant is `rings`. It reads as a record label.
- **Shared canvas kit: BUILT** (`src/lib/canvasKit.ts`). Font loading, seeded PRNG,
  text fitting, size-checked JPEG export, download. The sports card, anime character
  sheet, scope freezer card and share card all reuse this rather than rebuilding it.
- Everything else: specced below, not started.

## The thing to build first, before any of them

> **Revised 8 Sep 2026.** The shared image export is still the right call, but not
> *first*. Only one interaction needs it until the playlist cover arrives, and building
> shared machinery for a single consumer is speculative work: the exact habit the
> five-attempts post is about. It gets built with the playlist cover, where two real
> consumers will exist, and the scope freezer reuses it after.

Three of the seven end in **a downloadable image generated in the browser**: the Sporelo
player card, the anime character sheet, and the music playlist cover. That is one piece
of machinery, not three.

**Build a shared image export once.** Canvas or SVG, Titan tokens, wordmark, fixed
export sizes, download handler. Then each interaction only has to describe what goes on
the card. Building it three times is how three interactions become a month.

It also unblocks the share-card takeaway already sitting in `PLANNED.md`, which is a
fourth use of the same machinery.

---

## Sports: multi-sport player builder

Pick a sport. Spend a fixed point budget across eight attributes. You cannot max
everything. The output is a playstyle name **derived from what you starved, not what you
maxed**, on a shareable Sporelo card.

**The inversion is the whole idea. Protect it.** Every build-a-player tool in existence
tells you what you are good at. Naming someone by their weakness is funnier, more
honest, more argued-about, and more shared. If this gets watered down to "you are a
Playmaker" it becomes generic and there is no point building it.

*Effort:* medium. *Needs:* the eight attributes per sport, the budget, and the naming
table for starved combinations. That naming table is the creative work and it is yours,
not something I should invent. *Output:* Sporelo card, shared image machinery.

---

## Anime: character sheet

Ten situational questions producing the visitor's own character sheet: archetype,
narrative role, and a 5x5 trope grid showing which of the genre's beats their story
would hit and which it would avoid. Downloadable image.

*Effort:* medium to high. The ten questions and the mapping from answers to archetype
are most of the work, and they are the part only you can write. *Needs:* question set,
archetype list, the 25 tropes. *Output:* character sheet image.

This replaces the isekai coverage checker currently built. Worth deciding deliberately:
the checker works today and needs only your curated list, while this is the better
piece but is weeks away. Keeping the checker live until the sheet is ready costs
nothing.

---

## Games: gamertag mangler

Confirmed. Your own name story as a tool: type a word, get handle candidates the way
"noxious" became Noxus.

*Effort:* small. *Needs:* nothing from you. **Do not check availability** anywhere, that
needs a server the site does not have. *Output:* text, copyable.

Smallest build on the list and the one I would do first after the shared image work.

---

## Music: playlist cover generator

Type a playlist name and a couple of words about the vibe, get a square cover to
download and upload to your own Spotify playlist. Canvas or SVG typography and generated
geometry, no image model, so each one costs nothing to produce.

**You are right that this is the strongest one, and the reason is distribution.** It is
the only artifact here that does not get posted once and forgotten. It sits inside
someone's Spotify permanently, and every friend who opens that playlist sees it. It is
also a tool rather than a toy, so people come back to it.

*Effort:* medium. *Needs:* nothing from you beyond the visual rules.

Practical notes:
- 640x640 is a good export size. Spotify wants at least 300x300 and its upload path is
  fussy about file size, so export JPEG and keep it well under 256KB.
- **The credit line is a real tension.** Too prominent and people crop it or do not use
  the cover at all, which kills the distribution that makes this idea good. A small mark
  in a corner is the trade. Worth testing on your own playlists before deciding.
- No Spotify API involved. The visitor uploads it themselves, which also means no
  account, no auth, and nothing to break when an API changes.

---

## Tech: scope freezer, delete-the-others version

Five steps that make a visitor cut their project to one feature **by deleting the others
individually**, then hand back a card showing the frozen scope on top and everything
they gave up underneath, with dates.

Your version is better than mine. Mine asked someone to summarise; yours makes them
delete, one at a time, which is the actual painful act and therefore the actual lesson.
The graveyard on the card is what makes it land.

*Effort:* small to medium. *Needs:* nothing from you. *Output:* a scope card, and it
pairs with the five-attempts post.

---

## Fitness: Olympic bodies data essay

A scroll-through data piece showing Olympic athletes' bodies have physically diverged
from each other over 120 years, ending with an optional three-field input that plots the
reader onto the same chart and generates a shareable image.

This is the most ambitious thing on the list, and it is the only one that is really a
data project wearing an interaction's clothes. Two things need saying before it gets
built.

**It needs real data and a verified claim.** The divergence finding is real and
documented in the sports science literature, but "documented somewhere" is not the same
as "I have checked it against the numbers." The dataset of Olympic athlete heights and
weights across the modern games exists and is public. Build the chart from the data,
then write the claim from what the chart shows, in that order. Writing the conclusion
first and finding data to support it is how a data essay becomes wrong in public.

**The reader-plotting step needs care.** "Here is your body against Olympic athletes" can
land badly on someone who is not expecting a judgement. Rules I would build in:
descriptive only, no verdict, no ideal, no score, no closest-match framing that implies
a target. The honest frame is "here is where you sit among people selected for wildly
different sports," and the interesting finding is that there is no single athletic
shape, which is a genuinely reassuring point rather than a ranking one. Input optional,
nothing stored, nothing sent.

*Effort:* high, the highest here. *Needs:* the dataset, the analysis, and the writing.
Realistically this is a `/Users/noxus/Analysis` project that gets embedded, not a
weekend.

---

## Sneakers: parked

Nothing for now, by your call. The lane renders the honest empty state.

If it comes back, cost per wear is still the one I would argue for: it needs no data
source, and it is the exact opposite of hypebeast content.

---

## Suggested order

1. **Shared image export.** Unblocks three of these plus the share card.
2. **Gamertag mangler.** Small, unique, no dependencies.
3. **Scope freezer.** Small, carries your best lesson.
4. **Playlist cover generator.** Best distribution of anything on the site.
5. **Sports player builder.** Needs your naming table first.
6. **Anime character sheet.** Needs your question set. Keep the coverage checker live meanwhile.
7. **Fitness data essay.** Treat as an analysis project, not a site feature.

---

## What are we most likely wrong about

That these get built. Seven interactions, four of them medium or higher, against three
to five content hours a week that are already committed to Sporelo. The honest read is
that two or three of these ship and the rest sit in this document, and that is a fine
outcome as long as the lanes that do not get one say so plainly rather than promising.
The failure mode is starting five and finishing none, which is the exact thing the
five-attempts post is about.
