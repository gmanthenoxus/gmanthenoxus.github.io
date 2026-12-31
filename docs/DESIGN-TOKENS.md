# Noxus Portfolio: Design Tokens (Titan)

Locked 29 August 2026. This file is the source of truth for every visual decision on the site. Code reads from it, never the other way round. If a value needs to change, change it here first, then in `tokens.css`.

Supersedes the earlier "Visual direction: B (Bold Arcade) with Editorial discipline" line and the Curator/Editorial tokens currently in `noxus-website/src/styles/tokens.css`.

---

## Brand anchor

**Feel, in three words:** loud, honest, playable.

**Default style when unsure:** Titan. Reach for more colour and more structure, not less.

**Off-limits style:** Curator. The restrained editorial look is what we are moving away from. Do not reintroduce off-white pages, thin hairline borders, or single-accent restraint as a "cleaner" option.

**One-line decision rule:** when unsure, check there is structure under the noise. If you cannot name what leads and what supports on a screen, the screen is not done.

---

## Colour

Two permanent colours hold the whole system together. Seven passion colours sit on top, one per lane, never mixed within a screen.

### Base pair

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#0A0A0A` | All borders, all body text on light surfaces, dark slabs, footer |
| `--paper` | `#FFF6EC` | Page background |
| `--paper-2` | `#FFEEDD` | Card fill, any surface that needs to separate from the page |

Ink on paper is **18.52:1**. Everything else in the system is judged against that baseline.

### Passion colours

| Lane | Hex | Text colour on it | Contrast |
|---|---|---|---|
| Sports | `#00A85A` | ink | 6.36 |
| Anime | `#FF3D81` | ink | 5.88 |
| Games | `#00C2FF` | ink | 9.58 |
| Music | `#5B22E0` | paper | 7.14 |
| Tech | `#FFB020` | ink | 10.83 |
| Fitness | `#FF5A1F` | ink | 6.35 |
| Sneakers | `#0047FF` | paper | 5.87 |

**Text-colour rule, non-negotiable.** Ink text on sports, anime, games, tech and fitness. Paper text on music and sneakers only. Getting this backwards is the fastest way to fail contrast in this system, and it is the one mistake already present in the mockup (anime and fitness tiles used paper text and must be corrected in the build).

Music was moved from `#7C4DFF` to `#5B22E0` for exactly this reason: the original only reached 4.5:1 against paper, which is a bare pass with no margin. `#5B22E0` clears 7:1.

**Real life** (work and money) is not one of the seven, so it takes the base pair, paper on ink, instead of an eighth colour.

### Status colours

Status reuses the passion palette rather than introducing new colours.

| Status | Fill | Text |
|---|---|---|
| Shipped | `--sports` `#00A85A` | ink |
| Building | `--tech` `#FFB020` | ink |
| Stalled | `#D6D0C8` | ink |

Three states only: shipped, building, stalled. No "planned", no "coming soon", no progress percentages. That vocabulary is a direct consequence of the 49 Project Quest post-mortem.

---

## Type

Three families. This is the maximum Titan allows and all three have a job.

| Token | Family | Job |
|---|---|---|
| `--font-display` | Archivo, weights 800 and 900 | Headlines, passion names, stat figures. Always uppercase, always tight tracking |
| `--font-body` | Inter, weights 400/500/700 | Lede, body copy, card text. The quiet one that stops the display face becoming exhausting |
| `--font-mono` | JetBrains Mono, weights 500/700 | Badges, date stamps, taglines, nav links, any label |

### Scale

| Token | Value | Use |
|---|---|---|
| `--size-h1` | `clamp(3rem, 8.5vw, 6.6rem)` | Page headline, one per screen |
| `--size-h2` | `clamp(1.8rem, 4vw, 3rem)` | Section headings |
| `--size-h3` | `22-27px` | Card and log-row titles |
| `--size-lede` | `17.5px` weight 500 | Opening paragraph |
| `--size-body` | `14-15px` | Card and body copy |
| `--size-mono` | `9.5-12px` | Labels, uppercase, `letter-spacing: .1em` |

### Rules

Display face is always uppercase with `letter-spacing: -.035em` to `-.045em`, and `line-height: .88` to `.95`. Body copy is never uppercase and never below 14px. Mono is never used for a sentence, only for labels. Maximum measure for any paragraph is 74 characters.

---

## Space and grid

| Token | Value |
|---|---|
| `--wrap` | `1240px` max width, `20px` gutter |
| `--section-pad` | `52px` vertical |
| `--gap` | `12px` between cards and tiles |
| `--radius` | `12px` cards, `6-8px` buttons and badges, `18px` slabs |

Low whitespace is correct here, but the grid underneath is explicit: 12 columns, 20px gutter. The 3px ink border is the visible structure line. That border is what separates Titan from chaos, so it is never reduced to 1px or removed to make something feel "lighter".

---

## Components

### The physical rule

Every raised surface follows one rule and there are no exceptions: **3px ink border, hard offset shadow, no blur.**

