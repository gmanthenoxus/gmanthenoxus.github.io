# CLAUDE.md / AGENTS.md — Working instructions for this project

Read this first, every session. (`CLAUDE.md` symlinks to this file, so both serve the same instructions.) Pair it with `ME.md` (who Moses is + his voice), `PROGRESS.md` (live state), `REWORK_PLAN.md` (strategy), and `/docs` (IA flow, UI/UX brief).

> Hard rules for all published content and UI:
> 1. Never use the AI em-dash character. Use commas, periods, colons, or parentheses.
> 2. Never use emoji as icons or UI decoration. Use the project's icon set. Emoji are not a design system.

## Astro dev notes

- Dev server: `npm run dev`. The scaffold suggests background mode (`astro dev --background`, managed with `astro dev stop/status/logs`).
- Astro 7 + Tailwind 4 (CSS `@theme`, no `tailwind.config.js`). The scaffold can regenerate this `AGENTS.md` and re-symlink `CLAUDE.md`; guard our content when it does.

## What this project is

A full rework of Moses' (Noxus) personal site, rebuilt from scratch on Astro. A personality-forward brand hub built around Moses and seven genuine passions (anime, music, sports, games, tech, fitness, sneakers), plus Real life for work and money, with Athlee as the featured proof piece. Not a generic dev portfolio, not a single-product site.

The old Jekyll site is in `/legacy` (also tag `v1-archive`, branch `jekyll-v1`) as a content source only. Do not copy its UI or components.

## Goals (priority order)

1. Showcase the Noxus brand and personality.
2. Be an honest build / proof-of-work hub (real status, no fake metrics).
3. Engage visitors: get attention, make them want to participate, send them away with a takeaway.

Athlee is the featured case study, not the center. One of seven, the one with receipts.

## Locked decisions

- Stack: **Vite + React + TypeScript, plain CSS with custom properties**, lucide-react for icons. Builds from `noxus-website/`. Supersedes "Astro 7 + React islands, Tailwind 4, shadcn/ui", 29 Aug 2026: that stack was never actually set up (no root `package.json`, no `astro.config`, `src/` held only `.gitkeep` files) while `noxus-website/` was live and deploying the whole time. Decision is to build on what ships. Revisit only if content collections become genuinely painful.
- Hosting: GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`).
- Content framing: selected work + writing + an engagement layer. No live quest scoreboard.
- Visual direction: **Titan** (maximalist), specified in `/docs/DESIGN-TOKENS.md`. Ink and paper base, seven passion colours, heavy display type, hard offset shadows, three motion moves plus one big moment per page (29 Dec 2026). Supersedes "B (Bold Arcade) with Editorial discipline", 29 Aug 2026. Mockups in `/docs/mockups`.
- Brand: Noxus is the builder brand, Moses Gana is the person. Drop the "49" count framing.
- Public email: thisisnoxus@gmail.com.
- Docs depth: lean. No formal PRD/TRD/DB docs (static site, no database).
- Tooling: light agents (VoltAgent definitions, gstack workflow ideas); ruflo shelved.

## Design system rules

- Components are designed intentionally and documented, not inherited from the legacy site.
- The design system is specified in `/docs/DESIGN-TOKENS.md` (Titan) and shown as a living `/components` page on the site (style guide: colors, type, icons, buttons, cards, badges, motion). Section and component intent is in `/docs/SITE-PLAN.md`.
- Published copy about any project comes from that project's own `CONTEXT.md`, never from memory or from build docs. See `/docs/CONTEXT-STANDARD.md`.
- Icon set: chosen, not emoji. Every passion and UI affordance maps to a named icon.
- Motion is core, not decoration: the site should feel alive (scroll, hover, click, transitions). Tasteful by default, used with intent.
- Each passion page should feel personal to that passion (its own accent, icon motif, signature interaction) within a shared, consistent system.
- Accessibility: respect `prefers-reduced-motion`; keep contrast and focus states correct.

## How to work with Moses

- **End every change with the full run block.** After any edit to this project, finish
  the reply with the complete sequence Moses runs in his terminal, in order, as one
  copyable block: any `rm` the sandbox refused, `npm run check`, then
  `npm run ship -- "message"`. Include a suggested commit message. Never assume he
  remembers the previous block or that a step carries over from last time. If a step is
  blocked (a human decision outstanding, a check that will fail), say which one and why
  before the block rather than letting him discover it by running it.
- Ask before each major step. Propose, get a yes, then build.
- Teach as you go. He wants to understand what gets built.
- Be direct, no fluff. Real recommendations, name the tradeoff, useful pushback over agreement.
- Nothing is lost: legacy is archived; destructive changes stay reversible.
- Change management (standing rule): if anything in this file, `ME.md`, or a past decision needs to change, propose it and get sign-off first, then update. Keep `ME.md` current. Never silently rewrite an instruction.

## Working model (two tools)

This project is driven by two tools. Stay in lane to avoid clobbering each other:

- Claude Code (runs on Moses' machine): the hands-on builder. It has local npm, git, and dev access. It writes and edits the actual code, runs installs, builds, and commits.
- Cowork (sandbox): planning, design direction, content writing, specs, and review. It cannot run npm or git, so it does not author code in parallel; it produces the briefs Claude Code executes and reviews the result.
- `PROGRESS.md` is the shared log. Both tools read it at the start of a task and update it after any change: what changed, what is next, and any new decision. This is how the two stay in sync. Never edit code in both tools at the same time; hand off through a git commit plus a `PROGRESS.md` update.

## Voice and content rules

Voice from `ME.md`: write as Moses, first person, conversational, quirky but able to be serious, honest and grounded, always inviting the reader to engage.

- No corporate tone. No AI clichés ("delve", "unlock", "elevate", "game-changer", "in today's fast-paced world", "great question").
- No AI em-dash. No emoji as icons. No fake metrics or overselling.
- Be specific to Moses, never generic.

## Environment / workflow constraint

This Cowork sandbox cannot reach npm (403) or write/delete in the mounted `.git` and cannot remove symlinks. Division of labor: Claude authors/edits files; Moses runs `npm install`/`npm run dev`, all `git` commits, pushes, and any `rm` the sandbox refuses. Clear stranded locks before a commit: `rm -f .git/index.lock .git/HEAD.lock .git/objects/maintenance.lock`.

## Project structure (current)

- `src/pages` routes, `src/layouts/Layout.astro`, `src/components` (Nav, Footer, ...), `src/content` collections (`passions`, `projects`, `posts`) in `src/content.config.ts`.
- Tokens in `src/styles/global.css` (@theme, ported from legacy `_variables.scss`).
- `/legacy` archived Jekyll site (content source only). `/docs` planning docs + mockups.

## Phases

- Phase 0 (done): Astro foundation, tokens, layout, collections, deploy workflow.
- Phase 1 (done): IA flow, UI/UX brief, visual direction (B-disciplined).
- Phase 2 (done): content migrated, home built on real data.
- Phase 3 (current): design system done right (icon set, component spec, `/components` page, motion system), then rebuild pages intentionally with per-passion personality. shadcn init here.
- Phase 4: Athlee case study. Phase 5: polish, QA gate, ship.

## Quick reference

- Who Moses is + voice: `ME.md`
- Strategy + audit: `REWORK_PLAN.md`
- Live state: `PROGRESS.md`
- IA + design: `/docs/IA-FLOW.md`, `/docs/UI-UX-BRIEF.md`
