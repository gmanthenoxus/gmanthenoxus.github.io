# SCOPE: Noxus personal build-status site
<!-- Written by the human, in ONE sitting, after reading DISCOVERY.md.
     If this takes more than one sitting, the project is too big — split it.
     Committing this file with the freeze line filled = Checkpoint 1 (Signing/Freeze). -->

## Problem
I need a public site for Noxus that shows what I'm building right now, not a portfolio of finished work. Nothing has shipped yet, and DISCOVERY found that "portfolio" is the wrong container for a zero-shipped state: every source treats a portfolio as a proof-of-results format that reads as empty or fake without results behind it. The formats built for this stage are the now page ("what am I focused on right now") and the build-in-public log (show work in progress, marked done or not). So this version is an identity-first personal/status site: who Moses is, what he's working on, and honest status on each project, with a real portfolio section added later once there is shipped work to show.

A full audit of the live site (July 2026) makes this urgent. The deployed Jekyll site presents an abandoned plan as "Live Progress": 2/56 projects, phases at 0%, milestones dated Oct/Nov 2025, a hero target of "Oct 31, 2025" still at 85%. It also leaks integrity everywhere: placeholder social links (linkedin.com/in/yourprofile, twitter.com/yourhandle), contradictory claims (49 vs 56 projects, 0 vs 2 completed, 10+/11+/12 years experience depending on page), dead "TBD"/# project links, a typo'd hub link (/builds/atlehub), quiz templates rendering raw Ruby hashes with answers exposed, and a "Notify Me" form with no backend. Every week that site stays up, it contradicts the proof-of-work brand. This version exists to replace it, not sit beside it.

What the audit says to KEEP (as content, later or now): the per-hobby origin stories (Bleach Bankai, military-kid courts, fitness-as-punishment) and the "problem I face in this hobby, tool I want to build" framing. The Athlehub origin story (empty courts, games heard about too late, lost stats) is the Athlee thesis and belongs in the build log entry. What the audit says to KILL: every count, scoreboard, phase timeline, and unshipped promise.

## Features — this version ONLY
<!-- Numbered. Each feature gets acceptance criteria: how the breaker will know it works.
     A feature without testable criteria is not frozen — it's a wish. -->

1. Identity-first landing (who Moses / Noxus is)
   - Criteria: the top of the home page states who Moses is and what Noxus is in plain first-person voice, with no fake metrics and no "49" count framing.
   - Criteria: public contact email shown is thisisnoxus@gmail.com.
   - Criteria: no AI em-dash character anywhere; no emoji used as icons or UI decoration.
   - Criteria: every link on the site resolves to a real destination; no placeholder URLs, no "#" hrefs, no "TBD" (the live site fails all three).
   - Criteria: any numeric claim (years of experience, project counts) appears in exactly one place or is identical everywhere it is repeated; the breaker greps for contradictions.

2. "Now" section — what I'm focused on right now
   - Criteria: a clearly labelled section answers "what am I working on right now" (now-page convention), distinct from an About blurb.
   - Criteria: it carries a visible last-updated date so a visitor can tell it is current.

3. Build log — work in progress, shown honestly
   - Criteria: each project entry shows a real status (e.g. building / stalled / shipped), not just a name and a screenshot.
   - Criteria: at least one in-progress project is listed with what it is and current state; unshipped work is allowed and expected.
   - Criteria: stalled or abandoned projects (if listed) include what was learned and why work stopped, rather than being hidden.
   - Criteria: Athlee appears as the featured in-progress project.
   - Criteria: the Athlee entry states the real problem in Moses' own story (pickup-game coordination, empty courts, lost stats), not generic product copy.
   - Criteria: the 49 Project Quest appears only as an honest stalled/learned entry if mentioned at all, never as a live plan.
   - Criteria: no status, date, or timeline on the site can go stale silently; anything dated carries a visible last-updated stamp (the old quest page showing "Target: Oct 31, 2025" in July 2026 is the failure this prevents).

4. Engagement takeaway (send the visitor away with something)
   - Criteria: the page gives the visitor a clear next action (follow the build, reach out, or read more) rather than a dead end.
   - Criteria: no CTA promises functionality that does not exist (no "Notify Me" form without a working backend, no "coming soon" pages).

5. Clean replacement of the live site
   - Criteria: deploying this version removes public access to the old quest-progress page, the 49/56 project listing, and every page carrying past-dated milestones presented as current.
   - Criteria: no template bug renders raw data structures into the page (the old quiz sections leak Ruby hashes including the answers).

## NOT doing (this version)
<!-- Considered and rejected. Writing these down is what makes the freeze real —
     an unwritten rejection gets re-litigated mid-build. -->
- Portfolio / case-study grid of shipped work — nothing has shipped; DISCOVERY says this container reads as empty or fake without results. Added in a later version once there is real shipped work.
- Live quest scoreboard / public metrics — no real numbers to show; avoid fake metrics (aligns with parent brand-hub decision).
- Full seven-passion brand hub build-out — out of scope for this pre-launch status version; this site's job right now is identity + current-work status.
- Community / daily-log platform features (à la WIP.co) — steal the framing, not the infrastructure; no accounts, feeds, or user posting.
- Pre-built empty portfolio scaffolding — rejected unless Moses explicitly wants it; DISCOVERY flags the empty-page cost.
- Hobby trivia quizzes, stats dashboards, and seven per-passion pages — the strongest engagement pattern on the old site and worth reviving later, but they are non-revenue polish; deferred until Athlee has a real case study. The old site died building exactly this kind of meta-work (its first completed "project" was the portfolio itself).
- Rebuilding any project count, phase timeline, or quest scoreboard in any form — the audit shows the count framing (49 vs 56, 2 vs 0 done) collapsed under its own contradictions; dead permanently, not deferred.
- Newsletter signup — no backend exists; revisit only when there is something recurring to send.

## Freeze
FROZEN: 2026-07-02
<!-- After this line is filled and committed:
     - scope-clerk enforces this list, read-only
     - builder builds only this list
     - breaker tests only against these criteria -->

## Changelog
<!-- The ONLY legal way scope changes after freeze. Human-only. Each entry:
     [date] UNFREEZE|WAIVER — <what> — <one-line reason>
     If you find yourself writing here often, the problem is upstream in the
     one-sitting rule, not in the discipline of this file. -->
