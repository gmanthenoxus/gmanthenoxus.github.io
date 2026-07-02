# Discovery: Noxus personal build-status site
Date: 2026-07-02

## Problem (as given)
"I need a personal site for Noxus that shows what I'm building — a portfolio for shipped projects, not a product page yet, since nothing's shipped."

## Existing solutions
| Tool / format | What it does | Price | Notable user complaints |
|---|---|---|---|
| WIP.co (formerly Makerlog) | Community + public log where makers post daily progress ("doing", "done") across projects, shipped or not | Free tier (unlimited tasks/projects); Pro ~$15/mo for private goals, analytics, badges | N/A found this session beyond feature descriptions — no direct user-complaint threads surfaced |
| /now page convention (nownownow.com, started by Derek Sivers) | A single page answering "what are you focused on right now," distinct from an About page or a portfolio; aggregator lists 2,300+ personal /now pages | Free, DIY (self-hosted convention, not a product) | None found — it's a convention, not a product, so no vendor complaints exist |
| Indie Hackers profile/product pages | Community profiles that let builders list products at any stage, including pre-revenue/pre-launch, alongside forum discussion | Free | solopreneurpage.com: a grid of screenshots + project names + "view on GitHub" links "tells the visitor almost nothing"; sparse minimal portfolios copied without reputation behind them "don't convert" |
| Generic personal-portfolio templates/builders (Astrofy, Framer, Squarespace, Craft) | Off-the-shelf "portfolio" layouts: hero, project grid, case studies | Free (open-source Astro template) to subscription (Framer/Squarespace, ~$10-40/mo) | jkettmann.com: developers sink large amounts of time for "mediocre at best" results; a badly designed portfolio "can make you look incompetent"; content mostly duplicates a resume/LinkedIn with little unique value |

## Gap
The word "portfolio" itself assumes finished, provable output — every source that discusses portfolios (solopreneurpage, jkettmann, curious.page) treats it as a results format, not a status format, and warns it looks sparse or fake without real results behind it. The formats that are actually built for zero-shipped-work state — now pages, build-in-public logs (WIP.co) — are a different, well-established convention, not a variant of "portfolio."

## Worth stealing
- Now page framing: answer "what are you focused on right now," not "here is my finished work" (sive.rs/now2, nownownow.com)
- WIP.co's public daily log: normalize showing work *in progress*, marked done or not, rather than waiting for a finished shippable thing (wip.co)
- Frame stalled/abandoned projects honestly, with what was learned and why you moved on, instead of omitting them — reads as self-aware, not as failure (solopreneurpage.com)
- Identity-first sequencing: build the "here's who I am" personal site first; a results-focused portfolio section gets added later once there's real work to show, not before (curious.page, jkettmann.com)

## Verdict: RESHAPE
The problem — Noxus needs a public site that shows what Moses is building — is real. But "a portfolio for shipped projects" is the wrong container for a zero-shipped state: every source on portfolios describes them as a proof-of-results format that reads as empty or fake without results, while a separate, established convention (now page / build-in-public log) exists specifically for showing current work before anything ships. The gap is between "personal/status site" and "portfolio of finished results" — the stated problem sits on the personal/status side, not the portfolio side.
Confidence: medium
Would reverse this verdict: if a project actually ships in the near term (making "portfolio for shipped work" literally true), or if the human explicitly wants to pre-build portfolio scaffolding now that stays empty until launch and is comfortable with that empty-page cost.

## Handover
Done: Searched for existing tools/conventions for showing pre-launch work (build-in-public platforms, now pages, indie-hacker portfolio guidance, general portfolio-site critique) and mined complaints from the sources found.
Assumed: That "nothing's shipped" means zero completed/launched projects exist right now (taken verbatim from the problem statement, not verified against the parent repo's actual project state).
Risky: Search results were mostly blog-opinion pieces (solopreneurpage, jkettmann, curious.page) rather than large-sample user research; no direct forum complaint threads (Reddit/HN) about "empty portfolio" were found despite searching — that specific angle is thinner evidence than the rest. WIP.co complaints were not found this session, only its feature description.
Open: Does Noxus have any work-in-progress detailed enough to log (even unshipped) that a status/build-log format could show today? Is the parent Noxus brand hub project (Athlee, seven passions) meant to be the eventual home for a shipped-work portfolio, making this site's job purely pre-launch status in the meantime?
Touched: DISCOVERY.md
