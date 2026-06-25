# Noxus Hub — Rework Plan & Content Alignment

**Status:** Draft for approval · No code changes yet
**Author:** Moses (Noxus) + Claude
**Date:** 21 June 2026
**Decisions locked this session:** Full migration off Jekyll to a React-based stack · Primary goal = showcase the Noxus brand **and** act as a build/proof-of-work hub · This session = plan + content alignment only.

---

## 0. The uncomfortable conclusion first

The site doesn't have a design problem. It has a **proof problem**.

The whole site is built around "The 49 Project Quest" — 56 planned projects across 7 hobbies. `quest.yml` says **2 of 56 are done** and almost every project is `status: planned, progress: 0`. The homepage leads with a joke ("We really should get back to work"), a "Brain Work Lab" that shows a fake *75% complete* bar with an email capture, and a blog with exactly **one** post (named `...copy.md`).

No amount of shadcn polish fixes that. A beautiful site that showcases 54 things you haven't built reads as **vaporware**, and vaporware actively *hurts* the two goals you picked (brand credibility + proof of work). So the redesign has to make a strategic choice about how to frame "planned vs shipped" *before* it's a design choice. That's the spine of this plan.

---

## 1. What's actually on disk (audit)

[Observed] unless noted.

**The concept.** A 12-month "quest" (Sep 2025 → Aug 2026) to ship 56 projects across 7 domains — Anime, Sports, Sneakers/Shoes, Games, Tech, Fitness, Music — each domain culminating in a flagship "Hub" product (AthleHub, AnimeVerse, RepCore, Backlog, Tastebuds, Codeflow Studio, HarmonyHub). AthleHub = the sports hub = your real Athlee/Athlehub product.

**Real content that exists:**
- 7 hobby pages (`_hobbies/`), one with a `.bak` duplicate.
- `projects.yml` defines all 56 projects in detail. But the `_projects/` collection only has **18 markdown files**, 3 of which are `test-*`. So the data file and the actual project pages are **out of sync** — most of the 56 have data but no page, and some pages are throwaway tests.
- 1 blog post (a "copy").
- A rich SCSS system (~22 partials) and ~15 JS files.

**Cruft to delete (not migrate):**
- `124` files in `_documentation/` — a graveyard of patch notes (`ALL_CONFLICTS_FIXED.md`, `CSS_CONFLICT_FIX.md`, `STYLE_DUPLICATION_CLEANUP.md`…). [Inference] This is the archaeological record of the site being patched until its styles fought each other. None of it survives the migration.
- Duplicate/test live pages: `projects.html` **and** `test-projects.html`, `component-test.html`.
- Backups: `anime.md.bak`, `_projects.scss.backup`, `main.scss.backup`, `navigation.js.backup`, `test.css`.
- Stray single-file folders: `hubs/athlehub.md`, empty `hobbies/`, `docs/_documentation/`.

**Inconsistencies to resolve:**
- Brand/naming: slug is `atlehub`, README says `AthleHub`, your profile says **Athlee / Athlehub**. The about page calls you a "Full-Stack Developer & Data Scientist"; your operating profile says **SIA-licensed security working toward independence via AI builds**. These tell two different stories. Pick one.
- Domain drift: hobby is "Shoes" but the quest domain is "sneakers"; "Music" exists as a hobby but isn't in the original 7-domain art. Minor, but the data should agree with itself.
- "49 Project Quest" but the number is actually **56**. Pick a name that doesn't lie about the count.

---

## 2. Strategic positioning (the frame)

You picked **brand showcase + build hub**, not lead-gen. Good — that's the honest fit for where the work actually is. The positioning that makes "mostly planned" a *strength* instead of a liability:

> **Reframe the site from "portfolio of 56 products" → "build-in-public lab."**

A portfolio says *"here is finished work, judge me on it"* — and right now you'd lose that judgment. A build-in-public lab says *"watch me ship 56 things in a year, here's the live scoreboard"* — and incompleteness becomes the *whole point*. Same content, opposite read.

This does three things at once:
1. **Brand (Noxus):** the through-line becomes *you* — a security worker teaching himself to build with AI, in public. That's a more distinctive story than "another full-stack dev."
2. **Proof of work:** every shipped project is a visible win on a counter; every planned one is a promise you're tracking publicly. The quest page becomes the hero, not a side page.
3. **Athlee/AthleHub:** gets promoted from "one of 56" to **the flagship case study** — the thing the whole quest is really building toward.

