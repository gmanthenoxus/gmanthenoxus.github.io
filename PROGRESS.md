# PROGRESS

Live state of the Noxus site rebuild. Updated 29 August 2026.

> **This file was rewritten on 29 Aug 2026 because it was wrong.** It previously recorded
> Phases 0 to 2 as done, including "Astro foundation, tokens, layout, collections, deploy
> workflow" and "content migrated, home built on real data". None of that existed: the repo
> root had no `package.json` and no `astro.config`, and `src/` contained three `.gitkeep`
> files. The only real site was `noxus-website/`, a Vite + React app.
>
> That is the same failure the 49 Project Quest died of, in a smaller form: a status document
> reporting progress that had not happened. Recording it here rather than quietly fixing it,
> because the lesson only survives if it is written down.

## Stack

Vite + React + TypeScript, plain CSS with custom properties, lucide-react for icons.
Builds and deploys from `noxus-website/` via GitHub Actions. The Astro decision was
formally superseded in `AGENTS.md` on 29 Aug 2026.

## Where things actually are

**Waiting on Moses (26 Dec 2026)**

- Black tax report, `#/analysis/black-tax`: shipped 31 December 2026 on Moses's OK. Code and
  data: github.com/gmanthenoxus/black-tax-analysis.

**Done**

- Legacy audit of the 49 projects, with verdicts. `docs/PROJECT-AUDIT.md`
- Project pipeline: what to build next, with verdicts. `docs/PROJECT-PIPELINE.md`
- Two visual directions mocked at four screens each. `docs/mockups/`
- Visual direction chosen: **Titan**. Token doc locked. `docs/DESIGN-TOKENS.md`
- Site plan, section and component level. `docs/SITE-PLAN.md`
- `CONTEXT.md` standard defined and applied to both shipped projects. `docs/CONTEXT-STANDARD.md`
- `ME.md` rewritten for the Sporelo era, with a changelog.
- Titan tokens in `noxus-website/src/styles/tokens.css`, replacing the Curator set.
- Base stylesheet, data layer, primitives, icons, and these components:
  Nav, Ticker, Hero, LaneWall, LogRow, Footer.
- Pages: Home, `/components`, `/builds`, `/builds/<slug>`, `/lanes`, `/lanes/<slug>`,
  `/writing`, `/writing/<slug>`, `/about`, `/contact`. Every nav link now resolves;
  none dead-end on the not-built page. Hash routing (GitHub Pages 404s a path router
  on refresh).
- `/about` leads with how Moses works (frozen scope, architecture, parking lot,
  adversarial QA, handover, context file), which was the highest-leverage unbuilt thing.
- First post published: "I built the same app five times before it worked", drafted
  through the `noxus-copywriter` seat rather than written inline mid-build.
- Reading layout: loud chrome, quiet article, ~69 characters per line, measured.
- `docs/PLANNED.md` holds the single backlog (interactions, site work, project pipeline).
- Per-lane "Right now" snapshot blocks, six of seven lanes, sitting beside the statement
  in a two-column banner. Snapshots only, never targets with numbers. All content
  confirmed by Moses 2026-09-08.
- `docs/LANE-INTERACTIONS.md` specs Moses' seven interaction concepts. First job there
  is a shared browser image export: three of the seven end in a downloadable image and
  building it once also unblocks the share-card takeaway.
- Case-study data (timeline, decisions, what-I-would-do-differently) for both shipped
  builds, sourced from their `CONTEXT.md`.
- Anime lane's signature interaction: isekai coverage checker, local only, no API.
- Typecheck passes (`tsc --noEmit`, strict).
- Verified in a real browser at 877px: home, components, builds, lane pages. Two bugs
  found and fixed this way, both listed under "bugs found by looking" below.
- **Shared card engine.** `noxus-website/src/cards/`: canvas 2D, no dependencies, Titan
  tokens mirrored for canvas. Three card layouts built on it, all rendered at full export
  size and inspected: Sporelo player card (1080x1350), anime character sheet (1080x1920),
  playlist covers (640x640, four templates, JPEG kept under 256KB for Spotify). Card lab at
  `#/cards`, not in the nav, same as `#/components`. Sample data only, and it says so on the
  page: no authored copy exists for any of the three yet.
- **Card / page split (decision, 8 Sep 2026).** The card carries the result; anything that
  comments on the result lives on the results page. Cut from the Sporelo card: the overall
  explainer, the tell, the bag. Cut from the character sheet: the sting, the prescription.
  Both spec drafts list those as card contents (hooper §13, character-sheet §11) and both
  lists were written before anyone had seen a card at full size. The copy is not lost: each
  card module now exports a `Result` type carrying the page-only fields, and the card lab
  prints them under each card so the split stays visible. Kept on the cards deliberately:
  the percentile line, and the contradiction line, because both are results rather than
  commentary on results.
- Bugs found by rendering the cards and looking at them: long unhyphenatable words ran off
  the card because the fit loop counted lines but never measured them; the bar template
  painted its band over full-height bars and left stubs at the top edge; the starved bars
  read as unfinished rather than chosen until the empty remainder was hatched.

