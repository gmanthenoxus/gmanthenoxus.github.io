# Component Inventory

Single source of truth for every component and page this site needs. Status reflects disk reality, not intent.

**Key**
- `DONE` — committed, builds clean, matches spec
- `BASELINE` — committed but needs redesign/migration before it is spec-correct
- `PENDING APPROVAL` — built but waiting on a design call before it gets committed
- `NOT STARTED` — nothing on disk yet

---

## Layout & Shell

| Component | File | Status | Notes |
|-----------|------|--------|-------|
| Base layout | `src/layouts/Layout.astro` | `DONE` | SEO meta, font preload, global CSS |
| Nav (dark) | `src/components/Nav.astro` | `BASELINE` | Works. Missing: scroll-condense behavior |
| Footer (dark) | `src/components/Footer.astro` | `DONE` | Links to GH, IG, Athlee IG, email |

---

## Primitives

| Component | File | Status | Notes |
|-----------|------|--------|-------|
| StatusBadge | `src/components/StatusBadge.astro` | `DONE` | shipped/building/planned/idea; dot + label; building pulses |
| Button (primary) | `src/components/ui/button.tsx` | `DONE` | shadcn, solid green `bg-primary`. RULE: solid green everywhere; gradient reserved for Home hero only. Documented on `/components/buttons`. |
| Button (ghost/outline) | `src/components/ui/button.tsx` | `DONE` | variant="outline" (secondary) / variant="ghost" (tertiary) |
| Badge | `src/components/ui/badge.tsx` | `DONE` | shadcn, themed |
| Card (shadcn base) | `src/components/ui/card.tsx` | `DONE` | shadcn primitive; NOT the design-system card |
| Dialog | `src/components/ui/dialog.tsx` | `DONE` | shadcn |
| Tabs | `src/components/ui/tabs.tsx` | `DONE` | shadcn |
| Accordion | `src/components/ui/accordion.tsx` | `DONE` | shadcn |
| Tooltip | `src/components/ui/tooltip.tsx` | `DONE` | shadcn; needs TooltipProvider wrapper |
| Tag / chip | inline in pages | `BASELINE` | No standalone component yet; extracted when needed |
| Section header (eyebrow + title) | inline in pages | `BASELINE` | Needs extraction into `SectionHeader.astro` |
| Link with arrow | inline in pages | `NOT STARTED` | Lucide arrow-right; used in FeatureBlock and nav CTAs |

---

## General Card System (A/C Hybrid)

The site-wide general card. A (Glass Arcade) structure with C (Editorial Bento) discipline. Theme-aware: light tone on white stages, dark tone on night stages.

