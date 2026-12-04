# Legacy Project Audit: The 49 Project Quest, Reviewed

> **Correction, 29 Aug 2026.** This audit was written without access to `/Users/noxus/Builds`. Two claims below are wrong: AthleHub is not the live MVP (that folder is empty; the codebase was restarted as **Sporelo**, now shipped), and the UK discovery wedge is far cheaper than stated because Active Places and OpenActive already publish the venue and session layers as open data. The kill/keep verdicts on the 49 legacy projects still stand. The forward-looking recommendations are superseded by `PROJECT-PIPELINE.md`.

Audit date: July 2026. Source: `legacy/docs/_data/projects.yml` and the individual pages in `legacy/docs/_projects/` (49 projects plus 7 hub platforms). Lens: current priorities (visa money, ship Athlehub, income outside the security job, actually understanding what gets built), UK market reality, and the Nigeria angle.

## The uncomfortable conclusion first

The 49-project list was a fantasy roadmap, and the numbers say so: of 56 entries, roughly 30 should be killed outright, about 8 are worth building small as portfolio pieces with zero revenue expectation, about 8 should be demoted from "platform" to "blog post", and only one is a real business bet (AthleHub), with one conditional second (the Highlight Generator, reshaped).

The deeper problem the list reveals: almost every "analysis platform" on it is actually a report wearing a product costume, and almost every "build" assumes free access to data (Spotify audio features, StockX prices, game telemetry, ticket sales) that is paywalled, deprecated, or was never available. That is the single most common kill reason below.

[Observed] None of these projects, even the good ones, produce visa money on your timeline. Fastest reliable cash is still security shifts plus freelance work, and the portfolio's job is to win that freelance work, not to be the income itself.

## Verdict key

- **BUILD**: real business intent, worth sustained effort
- **SHIP SMALL**: build a scoped version as a portfolio/site piece, no revenue expectation
- **CONTENT**: kill the product, keep the idea as a one-off analysis post for the site
- **KILL**: do not build in any form

## Full verdict table

