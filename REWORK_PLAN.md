# Noxus Hub — Rework Plan & Content Alignment

**Status:** Active. Phase 0 complete (Astro foundation built and themed). Decisions below are locked.
**Author:** Moses (Noxus) + Claude
**Created:** 21 June 2026 · **Last updated:** 25 June 2026
**Companion docs:** `CLAUDE.md` (working rules), `ME.md` (profile + voice), `PROGRESS.md` (live state), `/docs` (IA flow + UI/UX brief).

---

## 0. The core idea

The original site was built around "The 49 Project Quest": 56 mostly-planned projects across 7 passions, with a fake progress lab and one duplicate blog post. Read cold, it looked like vaporware, which hurt the two goals Moses actually has (brand + proof of work).

The fix is a reframe, not just a redesign. The site leads with **Moses (Noxus) and his seven genuine passions**, shows **selected real work honestly**, features **Athlee as the proof piece**, and pulls people in with an **interactive/engagement layer**. The 56-project quest is mostly aspirational, so it is not the spine and there is no live scoreboard pretending activity. Honesty plus personality plus participation, in that order.

---

## 1. What was on disk (audit, historical)

The old Jekyll site: 7 passion pages, a `projects.yml` defining 56 projects (but only 18 drifting project markdown files, 3 of them `test-*`), 1 duplicate blog post, ~22 SCSS partials that fought each other, and a 124-file `_documentation/` graveyard of CSS-conflict patch notes. Brand naming was inconsistent (`atlehub` vs Athlee) and the About bio ("Data Scientist") did not match Moses' real story.

Status: the whole old site is preserved under `/legacy` (also tag `v1-archive`, branch `jekyll-v1`). Cruft is not migrating. Real content (passions, the 56-project data, the one real post, the design tokens) migrates in Phase 2.

---

## 2. Strategic positioning (locked)

Frame: **selected work + writing + an engagement layer**, fronted by Moses and the seven passions.

