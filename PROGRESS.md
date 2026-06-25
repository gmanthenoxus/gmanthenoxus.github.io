# PROGRESS

Living state for the Noxus site rework. Orchestrator-maintained, kept short and current. Agents read this at the start of a task. For who Moses is and his voice see `ME.md`; for working rules and decisions see `CLAUDE.md`; for full strategy see `REWORK_PLAN.md`.

## Current phase

Phase 0: Foundation. Standing up a clean Astro project. No content migrated yet.

## Done

- Audit of the old Jekyll site, rework strategy written (`REWORK_PLAN.md`).
- `CLAUDE.md` (working rules, locked decisions) and `ME.md` (profile + voice) created.
- Four custom subagents added under `.claude/agents/`.

## In flight

- Phase 0: safety net, move old site to `/legacy`, scaffold Astro + Tailwind + shadcn, content collection stubs, GitHub Actions deploy.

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