| # | Project | Domain | Verdict | Reason in one line |
|---|---------|--------|---------|-------------------|
| 1 | Genre Analysis & Tracking | anime | SHIP SMALL | Jikan API is free, makes a good dashboard showpiece; no one pays for it |
| 2 | Resale Market Analysis | sneakers | CONTENT | Resale market is in open decline and price data is paywalled |
| 3 | Workout Personalization | fitness | SHIP SMALL | Fitbod-class market is saturated; fine as a personal tool you actually use |
| 4 | Trivia and Quiz | games | SHIP SMALL | Good site engagement piece; zero commercial ceiling (Kahoot, Sporcle) |
| 5 | Music Timeline Explorer | music | SHIP SMALL* | Pick ONE of the four timeline-style projects (see note below) |
| 6 | Tech Stack Explorer | tech | KILL | StackShare already died doing this; endless maintenance treadmill |
| 7 | Sneaker Collection Manager | sneakers | SHIP SMALL | Personal closet tool works; live pricing does not (no public StockX API) |
| 8 | Highlight Generator | sports | BUILD (conditional) | Real gap at grassroots level; hard CV problem; the one high-upside technical bet |
| 9 | Contract Analysis | sports | CONTENT | Data scraped from Spotrac, audience is hobbyists; great post, no product |
| 10 | Predict Player Positions (K-NN) | sports | CONTENT | Classic ML notebook exercise; publish it, learn from it, move on |
| 11 | Sports League Management App | sports | BUILD (folded into AthleHub) | Do not fight Spond head-on; this survives only as part of Athlee's wedge |
| 12 | League with the Boys | sports | KILL | "Side bets" puts you in UK gambling regulation territory; Sleeper owns the social fantasy niche |
| 13 | Sports Debate Simulator | sports | SHIP SMALL | Fun LLM-powered site toy, fits the engagement goal; not a business |
| 14 | Anime Timeline Explorer | anime | SHIP SMALL* | Same family as #5; pick one |
| 15 | Hybrid Anime Recommender | anime | SHIP SMALL | Solid ML learning project; AniList/MAL own the audience |
| 16 | Anime Scene Predictor | anime | KILL | No training data exists, no user wants plot spoilers predicted |
| 17 | Anime Scene Recommender (creators) | anime | KILL | Copyright landmine; you would be indexing pirated timestamps |
| 18 | Anime Battle Simulator | anime | KILL | Built entirely on IP you do not own; unmonetizable by design |
| 19 | Genre Analysis v2 | anime | KILL | A v2 of an unshipped v1 is a planning smell, not a project |
| 20 | Fitness Form Analyzer | fitness | KILL | Pose-estimation form checks are now table stakes in a crowded market |
| 21 | Workout Clustering | fitness | CONTENT | Needs large-scale user data you do not have; public-dataset post instead |
| 22 | Fitness Trend & Market Analyzer | fitness | KILL | A report pretending to be a platform, with no identified buyer |
| 23 | Fitness Monitoring System (enterprise) | fitness | KILL | Enterprise IoT sales as a solo builder with a day job: no |
| 24 | Move-to-Earn Fitness App | fitness | KILL | The category collapsed; survivors pay users pennies; tokenomics plus regulation mess |
| 25 | Workout Personalization v2 | fitness | KILL | Same v2 smell as #19 |
| 26 | Player Churn Predictor | games | CONTENT | Requires proprietary game telemetry; do it once on a Kaggle dataset |
| 27 | Game Balance Auditor | games | CONTENT | Riot's API makes this a great recurring post series, not a product |
| 28 | Genre Profitability vs Saturation | games | CONTENT | Market research disguised as software |
| 29 | Squad Finder | games | KILL | Matchmaking is a chicken-and-egg problem; Discord LFG already won |
| 30 | Dead and Injured (Unity game) | games | KILL | A full survival game is a multi-year detour from every stated priority |
| 31 | Trivia and Quiz v2 | games | KILL | v2 smell again |
| 32 | Player Comparison Tool | sports | SHIP SMALL | Free-tier sports APIs exist; feeds Athlee credibility directly |
| 33 | AI Sneaker Identifier | sneakers | KILL | Needs a labeled image dataset you cannot build; StockX/GOAT ship this in-app |
| 34 | Genre Evolution Mapper | music | SHIP SMALL* | Same family as #5; pick one |
| 35 | Concert Tour Analyzer | music | KILL | Ticket sales data is paywalled; the buyers (promoters) are unreachable |
| 36 | Release Tracker | sneakers | CONTENT | Declining market; a UK raffle/release roundup newsletter is the honest version |
| 37 | Investment Portfolio (sneakers) | sneakers | KILL | Building a portfolio tracker for a declining asset class |
| 38 | Authentication Algorithm | sneakers | KILL | No authentic-vs-fake training data, plus real liability if you are wrong |
| 39 | Sample Genealogy Mapper | music | KILL | WhoSampled's moat plus audio licensing |
| 40 | AI Genre Fusion | music | KILL | You would be competing with Suno and Udio using a stale toolkit |
| 41 | Music Map | music | KILL | Songkick/Bandsintown territory; event data licensing kills solo versions |
| 42 | Playlist Mood Analyzer | music | KILL | Dead on arrival: Spotify deprecated audio-features for new apps in Nov 2024 |
| 43 | Programming Language Trends | tech | CONTENT | TIOBE, Octoverse and the SO survey already exist; a post, not a platform |
| 44 | Code Snippet Library | tech | KILL | Pieces, Gists, Raycast; saturated utility space |
| 45 | Developer Tool Comparison | tech | KILL | Same graveyard as #6 |
| 46 | API Documentation Generator | tech | KILL | Swagger, Redoc, Mintlify; solved problem |
| 47 | Tech Interview Prep Platform | tech | KILL | LeetCode's moat is content volume and network effects; unbeatable solo |
| 48 | Open Source Contribution Tracker | tech | KILL | GitHub profiles and OSS Insight already do this |
| 49 | Developer Portfolio Template | tech | SHIP SMALL | Extract a sellable template from your own finished site (Gumroad, low expectations) |

