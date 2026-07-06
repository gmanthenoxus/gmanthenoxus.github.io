# QA-REPORT: Noxus personal build-status site
<!-- Reconstructed by Claude Code after the original was accidentally deleted during a
     git-history merge operation (rm -rf on a stale untracked checkout). Rebuilt from the
     breaker agent's own summary output recorded earlier in-session; no re-test was run
     against the code, which had not changed. Content matches the original findings. -->

## Scope tested
Build at noxus-website/ against SCOPE.md's 5 numbered features and their acceptance criteria, with ARCHITECTURE.md as the structural contract. Source, production build (`npm run build`), and the rendered dist/ output were all inspected, not source alone.

## Result
**12 of 13 acceptance criteria: PASS. 0 FAIL. 1 correctly UNTESTABLE** (Feature 5's criterion 5.1 — decommissioning the old Jekyll site is a deploy-time ops action; confirmed the old `legacy/` content and its pages were untouched by this build, as expected pre-deploy).

This build directly addresses every named integrity failure from the SCOPE.md audit paragraph, independently verified by grep across source + the built JS bundle, plus live curl checks on outbound links:
- No em-dash character anywhere.
- No emoji used as UI icons.
- No `#` hrefs, no "TBD", no placeholder URLs (no `yourprofile`/`yourhandle`-style links).
- All links resolve — GitHub and both Instagram links returned 200 on live curl check.
- Numeric claims ("49", "5.6k") each appear in exactly one place, no contradictory repeats.
- No leaked raw data structures in the rendered output (React's own object-render behavior structurally forecloses the old Ruby-hash-leak bug class).

## Security checklist
All N/A or PASS. This is a genuinely static site: zero user-input surfaces, no storage, no secrets (confirmed by grep, not assumed).

## Bugs found

### BUG-1 (minor, non-blocking)
The accent-green status-pill/section-label text and the "stalled" pill's muted gray both land just under WCAG AA contrast against the off-white background:
- Green accent text: ~4.36:1 (needs 4.5:1 for normal text)
- Stalled-pill gray: ~4.30:1 (needs 4.5:1)

Does not fail any SCOPE.md acceptance criterion, but violates CLAUDE.md's own "keep contrast and focus states correct" rule. Flagged for a fix, not blocking ship.

## Drift flags (documentation, not defects)
- `src/components/Stamp.tsx` is a real 8th component, implemented and in use, but not listed in ARCHITECTURE.md's component inventory. Fold it back into that doc.
- `src/data/projects.ts` also carries the `NowBlock` section's content, beyond what ARCHITECTURE.md's description of that file covers.

## HANDOVER.md risk disclosures — independently verified, not just restated
- Feature 5 (old-site decommission) genuinely not done yet: confirmed accurate, this is a deploy-time action outside this build's control.
- Last-updated stamps are hand-authored strings in `data/projects.ts` with no mechanical staleness check: confirmed accurate.
- Google Fonts is a real runtime third-party dependency, with a system-ui fallback if unreachable: confirmed accurate.

None of HANDOVER's risk disclosures were found to understate the actual risk.

## Verdict
**SHIP-READY.** Feature 5's decommission step and HANDOVER's three open product questions (copy approval, deploy location, whether the stalled quest entry needs a date range) are outstanding human/ops actions, not build defects.