**The hidden tradeoff** [Inference]: build-in-public means you're committing to *visibly* shipping. An empty scoreboard that doesn't move for 3 months is worse than no scoreboard. The frame raises the floor (incomplete is fine) but also raises the stakes (stalled is exposed). Confidence this is the right call: **~80%**. It's right *if* you'll actually push commits; if the quest is more aspiration than active practice, a tighter "selected work + writing" site would be safer.

---

## 3. Information architecture (proposed)

Collapsing the current sprawl (index, about, blog, projects, test-projects, hobbies, quest-progress, contact, component-test, privacy, terms…) into a tight set:

| Page | Job | Replaces |
|---|---|---|
| **Home** | One-screen pitch: who you are + the quest scoreboard + flagship (Athlee) + latest writing | `index.html` (drop "Brain Work Lab") |
| **The Quest** | The hero. Live 2/56 scoreboard, phases, filter by domain/status. Build-in-public center | `quest-progress.html` |
| **Builds** | Grid of the 56, honest status badges (Shipped / Building / Planned). Detail page per project | `projects.html` + `test-projects.html` merged |
| **Athlee** *(flagship)* | Dedicated case study for the sports ecosystem — problem, vision, progress | promote `atlehub` out of the grid |
| **Hobbies** | The 7 domains; each links to its projects + hub. The "why these projects exist" | `hobbies.html` + `_hobbies/` |
| **Writing** | Blog. Honest: start with 1 real post, not 12 fake ones | `blog.html` |
| **About** | The real story (security → AI builder → independence). Aligned to your actual bio | `about.html` |
| **Contact** | Light. Email + socials. Not a fake newsletter | `contact.html` |
| Legal | privacy/terms | keep, restyled |

**Cut:** Brain Work Lab (fake progress bar), component-test, all test pages, the newsletter capture until there's a list to join.

**Open IA question for you:** do "Hobbies" and "The Quest" overlap too much? They're two lenses on the same 56 projects (by-passion vs by-progress). Option A: keep both. Option B: merge hobbies *into* the quest as a filter. I lean **A** — hobbies carry the brand personality, the quest carries the proof — but flag it. *(See decision D3.)*

---

## 4. Content alignment actions

Concrete content fixes, independent of design:

1. **Single source of truth for projects.** `projects.yml` (56 entries) becomes the canonical data; generate project pages from it instead of hand-maintaining 18 drifting markdown files. Delete the 3 `test-*` project files.
2. **Honest status taxonomy.** Replace `planned/in-progress` ambiguity with 4 clear states: **Shipped** (live URL), **Building** (active, has commits), **Planned** (queued), **Idea** (not committed to). Drive every badge/counter off this.
3. **Fix the count.** Decide: rename to "The 56" / "The Build Year" / keep "49" as a brand name with an asterisk. Recommend a name that isn't a number you'll have to defend.
4. **Promote Athlee.** Write one strong flagship case study; standardize the spelling (`athlee` / `AthleHub`) everywhere.
5. **Bio truth pass.** Rewrite About to your real positioning. The "Data Scientist" claim should match reality or go.
6. **Reconcile domains.** Shoes→Sneakers (pick one label), confirm Music is an official 8th domain or fold it in.
7. **Blog honesty.** Ship the site with 1 genuine post + a visible "writing cadence" promise, not 12 template stubs.

---

## 5. Design direction

**Keep what's already good:** your token system is solid — green→blue gradient (`#008753`→`#012169`), navy ink `#2D3747`, Barlow headings / Inter body, a real spacing + radius + shadow scale. We **port these tokens forward** as the brand, not throw them away. The problem was never the palette; it was 22 SCSS partials fighting each other.

