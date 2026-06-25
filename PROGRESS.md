# PROGRESS

Shared log for the Noxus site rework. Both tools read this at the start of a task and update it after any change. For who Moses is + voice see `ME.md`; for rules + decisions see `CLAUDE.md`/`AGENTS.md`; for strategy see `REWORK_PLAN.md`; for design see `/docs/UI-UX-BRIEF.md` and `/docs/COMPONENT-AND-MOTION-SPEC.md`.

## Working model

- Claude Code (local machine): builds. Writes/edits code, runs npm/git/dev, commits.
- Cowork (sandbox): plans, designs, writes content, writes specs, reviews. Does not author code in parallel.
- Update this file after every change. Hand off via git commit + a note here. Never edit code in both tools at once.

## Current state (verified on disk)

- Astro 7 + Tailwind 4 + React 19 at root. Deploy workflow in `.github/workflows`.
- shadcn initialized and themed to Noxus brand in `src/styles/global.css` (primary = green, accent = blue, `.dark` = night palette; Noxus `@theme` tokens preserved). Dark mode wired. So far only `src/components/ui/button.tsx` exists. Deps include class-variance-authority, clsx, tailwind-merge, lucide-react, radix-ui, tw-animate-css.
- Content collections in `src/content.config.ts`: passions (7, in Moses' voice, sports is rich with stats/favorites/trivia), projects (4: Athlee featured/building, anime quiz building, 2 ideas), posts (empty).
- Pages: `index.astro` (direction-B home on real data: hero + passions grid + Athlee feature + builds peek + footer), `passions/index.astro`, `passions/[id].astro` (template with stats/favorites/trivia), `components.astro` (living style guide, see below). `Nav.astro`, `Footer.astro`, `StatusBadge.astro` components.
- Installed: astro-icon (+ @iconify-json/lucide), gsap, lenis. `astro-icon` wired in `astro.config.mjs` with `iconDir: 'src/icons'`.
- shadcn primitives added: button, badge, card, dialog, tabs, accordion, tooltip (in `src/components/ui/`).
- Design system page `/components` is live: color tokens + brand gradient, type scale, status badges, the icon A/B test, shadcn primitives (themed) as a React island, and three motion demos (scroll-reveal via gsap ScrollTrigger, CSS hover-lift, one-shot gradient sweep). Lenis smooth-scroll is page-scoped on `/components` only for now; move to Layout once direction is locked. All motion guards `prefers-reduced-motion` (content visible by default, so reduced-motion + no-JS always show final state). A page-local dark-mode toggle is on the page for theme checking.
- `StatusBadge.astro` is the shared status primitive (shipped/building/planned/idea), one color logic, dot + label, "building" pulses. Home still uses inline status logic; migrate it to StatusBadge in the page rebuild.
- Custom motif placeholders in `src/icons/passion-<id>.svg` (anime, music, sports, games, tech, fitness, sneakers) for the A/B; deliberate placeholders, not final art.
- Known debt: home `index.astro` + passion pages still use emoji from frontmatter and the legacy-ish layout; these get rebuilt to the chosen icon set (no emoji). Home Phase 2 layout is a placeholder to be redesigned.

## Next for Claude Code (build brief)

Design system + `/components` page are DONE and build clean (10 pages, no errors). Verify in `npm run dev` at `/components`.

Awaiting Cowork review + Moses' icon decision (Lucide vs custom motifs vs hybrid). After the icon direction is locked:

1. Rebuild the shared composed blocks to the chosen icon set, no emoji: StatStrip, FavoriteCard, Trivia, FeatureBlock.
2. Migrate home + passion pages off frontmatter emoji onto the icon set; route status through `StatusBadge.astro`.
3. Build Sports as the fully bespoke immersive vertical slice (own accent, motif, signature interaction) per `/docs/COMPONENT-AND-MOTION-SPEC.md`.
4. Promote Lenis from page-scoped to the shared Layout once confirmed it feels right site-wide.

## Open questions

- Icon direction: Lucide vs custom motifs (decide from the A/B on `/components`). THIS IS THE BLOCKER for the next build step.
- Whether any roadmap/quest view appears, and how prominently.
- Exact launch engagement piece (quiz vs poll vs sharable).
- 21st.dev MCP + ui-ux-pro Max + shadcn MCP: now connected and working in Claude Code. shadcn wired into the project (components.json, cn util, themed tokens). 21st.dev available for component flair.

## Decisions log

- Stack: Astro 7 + React islands, Tailwind 4 (CSS `@theme`), shadcn (themed to Noxus), GitHub Pages via Actions.
- Framing: selected work + writing + engagement layer. No live quest scoreboard.
- Athlee: featured case study, not the center.
- Visual: direction B (Bold Arcade) with editorial discipline. Dark mode yes.
- Brand: Noxus brand, Moses the person. Drop the "49" count.
- Tooling: light agents (VoltAgent + gstack ideas); ruflo shelved. shadcn in use; 21st.dev + ui-ux-pro pending.
- Hard content/UI rules: no AI em-dash; no emoji as icons; components designed intentionally, not copied from legacy; motion is core; each passion page feels personal.
- Working model: Claude Code builds, Cowork plans/designs/reviews, PROGRESS.md is the shared log.
