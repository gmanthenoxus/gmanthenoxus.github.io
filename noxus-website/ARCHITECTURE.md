# ARCHITECTURE: Noxus personal build-status site
<!-- Written by Claude Code at Moses' direct request, from noxus-design-system skill output.
     Builder consumes this file read-only from here forward per CLAUDE.md standing orders. -->

## Brand Anchor
FEEL: grounded, deliberate, honest
DEFAULT: Curator (when unsure, pick this)
OFF-LIMITS: Titan / Disruptor — loud, maximalist, hype-first. This is the exact failure mode SCOPE.md is repairing (the old site oversold an abandoned plan); never reach for volume to compensate for having little to show yet.

## Design tokens (Curator / Editorial)
```
STYLE:  Curator
FEEL:   grounded, deliberate, honest
COLOR:  base #F7FAFC (off-white) · ink #1A202C (text) · accent #008753 (Noxus green, restrained — status/CTA only) · secondary #012169 (deep blue, rare — link/status-dot accent). 4 colors, carried forward from the existing hero-gradient brand pair, not invented new.
TYPE:   display Barlow (existing brand headline font) + body Inter
        scale: h1 clamp(2.25rem, 5vw, 4rem) / body 17px / line-height 1.6
SPACE:  generous, deliberate; content column max-width 720px (editorial reading width), section max-width 1100px
MOTION: editorial, sparing — fade/slide-in on scroll for build-log entries only; respects prefers-reduced-motion; no hover bounce
ICONS:  Lucide (existing general-UI choice), stroke matched to Barlow's weight; status pills use icon + label, never icon alone
SIGNATURE: the build-log entry itself — status pill (building / stalled / shipped) + visible last-updated date, the thing the old site never had
RULE:   when unsure, choose the more considered, honest option over the flashier one
```

## Pages
One route: `/` (index). This is a single-scroll status page, not a multi-page hub — matches SCOPE's "identity-first status site," not the full brand hub.

| Section (in scroll order) | Maps to SCOPE feature | Component |
|---|---|---|
| Identity hero | 1. Identity-first landing | `IdentityHero` |
| Now | 2. Now section | `NowBlock` |
| Build log | 3. Build log | `BuildLog` → list of `ProjectEntry` |
| Next action | 4. Engagement takeaway | `CTAFooter` |
| — (ops, not UI) | 5. Clean replacement | old Jekyll site decommissioned on deploy, no page of its own |

## Components
- `Header` — logo/wordmark + `thisisnoxus@gmail.com`. No nav menu (single page).
- `IdentityHero` — who Moses/Noxus is, first person, no metrics.
- `NowBlock` — "what I'm focused on right now" + `last-updated` stamp.
- `BuildLog` — renders `ProjectEntry[]`; Athlee always first/featured.
- `ProjectEntry` — name, one-line real problem, `StatusPill`, body, optional "what I learned" (stalled/abandoned), `last-updated` stamp.
- `StatusPill` — atom: `building` / `stalled` / `shipped`. Single source of status vocabulary; no other ad hoc status language anywhere on the site.
- `CTAFooter` — one next action (follow the build / reach out), real links only.

## File layout
Stack: HTML/CSS/React per this repo's approved stack (CLAUDE.md), static, GitHub Pages, no backend. Vite + React chosen as the boring zero-backend build tool that outputs static files directly — flag if a different scaffold is preferred before build starts.

```
noxus-website/
  src/
    components/
      Header.tsx
      IdentityHero.tsx
      NowBlock.tsx
      BuildLog.tsx
      ProjectEntry.tsx
      StatusPill.tsx
      CTAFooter.tsx
    data/
      projects.ts       # ProjectEntry content: status, dates, copy — edited here, not hardcoded in JSX
    styles/
      tokens.css         # design tokens above, as CSS custom properties
      global.css
    App.tsx
    main.tsx
  public/
  index.html
  SCOPE.md
  ARCHITECTURE.md
  DISCOVERY.md
  PARKING.md            # created on first parked idea
  HANDOVER.md            # created at first session end
```

`data/projects.ts` is the single place status/dates change, so "no stale status" (Feature 3 criteria) is a data-authoring discipline, not a per-component one.
