# PROGRESS

Shared log for the Noxus site rework. Both tools read this at the start of a task and update it after any change. For who Moses is + voice see `ME.md`; for rules + decisions see `CLAUDE.md`/`AGENTS.md`; for strategy see `REWORK_PLAN.md`; for the current phase see `/docs/PHASE-1.md`.

## Working model

- Claude Code (local machine): builds. Writes/edits code, runs npm/git/dev, commits.
- Cowork (sandbox): plans, designs, writes content, writes specs, reviews. Does not author code in parallel.
- Update this file after every change. Hand off via git commit + a note here. Never edit code in both tools at once.

## Current state (verified on disk)

- PIVOT (30 June 2026): reset to discovery-first. The first Astro build (themed Astro 7 + Tailwind 4 + React 19, shadcn, the `/components` library, the A/C card system, button rule, passion registry, shared blocks, home + passion pages) was ARCHIVED to the `legacy2` branch (commit `2e33acc`, full build, recoverable in whole or part). The original Jekyll site remains on `jekyll-v1` (+ `/legacy` folder).
- `main` working tree is now a CLEAN SLATE for the redesign: `/public`, `/src` (`components`, `pages`, `styles`, all empty with `.gitkeep`), `/docs`. No Astro app, package.json, or config on main right now (all on `legacy2`).
- Kept at root for context: `CLAUDE.md`/`AGENTS.md` (rules), `ME.md` (who Moses is + voice), `REWORK_PLAN.md` (strategy), `README.md`. Deploy workflow `.github/workflows` still present but dormant (no app to build until Phase 2).
- `/docs/PHASE-1.md` is the live discovery doc: visual style, pages, one-liner, how people find the tools, content (who am I / what is Noxus / tools), wireframes. Each field seeded with a DRAFT from `ME.md` for Moses to confirm or replace. `/docs/wireframes/` awaits sketch uploads.

## Next

Phase 1 is PLANNING ONLY (no code). In order:

1. Moses fills in / confirms `/docs/PHASE-1.md`: visual style (+ reference sites), launch page set, one-liner, how-people-find-tools, content, and the real tools list with honest status.
2. Moses adds wireframe sketches to `/docs/wireframes/` and links them in the doc.
3. Once design decisions + content + wireframes are confirmed (checkboxes in PHASE-1), move to Phase 2: scaffold a fresh Astro app and rebuild from the doc, pulling proven pieces back from `legacy2` as useful (the A/C card system, button rule, passion registry, and shared blocks are all good reference).

The earlier `## Decisions log` below records what was settled during the first build. Treat it as strong input to Phase 1, not as locked: this discovery pass can revisit any of it.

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