**The shift:** from hand-written cascading SCSS (where conflicts bred) → a **component system with design tokens** (where styles are scoped and can't leak). That's exactly what shadcn + Tailwind give you.

**Component library plan:**
- **shadcn/ui** → your base primitives (buttons, cards, badges, tabs, dialog, nav). Owned in-repo, themed to the Noxus tokens via the MCP `apply_theme`.
- **21st.dev** → higher-flair marketing sections (hero, animated scoreboard, feature grids) where you want more visual punch than base shadcn.
- **ui-ux-pro Max** → design-system/layout review and spacing/hierarchy guidance as we compose pages, so we don't recreate the old "balance" problems.

**Visual direction (proposed, to confirm):** keep the energetic gradient identity but tighten it — more whitespace, one accent gradient used intentionally (not everywhere), motion reserved for the quest scoreboard and hero. Dark mode as a first-class option (shadcn makes it cheap). *(See decision D4.)*

---

## 6. Target stack recommendation

You chose "Next.js / Astro." My recommendation: **Astro with React islands.**

Reasoning (compared to plain Next.js):
- This is a **content site** (markdown collections, blog, project data), not an app. Astro's content collections map almost 1:1 onto your existing Jekyll `_projects` / `_hobbies` / `_posts` + `_data/*.yml` — least painful migration.
- Astro ships **zero JS by default** and lets you drop in **React components (shadcn/21st) as "islands"** exactly where interactivity is needed (quest filters, scoreboard). You get the component libraries you wanted *and* a fast static site.
- Deploys to **GitHub Pages** like today — your hosting/domain don't change.
- Next.js is the better pick only if Athlee's *app* lives in the same repo (auth, Supabase, dashboards). Recommendation: keep the **portfolio (Astro)** and the **Athlee product (its own Next.js + Supabase app)** separate. Don't entangle a marketing site with a product.

**Tradeoff:** Astro is a smaller ecosystem than Next and you'll occasionally hand-wire things Next gives for free. For a static brand/portfolio that's a fine price. Confidence Astro beats Next *for this site*: **~75%**. *(See decision D1.)*

---

## 7. Migration plan (phased — execute only after approval)

**Phase 0 — Decisions & freeze.** Lock the open decisions in §9. Tag current Jekyll site as `v1-archive` so nothing is lost.

**Phase 1 — Scaffold.** New Astro project, Tailwind, shadcn initialized and themed to Noxus tokens. Port `_variables.scss` → `tailwind.config` tokens. Set up content collections.

**Phase 2 — Content migration.** Move `_data/*.yml`, hobbies, projects, the 1 post into Astro collections. Make `projects.yml` the single source. Drop all cruft.

**Phase 3 — Core pages.** Home, Quest, Builds + detail, Hobbies, About, Contact, Writing — built from shadcn/21st components, reviewed with ui-ux-pro.

**Phase 4 — Flagship.** Athlee case-study page.

**Phase 5 — Polish & ship.** Dark mode, motion, responsive pass, accessibility, SEO/meta, Lighthouse. Deploy to GitHub Pages, point domain.

[Speculation] Rough effort: Phases 1–2 are a focused session or two; Phases 3–5 are where the real time goes. We'll size each as we start it.

**Reversibility:** the `v1-archive` tag makes the whole migration reversible until we re-point the domain (the one irreversible-ish step) — and even that is a DNS change, not a rebuild. So this is a **low-regret** path: we can stop after any phase with a working site.

---

## 8. Risks / what would change my mind

- **The scoreboard stays at 2/56.** If you won't be shipping during the rebuild, build-in-public backfires → switch to a "selected work" frame instead.
- **Athlee needs the same repo as the site.** If the product and portfolio must share a codebase/auth, Next.js over Astro.
- **You actually want lead-gen later.** If "win clients" re-enters as priority #1, the IA needs a sharper offer/services page — easy to add to Astro, but worth knowing now.
- **Scope creep into the product.** The biggest failure mode [Inference]: this rework quietly turns into building Athlee itself. Keep them separate or the portfolio never ships.

---

## 9. Open decisions I need from you

- **D1 — Stack:** Astro + React islands (my rec) vs full Next.js? *(affects everything)*
- **D2 — Frame:** commit to "build-in-public lab"? Or play it safer as "selected work + writing"?
- **D3 — IA:** keep Hobbies and Quest as separate pages, or merge hobbies into the quest as a filter?
- **D4 — Visual:** evolve the current green→blue gradient identity (my rec), or start a fresh visual language? Dark mode yes/no?
- **D5 — Naming:** keep "49" as a brand, rename to honest "56"/"Build Year," or drop the number?
- **D6 — Bio:** confirm the real positioning for About (security → AI builder → independence) so I can align copy.

---

*Next step after you answer D1–D6: I turn §7 into a concrete, sized build plan and we start Phase 0.*