*The four timeline/visualization projects (#5, #14, #34, and the timeline half of #39) are the same project in different costumes: a zoomable D3 cultural-history explorer. Build exactly one, for whichever passion page needs the strongest showpiece. The anime timeline is the best candidate: the data is free (Jikan), the audience is engaged, and it fits the site's per-passion personality goal.

## The 7 hubs

| Hub | Verdict | Reason |
|-----|---------|--------|
| AthleHub | BUILD | Already your flagship and locked decision; the only entry with a real market wedge |
| AnimeVerse | KILL as product | The passion page plus one or two shipped anime pieces serves the same purpose |
| RepCore | KILL as product | Saturated market, and its component projects mostly died above |
| Backlog | KILL as product | Same |
| Tastebuds | KILL as product | Built on a declining resale market and unavailable APIs |
| Codeflow Studio | KILL as product | Every component project was killed above |
| HarmonyHub | KILL as product | Its data backbone (Spotify API) no longer exists for new apps |

The hub concept itself was the 49-quest's biggest structural error: it planned integration platforms on top of products that did not exist yet. The site's passion pages now do the "hub" job at the correct cost: zero.

## Region lens: UK vs Nigeria

**UK.** Grassroots team management is a solved, free market: Spond is free and dominant, with Pitchero, Teamer, Heja and TeamStats crowding the rest. Competing there on features is a losing move. What the incumbents do NOT do well is discovery and connection: finding players, venues, pickup games and opportunities. That is exactly Athlee's stated positioning, so the audit supports the wedge you already chose, and warns hard against drifting back toward "league management app", which is what legacy project #11 was. Also UK-specific: anything with "side bets" or paid fantasy entry (#12) walks into Gambling Commission licensing. Do not touch it.

**Nigeria.** The sports tech scene (about 133 companies) is overwhelmingly betting and fan-engagement focused; the grassroots/amateur layer (pitch discovery, booking, community organization in Lagos and Abuja) is comparatively empty. That is a genuine gap, and it fits Athlee. The constraints are real though: payments must run through local rails (Paystack, Flutterwave, USSD, transfers), card failure rates and payment distrust are high, ad CPMs are low, and pricing must be localized against a volatile naira. The honest model for a Nigerian Athlee wedge is transaction-based (a cut of pitch bookings) rather than subscriptions, because willingness to pay subscriptions is low but willingness to spend on actually playing football is proven. Second-order effect worth noting: if pitch booking works, the venue side becomes the customer (venues pay for demand), which is a better business than charging players.

For everything else on the list, Nigeria does not rescue any killed project: the kill reasons (missing data, IP, saturation) are region-independent.

## Actual recommendations

**1. Formally close the 49-project quest.** You already dropped the framing per the rework decisions; this audit is the receipt. Archive the list, keep this file as the record of why.

**2. AthleHub is the only business bet. Sequence the wedge.** UK: discovery and connection, not team management. Nigeria: pitch discovery/booking with Paystack rails and a per-booking cut, starting with one city and a handful of venues you can actually call. Do not build both wedges at once; ship the UK discovery core first since you live there and can validate in person, then port.

**3. The Highlight Generator is the one technical moonshot worth keeping, reshaped.** Veo and Pixellot sell hardware at prices grassroots teams cannot pay, and Nigeria has effectively none of it. The reshaped version: phone-footage highlight clipper for amateur games, feeding Athlee player profiles ("showcase talent" is literally Athlee's mission). It is hard computer vision and should only start after Athlehub's core ships. Treat it as Athlee's killer feature, not a separate product.

**4. Ship 5 or 6 small pieces, one per passion, for the site.** Recommended set: anime timeline explorer (the pick-one showpiece), genre analysis dashboard (#1), player comparison tool (#32, feeds Athlee), trivia (#4, site engagement), sneaker collection manager (#7, personal tool), debate simulator (#13, fun LLM toy). Each is scoped to weeks, uses free APIs, and gives every passion page a live artifact instead of a promise.

**5. Convert the eight CONTENT verdicts into the site's writing pipeline.** The "analysis platforms" (#2, #9, #10, #21, #26, #27, #28, #43, #36) are each one good post with charts. That is not a demotion: posts feed the site's engagement goal, cost days instead of months, and teach the same skills.

**6. On money for the visa: none of this arrives in time.** [Inference] The portfolio's realistic financial contribution in the next 6 to 12 months is winning small freelance builds (the shipped pieces are the sales material), not product revenue. Budget the visa from wages and treat any project income as upside.

## Ultra Mode: AthleHub (the one real bet)

**Red team.** A smart critic says: "Spond is free, funded, and loved; Nigeria's payment friction eats your margin; two-sided marketplaces (players and venues) die from empty-room syndrome; and you have a night job that caps your build hours." The strongest counter is that Athlee is deliberately NOT competing on Spond's turf, and the Nigeria venue-booking wedge is single-city, callable, and transaction-funded. The build-hours point has no counter; it is the binding constraint.

**Failure modes.** One: launching as a broad platform instead of a single sharp wedge (the legacy #11 mistake). Two: empty marketplace, listing venues nobody books or players nobody contacts. Three: payment and trust friction in Nigeria killing conversion before liquidity exists.

**Base rates.** Most solo-founder consumer sports apps die from distribution, not code. Two-sided local marketplaces that survive almost always start hyper-local (one city, one sport, manual supply onboarding). Plan for that shape.

**Opportunity cost.** Every Athlehub month is a month not freelancing. That is the correct trade only if Athlehub stays scoped enough to ship.

**Decision score.** Evidence quality 6/10 (gap is visible, demand unvalidated). Reversibility 8/10 (software, no inventory). Expected payoff 6/10. Risk 6/10 (time, not money).

**What would change these conclusions.** If Spond or Pitchero ship a discovery/marketplace layer, Athlee's UK wedge narrows sharply. If sneaker resale rebounds hard for two consecutive quarters, #2/#36/#37 move from kill to content-plus. If Spotify restores API access for small apps, the music verdicts soften. If a grassroots highlight tool (phone-based, free) ships in the UK, #8 dies too.

## What are we most likely wrong about

The confident kills are safe; the risky call is the optimistic one. This audit assumes the Nigeria pitch-booking gap is a real market rather than a graveyard nobody has bothered to enter: low venue digitization, cash-at-the-gate culture, and trust barriers may be WHY it looks empty. Validate with phone calls to Lagos venue owners before writing a line of code. The second most likely error is underrating the timeline showpieces: if one goes viral (interactive cultural visualizations sometimes do), the "no revenue" framing was wrong and the site gets its engagement spike from an unexpected place.

## Sources

- [Spotify Web API changes, Nov 2024](https://developer.spotify.com/blog/2024-11-27-changes-to-the-web-api) and [2026 third-party app crackdown coverage](https://www.headphonesty.com/2026/02/spotify-crackdown-thousands-third-party-music-apps/)
- [NPR: sneaker resale market tanking, Jan 2026](https://www.npr.org/2026/01/04/nx-s1-5648609/the-resale-market-for-sneakers-is-tanking-is-2026-the-end-of-the-sneakerhead-era) and [nss magazine sneaker market analysis](https://www.nssmag.com/en/lifestyle/43930/sneaker-market-decline-trends-resale-future)
- [Spond: UK team management app landscape](https://www.spond.com/news-and-blog/uk-5-best-sports-team-management-apps/)
- [Move-to-earn reality check, 2026](https://unstar.app/blog/sweatcoin-stepn-winwalk-rewardy-evidation-walking-apps-that-pay-ranked-2026)
- [Tracxn: sports tech startups in Nigeria](https://tracxn.com/d/explore/sports-tech-startups-in-nigeria/__yRTwflxT1pXhLo8YScLxvF32NTYsuFXR9PfY6eeye7A/companies) and [Guardian Nigeria: the new sports economy](https://guardian.ng/news/from-stadiums-to-startups-nigerias-new-sports-economy/)
- [StockX developer API limitations](https://developer.stockx.com/portal/api-introduction) and [scraping landscape](https://kicks.dev/blog/scraping-stockx-in-2025-full-guide/)
- [Mobile app monetization in Nigeria](https://ebrandpromotion.com/mobile-app-monetization-strategies-that-work-in-nigeria/)
- [AI fitness / form-check market state](https://fitbod.me/blog/best-ai-fitness-apps-in-2026-which-ones-actually-use-real-data-not-just-buzzwords/)
