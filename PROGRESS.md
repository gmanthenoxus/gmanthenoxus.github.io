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
- Pages: `index.astro` (direction-B home on real data: hero + passions grid + Athlee feature + builds peek + footer), `passions/index.astro`, `passions/[id].astro` (template with stats/favorites/trivia), the `/components` library (see below). `Nav.astro`, `Footer.astro`, `StatusBadge.astro` components.
- Component library is now a docs SITE, not one page (Moses' call): `/components/index.astro` lists cards grouped by type from `src/lib/componentLibrary.ts` (the registry: slug/name/category/status/summary); each card links to `/components/<slug>` with a "When to use / Avoid" terms block + live examples. Shared shell `src/components/docs/DocPage.astro` + example frame `src/components/docs/Demo.astro` (light/dark tone). 13 pages live: colors, typography, icons, buttons, status-badge, badges, interactive-primitives, card, stat-strip, favorite-card, feature-block, trivia, motion. Old monolithic `components.astro` deleted. It grows as the site grows: add a registry entry + a page.
- Button system DECIDED (Moses): solid green is the primary everywhere; the brand gradient is a one-off reserved for the Home hero CTA only. Applied: `FeatureBlock` primary, `Trivia` next/result button, and the home Athlee CTA are now solid green; home hero "Start with a quiz" keeps the gradient. Documented on `/components/buttons`.
- Installed: astro-icon (+ @iconify-json/lucide), gsap, lenis. `astro-icon` wired in `astro.config.mjs` with `iconDir: 'src/icons'`.
- shadcn primitives added: button, badge, card, dialog, tabs, accordion, tooltip (in `src/components/ui/`).
- Design system page `/components` is live: color tokens + brand gradient, type scale, status badges, the icon A/B test, shadcn primitives (themed) as a React island, and three motion demos (scroll-reveal via gsap ScrollTrigger, CSS hover-lift, one-shot gradient sweep). Lenis smooth-scroll is page-scoped on `/components` only for now; move to Layout once direction is locked. All motion guards `prefers-reduced-motion` (content visible by default, so reduced-motion + no-JS always show final state). A page-local dark-mode toggle is on the page for theme checking.
- `StatusBadge.astro` is the shared status primitive (shipped/building/planned/idea), one color logic, dot + label, "building" pulses. Home still uses inline status logic; migrate it to StatusBadge in the page rebuild.
- Shared composed blocks BUILT + rebuilt to the general A/C card (`src/components/blocks/`): `StatStrip.astro`, `FavoriteCard.astro` (Lucide-star rating, no emoji), `FeatureBlock.astro` (Athlee-style, reuses StatusBadge), `Trivia.tsx` (React island, interactive reveal + score, feeds Play). All accent-driven via a `--accent` CSS var and theme-aware via a `tone` prop (light default / dark). The general A/C card is APPROVED (Moses) with NO gradient top accent; its hover (accent border + glow, both tones) lives in `global.css` as `.card-ac` / `.card-ac-light` / `.card-ac-dark`, reduced-motion guarded. Gradient top accent removed from FeatureBlock, the home Athlee block, and the `/card-lab` reference card.
- `src/lib/passions.ts`: the hybrid icon registry (single source of truth). Per passion: motif (`passion-<id>`), Lucide UI glyph, and a PROPOSED accent (anime violet, music pink, sports orange, games blue, tech cyan, fitness green, sneakers gold). Accents are tunable; change here and all blocks re-theme. Confirm per passion with Moses.
- `/components` now also documents the composed blocks with real Sports data and the proposed Sports accent. Page hydrates two islands (PrimitivesIsland, Trivia).
- Custom motif placeholders in `src/icons/passion-<id>.svg` (anime, music, sports, games, tech, fitness, sneakers) for the A/B; deliberate placeholders, not final art.
- Known debt: home `index.astro` + passion pages still use emoji from frontmatter and the legacy-ish layout; these get rebuilt to the chosen icon set (no emoji). Home Phase 2 layout is a placeholder to be redesigned.

## Next for Claude Code (build brief)

Design system + `/components` page are DONE and build clean (10 pages, no errors). Verify in `npm run dev` at `/components`.

Icon registry + 4 shared blocks DONE and documented on `/components` (build clean, 10 pages). Done so far: (1) passion registry `src/lib/passions.ts`, (2) StatStrip / FavoriteCard / FeatureBlock / Trivia. Remaining, in order:

3. Migrate home + passion pages off frontmatter emoji onto the motif set; route status through `StatusBadge.astro`; compose the shared blocks into `passions/[id].astro`. (NEXT)
4. Build Sports as the fully bespoke immersive vertical slice (own accent, motif, signature interaction) per `/docs/COMPONENT-AND-MOTION-SPEC.md`.
5. Promote Lenis from page-scoped to the shared Layout once confirmed it feels right site-wide.

Open design call for Moses: confirm or adjust the proposed per-passion accents in `src/lib/passions.ts` (see `/components` Composed blocks, shown in Sports orange).

## Open questions

- Icon direction: DECIDED (hybrid). Lucide for general UI, custom motifs (`src/icons/passion-<id>.svg`) for the seven passions. Open sub-question: are the placeholder motifs good enough for launch, or do we commission/redraw final passion art? (Decide before/at QA.)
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
- Icon system: HYBRID (decided from `/components` A/B). Lucide line set for general UI (nav, buttons, status, affordances); bespoke per-passion motifs (`src/icons/passion-<id>.svg`) for the seven passions. Current motifs are placeholders; final art TBD.
- Button system: solid green primary everywhere; brand gradient reserved for the Home hero CTA only (never a reusable button variant). Documented on `/components/buttons`.
- Component docs: a per-type library (`/components/<slug>`) driven by `src/lib/componentLibrary.ts`, each page with usage terms + live examples, updated as the site grows. Replaces the single living-style-guide page.
- General card: A/C hybrid (editorial bones + accent polish), APPROVED. No gradient top accent. Theme-aware (light/dark tone), accent-driven, accent border + glow on hover (`.card-ac*` in `global.css`). The composed blocks are built on it. Per-passion pages may override (Games = Neubrutalism).
- Per-passion accents in `src/lib/passions.ts`: confirmed OK by Moses (anime violet, music pink, sports orange, games blue, tech cyan, fitness green, sneakers gold).
- Working model: Claude Code builds, Cowork plans/designs/reviews, PROGRESS.md is the shared log.
