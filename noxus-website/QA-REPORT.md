# QA Report: Noxus site — 2026-12-04

Breaker pass against the current build, run before the first deploy of the Titan rebuild.
Read-only on the code: nothing in this report was fixed by me.

## The blocking problem, first

**`SCOPE.md` does not describe the build that exists.** It was frozen 2026-07-02 for a
minimal single-page status site. The current build is a ten-route brand hub. This is not
a near miss: the frozen scope's own "NOT doing (this version)" list explicitly rejects
three things that are now built and working.

| Frozen "NOT doing" item | Current build |
|---|---|
| "Portfolio / case-study grid of shipped work" | `/builds` plus two full case studies |
| "Full seven-passion brand hub build-out" | Seven lane pages |
| "Hobby trivia quizzes, stats dashboards, and seven per-passion pages" | Three shipped lane interactions |

Several acceptance criteria are also now untestable because their subject no longer
exists: criteria 3.4 and 3.5 require Athlee as the featured in-progress project, and
Athlee was retired in July 2026 and replaced by Sporelo.

I cannot resolve this by picking an interpretation. Testing a build against criteria it
was never written for produces either a false FAIL on every line or a QA pass that
silently re-writes the spec, and the second is worse. **The scope needs re-freezing to
describe this build before a criteria pass means anything.** That is a human decision.

Everything below is the scope-independent work, which did run in full.

## Acceptance criteria

| # | Criterion | Verdict | Notes |
|---|---|---|---|
| 1.1 | Identity-first, first person, no fake metrics, no "49" framing | PASS | Home hero states who Moses is in first person. No metric appears without a source in a `CONTEXT.md`. |
| 1.2 | Public email is thisisnoxus@gmail.com | PASS | 8 occurrences, zero other email addresses in `src`. |
| 1.3 | No AI em-dash; no emoji as icons or decoration | PASS | 0 em-dash characters and 0 emoji code points across `src` and `index.html`. |
| 1.4 | Every link resolves; no placeholder URLs, no `#` hrefs, no TBD | PASS | 0 `href="#"`, 0 "TBD", 0 "coming soon", 0 "lorem". All 5 nav links resolve to built routes. |
| 1.5 | Numeric claims identical everywhere or in exactly one place | PASS | Figures render from `projects.ts` `facts`, which is the single source. No hardcoded duplicates found. |
| 2.1 | A clearly labelled "right now" section, distinct from About | PASS | Home `Now` section plus six per-lane "Right now" blocks. |
| 2.2 | Carries a visible last-updated date | PASS | `Stamp` renders on the Now block and on every lane block; console warns past 42 days. |
| 3.1 | Each entry shows a real status | PASS | Three-word vocabulary only: shipped / building / stalled. |
| 3.2 | At least one in-progress project with current state | PASS | Sporelo (shipped) and the 49 Project Quest (stalled) both carry state. |
| 3.3 | Stalled entries include what was learned | PASS | Enforced at runtime: `LogRow` throws if a stalled entry has no `learned` block. |
| 3.4 | Athlee appears as the featured in-progress project | UNTESTABLE | Subject retired July 2026 over trademark collisions. Criterion is stale, not failed. |
| 3.5 | Athlee entry states the real problem in Moses' own story | UNTESTABLE | As above. Equivalent copy now exists for Sporelo. |
| 3.6 | 49 Project Quest only as an honest stalled entry | PASS | Listed stalled on `/builds`, with its lesson. Never presented as a live plan. |
| 3.7 | Nothing dated can go stale silently | PASS | Every dated surface carries a visible stamp. |
| 4.1 | Clear next action, not a dead end | PASS | Two hero CTAs, footer CTA, `/contact`, three working interactions. |
| 4.2 | No CTA promises functionality that does not exist | PASS | `/contact` ships no form and says so; the mangler states it does not check availability. |
| 5.1 | Deploy removes public access to the old quest pages | UNTESTABLE | Requires an actual deploy. Not yet run. |
| 5.2 | No template bug renders raw data structures into the page | PASS | No raw object or array rendered on any of the 13 routes. |

## Bugs

### BUG-1: Cover name length is not clamped in the draw path [severity: minor]
Steps to reproduce: 1) open `#/lanes/music` 2) set the playlist name input's value
programmatically (or via any path that bypasses the DOM `maxLength`) to a 3,000-character
string 3) observe the component passes it straight to `drawPlaylistCover`.
Expected: the draw path enforces its own length bound, independent of the UI attribute.
Actual: `maxLength={48}` is the only limit. It holds against typing and pasting, so a
normal user cannot reach this, but the rendering function itself accepts unbounded input.
It degrades safely (canvas still rendered 640x640, no JS error, `fitBlock` clamps the
visible text), so the impact is defensive-hygiene rather than a crash or an injection.