**Not done**

- Signature interactions for the sports and games lanes (anime is done; the other four
  lanes are honestly stubbed and say so on the page). See `docs/PLANNED.md`.
- The share-card takeaway. The card engine it needs now exists; the questions do not.
- The authored content for all three cards. Hooper needs its sport roster and ~60 strings
  per pack, the character sheet needs 16 Reads, 16 Stings and the 60-trope pool, and both
  specs gate code on those being written first.
- `/analysis`, which waits until the first analysis piece exists.
- The isekai title list needs Moses to curate it. Placeholder titles are mine, and on
  that interaction the curation IS the product.
- Old superseded components are still present and unreferenced. See below.

## Bugs found by looking, not by reasoning

Both were invisible to typecheck and to the token doc's own contrast table. Recorded
because they make the same point: this design system cannot be verified on paper.

1. **Stat chips inside the featured slab were invisible.** `.card` set a background but
   no colour, so inside `.slab` (which sets `color: paper`) they inherited paper text
   onto a paper fill, about 1.05:1. Fixed at the root: any component that sets a
   background now sets its colour too.
2. **The hero collapsed to one column on a normal laptop.** Breakpoint was 900px and a
   real window is 877px, so the entire right-hand column was being wasted. Moved to 780.
3. **Line length was 93 characters, not the 74 the token said.** `--measure` was set in
   `ch`, and the `ch` unit is the width of the "0" glyph, which resolves to about 11.7px
   in Inter at this size. So "74ch" rendered half again longer than intended, past the
   point where the eye reliably finds the next line. Token is now `38rem`, measured at
   69 characters in the browser.
4. **A max-width rule that did nothing.** `.reading` and `.post-body` sat on the same
   element with equal specificity, so the winner depended on stylesheet injection order
   and `.post-body` silently lost. Now `.reading.post-body`, which is deterministic.

## Still unverified

**Nothing has been opened on a phone.** `window.resizeTo` is blocked and the sandbox
cannot render, so mobile remains reasoned-from-CSS. The known hazards have been removed
(slab and card padding reduced below 520px, every multi-column grid collapses, no
horizontal overflow at 877px) but that is hazard removal, not a mobile pass.

## Needs Moses

1. **Read the two `CONTEXT.md` drafts** in `/Users/noxus/Builds/Sporelo` and
   `/Users/noxus/Builds/Shift Planner`. They were drafted from the repos and need a
   human pass before any line reaches the site.
2. **Decide on the 5.6k figure and the @_athlee handle.** Both are currently held out of
   published copy (see `ME.md`, "unverified"). The footer deliberately omits @_athlee.
3. **Delete the superseded components** once happy. The sandbox does not remove files:
   `src/components/{Header,IdentityHero,BuildLog,ProjectEntry,StatusPill,NowBlock,CTAFooter}.tsx`
   and the matching `.css` files. All are unreferenced by `App.tsx`; their CSS targets
   token names that no longer exist.
4. **Run it:** `cd noxus-website && npm install && npm run dev`. The sandbox cannot build
   (its `node_modules` lacks the Linux rollup binary), so nothing here has been seen in a
   browser. First look is yours.
5. **Create the new folders:** `mkdir -p /Users/noxus/Analysis /Users/noxus/Brand`.

## Standing rules this rebuild runs on

- Never publish a number that will not be kept true.
- No live scoreboard, counter, or progress bar, anywhere on the site.
- Published project copy comes from that project's `CONTEXT.md`, never from memory.
- Three status words: shipped, building, stalled.
- No AI em-dash character. No emoji as icons.

## 10 December 2026: first analysis report

