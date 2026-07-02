# HANDOVER

## Session 2026-07-02
Done: First build session. Scaffolded the Vite + React + TypeScript static site in noxus-website/ per ARCHITECTURE.md and implemented SCOPE features 1-4: Header (wordmark + public email, no nav), IdentityHero (first person, no metrics), NowBlock with visible last-updated stamp, BuildLog rendering ProjectEntry[] from src/data/projects.ts (Athlee featured first as building; 49 Project Quest as an honest stalled entry with a "What I learned" block), StatusPill (single status vocabulary: building/stalled/shipped, Lucide icon + label), CTAFooter with real links only (GitHub, both Instagrams, mailto). Design tokens from ARCHITECTURE.md live in src/styles/tokens.css as CSS custom properties. Scroll reveal applies to build-log entries only and no-ops under prefers-reduced-motion. Production build passes (tsc + vite). Verified in browser: all sections render, no console errors. Grepped source for SCOPE integrity criteria: no em-dash character, no "#" hrefs, no TBD/placeholder URLs, no emoji; the only numeric claims (5.6k views, the historical 49 count inside the stalled entry) each appear exactly once.

Assumed:
- All page copy (hero, now, build-log entries, footer) was drafted by me from ME.md, SCOPE.md, and DISCOVERY.md in Moses' first-person voice. Every line needs Moses' read-through before ship; the Athlee entry's "military kid" framing and the quest post-mortem wording especially.
- The build log contains exactly two entries (Athlee building, 49 Project Quest stalled). SCOPE requires at least one in-progress entry and permits the quest only as stalled/learned; I did not add more.
- vite.config.ts uses base './' so the dist output works at either the domain root or a subpath; deployment location is not decided in ARCHITECTURE.md.
- Fonts (Barlow, Inter) load from Google Fonts via index.html link tags rather than self-hosting.
- Dates render in en-GB long form ("2 July 2026") since public location is UK.
- Dev preview config was written to the MyHub session worktree (.claude/launch.json), not this repo.

Risky:
- Feature 5 (clean replacement of the live Jekyll site) is a deploy-time action and is NOT done: the old quest pages remain publicly reachable until the human ships this and decommissions them. Nothing in this repo's src/ or legacy/ was touched.
- The last-updated stamps are manually authored strings in src/data/projects.ts; nothing mechanically prevents them going stale. The single-file authoring discipline is the mitigation ARCHITECTURE chose, but it is a discipline, not an enforcement.
- Google Fonts is a runtime third-party dependency; if it is unreachable the site falls back to system-ui (acceptable, but the display face is part of the brand).

Open:
- Does Moses approve the drafted copy, especially the Athlee origin paragraph and the 49 Project Quest post-mortem?
- Where does this deploy: replacing the Jekyll site at the gmanthenoxus.github.io root, or a subpath? (Affects nothing in code thanks to relative base, but affects the decommission step for Feature 5.)
- Should the quest entry name a "what was learned" date range (when it ran / when it stopped), or is the stamp enough?

Touched: package.json, vite.config.ts, tsconfig.json, .gitignore, index.html, src/main.tsx, src/App.tsx, src/styles/tokens.css, src/styles/global.css, src/data/projects.ts, src/components/{Header,IdentityHero,NowBlock,BuildLog,ProjectEntry,StatusPill,CTAFooter,Stamp}.tsx, src/components/{Header,IdentityHero,ProjectEntry,StatusPill,CTAFooter}.css, HANDOVER.md

Dependencies added: react + react-dom (approved stack), vite + @vitejs/plugin-react + typescript + @types/* (build tooling for the approved static output; replaces hand-writing a bundler setup), lucide-react (the design system's chosen icon library; replaces hand-drawn SVGs for status/contact icons).
