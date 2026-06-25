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
- Pages: `index.astro` (direction-B home on real data: hero + passions grid + Athlee feature + builds peek + footer), `passions/index.astro`, `passions/[id].astro` (template with stats/favorites/trivia). `Nav.astro`, `Footer.astro` components.
- NOT installed yet: astro-icon, gsap, lenis.
- Known debt: current pages use emoji as icons and the legacy-ish layout. These get rebuilt to the design system (no emoji). Home `index.astro` Phase 2 layout is a placeholder to be redesigned.

## Next for Claude Code (build brief)

Goal: stand up the design system, then build the `/components` page. Follow `/docs/COMPONENT-AND-MOTION-SPEC.md`.

1. Install libs: `npm install astro-icon @iconify-json/lucide gsap lenis`. Add `astro-icon` to `astro.config.mjs` integrations.
2. Add shadcn primitives we need: `npx shadcn@latest add badge card dialog tabs accordion tooltip`.
3. Build `/components` page (a living style guide) showing: color tokens + gradient, type scale (Barlow/Inter), the shadcn primitives themed to Noxus, status badges (shipped/building/planned/idea), and motion demos (a scroll-reveal, a hover-lift, a gradient sweep) using gsap + a `prefers-reduced-motion` guard.
4. Icon A/B test on that page: render the 7 passions twice, once with clean Lucide icons (astro-icon `lucide:` set), once with placeholder custom-motif slots (local SVGs in `src/icons/`), side by side, so Moses picks. Do NOT use emoji anywhere (hard rule).
5. Update this file + commit. Then Cowork reviews and we pick the icon direction.

After approval: rebuild shared blocks (StatStrip, FavoriteCard, Trivia, FeatureBlock) to the icon set, then build Sports as the fully bespoke immersive vertical slice.

## Open questions

- Icon direction: Lucide vs custom motifs (decide from the A/B on `/components`).
- Whether any roadmap/quest view appears, and how prominently.
- Exact launch engagement piece (quiz vs poll vs sharable).
- 21st.dev MCP + ui-ux-pro Max: not connected yet (Moses adding 21st.dev key; ui-ux-pro source TBD).

## Decisions log

- Stack: Astro 7 + React islands, Tailwind 4 (CSS `@theme`), shadcn (themed to Noxus), GitHub Pages via Actions.
- Framing: selected work + writing + engagement layer. No live quest scoreboard.
- Athlee: featured case study, not the center.
- Visual: direction B (Bold Arcade) with editorial discipline. Dark mode yes.
- Brand: Noxus brand, Moses the person. Drop the "49" count.
- Tooling: light agents (VoltAgent + gstack ideas); ruflo shelved. shadcn in use; 21st.dev + ui-ux-pro pending.
- Hard content/UI rules: no AI em-dash; no emoji as icons; components designed intentionally, not copied from legacy; motion is core; each passion page feels personal.
- Working model: Claude Code builds, Cowork plans/designs/reviews, PROGRESS.md is the shared log.