- **Brand (Noxus):** the through-line is Moses. A multi-passionate builder using AI to make tools from the things he loves. The GMANTHENOXUS origin (Noxious to Noxus, plus "Gman" from Gana) is brand lore for the About page.
- **Proof of work:** show what is genuinely real, framed truthfully with an honest status taxonomy. No fake counters, no overselling.
- **Engagement (his #1 visitor goal):** get attention, make people want to participate, send them away with a takeaway. Quizzes, polls/hot-takes, playable demos, follow/community, and sharables (word of the day, "something you didn't know"). This is a first-class part of the site, not an afterthought.
- **Athlee:** the featured case study. Not the center of the site (it is one of seven passions), but the one with receipts: court videos, ratings, mixtapes, a 5.6k organic-view video, real contacts, and an AthleHub MVP live-tested at a real game. Frame it as early but real.

The quest/roadmap is optional and, if shown at all, framed as a vision/manifesto, never as a progress dashboard.

---

## 3. Information architecture (locked direction, detail in `/docs/IA-FLOW.md`)

| Page | Job |
|---|---|
| **Home** | One-screen pitch: who Moses is, the seven passions, a peek at real work + Athlee, an engagement hook, latest writing |
| **About** | The real Noxus story (security to AI builder), the GMANTHENOXUS origin, the seven passions in his voice |
| **Passions** | The seven (anime, music, sports, games, tech, fitness, sneakers), each with personality + linked work |
| **Builds** | Selected real work with honest status badges. Detail page per project |
| **Athlee** | Featured case study: the sports ecosystem, the traction so far, where it's headed |
| **Play / Engage** | The interactive layer: quizzes, polls, sharables. The "participate and take something away" promise |
| **Writing** | Blog. Honest: start with one real post and a visible cadence, not template stubs |
| **Contact** | Light. Email (thisisnoxus@gmail.com) + socials. No fake newsletter |
| Legal | privacy / terms, restyled |

Cut from the old site: the fake "Brain Work Lab," all test/duplicate pages, the newsletter capture (until there is a list to join), and the quest-as-hero scoreboard.

---

## 4. Content alignment actions

1. **Single source of truth for projects:** migrate `projects.yml` into the Astro `projects` collection; do not hand-maintain drifting markdown. Drop the `test-*` files.
2. **Honest status taxonomy** (already in `src/content.config.ts`): Shipped (live URL), Building (active), Planned (queued), Idea (not committed to). Every badge/counter reads from this.
3. **Athlee:** one strong case study; spelling standardized to Athlee / AthleHub everywhere.
4. **Bio truth pass:** About reflects the real positioning (security to AI builder to independence), Noxus-forward, personal-as-needed.
5. **Seven passions confirmed real:** anime (daily, Isekai-heavy), music (always new, audio learner), sports (multi-sport, not just basketball), games (lifelong, source of the name), tech (the craft), fitness (gym), sneakers (functional, grounded, not hypebeast). Use "passions," not "hobbies."
6. **Engagement content:** design at least one shippable interactive piece for launch (likely a passion-themed quiz or a poll/hot-take), plus a sharable nugget mechanic.
7. **Blog honesty:** launch with one genuine post.

---

## 5. Design direction

**Keep the brand tokens** (ported in Phase 0): green to blue gradient (`#008753` to `#012169`), navy ink `#2D3747`, surface `#F7FAFC`, Barlow headings, Inter body. The old palette was fine; the problem was unscoped SCSS conflicts.

**The shift:** from cascading SCSS to scoped components with design tokens, which is what Tailwind + shadcn give. Note: Tailwind v4 uses CSS-based config via `@theme` in `src/styles/global.css` (no `tailwind.config.js`).

**Component plan:**
- **shadcn/ui:** base primitives (buttons, cards, badges, tabs, dialog, nav), themed to Noxus tokens. Initialized at first-component time (start of Phase 3), not before.
- **21st.dev:** higher-flair marketing sections (hero, feature grids, the engagement pieces).
- **ui-ux-reviewer agent:** layout/hierarchy/accessibility review so we do not recreate the old balance problems.

**Visual identity:** evolve the gradient identity, tighter and more intentional, with dark mode as a first-class option. Concrete directions to choose from live in `/docs/UI-UX-BRIEF.md` (2 to 3 options shown before we commit).

---

## 6. Stack (locked)

**Astro 7 + React islands**, Tailwind 4, shadcn/ui, 21st.dev. Static-first, React only where interactivity is needed (engagement layer). Hosting stays **GitHub Pages**, deployed via **GitHub Actions** (`.github/workflows/deploy.yml`). The Athlee product stays a separate project (its own app + Supabase); the portfolio does not entangle with it.

---

## 7. Phased plan

- **Phase 0 (done):** safety net (tag/branch), old site to `/legacy`, Astro scaffolded and themed with Noxus tokens, base layout + fonts, content collections, placeholder home, Actions deploy workflow.
- **Phase 1 (next):** lean planning docs in `/docs` (IA flow + UI/UX brief), pick a visual direction.
- **Phase 2:** migrate real content (passions, projects, the one post) into Astro collections.
- **Phase 3:** core pages from shadcn/21st components (init shadcn here), reviewed by ui-ux-reviewer. Build the first engagement piece.
- **Phase 4:** Athlee case study.
- **Phase 5:** polish (dark mode, motion, responsive, accessibility, SEO), QA gate, ship.

**Reversibility:** everything is recoverable via `/legacy` + the `v1-archive` tag. Low-regret: we can stop after any phase with a working site. The site goes live only when Moses pushes and flips the Pages source to GitHub Actions.

---

## 8. Risks / what would change the plan

- **Nothing real ships:** if even the few real pieces and Athlee stay thin, the "selected work" frame has little to show. Mitigation: make Athlee and one engagement piece genuinely good.
- **Scope creep into the product:** the biggest failure mode is this rework quietly becoming "build Athlee." Keep them separate or the portfolio never ships.
- **Lead-gen re-enters:** if "win clients" becomes priority one, add a sharper offer/services page. Easy in Astro, worth knowing.
- **Engagement underbuilt:** participation is the #1 visitor goal; if the interactive layer is weak, the site is just another portfolio. Treat it as core scope.

---

## 9. Decisions (resolved)

- **Stack:** Astro + React islands (chosen). Hosting GitHub Pages, deploy via Actions.
- **Frame:** selected work + writing + engagement layer (not build-in-public scoreboard).
- **Athlee:** featured case study, real traction, not the center.
- **Visual:** evolve the green to blue gradient identity; dark mode yes; specific direction pending the `/docs/UI-UX-BRIEF.md` options.
- **Naming:** lead with Noxus as brand, Moses as the person. Drop the "49" count framing.
- **Bio:** security to AI builder to independence, Noxus-forward, personal as needed.
- **Docs depth:** lean. UI/UX brief + IA flow only; no formal PRD/TRD/DB docs for a static site (no database). Those belong to Athlee if/when it's built.
- **Tooling:** light agents (VoltAgent definitions, gstack workflow ideas); ruflo shelved.

---

*Next step: produce `/docs/IA-FLOW.md` and `/docs/UI-UX-BRIEF.md`, then choose a visual direction before building real pages.*
