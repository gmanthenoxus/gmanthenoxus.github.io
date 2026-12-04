# Portfolio UI: two directions, side by side

Date: 29 August 2026. Open both HTML files in a browser and use the tab bar at the top to switch between the four screens. Interactions are live, click things.

- `direction-a-cipher.html`
- `direction-b-titan.html`

Both cover the same four screens so the comparison is fair: **Home, Passion page (Sports), Athlee case study, Components sheet.**

## Why the current site feels flat

The live `noxus-website` is built on **Curator / Editorial** tokens: off-white `#f7fafc`, Barlow and Inter, a 720px reading column, one accent colour used sparingly. That is a gallery style. It is for someone whose main job is looking credible and restrained.

Your stated number one outcome in `ME.md` is "grab their attention and make them want to participate," with an engagement layer of quizzes, polls, playable demos and sharables. Curator actively works against that: restraint is the whole point of the style, and participation is the whole point of your site. The style is fighting the brief. That is the diagnosis, not the pixel choices.

Both directions below are a deliberate move away from Curator.

## Direction A: Cipher

**Core principle: design for exploration and discovery.**

Dark layered base, two typefaces, dense but navigable, and motion is required rather than decorative. Colour carries meaning instead of mood: green is shipped, amber is building, grey is stalled, blue is new. The signature move is that clicking a passion tile opens it in place and shows which tools live in that lane, so the interaction teaches the site's structure rather than just decorating it.

What it gets you:

- Engagement is structural, not bolted on. Every click reveals something.
- The build log becomes the centrepiece: status is a first-class visual object.
- Dark and technical reads as "this person builds things," which is the freelance-credibility angle.
- Scales cleanly to 49 killed projects, 7 passions, and however much writing you add, because density is the style's home turf.

What it costs you:

- Less immediately loud. A visitor who scrolls once and leaves may not feel much.
- Dark technical portfolios are a crowded look. You will need the interactions to be genuinely good or it reads generic.
- Personality lives in the copy and the interactions, not the visuals. If the copy is weak the whole thing is flat.

## Direction B: Titan

**Core principle: design with abundance, organised.**

Ink and paper base with seven controlled passion colours, one per lane. Heavy display type, hard offset shadows, full-bleed colour blocks, a running ticker. Low whitespace with an explicit grid underneath. The seven passions are the loudest thing on the page, which matches a site whose subject is literally seven passions.

What it gets you:

- Impossible to mistake for a template. Immediate personality, matches "quirky, know when to be serious."
- The seven-colour system solves per-passion identity for free: each passion page inherits its colour and the system stays coherent.
- Highest chance someone screenshots it and shares it, which feeds the attention goal directly.
- Closest to the "Bold Arcade" direction already locked in `AGENTS.md`, so it is less of a reversal.

What it costs you:

- Readability risk. Long writing gets hard to place, and the blog will fight the style.
- Harder to keep tasteful as content grows. Maximalism collapses into noise faster than any other style.
- The serious side of you (client work, the Athlee case study) has to work harder to land through the loudness.
- More build effort: seven colour themes, heavier components, more per-screen decisions.

## My recommendation, and the honest tension

**Cipher, if the site's job is to convert visitors into participants and to convince a client you can build.** **Titan, if the site's job is to be remembered and shared.**

I lean **Cipher**, for one reason that outweighs taste: it is the only one of the two where the engagement layer you actually want (quizzes, polls, playable demos) is native to the style rather than an extra feature. In Titan those things are decorations on a loud page. In Cipher they are the page.

The counter-argument deserves a fair hearing: your brand is seven passions and a personality-forward pitch, and Titan renders that directly where Cipher renders it abstractly. If your gut says Titan, that is not a bad instinct, it is a different bet: memorability over participation.

**Hidden tradeoff.** Cipher buys you depth and reuse, and costs you first-impression punch. Titan buys you first-impression punch, and costs you readability and long-term maintenance discipline.

**What changes my mind.** If you tell me the primary visitor is a potential client or employer rather than a fellow hobbyist, Cipher wins outright. If the primary visitor arrives from Instagram off an Athlee video, Titan wins, because that visitor gives you three seconds and a screenshot.

## Third option worth naming

A hybrid is possible but should be entered deliberately, not by drifting: **Cipher shell, Titan passion pages.** Dark exploratory chrome for home, builds, writing and case studies, and each of the seven passion pages goes full colour-saturated inside that shell. It gives you both bets. It also doubles the design system and is the single most common way projects like this end up looking incoherent. Only pick this if you are willing to spec both token sets properly before building anything.

## Once you pick

The next artifact is a **token document**, not more mockups: locked hex values, type scale, spacing baseline, icon rules, component states, and the one-line decision rule for ambiguous calls. That is what gets handed to the build. Say the word and I will write it from whichever direction wins, and update `AGENTS.md` since the "Visual direction: B (Bold Arcade)" line is now a decision that needs formally superseding.

## Notes on the mockups themselves

- All copy is placeholder written in your voice from `ME.md`. It needs your read-through before any of it ships, especially the Sporelo and Shift Planner descriptions, which I guessed at.
- No em-dash character anywhere, no emoji. Icons are hand-drawn inline SVG in Lucide's style and would become real Lucide imports in the build.
- Both files are self-contained. Fonts load from Google Fonts and fall back to system faces if offline.
- The engagement poll numbers are invented. If you build it, either wire it to something real or drop the percentages, per your own rule about never publishing a number you will not keep true.
