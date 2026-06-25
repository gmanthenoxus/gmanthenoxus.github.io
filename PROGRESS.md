# PROGRESS

Living state for the Noxus site rework. Orchestrator-maintained, kept short and current. Agents read this at the start of a task. For who Moses is and his voice see `ME.md`; for working rules and decisions see `CLAUDE.md`; for full strategy see `REWORK_PLAN.md`.

## Current phase

Phase 0: Foundation. Astro project stood up and themed. Verifying build, then done.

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

## In flight (Phase 0)

- Moses to verify `npm run dev` renders the placeholder, then commit. That closes Phase 0.
- shadcn deferred to the first real component (start of Phase 3): no point initializing a component library before there is UI to build. `npx shadcn init` then.

## Workflow note (environment constraint)

This Cowork sandbox cannot reach npm (403) or write git locks in the mounted `.git`. Division of labor: Claude authors/edits files directly in the folder; Moses runs `npm install`/`npm run dev`, all `git` commits, and pushes from his Mac Terminal. Clear stranded locks before a commit with `rm -f .git/index.lock .git/HEAD.lock .git/objects/maintenance.lock`.

## Next

- Phase 1/2: migrate real content (passions, projects, the one real post, design tokens) into Astro collections.
- Then core pages, Athlee case study, engagement layer, polish.

## Open questions

- Final visual direction (2 to 3 mockups to be shown before committing).
- Whether any roadmap/quest view appears, and how prominently.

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
