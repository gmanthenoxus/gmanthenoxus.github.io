# CLAUDE.md — Working instructions for this project

Read this first, every session. It tells you what this project is, how Moses (Noxus) wants you to work, and what's already been decided. Pair it with `ME.md` (who Moses is and his voice) and `REWORK_PLAN.md` (the full rework strategy).

> Hard content rule: never use the AI em-dash character in any site content or copy unless Moses explicitly asks. Use commas, periods, colons, or parentheses. This file and ME.md follow the rule too.

---

## What this project is

A full rework of Moses' personal site (currently a Jekyll site at `gmanthenoxus.github.io`). It is being rebuilt from scratch on a new stack. The site is a personal brand hub for **Noxus**, built around Moses and the seven passions he genuinely lives: anime, music, sports, games, tech, fitness, sneakers.

It is NOT a generic dev portfolio and NOT a single-product site. It is a personality-forward hub that shows real work, a bit of writing, and an interactive layer that gets visitors to participate.

## Goals (in priority order)

1. Showcase the **Noxus brand and personality**: who Moses is, the seven passions, the story.
2. Act as an honest **build / proof-of-work hub**: show what's actually real, framed truthfully.
3. **Engage visitors**: get attention, make people want to participate, send them away with a takeaway (quizzes, polls, playable demos, sharables, follow/community).

Athlee / AthleHub is the **featured case study** (the one piece with real traction), not the center of the site. Keep it as one of the seven, just the one with receipts.

---

## Locked decisions

- **Stack:** Astro with React islands. Mostly static for speed and simplicity, React components (shadcn/ui, 21st.dev) dropped in as islands only where interactivity is needed. Keeps GitHub Pages hosting. Explain the reasoning to Moses as we build, he wants to understand each part.
- **Component libraries:** shadcn/ui for base primitives (themed to Noxus tokens), 21st.dev for higher-flair marketing sections, ui-ux-pro Max for layout/hierarchy review.
- **Content framing:** "Selected work + writing." The 56-project quest is mostly aspirational, so do NOT lead with a live progress scoreboard. Show what's real, frame the rest honestly as roadmap/vision if shown at all.
- **Visual:** show Moses 2 to 3 directions before committing. Likely evolves the existing green to blue gradient identity, with dark mode as a candidate. Do not finalize a look without his sign-off.
- **Public name:** Noxus is the builder brand, Moses Gana is the human behind it.
- **Public email:** thisisnoxus@gmail.com.

## Open decisions (do not assume, ask)

- Final visual direction (pending the 2 to 3 mockups).
- Whether the quest/roadmap appears at all, and if so how prominently.
- IA detail: do "Hobbies" and any "roadmap" view overlap too much.
- Domain/deploy specifics for the new stack.

---

## How to work with Moses

- **Ask before each major step.** This is his explicit preference. Propose the plan for a chunk, get a yes, then build. Do not make big structural or design changes unprompted.
- **Teach as you go.** He wants to truly understand what gets built. Explain the parts, the why behind decisions, and the tradeoffs. Do not just hand over finished code with no explanation.
- **Be direct, no fluff.** Give real recommendations, not "it depends." If an idea has a problem, say so. He values useful pushback over polite agreement. (See his operating profile: attack the premise, name the tradeoff, lead with the uncomfortable conclusion.)
- **Nothing is lost.** Before destructive changes, the old Jekyll site should be archived/tagged so we can always roll back.
- **Change management (standing rule).** If anything in this file, in `ME.md`, or in the reasoning behind a past decision needs to change as the project evolves, propose the change and get Moses' sign-off first, then update the file. Keep `ME.md` current as Moses' profile, voice, and brand evolve. Never silently rewrite an instruction or a decision.

## Tooling decision (recorded)

Agents are sourced as lightweight definitions adapted from **VoltAgent/awesome-claude-code-subagents**, with workflow ideas borrowed from **garrytan/gstack** (CLAUDE.md as the spine, role separation, a QA/release gate). The heavyweight **ruvnet/ruflo** swarm harness was evaluated and shelved: overkill for a content site and counter to the "understand each part / reduce tokens" goals. Revisit ruflo only if the Athlee/AthleHub app is built at scale. Planned custom agents: `noxus-copywriter`, `ui-ux-reviewer`, `astro-frontend`, optional `qa-prelaunch`. Search/planning use the built-in Explore and Plan agents.

## Voice and content rules (for anything published)

Pull voice from `ME.md`. In short: write as Moses, first person, conversational, quirky but able to be serious, honest and grounded, a bit of humor, always inviting the reader to engage.

- No corporate tone. Ever.
- No AI clichés ("delve," "unlock," "elevate," "game-changer," "in today's fast-paced world," "great question").
- No AI em-dash character in content.
- No fake metrics, no overselling. If something is early, say it's early.
- Be specific to Moses, never generic.

---

## What exists now (legacy, being replaced)

- Old Jekyll site lives under `docs/`. Treat as reference and content source only.
- Real content worth migrating: `_data/hobbies.yml`, `_data/projects.yml` (56 project definitions), `_data/quest.yml`, the hobby pages, the single real blog post, and the design tokens in `_sass/_variables.scss` (green to blue gradient, Barlow + Inter type, spacing/radius/shadow scales).
- Cruft to leave behind: the 124-file `_documentation/` folder, all `test-*` and `*.bak` / `*.backup` files, duplicate pages (`test-projects.html`, `component-test.html`), and the fake "Brain Work Lab" section.
- Known fixes: project data and project pages had drifted out of sync, brand name was inconsistent (`atlehub` vs Athlee), and the About bio did not match Moses' real story. The rebuild resolves these.

## Proposed information architecture (subject to sign-off)

Home, About (the real Noxus story), the seven Passions, Builds (honest status), Athlee (featured case study), Writing, an Engagement/Play layer (quizzes, polls, sharables), Contact. See `REWORK_PLAN.md` for the full reasoning.

## Build phases (execute only after approval, ask before each)

0. Decisions and freeze. Archive the old site.
1. Scaffold Astro + Tailwind + shadcn, themed to Noxus tokens.
2. Migrate real content into Astro collections, drop the cruft.
3. Core pages from components, reviewed for layout/hierarchy.
4. Athlee case study.
5. Polish: visual options chosen, dark mode if approved, motion, responsive, accessibility, SEO, then ship to GitHub Pages.

---

## Quick reference

- Who Moses is and his voice: `ME.md`
- Full strategy and audit: `REWORK_PLAN.md`
- His broader operating profile (comms style, priorities): provided in session preferences, honor it.
