# Component & Motion Spec

How we build UI on this site, on purpose. Companion to `UI-UX-BRIEF.md` (visual direction B, disciplined) and `IA-FLOW.md`. Rules from `CLAUDE.md` apply: no emoji as icons, no AI em-dash, components designed not copied.

## Icon system (decision pending a visual test)

We will test two approaches on the `/components` page and Moses picks:

- Option 1, clean set: Lucide line icons (via `astro-icon` + `@iconify-json/lucide`). Consistent, sleek, fast.
- Option 2, custom motifs: bespoke SVGs per passion, stored in `src/icons/` and rendered through `astro-icon` (local set). More personal, more work.

Likely outcome is a hybrid: Lucide for general UI (nav, buttons, status), custom motifs for the seven passions. The test confirms it before we commit.

## Library stack

- Icons: `astro-icon` (one API for both Lucide and local custom SVGs).
- Scroll + reveal: `gsap` with `ScrollTrigger` for choreography.
- Smooth scroll: `lenis` (pairs with ScrollTrigger).
- Micro-interactions: CSS transitions and keyframes (cheap, no JS).
- Page transitions: Astro View Transitions where they help.
- React islands only when an interaction needs real state (quizzes, configurators).

All motion respects `prefers-reduced-motion`: if set, choreography is disabled and content shows in its final state.

## Component inventory (the `/components` page documents all of these)

Foundations: color tokens, gradient usage, type scale (Barlow / Inter), spacing, radius, icons.

Primitives:
- Button: primary (gradient), ghost (outline), text. States: hover, active, focus-visible, disabled.
- Badge / status pill: shipped, building, planned, idea. One color logic, reused everywhere.
- Card: base surface card, hover lift, optional gradient top accent.
- Nav (dark) and Footer (dark), already components.
- Tag / chip, link with arrow, section header (eyebrow + title).

Composed (shared across passion pages, arranged bespoke per page):
- StatStrip: a row of real numbers with labels and notes.
- FavoriteCard: title, rating, tags, why, meta.
- Trivia: interactive question with reveal (feeds the Play layer).
- FeatureBlock: the Athlee-style featured callout.

These shared blocks are the "efficiency" layer. Each passion page composes them inside its own bespoke shell and motion.

## Motion patterns (global)

- Entrance: sections reveal on scroll (fade + rise), staggered children. Subtle, ~300 to 500ms.
- Hover: cards lift and borders shift to the accent; buttons get a slight scale or gradient shift.
- Headlines: the gradient word can animate on load (sweep) once, not looping.
- Nav: condenses on scroll. Page changes use a quick view transition.
- Performance budget: animation should never block reading or tank Lighthouse. Lazy-init below-the-fold.

## Per-passion personality (fully bespoke shell + shared blocks)

Each passion gets its own accent, icon motif, and a signature interaction. First-draft concepts (Moses confirms and shapes these per page):

- Anime: manga-panel reveals, speed lines on fast scroll, an "episode card" flip.
- Music: a reactive waveform header, beat-pulse accents, a timeline scrubber.
- Sports: a scoreboard counter for stats, a ball-arc on hover, court-line motifs.
- Games: arcade "press start" entry, achievement-pop on milestones, optional CRT/scanline toggle.
- Tech: terminal-style typing, a build-log scroll, subtle code-rain.
- Fitness: progress rings that fill on scroll, a rep counter, a session timer feel.
- Sneakers: a 360 spin on hover, parallax layers, a drop-countdown motif.

## Build sequence (de-risked)

1. Install libraries. Build the `/components` page (foundations, primitives, both icon options, motion demos). Moses picks the icon direction.
2. Rebuild the shared composed blocks (StatStrip, FavoriteCard, Trivia, FeatureBlock) to spec, no emoji.
3. Build ONE passion (Sports) fully: bespoke shell + signature interaction, as the vertical slice. Review real effort and wow.
4. Decide: replicate to the other six as-is, dial ambition up or down, or adjust.
5. Then Athlee case study, Builds, About, Play, Writing, polish, QA, ship.

## Content note

Page content is rewritten per page with Moses. For each passion we confirm: the accent color, the signature interaction, the real stats, the favorites, and the trivia. Claude asks; Moses answers.