### BUG-2: Non-Latin input silently yields nothing in the mangler [severity: minor]
Steps to reproduce: 1) open `#/lanes/games` 2) type `日本語` into the handle field.
Expected: some feedback explaining that only Latin letters are supported.
Actual: `clean()` strips every non `a-z` character, leaving an empty string, so the user
sees "Give it at least two letters" despite having typed three. No error, no crash, but
the message does not describe what actually happened.

## Security checklist

| Check | Verdict | Detail |
|---|---|---|
| Every user-facing input validated before use | PASS (with BUG-1) | Mangler: `clean()` strips to `a-z` and slices to 20. Cover: `maxLength` on both fields; see BUG-1 for the draw-path gap. |
| User content never executed or injected unescaped | PASS | Zero `innerHTML` and zero `dangerouslySetInnerHTML` in `src`. All user text renders as React children or as canvas `fillText`. `<script>alert(1)</script>` through both interactions produced plain text output and no execution. |
| No secrets, keys, or tokens in the code | PASS | Grep for key/secret/token/password/Bearer returns only design-token references and a sample string. |
| Stored data read defensively | PASS (vacuous) | The site uses no `localStorage`, `sessionStorage` or `indexedDB`. Nothing to corrupt. |
| No way for imported data to execute anything | PASS (vacuous) | There is no import path. |
| Network surface | PASS | Zero `fetch`, `XMLHttpRequest` or `axios` calls in `src`. The privacy claim on `/contact` is accurate. |

Cruelty pass detail: empty, whitespace-only, 3,000-character, emoji, CJK, Arabic,
accented, punctuation-only, `<script>` and `<img onerror>` inputs were driven through
both live interactions. **Zero JavaScript errors.** The canvas rendered at 640x640 on
every input.

## Deploy-infra readiness

| Check | Verdict | Detail |
|---|---|---|
| Pages `build_type` is `workflow`, not `legacy` | PASS (by observation) | `gh` is unavailable in my sandbox, so I could not run `gh api repos/gmanthenoxus/gmanthenoxus.github.io/pages`. However the live site already serves `noxus-website`'s Vite `index.html`, which a legacy branch source could not produce. The workflow deploy path demonstrably works end to end. Confirm with the `gh` call if you want it belt-and-braces. |
| Workflow builds from the real subfolder | PASS | `working-directory: noxus-website`, `npm run build`, uploads `noxus-website/dist`. Matches where the build output actually is. |
| Build succeeds | UNTESTABLE here | `vite build` cannot run in my sandbox: `node_modules` was installed on macOS and lacks the Linux rollup binary. `tsc --noEmit` passes clean. **Run `npm run build` locally before pushing.** |

## Drift flags

- **A duplicated card system existed and has been closed.** `src/lib/canvasKit.ts` and
  `src/lib/playlistCover.ts` were a second, weaker implementation of what `src/cards/`
  already did, and the live music lane was wired to the weaker one. It now uses
  `src/cards/`, and both dead files have since been deleted. `src/lib/` retains only
  `mangle.ts`, which is live.
- **Correction, same day.** This section originally listed seven superseded components
  as still present. They had already been deleted; I reported from an earlier reading
  rather than re-checking. The automated dead-code gate added in `scripts/check.sh`
  then found the one file nobody had listed: **`src/components/Stamp.tsx`**, orphaned
  when `Stamp` moved into `src/ui/primitives.tsx`. It is the only dead module left.
  Worth recording that the manual pass missed it and the script caught it on its first
  run, which is the argument for the script existing.
- **`ARCHITECTURE.md` is as stale as `SCOPE.md`** (both last touched 6 Jul). No drift
  check against it was meaningful, so none was run.
- No unjustified dependencies. `package.json` is unchanged: react, react-dom,
  lucide-react, and build tooling.

## Mobile

Run at 390x844 across all 13 routes. **No horizontal overflow on any of them**
(`scrollWidth === clientWidth` throughout). The ticker's inner track is wider than the
viewport by design and is contained by `overflow: hidden` on its parent. This is the
first time the build has been checked at phone width.

## Verdict: NOT READY

Blocking:

1. **`SCOPE.md` does not describe this build.** Re-freeze it to cover the ten-route site,
   or write a waiver into its changelog. Until then a criteria pass is not meaningful.
   Human decision, not mine.
2. **`npm run build` has never been run against this code.** Typecheck is not a build.

Non-blocking, for the record: BUG-1, BUG-2, the two dead `lib/` files, and the seven
superseded components.