- New route `#/analysis` (index) and `#/analysis/shift-pay` (first report, "What an extra hour is really worth"). Not in the nav yet: SITE-PLAN keeps Analysis out of the nav until three pieces exist.
- New report blocks in `src/components/report/`: Charts (RangeChart, BarChart, drawn at real container width so labels stay readable on phones), GuessFirst, YourNumbers, Sandbox, Report.css.
- Shared take-home maths in `src/lib/takehome.ts` (2026/27 tax, NI, UC 55% clawback).
- Figures in `src/data/analyses.ts`, copied from github.com/gmanthenoxus/shift-pay-analysis query output.
- `docs/REPORT-STANDARD.md` holds the agreed report shape, voice and interaction rules.
- Report lane colour is tech amber: there's no lane for money/work. Open question for Moses whether that's right.
- Verified: tsc and vite build pass; screenshotted at 1280px and 390px, no console errors.
- Next: link the report from Writing (not done: WritingIndex has uncommitted edits from another session), LinkedIn carousel.
- 10 Dec: Writing page now lists Analysis first (card in the report's lane colour), then Build notes. Page heading is "Notes and numbers". Analysis still not in the nav (SITE-PLAN: three pieces first).

## 26 December 2026: visit counter

- GoatCounter counts every page, including hash routes and the `?from=` part of a link.
  Code: `noxus-website/src/lib/visits.ts`.
- The site code is `thisisnoxus`, in `GOATCOUNTER_CODE` in that file. Emptying it turns
  counting off and hides the line on `/contact`.
- Next: after it is live, open `/?from=test#/analysis/shift-pay` on a phone and check it
  has its own row.

## 26 December 2026: GTA 6 report (draft PR 2, not merged)

- New route `#/analysis/gta-6`, games lane: "How long do you work to play GTA 6?". Figures copied from the gta-6-analysis repo's `output/`.
- `AnalysisPage.tsx` now picks a report by slug. Each report is a file in `src/pages/reports/`, built from shared parts in `components/report/ReportParts.tsx`. The shift-pay page is unchanged for readers.
- New blocks: `YourWorkTime` (reader's pay to hours, UK, US or Nigeria) and `WageSandbox` (wage, shop price, naira rate). Maths in `src/lib/worktime.ts`. Charts take a `rowLabel`.
- Before merge: Moses's line on why he looked at this, the public gta-6-analysis repo, a last price check, and the date in `analyses.ts`.
- After 9 January: embed the film once it is public. A YouTube player contacts YouTube, so check the Contact page's privacy line first.
- `docs/REPORT-STANDARD.md` block table doesn't list the new blocks yet: needs Moses's sign-off.

## 29 December 2026: the clock on the shift-pay report

- Moses picked "one picture per report" from three mockups. First one: the extra hour as a
  clock (`src/components/report/HourClock.tsx`). It replaces the Guess first slider there.
- Finding 4 is now one square per hour (`HoursWall.tsx`) in place of grey bars.
- `ReportLayout` takes `wide`. Only shift pay uses it, so the GTA 6 report is unchanged.
- Rules updated: `docs/REPORT-STANDARD.md` (visuals), `docs/DESIGN-TOKENS.md` (motion).
- Not tested on a real phone.
- Next: once it is live, share it once and count visits for two weeks before drawing
  pictures for the other reports.

## 29 December 2026: the overhaul (draft PR 4, not merged)

- Approved by Moses the same day. Scope, map and parked ideas: `docs/OVERHAUL.md`.
- Built: links between everything (`src/data/links.ts`), playable demos, the wall that opens
  in place, Real life, new chart look and motion, app screenshots.
- First automated tests: `npm test`, and `.github/workflows/check.yml` runs them on every
  pull request.
- `noxus-website/SCOPE.md` still describes the July build. It is frozen and only Moses changes it.
- Waiting on Moses: new "Right now" lines for six passions (they say September), a try on a
  real phone, and the word to ship. PR 2 merges first.

## 31 December 2026: the site finished (PR 4, live the same day as 0.3.0)

- Noxus asked for the whole site to be complete and usable. Scope, decisions and parked ideas: `docs/FINISH.md`.
- GTA 6 is parked: it opens in development only and is off the published site. PR 4 no longer waits on PR 2.
- Every passion has its origin story and something to play with. Card test page deleted.
- "What I built in 2026" is in `posts.ts`, from the 11 December draft. No MSc notebook link: its README fix isn't confirmed merged.
- `noxus-website/SCOPE.md` still describes July. Frozen, only Noxus changes it.
- Waiting on Noxus: new "Right now" lines, what they'd do differently on Dead or Injured, a cut of the isekai list, and a try on a real phone.

## 31 December 2026: black tax on the new design (PR 3)

- Charts redone after Moses asked for standard, defensible ones: scatters by income group and
  every country as a dot. The rule is in `docs/REPORT-STANDARD.md` under Charts.
- Form text could turn white on cream on a dark device. Fixed for every form.

- Moses parked GTA 6. New order: PR 4, then PR 3. PR 2 doesn't merge.
- The black tax report has its own picture, a phone with 100 people in it
  (`src/components/report/PhonePeople.tsx`). It replaces the Guess first slider there.

## 31 December 2026: phone layout of the passion tools (0.4.0)

- Noxus opened the anime page on their phone: "character sheet looks terrible on phone".
- Character sheet: six drawn characters (`src/cards/figures.ts`, shared by the quiz and the card). The card went from a 25-square grid to a picture, a name and three beats. Anything on a card has to read at about 310px wide.
- Isekai check: twelve titles at a time, equal tiles, a wall of 60 squares. The list itself hasn't changed.
- Court name and playing days are off the site (PR 5). A test stops them coming back.

## 31 December 2026: a touch on every other page (0.5.0)

- Noxus asked for the anime page's touch across the site. Each passion has a scene from its own story, and Writing, Analysis, About, Contact and Work have small drawings. App pages already had something to play with, so they're unchanged.
- The 49 Project Quest shows this site with its seven passions, the part that stayed. Never a failure picture.

## 31 December 2026: two new reports (0.6.0)

- `#/analysis/isekai-seasons` and `#/analysis/driving-test-centres`, shipped on Moses's OK ("ship both").
  Code and data: isekai-seasons-analysis and driving-test-centres-analysis on GitHub.
- Not made yet: LinkedIn carousels for either.
