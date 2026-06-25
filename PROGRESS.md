# PROGRESS

Living state for the Noxus site rework. Orchestrator-maintained, kept short and current. Agents read this at the start of a task. For who Moses is and his voice see `ME.md`; for working rules and decisions see `CLAUDE.md`; for full strategy see `REWORK_PLAN.md`.

## Current phase

Phase 2/3: Home page built in direction B on real content. Next: passion/build/Athlee pages + the Play engagement piece (shadcn init here).

## Done

- Audit of the old Jekyll site, rework strategy written (`REWORK_PLAN.md`).
- `CLAUDE.md` (working rules, locked decisions) and `ME.md` (profile + voice) created.
- Four custom subagents added under `.claude/agents/`.
- Phase 0 safety net: tag `v1-archive` and branch `jekyll-v1` created (old site recoverable).
- Old site moved to `/legacy` and committed (commit `5fb170d`).
- GitHub Actions deploy workflow (`.github/workflows/deploy.yml`) authored.
- Astro 7 + Tailwind 4 + React 19 scaffolded at root (by Moses).
- Brand wired: tokens in `src/styles/global.css` (@theme, ported from legacy `_variables.scss`), base `src/layouts/Layout.astro` (Barlow + Inter via Google Fonts), placeholder `src/pages/index.astro` showing the gradient.
- Content collections defined in `src/content.config.ts` (projects, passions, posts) with honest status taxonomy + empty stub folders.
- `astro.config.mjs` site set; `tsconfig` `@/*` alias added; package name fixed.

- Phase 1 docs: `/docs/IA-FLOW.md`, `/docs/UI-UX-BRIEF.md`, 3 mockups in `/docs/mockups`. Direction B (disciplined) chosen.
- Home hero built in direction B (dark stage, gradient, quiz teaser, passions).
- Content migrated: 7 passions (in Moses' voice) + 4 builds (Athlee featured/building, anime quiz building, 2 ideas) in collections.
- Home expanded on real data: passions grid, Athlee feature, selected-builds peek, footer with real socials.

## In flight

- Moses to verify the expanded home renders, then commit.
- shadcn deferred to the first real component (start of Phase 3): `npx shadcn init` then.

## Workflow note (environment constraint)

This Cowork sandbox cannot reach npm (403) or write git locks in the mounted `.git`. Division of labor: Claude authors/edits files directly in the folder; Moses runs `npm install`/`npm run dev`, all `git` commits, and pushes from his Mac Terminal. Clear stranded locks before a commit with `rm -f .git/index.lock .git/HEAD.lock .git/objects/maintenance.lock`.

## Next

- Phase 1/2: migrate real content (passions, projects, the one real post, design tokens) into Astro collections.
- Then core pages, Athlee case study, engagement layer, polish.

## Open questions

- Whether any roadmap/quest view appears, and how prominently.
- Exact engagement piece for launch (quiz vs poll vs sharable).

## Decisions log

- Stack: Astro + React islands. Hosting stays GitHub Pages.
- Deploy: GitHub Actions build and deploy.
- Old site: moved to `/legacy` (also preserved as tag `v1-archive` and branch `jekyll-v1`).
- Framing: selected work + writing, not a live progress scoreboard (quest is mostly aspirational).
- Athlee: featured case study, not the center of the site.
- Tooling: light agents from VoltAgent + gstack workflow ideas; ruflo shelved.
- Content rule: no AI em-dash character in any published copy.
- shadcn: initialized at first-component time (Phase 3), not Phase 0.
- Tailwind v4 uses CSS-based config (`@theme` in `global.css`), no `tailwind.config.js`.
- Visual direction: B (Bold Arcade) with Editorial discipline. Engagement-forward, dark hero, kept classy with strong type and whitespace. Mockups in `/docs/mockups`.