| State | Border | Shadow | Transform |
|---|---|---|---|
| Resting | `3px solid ink` | `4px 4px 0 ink` | none |
| Hover | `3px solid ink` | `7px 7px 0 ink` | `translate(-2px,-2px)` |
| Tiles (larger) | `3px solid ink` | `5px 5px 0` resting, `9px 9px 0` hover | `translate(-3px,-3px)` |

Never use a blurred or soft shadow anywhere on this site. One physical rule, applied everywhere, is what makes maximalism read as deliberate.

### Buttons

Primary is `--sports` fill. Secondary is paper fill. Tertiary/play is `--anime` fill with ink text. All three: 3px ink border, `4px 4px 0` shadow, mono uppercase 12px weight 700, 14px by 22px padding.

### Badges and pills

Mono, 10px, weight 700, `.1em` tracking, uppercase, 2.5px ink border, 4px radius. Status fill per the status table above.

### Cards

`--paper-2` fill, 3px ink border, 12px radius, 22px padding. On passion pages the card may take that lane's colour as fill, and the text colour then follows the text-colour rule above.

### Slab

The dark feature block: ink fill, paper text, 18px radius, 40px padding. Used for the footer only. Maximum one slab per screen.

### Ticker

Ink 3px border top and bottom, passion-colour fill, mono 12px weight 700 uppercase, 26s linear loop. Home only, in sports green. Content is short factual strings only, never marketing lines.

---

## Motion

Three everyday moves, reused everywhere, plus one big moment per page (changed 29 December 2026, approved by Moses with the overhaul). Two big moments on a page is how this style becomes noise.

| Move | What it does | Where |
|---|---|---|
| **Shadow lift** | 4px to 7px shadow plus 2px translate on hover | Every card, tile, button, log row |
| **Row expand** | Height reveal on click, dashed rule appears | Build log entries |
| **Ticker slide** | 26s continuous horizontal loop | Ticker bar |

| Page | Its one big moment |
|---|---|
| Home | The wall opens a passion in place |
| Dead or Injured, Evenweek, Sporelo | The playable piece answers you |
| Passions, Contact | The scene: one part of the drawing moves, once, when it comes on screen |

**Reports get one more: the reveal** (29 December 2026). One signature moment per report, on its own picture, when the reader locks in a guess. Under 2 seconds, a tap skips to the end, and under reduced motion it goes straight to the result. Nothing else on that page moves in a new way.

Charts draw their bars once, the first time they are on screen: 300ms each, 40ms apart.

| Token | Value | For |
|---|---|---|
| `--dur-tap` | 100ms | Press |
| `--dur-fast` | 180ms | Hover, small things landing |
| `--dur-mid` | 300ms | Something opening or changing place |
| `--dur-scene` | 500ms | A whole block arriving |

All three no-op under `prefers-reduced-motion: reduce`. The ticker becomes static text, expand becomes instant, lift becomes a border-colour change.

---

## Icons

Lucide, one set, no exceptions. Stroke weight `2.2` to match the heavy display type. Icons are functional only: if it does not aid comprehension, cut it.

The seven passion marks are the only custom icons. They follow Lucide's 24px grid and 2.2 stroke so they sit correctly beside library icons.

### Drawings

Not icons, so the icon rules don't cover them. Flat shapes, an ink outline, and the passion's colour for the thing that matters. A big one is a scene (`src/ui/Scene.tsx`), drawn from that page's own true story. A small one is a spot (`src/ui/Spot.tsx`), beside a title. No people who look like a real person.

**No emoji anywhere on this site**, as UI, as decoration, or in body copy. This inherits from the global icon rule and from `ME.md`.

---

## Hierarchy: what leads, what supports

State this on every screen before building it.

**Leads:** the display headline and one passion colour block. One of each per screen, never two competing.

**Supports:** Inter body copy and mono badges. These always sit on paper or ink, never directly on a passion colour, so they stay readable no matter which lane a page belongs to.

**Structure:** the 3px ink border. It is the grid made visible, and it is why the density reads as organised rather than busy.

---

## Content rules that constrain the design

Carried over from `ME.md` and `AGENTS.md`, repeated because they are design constraints, not just copy ones.

No AI em-dash character in any published string. No fake metrics, no progress percentages, no scoreboard. Every number on the page must be one you are willing to keep true, which is why the build log shows status words and dates rather than completion bars. Status vocabulary is exactly three words.

---

## Known risk with this style, and the guardrails

Titan's failure mode is not ugliness, it is exhaustion: density with no hierarchy, and long-form writing that nobody finishes. Three guardrails keep it honest.

1. **The writing pages are the pressure test.** A blog post in this style needs a dedicated reading layout: paper background, ink body copy at 17px, maximum 74 character measure, and colour restricted to the header block and pull quotes. Loud chrome, quiet article.
2. **One lead per screen.** If two things are shouting, one of them is wrong.
3. **Passion colour never touches body text.** It fills blocks, borders and badges. It does not tint paragraphs.

If a screen breaks any of these three, it is not a taste disagreement, it is a defect.

---

## Build order

Titan is prototype-first: density only reads when it is real. The order is the home screen fully built at real density, then the components page, then a passion page, then the case study, then the writing layout. The mockup in `docs/mockups/direction-b-titan.html` is the reference for screen one.