| Component | File | Status | Notes |
|-----------|------|--------|-------|
| General card hover (`.card-ac*`) | `src/styles/global.css` | `DONE` | Accent border + glow lift, light/dark tone, reduced-motion guarded. No gradient top (Moses' call). |
| General card (light tone) | composed blocks + `card-lab.astro` #general | `DONE` | White bg, clean top, accent tags/stars, accent hover-glow |
| General card (dark tone) | composed blocks + `card-lab.astro` #general | `DONE` | Night glass bg, same accent system |

Approved with no gradient top accent. The composed blocks below are built on it.

---

## Shared Composed Blocks

Shared across passion pages. All accent-driven via `--accent` CSS var.

| Component | File | Status | Notes |
|-----------|------|--------|-------|
| StatStrip | `src/components/blocks/StatStrip.astro` | `DONE` | Grid of real stats, light white panels, accent bar top. Approved as-is. |
| FavoriteCard | `src/components/blocks/FavoriteCard.astro` | `DONE` | A/C card, `tone` prop (light/dark), accent stars/tags + glow hover. |
| FeatureBlock | `src/components/blocks/FeatureBlock.astro` | `DONE` | A/C surface, no gradient top, `tone` prop, solid-green CTA. |
| Trivia | `src/components/blocks/Trivia.tsx` | `DONE` | A/C surface, `tone` prop, React island with score. |

---

## Icon System

| Asset | Location | Status | Notes |
|-------|----------|--------|-------|
| Lucide icon set | `@iconify-json/lucide` | `DONE` | General UI (nav, buttons, status, affordances) |
| passion-anime.svg | `src/icons/passion-anime.svg` | `DONE` | Placeholder motif; final art TBD |
| passion-music.svg | `src/icons/passion-music.svg` | `DONE` | Placeholder motif |
| passion-sports.svg | `src/icons/passion-sports.svg` | `DONE` | Placeholder motif |
| passion-games.svg | `src/icons/passion-games.svg` | `DONE` | Placeholder motif |
| passion-tech.svg | `src/icons/passion-tech.svg` | `DONE` | Placeholder motif |
| passion-fitness.svg | `src/icons/passion-fitness.svg` | `DONE` | Placeholder motif |
| passion-sneakers.svg | `src/icons/passion-sneakers.svg` | `DONE` | Placeholder motif |
| Passion icon registry | `src/lib/passions.ts` | `DONE` | Per-passion: motif, Lucide glyph, accent. Accents are proposed, pending Moses confirm. |

---

## Pages

### Home (`/`)

| Section | Status | Notes |
|---------|--------|-------|
| Dark hero (stage + gradient) | `BASELINE` | Built. Needs emoji chips stripped; passion chips should use motif icons |
| Daily play engagement widget | `BASELINE` | Placeholder quiz buttons in hero; needs wiring to real Trivia island |
| Passions grid | `BASELINE` | Emoji icons in use; migrate to `<Icon>` passion motifs |
| Athlee featured block | `BASELINE` | Inline markup; migrate to `FeatureBlock` once redesigned |
| Builds peek grid | `BASELINE` | Inline markup; migrate to general card once approved |
| Latest writing preview | `NOT STARTED` | Not yet on page; needs writing content |
| Home page overall | `BASELINE` | Full rebuild needed after card system is locked |

### Passions Index (`/passions`)

| Section | Status | Notes |
|---------|--------|-------|
| Passions index page | `DONE` | `src/pages/passions/index.astro` exists and lists all 7 |

### Passion Detail (`/passions/[id]`)

| Section | Status | Notes |
|---------|--------|-------|
| Passion hero (dark stage) | `BASELINE` | Emoji icon (`data.emoji`) in use; migrate to passion motif `<Icon>` |
| StatStrip | `BASELINE` | Inline stats grid; not using `StatStrip.astro` component yet |
| Prose content | `DONE` | `<Content />` render from markdown |
| FavoriteCard grid | `BASELINE` | Inline markup; not using `FavoriteCard.astro` yet |
| Trivia island | `BASELINE` | Inline vanilla JS; not using `Trivia.tsx` React island yet |
| Links section | `DONE` | Renders `data.links` |

### Per-Passion Bespoke Shells

Each passion page gets its own accent, signature interaction, and optional card variant on top of the shared blocks.

| Passion | Card Variant | Signature Interaction | Status |
|---------|-------------|----------------------|--------|
| Anime | General A/C | Manga-panel reveals, speed lines on fast scroll, episode card flip | `NOT STARTED` |
| Music | General A/C | Reactive waveform header, beat-pulse accents, timeline scrubber | `NOT STARTED` |
| Sports | General A/C | Scoreboard counter stats, ball-arc on hover, court-line motifs | `NOT STARTED` |
| Games | Neubrutalism (B) | Arcade "press start" entry, achievement-pop on milestone, optional CRT toggle | `NOT STARTED` |
| Tech | General A/C | Terminal-style typing intro, build-log scroll | `NOT STARTED` |
| Fitness | General A/C | Progress rings fill on scroll, rep counter | `NOT STARTED` |
| Sneakers | General A/C | 360 spin on hover, parallax layers, drop-countdown motif | `NOT STARTED` |

Sports is the planned vertical slice (first bespoke build to review real effort and direction).

### Builds (`/builds`)

| Component | Status | Notes |
|-----------|--------|-------|
| Builds index page | `NOT STARTED` | No `src/pages/builds/index.astro` |
| Build card | `NOT STARTED` | General A/C hybrid; honest status badge |
| Build detail page (`/builds/[slug]`) | `NOT STARTED` | No `src/pages/builds/[slug].astro` |

### Athlee Case Study (`/athlee`)

| Section | Status | Notes |
|---------|--------|-------|
| Athlee page | `NOT STARTED` | No `src/pages/athlee.astro` |
| Case study hero | `NOT STARTED` | |
| Traction StatStrip | `NOT STARTED` | Real AthleHub numbers |
| Timeline/story | `NOT STARTED` | |
| Media / screenshots | `NOT STARTED` | |

### Play / Engage (`/play`)

| Component | Status | Notes |
|-----------|--------|-------|
| Play index page | `NOT STARTED` | No `src/pages/play.astro` |
| Quiz island (full experience) | `NOT STARTED` | `Trivia.tsx` is the seed; `/play` version adds shareable result |
| Poll / hot-takes component | `NOT STARTED` | |
| Shareable result card | `NOT STARTED` | End state after quiz — the "screenshot this" moment |

### Writing (`/writing`)

| Component | Status | Notes |
|-----------|--------|-------|
| Writing index | `NOT STARTED` | No `src/pages/writing/index.astro`; no posts content yet |
| Post page (`/writing/[slug]`) | `NOT STARTED` | No `src/pages/writing/[slug].astro` |
| Post card | `NOT STARTED` | General A/C general card variant |

### About (`/about`)

| Section | Status | Notes |
|---------|--------|-------|
| About page | `NOT STARTED` | No `src/pages/about.astro` |
| Origin story / GMANTHENOXUS | `NOT STARTED` | Content in `ME.md`; needs page composition |
| Passions in Moses' voice | `NOT STARTED` | Different angle than the passion grid |

### Contact (`/contact`)

| Section | Status | Notes |
|---------|--------|-------|
| Contact page | `NOT STARTED` | No `src/pages/contact.astro` |
| Email + socials, light | `NOT STARTED` | |

### Legal

| Page | Status | Notes |
|------|--------|-------|
| `/privacy` | `NOT STARTED` | Restyled to Noxus brand |
| `/terms` | `NOT STARTED` | Restyled to Noxus brand |

---

## Motion & Global Behavior

| Feature | Status | Notes |
|---------|--------|-------|
| Scroll-reveal (gsap + ScrollTrigger) | `BASELINE` | Page-scoped on `/components` only; needs wiring per-page |
| Smooth scroll (lenis) | `BASELINE` | Page-scoped on `/components` only; promote to Layout once confirmed |
| Nav scroll-condense | `NOT STARTED` | Nav shrinks on scroll via gsap or IntersectionObserver |
| Gradient headline sweep (one-shot) | `DONE` | Demo on `/components`; can be pulled into home hero |
| Hover lift on cards | `DONE` | CSS in FavoriteCard; needs to carry into A/C rebuild |
| View Transitions | `NOT STARTED` | Astro VT not wired yet; add to Layout when page structure is stable |
| Per-passion signature interactions | `NOT STARTED` | 7 listed in COMPONENT-AND-MOTION-SPEC.md |
| `prefers-reduced-motion` guard | `DONE` | All existing gsap demos guard it; must stay on every new motion block |

---

## Internal / Dev Pages

| Page | Status | Notes |
|------|--------|-------|
| `/components` (library index) | `DONE` | Cards grouped by type from `src/lib/componentLibrary.ts`; each links to a doc page |
| `/components/<slug>` (13 doc pages) | `DONE` | colors, typography, icons, buttons, status-badge, badges, interactive-primitives, card, stat-strip, favorite-card, feature-block, trivia, motion. Each: usage terms + live examples via `DocPage.astro` + `Demo.astro` |
| `/card-lab` (design exploration) | `PENDING APPROVAL` | A/C general card candidate + 4 direction options. Scratch: not committed, not for production |

---

## Open Design Calls

These block downstream work until resolved.

1. ~~**General card (A/C hybrid)**~~ — RESOLVED. Approved with no gradient top accent. Blocks rebuilt on it.
2. ~~**Per-passion accents**~~ — RESOLVED. Confirmed OK as proposed in `src/lib/passions.ts`.
3. **Custom motif SVGs** — are the current placeholder SVGs good enough for launch, or do we redraw/commission final art?
4. **Per-passion bespoke card variants** — Games is Neubrutalism (B), confirmed. What do anime, music, tech, fitness, sneakers get? (sports gets general A/C for the vertical slice first.)
